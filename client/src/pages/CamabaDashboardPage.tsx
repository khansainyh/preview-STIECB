import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  FileText,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Printer,
  Send,
  UploadCloud,
  User,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StatusBadge } from '../components/StatusBadge';
import type { DocType } from '../types';

type TabKey = 'ringkasan' | 'biodata' | 'prodi' | 'berkas' | 'status';

export function CamabaDashboardPage() {
  const {
    currentUser,
    myApplication,
    studyPrograms,
    updateMyBiodata,
    uploadMyDocument,
    submitMyApplication,
    logout,
    siteSettings,
  } = useApp();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabKey>('ringkasan');
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  if (!currentUser || currentUser.role !== 'CAMABA' || !myApplication) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-surface p-6 text-center">
        <h1 className="text-xl font-bold text-primary">Sesi Calon Mahasiswa Diperlukan</h1>
        <p className="mt-2 text-sm text-muted">
          Silakan masuk atau daftar akun PMB terlebih dahulu untuk mengakses dashboard ini.
        </p>
        <Link
          to="/pmb/auth"
          className="mt-4 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white"
        >
          Ke Halaman Login PMB
        </Link>
      </div>
    );
  }

  const openPrograms = studyPrograms.filter((p) => p.isOpenPmb);
  const choice1 = studyPrograms.find((p) => p.id === myApplication.choice1ProgramId);
  const choice2 = studyPrograms.find((p) => p.id === myApplication.choice2ProgramId);

  // Calculate progressive completion
  const biodataComplete = Boolean(
    myApplication.nik &&
      myApplication.birthPlace &&
      myApplication.birthDate &&
      myApplication.originSchool &&
      myApplication.parentName
  );
  const prodiComplete = Boolean(myApplication.choice1ProgramId && myApplication.admissionTrack);
  const docsComplete = myApplication.documents.length >= 3;
  const submitted = myApplication.status !== 'DRAFT';

  const stepsCompleted = [biodataComplete, prodiComplete, docsComplete, submitted].filter(Boolean).length;
  const progressPct = Math.round((stepsCompleted / 4) * 100);

  const notifySaved = (msg: string) => {
    setSavedNotice(msg);
    setTimeout(() => setSavedNotice(null), 3000);
  };

  const handleBiodataSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    notifySaved('Biodata berhasil disimpan.');
  };

  const handleFileChange = (docType: DocType, label: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    uploadMyDocument(docType, label, file);
    notifySaved(`Berkas "${label}" berhasil diunggah (${file.name}).`);
  };

  const handleSubmitVerification = () => {
    submitMyApplication();
    notifySaved('Pendaftaran berhasil diajukan untuk verifikasi tim admisi!');
    setActiveTab('status');
  };

  const docSlots: { docType: DocType; label: string; required: boolean; hint: string }[] = [
    {
      docType: 'PHOTO',
      label: 'Pas Foto 3x4 Latar Merah',
      required: true,
      hint: 'Format JPG/PNG, maks. 2 MB',
    },
    {
      docType: 'ID_CARD',
      label: 'Scan KTP / Kartu Keluarga',
      required: true,
      hint: 'Format PDF/JPG/PNG, maks. 5 MB',
    },
    {
      docType: 'DIPLOMA_OR_GRADE',
      label: 'Rapor Semester 1–5 / Ijazah / SKL',
      required: true,
      hint: 'Format PDF/JPG, maks. 5 MB',
    },
    {
      docType: 'PAYMENT_PROOF',
      label: 'Bukti Transfer Biaya Pendaftaran (Opsional)',
      required: false,
      hint: 'Isi jika sudah melakukan transfer manual',
    },
  ];

  const navItems: { key: TabKey; label: string; icon: typeof LayoutDashboard }[] = [
    { key: 'ringkasan', label: 'Ringkasan', icon: LayoutDashboard },
    { key: 'biodata', label: 'Biodata', icon: User },
    { key: 'prodi', label: 'Program Studi', icon: BookOpen },
    { key: 'berkas', label: 'Upload Berkas', icon: UploadCloud },
    { key: 'status', label: 'Status & Cetak Bukti', icon: FileText },
  ];

  return (
    <div className="min-h-screen bg-surface">
      {/* Top Bar */}
      <header className="border-b border-hairline bg-white no-print">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FAF7F0] border border-hairline p-1">
              <img src="/logo-mark.png" alt="Logo STIE Cendikia Bangsa" className="h-full w-full object-contain" />
            </Link>
            <div>
              <p className="text-sm font-bold text-primary">Dashboard Calon Mahasiswa</p>
              <p className="text-xs text-muted">{currentUser.fullName}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <StatusBadge status={myApplication.status} />
            <button
              type="button"
              onClick={() => {
                logout();
                navigate('/');
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-hairline px-3 py-1.5 text-xs font-semibold text-muted hover:bg-surface hover:text-primary"
            >
              <LogOut className="h-3.5 w-3.5" /> Keluar
            </button>
          </div>
        </div>

        {/* Sub-Nav */}
        <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 sm:px-6 lg:px-8">
          {navItems.map((item) => {
            const active = activeTab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setActiveTab(item.key)}
                className={`inline-flex shrink-0 items-center gap-2 border-b-2 px-3.5 py-2.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted hover:text-primary'
                }`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
        {savedNotice && (
          <div className="flex items-center gap-2 rounded-lg bg-[#DCFCE7] px-4 py-3 text-sm font-medium text-[#15803D] no-print">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            {savedNotice}
          </div>
        )}

        {/* Progress Stepper */}
        <div className="rounded-xl border border-hairline bg-white p-5 no-print">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-primary">Progres Kelengkapan Pendaftaran</span>
            <span className="text-accent">{progressPct}% Selesai</span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-surface">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="h-full rounded-full bg-primary"
            />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
            {[
              { label: '1. Biodata', done: biodataComplete, tab: 'biodata' as TabKey },
              { label: '2. Pilih Prodi', done: prodiComplete, tab: 'prodi' as TabKey },
              { label: '3. Upload Berkas', done: docsComplete, tab: 'berkas' as TabKey },
              { label: '4. Submit & Verifikasi', done: submitted, tab: 'status' as TabKey },
            ].map((s) => (
              <button
                key={s.label}
                type="button"
                onClick={() => setActiveTab(s.tab)}
                className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-left font-medium ${
                  s.done
                    ? 'border-[#15803D]/30 bg-[#DCFCE7]/50 text-[#15803D]'
                    : 'border-hairline bg-surface/60 text-muted'
                }`}
              >
                <CheckCircle2 className={`h-4 w-4 shrink-0 ${s.done ? 'text-[#15803D]' : 'text-muted/40'}`} />
                <span>{s.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Admin Note Banner (prominent when NEEDS_REVISION or ACCEPTED) */}
        {myApplication.adminNote && (
          <div
            className={`rounded-xl border p-4 no-print ${
              myApplication.status === 'NEEDS_REVISION'
                ? 'border-[#C2410C]/30 bg-[#FFEDD5] text-[#C2410C]'
                : myApplication.status === 'ACCEPTED'
                ? 'border-[#15803D]/30 bg-[#DCFCE7] text-[#15803D]'
                : 'border-[#1D4ED8]/30 bg-[#DBEAFE] text-[#1D4ED8]'
            }`}
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
              <div className="text-sm">
                <p className="font-bold">Catatan dari Tim Verifikasi PMB:</p>
                <p className="mt-0.5">{myApplication.adminNote}</p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 1: RINGKASAN */}
        {activeTab === 'ringkasan' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 rounded-xl border border-hairline bg-white p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-4">
                <div>
                  <p className="text-xs text-muted">Nomor Pendaftaran</p>
                  <p className="text-lg font-bold text-primary">
                    {myApplication.registrationNumber || 'Belum digenerate (Draft)'}
                  </p>
                </div>
                <StatusBadge status={myApplication.status} />
              </div>

              <div className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                <div>
                  <p className="text-xs text-muted">Nama Lengkap</p>
                  <p className="font-semibold text-ink">{myApplication.applicantName}</p>
                </div>
                <div>
                  <p className="text-xs text-muted">Jalur Pendaftaran</p>
                  <p className="font-semibold text-ink">{myApplication.admissionTrack || '-'}</p>
                </div>
                <div>
                  <p className="text-xs text-muted">Pilihan Prodi 1</p>
                  <p className="font-semibold text-primary">{choice1?.name || 'Belum dipilih'}</p>
                </div>
                <div>
                  <p className="text-xs text-muted">Pilihan Prodi 2</p>
                  <p className="font-semibold text-ink">{choice2?.name || '-'}</p>
                </div>
                <div>
                  <p className="text-xs text-muted">Asal Sekolah</p>
                  <p className="font-semibold text-ink">{myApplication.originSchool || 'Belum diisi'}</p>
                </div>
                <div>
                  <p className="text-xs text-muted">Berkas Terunggah</p>
                  <p className="font-semibold text-ink">{myApplication.documents.length} Dokumen</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('biodata')}
                  className="rounded-lg border border-hairline px-4 py-2 text-xs font-semibold text-primary hover:bg-surface"
                >
                  Lengkapi Biodata
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('berkas')}
                  className="rounded-lg border border-hairline px-4 py-2 text-xs font-semibold text-primary hover:bg-surface"
                >
                  Kelola Berkas
                </button>
                {(myApplication.status === 'DRAFT' || myApplication.status === 'NEEDS_REVISION') && (
                  <button
                    type="button"
                    onClick={handleSubmitVerification}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-white hover:bg-primary-hover"
                  >
                    <Send className="h-3.5 w-3.5" /> Ajukan Verifikasi
                  </button>
                )}
              </div>
            </div>

            <div className="rounded-xl border border-hairline bg-white p-6 space-y-4">
              <h3 className="text-sm font-bold text-primary">Riwayat Status</h3>
              <div className="space-y-3">
                {myApplication.statusLogs.map((log) => (
                  <div key={log.id} className="border-l-2 border-accent pl-3 text-xs">
                    <p className="font-semibold text-primary">{log.newStatus}</p>
                    <p className="mt-0.5 text-muted">{log.note}</p>
                    <p className="mt-1 text-[11px] text-muted/80">
                      {new Date(log.createdAt).toLocaleString('id-ID')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: BIODATA */}
        {activeTab === 'biodata' && (
          <form
            onSubmit={handleBiodataSubmit}
            className="rounded-xl border border-hairline bg-white p-6 sm:p-8 space-y-5"
          >
            <h2 className="text-lg font-bold text-primary">Biodata Calon Mahasiswa</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-ink">NIK (KTP/KK)</label>
                <input
                  type="text"
                  value={myApplication.nik}
                  onChange={(e) => updateMyBiodata({ nik: e.target.value })}
                  placeholder="16 digit NIK"
                  className="w-full rounded-lg border border-hairline px-3 py-2 text-sm focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-ink">Tempat Lahir</label>
                <input
                  type="text"
                  value={myApplication.birthPlace}
                  onChange={(e) => updateMyBiodata({ birthPlace: e.target.value })}
                  className="w-full rounded-lg border border-hairline px-3 py-2 text-sm focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-ink">Tanggal Lahir</label>
                <input
                  type="date"
                  value={myApplication.birthDate}
                  onChange={(e) => updateMyBiodata({ birthDate: e.target.value })}
                  className="w-full rounded-lg border border-hairline px-3 py-2 text-sm focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-ink">Jenis Kelamin</label>
                <select
                  value={myApplication.gender}
                  onChange={(e) => updateMyBiodata({ gender: e.target.value as 'L' | 'P' | '' })}
                  className="w-full rounded-lg border border-hairline px-3 py-2 text-sm focus:border-primary focus:outline-none"
                >
                  <option value="">Pilih...</option>
                  <option value="L">Laki-laki</option>
                  <option value="P">Perempuan</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-ink">Asal Sekolah (SMA/SMK/MA)</label>
                <input
                  type="text"
                  value={myApplication.originSchool}
                  onChange={(e) => updateMyBiodata({ originSchool: e.target.value })}
                  className="w-full rounded-lg border border-hairline px-3 py-2 text-sm focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-ink">Tahun Lulus</label>
                <input
                  type="text"
                  value={myApplication.graduationYear}
                  onChange={(e) => updateMyBiodata({ graduationYear: e.target.value })}
                  className="w-full rounded-lg border border-hairline px-3 py-2 text-sm focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-ink">Nama Orang Tua / Wali</label>
                <input
                  type="text"
                  value={myApplication.parentName}
                  onChange={(e) => updateMyBiodata({ parentName: e.target.value })}
                  className="w-full rounded-lg border border-hairline px-3 py-2 text-sm focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-ink">No. HP Orang Tua / Wali</label>
                <input
                  type="text"
                  value={myApplication.parentPhone}
                  onChange={(e) => updateMyBiodata({ parentPhone: e.target.value })}
                  className="w-full rounded-lg border border-hairline px-3 py-2 text-sm focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-ink">Kota / Kabupaten</label>
                <input
                  type="text"
                  value={myApplication.city}
                  onChange={(e) => updateMyBiodata({ city: e.target.value })}
                  className="w-full rounded-lg border border-hairline px-3 py-2 text-sm focus:border-primary focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-ink">Alamat Lengkap</label>
              <textarea
                rows={3}
                value={myApplication.address}
                onChange={(e) => updateMyBiodata({ address: e.target.value })}
                className="w-full rounded-lg border border-hairline px-3 py-2 text-sm focus:border-primary focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-3">
              <button
                type="submit"
                className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-hover"
              >
                Simpan Biodata
              </button>
            </div>
          </form>
        )}

        {/* TAB 3: PILIH PROGRAM STUDI */}
        {activeTab === 'prodi' && (
          <div className="rounded-xl border border-hairline bg-white p-6 sm:p-8 space-y-6">
            <h2 className="text-lg font-bold text-primary">Pilihan Program Studi & Jalur Masuk</h2>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-ink">Jalur Masuk</label>
                <select
                  value={myApplication.admissionTrack || 'Jalur Reguler'}
                  onChange={(e) => updateMyBiodata({ admissionTrack: e.target.value })}
                  className="w-full rounded-lg border border-hairline px-3 py-2.5 text-sm focus:border-primary focus:outline-none"
                >
                  <option value="Jalur Reguler">Jalur Reguler</option>
                  <option value="Jalur Rapor">Jalur Nilai Rapor</option>
                  <option value="Jalur Prestasi">Jalur Prestasi</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-ink">Pilihan Program Studi 1 (Utama)</label>
                <select
                  value={myApplication.choice1ProgramId || ''}
                  onChange={(e) =>
                    updateMyBiodata({ choice1ProgramId: e.target.value ? Number(e.target.value) : null })
                  }
                  className="w-full rounded-lg border border-hairline px-3 py-2.5 text-sm focus:border-primary focus:outline-none"
                >
                  <option value="">Pilih Program Studi...</option>
                  {openPrograms.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.accreditation})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-ink">Pilihan Program Studi 2 (Opsional)</label>
                <select
                  value={myApplication.choice2ProgramId || ''}
                  onChange={(e) =>
                    updateMyBiodata({ choice2ProgramId: e.target.value ? Number(e.target.value) : null })
                  }
                  className="w-full rounded-lg border border-hairline px-3 py-2.5 text-sm focus:border-primary focus:outline-none"
                >
                  <option value="">Tidak ada</option>
                  {openPrograms.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => notifySaved('Pilihan program studi berhasil disimpan.')}
                className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-hover"
              >
                Simpan Pilihan Prodi
              </button>
            </div>
          </div>
        )}

        {/* TAB 4: UPLOAD BERKAS */}
        {activeTab === 'berkas' && (
          <div className="rounded-xl border border-hairline bg-white p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-primary">Unggah Berkas Persyaratan</h2>
                <p className="text-xs text-muted">
                  Anda dapat mencicil unggah berkas kapan saja sebelum menekan tombol Ajukan Verifikasi.
                </p>
              </div>
              {(myApplication.status === 'DRAFT' || myApplication.status === 'NEEDS_REVISION') && (
                <button
                  type="button"
                  onClick={handleSubmitVerification}
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-white hover:bg-primary-hover"
                >
                  <Send className="h-3.5 w-3.5" /> Kirim / Ajukan Verifikasi
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {docSlots.map((slot) => {
                const existing = myApplication.documents.find((d) => d.docType === slot.docType);
                return (
                  <div
                    key={slot.docType}
                    className="rounded-xl border border-dashed border-hairline bg-surface/50 p-5 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold text-primary">
                          {slot.label}{' '}
                          {slot.required && <span className="text-[#B91C1C]">*</span>}
                        </p>
                        <p className="text-xs text-muted">{slot.hint}</p>
                      </div>
                      {existing && (
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            existing.verificationStatus === 'APPROVED'
                              ? 'bg-[#DCFCE7] text-[#15803D]'
                              : existing.verificationStatus === 'REJECTED'
                              ? 'bg-[#FEE2E2] text-[#B91C1C]'
                              : 'bg-[#FEF3C7] text-[#B45309]'
                          }`}
                        >
                          {existing.verificationStatus}
                        </span>
                      )}
                    </div>

                    {existing && (
                      <div className="rounded-lg border border-hairline bg-white p-3 text-xs">
                        <p className="font-semibold text-ink truncate">{existing.fileName}</p>
                        <p className="text-muted">
                          {(existing.fileSize / 1024).toFixed(0)} KB • Diunggah{' '}
                          {new Date(existing.uploadedAt).toLocaleDateString('id-ID')}
                        </p>
                        {existing.reviewNote && (
                          <p className="mt-1 font-medium text-[#C2410C]">Catatan: {existing.reviewNote}</p>
                        )}
                      </div>
                    )}

                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-hairline bg-white px-3.5 py-2 text-xs font-semibold text-primary hover:bg-surface">
                      <UploadCloud className="h-4 w-4 text-accent" />
                      <span>{existing ? 'Ganti File' : 'Pilih File'}</span>
                      <input
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) => handleFileChange(slot.docType, slot.label, e)}
                        className="hidden"
                      />
                    </label>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 5: STATUS & CETAK BUKTI */}
        {activeTab === 'status' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-hairline bg-white p-5 no-print">
              <div>
                <h2 className="text-lg font-bold text-primary">Kartu / Bukti Pendaftaran PMB</h2>
                <p className="text-xs text-muted">
                  Tampilan ini diformat siap cetak / simpan sebagai PDF resmi melalui browser.
                </p>
              </div>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-hover"
              >
                <Printer className="h-4 w-4" /> Cetak / Simpan PDF
              </button>
            </div>

            {/* Printable Card */}
            <div className="rounded-xl border border-hairline bg-white p-8 sm:p-10 space-y-6">
              <div className="flex items-center justify-between border-b-2 border-primary pb-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-white">
                    <GraduationCap className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-primary">{siteSettings.siteName}</h3>
                    <p className="text-xs text-muted">{siteSettings.address}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Dokumen Resmi PMB
                  </p>
                  <p className="text-sm font-bold text-primary">
                    {myApplication.registrationNumber || 'DRAFT-PREVIEW'}
                  </p>
                </div>
              </div>

              <div className="text-center">
                <h4 className="text-base font-bold uppercase tracking-wide text-primary">
                  {myApplication.status === 'ACCEPTED'
                    ? 'SURAT KETERANGAN DITERIMA MAHASISWA BARU'
                    : 'BUKTI PENDAFTARAN MAHASISWA BARU'}
                </h4>
                <p className="text-xs text-muted">Tahun Akademik 2027/2028</p>
              </div>

              <div className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2 border-y border-hairline py-5">
                <div>
                  <span className="text-muted">Nama Lengkap:</span>{' '}
                  <strong className="text-ink">{myApplication.applicantName}</strong>
                </div>
                <div>
                  <span className="text-muted">NIK:</span>{' '}
                  <strong className="text-ink">{myApplication.nik || '-'}</strong>
                </div>
                <div>
                  <span className="text-muted">Asal Sekolah:</span>{' '}
                  <strong className="text-ink">{myApplication.originSchool || '-'}</strong>
                </div>
                <div>
                  <span className="text-muted">Jalur Masuk:</span>{' '}
                  <strong className="text-ink">{myApplication.admissionTrack || '-'}</strong>
                </div>
                <div>
                  <span className="text-muted">Pilihan Prodi 1:</span>{' '}
                  <strong className="text-primary">{choice1?.name || '-'}</strong>
                </div>
                <div>
                  <span className="text-muted">Status Terkini:</span>{' '}
                  <StatusBadge status={myApplication.status} />
                </div>
              </div>

              <div className="flex items-end justify-between pt-4 text-xs text-muted">
                <p>Dicetak melalui Portal PMB Online pada {new Date().toLocaleDateString('id-ID')}</p>
                <div className="text-right">
                  <p>Panitia PMB {siteSettings.siteName}</p>
                  <p className="mt-8 font-semibold text-primary">Terverifikasi Secara Elektronik</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
