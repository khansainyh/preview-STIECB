import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Download,
  MessageCircle,
  Send,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ScrollReveal } from '../components/ScrollReveal';

export function AdmisiPage() {
  const { studyPrograms, siteSettings, submitInterestLead } = useApp();
  const [form, setForm] = useState({
    fullName: '',
    phoneWa: '',
    email: '',
    originSchool: '',
    graduationYear: '2026',
    programInterest: 'S1 Akuntansi (Bisnis Digital & Kewirausahaan)',
    purpose: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitInterestLead(form);
    setSubmitted(true);
    setForm({
      fullName: '',
      phoneWa: '',
      email: '',
      originSchool: '',
      graduationYear: '2026',
      programInterest: 'S1 Akuntansi (Bisnis Digital & Kewirausahaan)',
      purpose: '',
    });
  };

  const waHref = `https://wa.me/${siteSettings.phoneWa.replace(/[^0-9]/g, '').replace(/^0/, '62')}?text=${encodeURIComponent(
    'Halo Admin PMB STIE Cendikia Bangsa, saya ingin berkonsultasi mengenai pendaftaran S1 Akuntansi.'
  )}`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      <div className="border-b border-hairline pb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          Penerimaan Mahasiswa Baru (PMB)
        </p>
        <h1 className="mt-1 text-3xl font-bold text-primary sm:text-4xl">
          Informasi PMB &amp; Formulir Minat Awal
        </h1>
        <p className="mt-2 max-w-3xl text-base text-muted">
          Kenali program studi S1 Akuntansi dengan penguatan kompetensi Bisnis Digital dan Kewirausahaan. Silakan isi formulir minat di bawah atau hubungi tim admisi melalui WhatsApp.
        </p>
      </div>

      {/* Notice banner per client requirement */}
      <ScrollReveal>
      <div className="flex items-start gap-3 rounded-xl border border-[#FCB418]/50 bg-[#FAF7F0] p-4 text-sm text-primary">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#B87B00]" />
        <p>
          <strong>Pemberitahuan Resmi:</strong> Detail biaya kuliah, jadwal gelombang akademik, serta persyaratan pendaftaran lengkap akan diperbarui segera setelah memperoleh penetapan resmi dari pihak STIE Cendikia Bangsa.
        </p>
      </div>
      </ScrollReveal>

      {/* Main Split: Info & Lead Capture Form */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Overview & Tracks */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28 }}
          className="lg:col-span-5 space-y-6"
        >
          <div className="rounded-xl border border-hairline bg-beige p-6 space-y-4">
            <h2 className="text-lg font-bold text-primary">Program Studi Tersedia</h2>
            {studyPrograms.map((p) => (
              <div key={p.id} className="rounded-lg bg-white p-4 border border-hairline">
                <p className="text-xs font-bold text-accent">{p.degreeLevel} • {p.code}</p>
                <p className="text-base font-bold text-primary">{p.name}</p>
                <p className="mt-1 text-xs text-muted">{p.shortDescription}</p>
                <Link
                  to={`/akademik/${p.slug}`}
                  className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                >
                  Lihat Gambaran Prodi <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-hairline bg-white p-6 space-y-3">
            <h3 className="text-base font-bold text-primary">Kanal Konsultasi &amp; Unduhan</h3>
            <p className="text-xs text-muted leading-relaxed">
              Ingin bertanya cepat seputar jadwal atau brosur ringkas? Hubungi admin resmi kami atau unduh dokumen panduan PDF.
            </p>
            <div className="flex flex-col gap-2.5 pt-1">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#15803D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#166534]"
              >
                <MessageCircle className="h-4 w-4" /> Hubungi WhatsApp Admisi
              </a>
              <Link
                to="/informasi/unduhan"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-hairline bg-beige-soft px-4 py-2.5 text-sm font-semibold text-primary hover:bg-beige"
              >
                <Download className="h-4 w-4" /> Unduh Brosur &amp; Panduan PDF
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Right: Lead Capture Form */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, delay: 0.08 }}
          className="lg:col-span-7"
        >
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-hairline bg-white p-6 sm:p-8 shadow-xs space-y-5"
          >
            <div>
              <h2 className="text-xl font-bold text-primary">Formulir Minat Calon Mahasiswa</h2>
              <p className="mt-1 text-xs text-muted">
                Data Anda tersimpan aman di sistem dashboard admin PMB untuk kebutuhan tindak lanjut konsultasi pendaftaran.
              </p>
            </div>

            {submitted && (
              <div className="flex items-start gap-2.5 rounded-xl bg-[#DCFCE7] p-4 text-sm font-medium text-[#15803D]">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                <div>
                  <p className="font-bold">Terima kasih! Data minat Anda berhasil dikirim.</p>
                  <p className="text-xs mt-0.5">
                    Data telah masuk ke Dashboard Admin PMB (tab <em>Leads / Minat</em>) untuk ditindaklanjuti tim kami.
                  </p>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-ink">
                  Nama Lengkap <span className="text-[#B91C1C]">*</span>
                </label>
                <input
                  required
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Nama sesuai KTP/Ijazah"
                  className="w-full rounded-lg border border-hairline px-3.5 py-2.5 text-sm focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-ink">
                  Nomor WhatsApp <span className="text-[#B91C1C]">*</span>
                </label>
                <input
                  required
                  type="text"
                  value={form.phoneWa}
                  onChange={(e) => setForm({ ...form, phoneWa: e.target.value })}
                  placeholder="0812..."
                  className="w-full rounded-lg border border-hairline px-3.5 py-2.5 text-sm focus:border-primary focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-ink">
                  Alamat Email <span className="text-muted font-normal">(opsional)</span>
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="email@contoh.com"
                  className="w-full rounded-lg border border-hairline px-3.5 py-2.5 text-sm focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-ink">
                  Tahun Kelulusan <span className="text-[#B91C1C]">*</span>
                </label>
                <input
                  required
                  type="text"
                  value={form.graduationYear}
                  onChange={(e) => setForm({ ...form, graduationYear: e.target.value })}
                  placeholder="Contoh: 2026"
                  className="w-full rounded-lg border border-hairline px-3.5 py-2.5 text-sm focus:border-primary focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-ink">
                  Asal Sekolah / Instansi <span className="text-[#B91C1C]">*</span>
                </label>
                <input
                  required
                  type="text"
                  value={form.originSchool}
                  onChange={(e) => setForm({ ...form, originSchool: e.target.value })}
                  placeholder="SMA / SMK / MA / Instansi"
                  className="w-full rounded-lg border border-hairline px-3.5 py-2.5 text-sm focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-ink">
                  Program Studi / Bidang Diminati
                </label>
                <select
                  value={form.programInterest}
                  onChange={(e) => setForm({ ...form, programInterest: e.target.value })}
                  className="w-full rounded-lg border border-hairline px-3.5 py-2.5 text-sm focus:border-primary focus:outline-none"
                >
                  <option value="S1 Akuntansi (Bisnis Digital & Kewirausahaan)">
                    S1 Akuntansi (Bisnis Digital &amp; Kewirausahaan)
                  </option>
                  <option value="S1 Akuntansi">S1 Akuntansi</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-ink">
                Tujuan / Pertanyaan yang Ingin Disampaikan <span className="text-[#B91C1C]">*</span>
              </label>
              <textarea
                required
                rows={4}
                value={form.purpose}
                onChange={(e) => setForm({ ...form, purpose: e.target.value })}
                placeholder="Contoh: Ingin mengetahui jadwal resmi pendaftaran, estimasi biaya kuliah, atau informasi beasiswa."
                className="w-full rounded-lg border border-hairline px-3.5 py-2.5 text-sm focus:border-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <p className="text-[11px] text-muted max-w-sm">
                Dengan mengirim formulir ini, data Anda hanya digunakan untuk keperluan tindak lanjut informasi PMB sesuai perlindungan data pribadi.
              </p>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-[#082854] px-6 py-3 text-sm font-bold text-white hover:bg-[#00488C]"
              >
                <Send className="h-4 w-4" /> Kirim Formulir Minat
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
