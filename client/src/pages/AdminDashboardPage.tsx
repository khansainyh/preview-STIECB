import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BookOpen,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Newspaper,
  Plus,
  Search,
  Settings,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StatusBadge } from '../components/StatusBadge';
import type { PmbApplication, PmbStatus, PostType } from '../types';

type AdminTab = 'overview' | 'leads' | 'pmb' | 'cms' | 'prodi' | 'settings';

export function AdminDashboardPage() {
  const {
    currentUser,
    logout,
    applications,
    leads,
    studyPrograms,
    posts,
    siteSettings,
    updateApplicationStatus,
    addPost,
    togglePostPublish,
    deletePost,
    toggleProgramPmb,
    updateSiteSettings,
  } = useApp();
  const navigate = useNavigate();

  const role = currentUser?.role;
  const canViewPmb = role === 'SUPER_ADMIN' || role === 'VERIFIER_ADMIN';
  const canViewCms = role === 'SUPER_ADMIN' || role === 'CONTENT_ADMIN';
  const isSuperAdmin = role === 'SUPER_ADMIN';

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [searchQ, setSearchQ] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [prodiFilter, setProdiFilter] = useState<string>('ALL');

  const [selectedApp, setSelectedApp] = useState<PmbApplication | null>(null);
  const [nextStatus, setNextStatus] = useState<PmbStatus>('VERIFIED');
  const [adminNote, setAdminNote] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  // CMS New Post modal state
  const [showNewPost, setShowNewPost] = useState(false);
  const [newPost, setNewPost] = useState({
    postType: 'NEWS' as PostType,
    title: '',
    excerpt: '',
    content: '',
  });

  if (!currentUser || currentUser.role === 'CAMABA') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-surface p-6 text-center">
        <h1 className="text-xl font-bold text-primary">Akses Panel Admin Diperlukan</h1>
        <p className="mt-2 text-sm text-muted">
          Silakan masuk menggunakan salah satu akun Admin (`SUPER_ADMIN`, `CONTENT_ADMIN`, atau `VERIFIER_ADMIN`).
        </p>
        <Link
          to="/pmb/auth"
          className="mt-4 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white"
        >
          Ke Halaman Login
        </Link>
      </div>
    );
  }

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const filteredApps = applications.filter((app) => {
    const matchQ =
      !searchQ.trim() ||
      app.applicantName.toLowerCase().includes(searchQ.toLowerCase()) ||
      (app.registrationNumber || '').toLowerCase().includes(searchQ.toLowerCase()) ||
      app.originSchool.toLowerCase().includes(searchQ.toLowerCase());
    const matchStatus = statusFilter === 'ALL' || app.status === statusFilter;
    const matchProdi =
      prodiFilter === 'ALL' || String(app.choice1ProgramId) === prodiFilter;
    return matchQ && matchStatus && matchProdi;
  });

  const handleExportCsv = () => {
    const headers = [
      'No Pendaftaran',
      'Nama Lengkap',
      'Email',
      'WhatsApp',
      'Asal Sekolah',
      'Prodi Pilihan 1',
      'Jalur',
      'Status',
    ];
    const rows = filteredApps.map((a) => {
      const p1 = studyPrograms.find((p) => p.id === a.choice1ProgramId)?.name || '-';
      return [
        a.registrationNumber || 'DRAFT',
        a.applicantName,
        a.applicantEmail,
        a.applicantWa,
        a.originSchool,
        p1,
        a.admissionTrack || '-',
        a.status,
      ];
    });
    const csv = [headers, ...rows]
      .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rekap-pmb-stiecb-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Berhasil export ${filteredApps.length} data camaba ke CSV.`);
  };

  const openDetail = (app: PmbApplication) => {
    setSelectedApp(app);
    setNextStatus(app.status);
    setAdminNote(app.adminNote || '');
  };

  const handleSaveVerification = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedApp) return;
    updateApplicationStatus(selectedApp.id, nextStatus, adminNote);
    showToast(`Status ${selectedApp.applicantName} diperbarui ke ${nextStatus} (simulasi email terkirim).`);
    setSelectedApp(null);
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    const slug = newPost.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    addPost({
      postType: newPost.postType,
      title: newPost.title,
      slug: `${slug}-${Date.now()}`,
      excerpt: newPost.excerpt,
      content: newPost.content,
      coverImageUrl:
        'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1000&q=80',
      isPublished: true,
    });
    setShowNewPost(false);
    setNewPost({ postType: 'NEWS', title: '', excerpt: '', content: '' });
    showToast('Konten baru berhasil dipublikasikan ke Portal Publik.');
  };

  const sidebarItems: { key: AdminTab; label: string; icon: typeof LayoutDashboard; visible: boolean }[] = [
    { key: 'overview', label: 'Dashboard Ringkas', icon: LayoutDashboard, visible: true },
    { key: 'leads', label: `Leads / Minat (${leads.length})`, icon: Users, visible: canViewPmb },
    { key: 'pmb', label: 'PMB / Pendaftar', icon: FileText, visible: canViewPmb },
    { key: 'cms', label: 'CMS Konten', icon: Newspaper, visible: canViewCms },
    { key: 'prodi', label: 'Program Studi', icon: BookOpen, visible: isSuperAdmin },
    { key: 'settings', label: 'Pengaturan Situs', icon: Settings, visible: isSuperAdmin },
  ];

  return (
    <div className="min-h-screen flex bg-surface">
      {/* Sidebar */}
      <aside className="hidden md:flex w-64 shrink-0 flex-col border-r border-hairline bg-white">
        <div className="flex items-center gap-3 border-b border-hairline px-5 py-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FAF7F0] border border-hairline p-1">
            <img src="/logo-mark.png" alt="Logo STIE Cendikia Bangsa" className="h-full w-full object-contain" />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-bold text-primary">Admin Panel</p>
            <p className="text-[11px] font-medium text-accent">{currentUser.role}</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {sidebarItems
            .filter((i) => i.visible)
            .map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setActiveTab(item.key)}
                className={`flex w-full items-center gap-2.5 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  activeTab === item.key
                    ? 'bg-primary text-white'
                    : 'text-muted hover:bg-surface hover:text-primary'
                }`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </button>
            ))}
        </nav>

        <div className="border-t border-hairline p-4 space-y-2">
          <Link
            to="/"
            className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-hairline px-3 py-2 text-xs font-semibold text-primary hover:bg-surface"
          >
            <ExternalLink className="h-3.5 w-3.5" /> Lihat Portal Publik
          </Link>
          <button
            type="button"
            onClick={() => {
              logout();
              navigate('/');
            }}
            className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-surface px-3 py-2 text-xs font-semibold text-muted hover:text-[#B91C1C]"
          >
            <LogOut className="h-3.5 w-3.5" /> Keluar
          </button>
        </div>
      </aside>

      {/* Main Panel */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="flex items-center justify-between border-b border-hairline bg-white px-6 py-4">
          <div>
            <h1 className="text-lg font-bold text-primary">
              {sidebarItems.find((i) => i.key === activeTab)?.label}
            </h1>
            <p className="text-xs text-muted">Masuk sebagai {currentUser.fullName}</p>
          </div>
          <div className="flex md:hidden gap-2">
            {sidebarItems
              .filter((i) => i.visible)
              .map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveTab(item.key)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
                    activeTab === item.key ? 'bg-primary text-white' : 'bg-surface text-muted'
                  }`}
                >
                  {item.label.split(' ')[0]}
                </button>
              ))}
          </div>
        </header>

        <main className="flex-1 p-6 space-y-6">
          {toast && (
            <div className="flex items-center gap-2 rounded-lg bg-[#DCFCE7] px-4 py-3 text-sm font-medium text-[#15803D]">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              {toast}
            </div>
          )}

          {/* OVERVIEW */}
          {activeTab === 'overview' && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-xl border border-hairline bg-white p-5">
                  <p className="text-xs text-muted">Total Pendaftar PMB</p>
                  <p className="mt-1 text-2xl font-bold text-primary">{applications.length}</p>
                </div>
                <div className="rounded-xl border border-hairline bg-white p-5">
                  <p className="text-xs text-muted">Menunggu Verifikasi</p>
                  <p className="mt-1 text-2xl font-bold text-[#B45309]">
                    {applications.filter((a) => a.status === 'PENDING_VERIFICATION').length}
                  </p>
                </div>
                <div className="rounded-xl border border-hairline bg-white p-5">
                  <p className="text-xs text-muted">Diterima</p>
                  <p className="mt-1 text-2xl font-bold text-[#15803D]">
                    {applications.filter((a) => a.status === 'ACCEPTED').length}
                  </p>
                </div>
                <div className="rounded-xl border border-hairline bg-white p-5">
                  <p className="text-xs text-muted">Konten CMS Terbit</p>
                  <p className="mt-1 text-2xl font-bold text-primary">
                    {posts.filter((p) => p.isPublished).length}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-hairline bg-white p-6">
                <h2 className="text-base font-bold text-primary">Hak Akses Role Anda ({currentUser.role})</h2>
                <p className="mt-1 text-sm text-muted">
                  {currentUser.role === 'SUPER_ADMIN' &&
                    'Anda memiliki akses penuh ke modul PMB, CMS Konten, Program Studi, dan Pengaturan Situs.'}
                  {currentUser.role === 'CONTENT_ADMIN' &&
                    'Anda dapat mengelola Berita, Pengumuman, dan Agenda di CMS Konten. Modul verifikasi PMB disembunyikan sesuai RBAC.'}
                  {currentUser.role === 'VERIFIER_ADMIN' &&
                    'Anda dapat memverifikasi berkas pendaftar PMB, mengubah status seleksi, memberi catatan revisi, dan export data CSV.'}
                </p>
              </div>
            </motion.div>
          )}

          {/* LEADS / MINAT PMB */}
          {activeTab === 'leads' && canViewPmb && (
            <div className="space-y-4">
              <div className="flex items-center justify-between rounded-xl border border-hairline bg-white p-4">
                <p className="text-xs text-muted">
                  Data calon mahasiswa yang mengisi Formulir Minat di halaman <strong>/admisi</strong>.
                </p>
                <span className="rounded-full bg-beige px-3 py-1 text-xs font-bold text-primary">
                  {leads.length} Total Minat
                </span>
              </div>
              <div className="overflow-x-auto rounded-xl border border-hairline bg-white">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-hairline bg-surface text-muted">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Nama Lengkap</th>
                      <th className="px-4 py-3 font-semibold">WhatsApp / Email</th>
                      <th className="px-4 py-3 font-semibold">Asal Sekolah</th>
                      <th className="px-4 py-3 font-semibold">Lulus</th>
                      <th className="px-4 py-3 font-semibold">Minat Prodi</th>
                      <th className="px-4 py-3 font-semibold">Pertanyaan / Tujuan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-hairline">
                    {leads.map((lead) => (
                      <tr key={lead.id} className="hover:bg-surface/40">
                        <td className="px-4 py-3 font-semibold text-primary">{lead.fullName}</td>
                        <td className="px-4 py-3">
                          <p className="font-medium text-ink">{lead.phoneWa}</p>
                          <p className="text-[11px] text-muted">{lead.email || '-'}</p>
                        </td>
                        <td className="px-4 py-3 text-ink">{lead.originSchool}</td>
                        <td className="px-4 py-3 text-muted">{lead.graduationYear}</td>
                        <td className="px-4 py-3 text-ink">{lead.programInterest}</td>
                        <td className="px-4 py-3 text-muted max-w-xs">{lead.purpose}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* PMB TABLE */}
          {activeTab === 'pmb' && canViewPmb && (
            <div className="space-y-4">
              <div className="flex flex-col justify-between gap-3 rounded-xl border border-hairline bg-white p-4 sm:flex-row sm:items-center">
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                    <input
                      type="text"
                      value={searchQ}
                      onChange={(e) => setSearchQ(e.target.value)}
                      placeholder="Cari nama / no. daftar..."
                      className="rounded-lg border border-hairline py-2 pl-9 pr-3 text-xs focus:border-primary focus:outline-none"
                    />
                  </div>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="rounded-lg border border-hairline px-3 py-2 text-xs focus:border-primary focus:outline-none"
                  >
                    <option value="ALL">Semua Status</option>
                    <option value="DRAFT">Draft</option>
                    <option value="PENDING_VERIFICATION">Menunggu Verifikasi</option>
                    <option value="NEEDS_REVISION">Perlu Perbaikan</option>
                    <option value="VERIFIED">Terverifikasi</option>
                    <option value="ACCEPTED">Diterima</option>
                    <option value="REJECTED">Belum Diterima</option>
                  </select>
                  <select
                    value={prodiFilter}
                    onChange={(e) => setProdiFilter(e.target.value)}
                    className="rounded-lg border border-hairline px-3 py-2 text-xs focus:border-primary focus:outline-none"
                  >
                    <option value="ALL">Semua Prodi</option>
                    {studyPrograms.map((p) => (
                      <option key={p.id} value={String(p.id)}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-white hover:bg-primary-hover"
                >
                  <Download className="h-3.5 w-3.5" /> Export CSV ({filteredApps.length})
                </button>
              </div>

              <div className="overflow-x-auto rounded-xl border border-hairline bg-white">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-hairline bg-surface text-muted">
                    <tr>
                      <th className="px-4 py-3 font-semibold">No. Daftar</th>
                      <th className="px-4 py-3 font-semibold">Nama Camaba</th>
                      <th className="px-4 py-3 font-semibold">Pilihan Prodi 1</th>
                      <th className="px-4 py-3 font-semibold">Jalur</th>
                      <th className="px-4 py-3 font-semibold">Berkas</th>
                      <th className="px-4 py-3 font-semibold">Status</th>
                      <th className="px-4 py-3 font-semibold text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-hairline">
                    {filteredApps.map((app) => {
                      const p1 = studyPrograms.find((p) => p.id === app.choice1ProgramId);
                      return (
                        <tr key={app.id} className="hover:bg-surface/40">
                          <td className="px-4 py-3 font-semibold text-primary">
                            {app.registrationNumber || 'DRAFT'}
                          </td>
                          <td className="px-4 py-3">
                            <p className="font-semibold text-ink">{app.applicantName}</p>
                            <p className="text-[11px] text-muted">{app.originSchool || '-'}</p>
                          </td>
                          <td className="px-4 py-3 text-ink">{p1?.name || '-'}</td>
                          <td className="px-4 py-3 text-muted">{app.admissionTrack || '-'}</td>
                          <td className="px-4 py-3 text-muted">{app.documents.length} file</td>
                          <td className="px-4 py-3">
                            <StatusBadge status={app.status} />
                          </td>
                          <td className="px-4 py-3 text-right">
                            <button
                              type="button"
                              onClick={() => openDetail(app)}
                              className="rounded-md border border-hairline px-3 py-1.5 font-semibold text-primary hover:bg-primary hover:text-white transition-colors"
                            >
                              Periksa & Verifikasi
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* CMS CONTENT */}
          {activeTab === 'cms' && canViewCms && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted">
                  Kelola Berita, Pengumuman, dan Agenda yang tampil di Portal Publik.
                </p>
                <button
                  type="button"
                  onClick={() => setShowNewPost(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-white hover:bg-primary-hover"
                >
                  <Plus className="h-4 w-4" /> Buat Konten Baru
                </button>
              </div>

              <div className="space-y-3">
                {posts.map((post) => (
                  <div
                    key={post.id}
                    className="flex flex-col justify-between gap-4 rounded-xl border border-hairline bg-white p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-[11px]">
                        <span className="rounded bg-surface px-2 py-0.5 font-bold text-primary">
                          {post.postType}
                        </span>
                        <span
                          className={`rounded px-2 py-0.5 font-semibold ${
                            post.isPublished
                              ? 'bg-[#DCFCE7] text-[#15803D]'
                              : 'bg-[#F1F5F9] text-[#64748B]'
                          }`}
                        >
                          {post.isPublished ? 'Published' : 'Draft'}
                        </span>
                      </div>
                      <h3 className="mt-1 text-sm font-bold text-primary">{post.title}</h3>
                      <p className="text-xs text-muted line-clamp-1">{post.excerpt}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => togglePostPublish(post.id)}
                        className="rounded-lg border border-hairline px-3 py-1.5 text-xs font-semibold text-primary hover:bg-surface"
                      >
                        {post.isPublished ? 'Unpublish' : 'Publish'}
                      </button>
                      <button
                        type="button"
                        onClick={() => deletePost(post.id)}
                        className="rounded-lg border border-hairline p-1.5 text-muted hover:text-[#B91C1C]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PRODI MANAGEMENT */}
          {activeTab === 'prodi' && isSuperAdmin && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {studyPrograms.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between rounded-xl border border-hairline bg-white p-5"
                >
                  <div>
                    <span className="text-xs font-bold text-accent">
                      {p.degreeLevel} • {p.code}
                    </span>
                    <h3 className="text-base font-bold text-primary">{p.name}</h3>
                    <p className="text-xs text-muted">{p.accreditation}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleProgramPmb(p.id)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold ${
                      p.isOpenPmb
                        ? 'bg-[#DCFCE7] text-[#15803D]'
                        : 'bg-[#F1F5F9] text-[#64748B]'
                    }`}
                  >
                    {p.isOpenPmb ? 'PMB Dibuka' : 'PMB Ditutup'}
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* SITE SETTINGS */}
          {activeTab === 'settings' && isSuperAdmin && (
            <div className="max-w-2xl rounded-xl border border-hairline bg-white p-6 space-y-4">
              <h2 className="text-base font-bold text-primary">Pengaturan Umum Portal</h2>
              <div>
                <label className="mb-1 block text-xs font-semibold text-ink">Nama Kampus</label>
                <input
                  type="text"
                  value={siteSettings.siteName}
                  onChange={(e) => updateSiteSettings({ siteName: e.target.value })}
                  className="w-full rounded-lg border border-hairline px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-ink">Tagline</label>
                <input
                  type="text"
                  value={siteSettings.tagline}
                  onChange={(e) => updateSiteSettings({ tagline: e.target.value })}
                  className="w-full rounded-lg border border-hairline px-3 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-ink">Email Admisi</label>
                  <input
                    type="text"
                    value={siteSettings.email}
                    onChange={(e) => updateSiteSettings({ email: e.target.value })}
                    className="w-full rounded-lg border border-hairline px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-ink">WhatsApp Admisi</label>
                  <input
                    type="text"
                    value={siteSettings.phoneWa}
                    onChange={(e) => updateSiteSettings({ phoneWa: e.target.value })}
                    className="w-full rounded-lg border border-hairline px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <p className="text-xs text-muted">
                Perubahan otomatis tersimpan ke state preview dan langsung terlihat di Portal Publik.
              </p>
            </div>
          )}
        </main>
      </div>

      {/* SPLIT VIEW MODAL: VERIFIKASI PENDAFTAR */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-hairline px-6 py-4">
              <div>
                <h2 className="text-base font-bold text-primary">
                  Detail & Verifikasi: {selectedApp.applicantName}
                </h2>
                <p className="text-xs text-muted">
                  {selectedApp.registrationNumber || 'Belum ada nomor pendaftaran'} • {selectedApp.applicantEmail}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedApp(null)}
                className="rounded-lg p-1.5 text-muted hover:bg-surface"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-12">
              {/* Left: Biodata & Status Form */}
              <div className="lg:col-span-6 space-y-5">
                <div className="rounded-xl bg-surface p-4 text-xs space-y-2">
                  <p><strong>NIK:</strong> {selectedApp.nik || '-'}</p>
                  <p><strong>TTL:</strong> {selectedApp.birthPlace}, {selectedApp.birthDate}</p>
                  <p><strong>Asal Sekolah:</strong> {selectedApp.originSchool} ({selectedApp.graduationYear})</p>
                  <p><strong>Orang Tua:</strong> {selectedApp.parentName} ({selectedApp.parentPhone})</p>
                  <p><strong>Alamat:</strong> {selectedApp.address}, {selectedApp.city}</p>
                </div>

                <form onSubmit={handleSaveVerification} className="space-y-4 rounded-xl border border-hairline p-4">
                  <h3 className="text-sm font-bold text-primary">Ubah Status Verifikasi / Seleksi</h3>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-ink">Status Baru</label>
                    <select
                      value={nextStatus}
                      onChange={(e) => setNextStatus(e.target.value as PmbStatus)}
                      className="w-full rounded-lg border border-hairline px-3 py-2 text-sm"
                    >
                      <option value="PENDING_VERIFICATION">Menunggu Verifikasi</option>
                      <option value="NEEDS_REVISION">Perlu Perbaikan</option>
                      <option value="VERIFIED">Terverifikasi</option>
                      <option value="ACCEPTED">Diterima</option>
                      <option value="REJECTED">Belum Diterima</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-ink">Catatan untuk Camaba</label>
                    <textarea
                      rows={3}
                      value={adminNote}
                      onChange={(e) => setAdminNote(e.target.value)}
                      placeholder="Tuliskan catatan revisi atau ucapan selamat..."
                      className="w-full rounded-lg border border-hairline px-3 py-2 text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-hover"
                  >
                    Simpan Status & Kirim Notifikasi
                  </button>
                </form>
              </div>

              {/* Right: Document Preview */}
              <div className="lg:col-span-6 space-y-3">
                <h3 className="text-sm font-bold text-primary">
                  Berkas Terunggah ({selectedApp.documents.length})
                </h3>
                {selectedApp.documents.length === 0 ? (
                  <p className="rounded-xl border border-dashed border-hairline p-6 text-center text-xs text-muted">
                    Belum ada berkas yang diunggah.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {selectedApp.documents.map((doc) => (
                      <div key={doc.id} className="rounded-xl border border-hairline p-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <FileText className="h-4 w-4 text-accent" />
                            <span className="text-xs font-bold text-primary">{doc.label}</span>
                          </div>
                          <span className="rounded bg-surface px-2 py-0.5 text-[11px] font-semibold text-muted">
                            {doc.verificationStatus}
                          </span>
                        </div>
                        <p className="text-xs text-muted">
                          {doc.fileName} • {(doc.fileSize / 1024).toFixed(0)} KB
                        </p>
                        {doc.previewUrl && (
                          <img
                            src={doc.previewUrl}
                            alt={doc.label}
                            className="h-32 w-full rounded-lg object-cover border border-hairline"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL NEW CMS POST */}
      {showNewPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form
            onSubmit={handleCreatePost}
            className="w-full max-w-lg rounded-2xl bg-white p-6 space-y-4 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-primary">Tambah Konten CMS</h2>
              <button type="button" onClick={() => setShowNewPost(false)}>
                <X className="h-5 w-5 text-muted" />
              </button>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-ink">Tipe Konten</label>
              <select
                value={newPost.postType}
                onChange={(e) => setNewPost({ ...newPost, postType: e.target.value as PostType })}
                className="w-full rounded-lg border border-hairline px-3 py-2 text-sm"
              >
                <option value="NEWS">Berita</option>
                <option value="ANNOUNCEMENT">Pengumuman</option>
                <option value="EVENT">Agenda</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-ink">Judul</label>
              <input
                required
                type="text"
                value={newPost.title}
                onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                className="w-full rounded-lg border border-hairline px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-ink">Ringkasan (Excerpt)</label>
              <input
                required
                type="text"
                value={newPost.excerpt}
                onChange={(e) => setNewPost({ ...newPost, excerpt: e.target.value })}
                className="w-full rounded-lg border border-hairline px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-ink">Isi Konten</label>
              <textarea
                required
                rows={4}
                value={newPost.content}
                onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                className="w-full rounded-lg border border-hairline px-3 py-2 text-sm"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-hover"
            >
              Publikasikan Sekarang
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
