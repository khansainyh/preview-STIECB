import { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import {
  ChevronDown,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Phone,
  UserCheck,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export function PublicLayout() {
  const { currentUser, siteSettings, studyPrograms } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  const closeAll = () => {
    setMobileOpen(false);
    setOpenDropdown(null);
  };

  const dashboardPath =
    currentUser?.role === 'CAMABA' ? '/pmb/dashboard' : currentUser ? '/admin' : '/pmb/auth';

  return (
    <div className="min-h-screen flex flex-col bg-white text-ink">
      {/* Subtle Gold Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-50 h-[2.5px] origin-left bg-[#C89B3C] no-print"
      />
      {/* Sticky Navbar (Deep Academic Navy, taller 84px) */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0F2A4A] text-white shadow-sm no-print">
        <div className="mx-auto flex h-[84px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link to="/" onClick={closeAll} className="flex items-center gap-3.5 group">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 border border-white/15 text-white transition-transform group-hover:scale-105">
              <GraduationCap className="h-6 w-6 text-[#C89B3C]" />
            </div>
            <div className="leading-tight">
              <span className="block text-base sm:text-lg font-bold tracking-tight text-white">
                STIE Cendikia Bangsa
              </span>
              <span className="block text-[11px] font-medium text-white/70">
                Sekolah Tinggi Ilmu Ekonomi
              </span>
            </div>
          </Link>

          {/* Desktop Navigation (6 main menus) */}
          <nav className="hidden lg:flex items-center gap-1.5 text-sm font-medium text-white/85">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `px-3.5 py-2.5 rounded-lg transition-colors ${
                  isActive
                    ? 'text-white font-semibold bg-white/12'
                    : 'hover:text-white hover:bg-white/8'
                }`
              }
            >
              Beranda
            </NavLink>

            {/* Profil Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('profil')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                className={`flex items-center gap-1 px-3.5 py-2.5 rounded-lg transition-colors ${
                  location.pathname.startsWith('/profil')
                    ? 'text-white font-semibold bg-white/12'
                    : 'hover:text-white hover:bg-white/8'
                }`}
              >
                Profil <ChevronDown className="h-3.5 w-3.5 opacity-80" />
              </button>
              <AnimatePresence>
                {openDropdown === 'profil' && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 top-full pt-1.5 w-60"
                  >
                    <div className="rounded-xl border border-hairline bg-white p-1.5 text-ink shadow-xl">
                      <Link
                        to="/profil/tentang"
                        onClick={closeAll}
                        className="block rounded-lg px-3.5 py-2.5 text-sm hover:bg-surface hover:text-primary"
                      >
                        Tentang &amp; Visi Misi
                      </Link>
                      <Link
                        to="/profil/dosen"
                        onClick={closeAll}
                        className="block rounded-lg px-3.5 py-2.5 text-sm hover:bg-surface hover:text-primary"
                      >
                        Dosen &amp; Tenaga Ahli
                      </Link>
                      <Link
                        to="/profil/akreditasi"
                        onClick={closeAll}
                        className="block rounded-lg px-3.5 py-2.5 text-sm hover:bg-surface hover:text-primary"
                      >
                        Akreditasi Institusi
                      </Link>
                      <Link
                        to="/profil/kemahasiswaan"
                        onClick={closeAll}
                        className="block rounded-lg px-3.5 py-2.5 text-sm hover:bg-surface hover:text-primary"
                      >
                        Kemahasiswaan &amp; Alumni
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Akademik Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('akademik')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                to="/akademik"
                onClick={closeAll}
                className={`flex items-center gap-1 px-3.5 py-2.5 rounded-lg transition-colors ${
                  location.pathname.startsWith('/akademik')
                    ? 'text-white font-semibold bg-white/12'
                    : 'hover:text-white hover:bg-white/8'
                }`}
              >
                Akademik <ChevronDown className="h-3.5 w-3.5 opacity-80" />
              </Link>
              <AnimatePresence>
                {openDropdown === 'akademik' && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 top-full pt-1.5 w-64"
                  >
                    <div className="rounded-xl border border-hairline bg-white p-1.5 text-ink shadow-xl">
                      <Link
                        to="/akademik"
                        onClick={closeAll}
                        className="block rounded-lg px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-primary hover:bg-surface"
                      >
                        Semua Program Studi
                      </Link>
                      <div className="my-1 border-t border-hairline" />
                      {studyPrograms.map((p) => (
                        <Link
                          key={p.id}
                          to={`/akademik/${p.slug}`}
                          onClick={closeAll}
                          className="block rounded-lg px-3.5 py-2 text-sm hover:bg-surface hover:text-primary"
                        >
                          {p.name}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Admisi Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('admisi')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                className={`flex items-center gap-1 px-3.5 py-2.5 rounded-lg transition-colors ${
                  location.pathname.startsWith('/admisi')
                    ? 'text-white font-semibold bg-white/12'
                    : 'hover:text-white hover:bg-white/8'
                }`}
              >
                Admisi <ChevronDown className="h-3.5 w-3.5 opacity-80" />
              </button>
              <AnimatePresence>
                {openDropdown === 'admisi' && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 top-full pt-1.5 w-60"
                  >
                    <div className="rounded-xl border border-hairline bg-white p-1.5 text-ink shadow-xl">
                      <Link
                        to="/admisi"
                        onClick={closeAll}
                        className="block rounded-lg px-3.5 py-2.5 text-sm hover:bg-surface hover:text-primary"
                      >
                        Jalur &amp; Syarat Masuk
                      </Link>
                      <Link
                        to="/informasi/unduhan"
                        onClick={closeAll}
                        className="block rounded-lg px-3.5 py-2.5 text-sm hover:bg-surface hover:text-primary"
                      >
                        Brosur &amp; Panduan PMB
                      </Link>
                      <Link
                        to="/pmb/auth"
                        onClick={closeAll}
                        className="block rounded-lg px-3.5 py-2.5 text-sm font-semibold text-primary hover:bg-surface"
                      >
                        Pendaftaran Online (PMB)
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Informasi Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('informasi')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                className={`flex items-center gap-1 px-3.5 py-2.5 rounded-lg transition-colors ${
                  location.pathname.startsWith('/informasi')
                    ? 'text-white font-semibold bg-white/12'
                    : 'hover:text-white hover:bg-white/8'
                }`}
              >
                Informasi <ChevronDown className="h-3.5 w-3.5 opacity-80" />
              </button>
              <AnimatePresence>
                {openDropdown === 'informasi' && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 top-full pt-1.5 w-56"
                  >
                    <div className="rounded-xl border border-hairline bg-white p-1.5 text-ink shadow-xl">
                      <Link
                        to="/informasi/berita"
                        onClick={closeAll}
                        className="block rounded-lg px-3.5 py-2.5 text-sm hover:bg-surface hover:text-primary"
                      >
                        Berita Kampus
                      </Link>
                      <Link
                        to="/informasi/pengumuman"
                        onClick={closeAll}
                        className="block rounded-lg px-3.5 py-2.5 text-sm hover:bg-surface hover:text-primary"
                      >
                        Pengumuman
                      </Link>
                      <Link
                        to="/informasi/agenda"
                        onClick={closeAll}
                        className="block rounded-lg px-3.5 py-2.5 text-sm hover:bg-surface hover:text-primary"
                      >
                        Agenda Kegiatan
                      </Link>
                      <Link
                        to="/informasi/galeri"
                        onClick={closeAll}
                        className="block rounded-lg px-3.5 py-2.5 text-sm hover:bg-surface hover:text-primary"
                      >
                        Galeri Kampus
                      </Link>
                      <Link
                        to="/informasi/unduhan"
                        onClick={closeAll}
                        className="block rounded-lg px-3.5 py-2.5 text-sm hover:bg-surface hover:text-primary"
                      >
                        Pusat Unduhan
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink
              to="/kontak"
              className={({ isActive }) =>
                `px-3.5 py-2.5 rounded-lg transition-colors ${
                  isActive
                    ? 'text-white font-semibold bg-white/12'
                    : 'hover:text-white hover:bg-white/8'
                }`
              }
            >
              Kontak
            </NavLink>
          </nav>

          {/* CTA Button + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              to={dashboardPath}
              className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#C89B3C] px-5 py-2.5 text-sm font-bold text-[#0F2A4A] shadow-sm transition-all hover:brightness-105"
            >
              {currentUser ? (
                <>
                  <UserCheck className="h-4 w-4" />
                  <span>{currentUser.role === 'CAMABA' ? 'Dashboard Saya' : 'Panel Admin'}</span>
                </>
              ) : (
                <span>Daftar Sekarang</span>
              )}
            </Link>

            <button
              type="button"
              aria-label="Toggle Menu"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden rounded-lg border border-white/20 p-2 text-white hover:bg-white/10"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-white/10 bg-[#0B2038] overflow-hidden"
            >
              <div className="space-y-1 px-4 py-4 text-sm font-medium text-white/90">
                <Link to="/" onClick={closeAll} className="block rounded-lg px-3 py-2.5 hover:bg-white/10">
                  Beranda
                </Link>
                <div className="px-3 pt-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-[#C89B3C]">
                  Profil
                </div>
                <Link to="/profil/tentang" onClick={closeAll} className="block rounded-lg px-3 py-2 hover:bg-white/10">
                  Tentang &amp; Visi Misi
                </Link>
                <Link to="/profil/dosen" onClick={closeAll} className="block rounded-lg px-3 py-2 hover:bg-white/10">
                  Dosen &amp; Tenaga Ahli
                </Link>
                <Link to="/profil/akreditasi" onClick={closeAll} className="block rounded-lg px-3 py-2 hover:bg-white/10">
                  Akreditasi Institusi
                </Link>
                <Link to="/profil/kemahasiswaan" onClick={closeAll} className="block rounded-lg px-3 py-2 hover:bg-white/10">
                  Kemahasiswaan &amp; Alumni
                </Link>

                <div className="px-3 pt-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-[#C89B3C]">
                  Akademik &amp; Admisi
                </div>
                <Link to="/akademik" onClick={closeAll} className="block rounded-lg px-3 py-2 hover:bg-white/10">
                  Semua Program Studi
                </Link>
                <Link to="/admisi" onClick={closeAll} className="block rounded-lg px-3 py-2 hover:bg-white/10">
                  Jalur &amp; Syarat Masuk
                </Link>

                <div className="px-3 pt-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-[#C89B3C]">
                  Informasi
                </div>
                <Link to="/informasi/berita" onClick={closeAll} className="block rounded-lg px-3 py-2 hover:bg-white/10">
                  Berita Kampus
                </Link>
                <Link to="/informasi/pengumuman" onClick={closeAll} className="block rounded-lg px-3 py-2 hover:bg-white/10">
                  Pengumuman
                </Link>
                <Link to="/informasi/agenda" onClick={closeAll} className="block rounded-lg px-3 py-2 hover:bg-white/10">
                  Agenda
                </Link>
                <Link to="/informasi/galeri" onClick={closeAll} className="block rounded-lg px-3 py-2 hover:bg-white/10">
                  Galeri
                </Link>
                <Link to="/informasi/unduhan" onClick={closeAll} className="block rounded-lg px-3 py-2 hover:bg-white/10">
                  Pusat Unduhan
                </Link>
                <Link to="/kontak" onClick={closeAll} className="block rounded-lg px-3 py-2 hover:bg-white/10">
                  Kontak
                </Link>
                <div className="pt-3">
                  <Link
                    to={dashboardPath}
                    onClick={closeAll}
                    className="block w-full rounded-lg bg-[#C89B3C] px-4 py-2.5 text-center font-bold text-[#0F2A4A]"
                  >
                    {currentUser ? 'Buka Dashboard' : 'Daftar Sekarang'}
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content with Subtle Route Fade */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-hairline bg-[#0F2A4A] text-white no-print">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
            <div className="md:col-span-2 space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10">
                  <GraduationCap className="h-5 w-5 text-[#C89B3C]" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">{siteSettings.siteName}</h3>
                  <p className="text-xs text-white/70">Terakreditasi &amp; Berorientasi Industri</p>
                </div>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-white/80">
                {siteSettings.tagline}. Portal resmi informasi akademik, berita kampus, dan sistem Penerimaan Mahasiswa Baru (PMB) terstruktur.
              </p>
            </div>

            <div>
              <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#C89B3C]">
                Navigasi Cepat
              </h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li><Link to="/profil/tentang" className="hover:text-white">Tentang Kampus</Link></li>
                <li><Link to="/akademik" className="hover:text-white">Program Studi</Link></li>
                <li><Link to="/admisi" className="hover:text-white">Informasi Admisi</Link></li>
                <li><Link to="/informasi/unduhan" className="hover:text-white">Unduh Brosur PMB</Link></li>
                <li><Link to="/pmb/auth" className="hover:text-white">Daftar Sekarang</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#C89B3C]">
                Kontak Resmi
              </h4>
              <ul className="space-y-2.5 text-sm text-white/80">
                <li className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-[#C89B3C]" />
                  <span>{siteSettings.address}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-[#C89B3C]" />
                  <span>{siteSettings.phoneWa} (WhatsApp Admisi)</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-[#C89B3C]" />
                  <span>{siteSettings.email}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/60 sm:flex-row">
            <p>© {new Date().getFullYear()} {siteSettings.siteName}. Seluruh hak cipta dilindungi.</p>
            <p>Preview Mode — Data Simulasi untuk Presentasi Klien</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
