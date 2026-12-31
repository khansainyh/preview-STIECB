import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, GraduationCap, KeyRound, ShieldCheck, UserPlus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { demoUsers } from '../data/mockData';

export function PmbAuthPage() {
  const { loginAsDemo, registerCamaba } = useApp();
  const navigate = useNavigate();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [error, setError] = useState<string | null>(null);

  const [loginEmail, setLoginEmail] = useState('nadia.camaba@example.com');
  const [loginPass, setLoginPass] = useState('demo1234');

  const [regForm, setRegForm] = useState({
    fullName: '',
    email: '',
    phoneWa: '',
    password: '',
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const res = loginAsDemo(loginEmail);
    if (!res.ok || !res.user) {
      setError(res.error || 'Gagal masuk');
      return;
    }
    navigate(res.user.role === 'CAMABA' ? '/pmb/dashboard' : '/admin');
  };

  const handleQuickLogin = (email: string) => {
    setError(null);
    const res = loginAsDemo(email);
    if (res.ok && res.user) {
      navigate(res.user.role === 'CAMABA' ? '/pmb/dashboard' : '/admin');
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const res = registerCamaba({
      fullName: regForm.fullName,
      email: regForm.email,
      phoneWa: regForm.phoneWa,
    });
    if (!res.ok) {
      setError(res.error || 'Gagal mendaftar');
      return;
    }
    navigate('/pmb/dashboard');
  };

  return (
    <div className="min-h-screen bg-surface px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" /> Kembali ke Portal Utama
        </Link>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Auth Card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="lg:col-span-7 rounded-2xl border border-hairline bg-white p-6 sm:p-8 shadow-xs"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white">
                <GraduationCap className="h-5 w-5 text-accent" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-primary">Portal PMB Online</h1>
                <p className="text-xs text-muted">STIE Cendikia Bangsa • Tahun Akademik 2027/2028</p>
              </div>
            </div>

            <div className="mb-6 grid grid-cols-2 rounded-lg bg-surface p-1">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setError(null);
                }}
                className={`rounded-md py-2 text-sm font-semibold transition-colors ${
                  mode === 'login' ? 'bg-white text-primary shadow-xs' : 'text-muted hover:text-primary'
                }`}
              >
                Masuk Akun
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('register');
                  setError(null);
                }}
                className={`rounded-md py-2 text-sm font-semibold transition-colors ${
                  mode === 'register' ? 'bg-white text-primary shadow-xs' : 'text-muted hover:text-primary'
                }`}
              >
                Daftar Akun Baru
              </button>
            </div>

            {error && (
              <div className="mb-4 rounded-lg bg-[#FEE2E2] px-4 py-3 text-xs font-medium text-[#B91C1C]">
                {error}
              </div>
            )}

            {mode === 'login' ? (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-ink">Email</label>
                  <input
                    required
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="w-full rounded-lg border border-hairline px-3.5 py-2.5 text-sm focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-ink">Password</label>
                  <input
                    required
                    type="password"
                    value={loginPass}
                    onChange={(e) => setLoginPass(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-lg border border-hairline px-3.5 py-2.5 text-sm focus:border-primary focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-hover"
                >
                  <KeyRound className="h-4 w-4" /> Masuk ke Dashboard
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegister} className="space-y-4">
                <p className="rounded-lg bg-surface p-3 text-xs text-muted">
                  Cukup isi data dasar untuk membuat akun. Pengisian biodata, pilihan prodi, dan unggah berkas dapat dicicil di dalam dashboard.
                </p>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-ink">Nama Lengkap (sesuai Ijazah/KTP)</label>
                  <input
                    required
                    type="text"
                    value={regForm.fullName}
                    onChange={(e) => setRegForm({ ...regForm, fullName: e.target.value })}
                    placeholder="Contoh: Budi Santoso"
                    className="w-full rounded-lg border border-hairline px-3.5 py-2.5 text-sm focus:border-primary focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-ink">Email Aktif</label>
                    <input
                      required
                      type="email"
                      value={regForm.email}
                      onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
                      placeholder="budi@email.com"
                      className="w-full rounded-lg border border-hairline px-3.5 py-2.5 text-sm focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-ink">Nomor WhatsApp</label>
                    <input
                      required
                      type="text"
                      value={regForm.phoneWa}
                      onChange={(e) => setRegForm({ ...regForm, phoneWa: e.target.value })}
                      placeholder="0812..."
                      className="w-full rounded-lg border border-hairline px-3.5 py-2.5 text-sm focus:border-primary focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-ink">Buat Password</label>
                  <input
                    required
                    type="password"
                    value={regForm.password}
                    onChange={(e) => setRegForm({ ...regForm, password: e.target.value })}
                    placeholder="Minimal 6 karakter"
                    className="w-full rounded-lg border border-hairline px-3.5 py-2.5 text-sm focus:border-primary focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-hover"
                >
                  <UserPlus className="h-4 w-4" /> Daftar & Masuk Dashboard
                </button>
              </form>
            )}
          </motion.div>

          {/* Right: Quick Demo Accounts for Client Preview */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: 0.08, ease: 'easeOut' }}
            className="lg:col-span-5 rounded-2xl border border-hairline bg-white p-6 sm:p-8 space-y-4"
          >
            <div className="flex items-center gap-2 text-primary">
              <ShieldCheck className="h-5 w-5 text-accent" />
              <h2 className="text-base font-bold">Akses Cepat Preview (Mock Data)</h2>
            </div>
            <p className="text-xs leading-relaxed text-muted">
              Untuk keperluan demo ke klien, klik salah satu peran di bawah ini untuk langsung masuk tanpa mengetik ulang kredensial:
            </p>

            <div className="space-y-2.5">
              {demoUsers.map((u) => (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => handleQuickLogin(u.email)}
                  className="w-full rounded-xl border border-hairline bg-surface/60 p-3.5 text-left transition-colors hover:border-primary hover:bg-surface"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-primary">{u.fullName}</span>
                    <span className="rounded bg-primary/10 px-2 py-0.5 text-[11px] font-bold text-primary">
                      {u.role}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-muted">{u.email}</p>
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
