import { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import {
  ChevronDown,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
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

  const waHref = `https://wa.me/${siteSettings.phoneWa.replace(/[^0-9]/g, '').replace(/^0/, '62')}?text=${encodeURIComponent(
    'Halo Admin STIE Cendikia Bangsa, saya ingin berkonsultasi mengenai informasi Program Studi S1 Akuntansi dan PMB.'
  )}`;

  return (
    <div className="min-h-screen flex flex-col bg-white text-ink">
      {/* Scroll Progress Bar (Logo Yellow #FCB418) */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-[#FCB418] no-print"
      />

      {/* Sticky Header (Clean White with subtle beige hairline border, matching official logo colors) */}
      <header className="sticky top-0 z-40 border-b border-hairline bg-white/95 backdrop-blur-md text-[#082854] shadow-xs no-print">
        <div className="mx-auto flex h-[86px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo icon directly on white + matching geometric wordmark */}
          <Link to="/" onClick={closeAll} className="flex items-center gap-3 group shrink-0">
            <img
              src="/logo-mark.png"
              alt="Logo STIE Cendikia Bangsa"
              className="h-12 w-12 object-contain transition-transform group-hover:scale-105"
            />
            <div className="font-logo leading-none text-[#082854] flex flex-col">
              <span className="block text-[9.5px] sm:text-[10.5px] font-medium tracking-[0.02em] uppercase">
                SEKOLAH TINGGI ILMU EKONOMI
              </span>
              <span className="mt-1 block text-[14.5px] sm:text-[16px] font-bold tracking-[0.068em] uppercase">
                CENDIKIA BANGSA
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1 text-sm font-medium text-[#334155]">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `px-3 py-2.5 rounded-lg transition-colors ${
                  isActive
                    ? 'text-[#082854] font-semibold bg-beige'
                    : 'hover:text-[#082854] hover:bg-beige-soft'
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
                className={`flex items-center gap-1 px-3 py-2.5 rounded-lg transition-colors ${
                  location.pathname.startsWith('/profil')
                    ? 'text-[#082854] font-semibold bg-beige'
                    : 'hover:text-[#082854] hover:bg-beige-soft'
                }`}
              >
                Profil <ChevronDown className="h-3.5 w-3.5 opacity-70" />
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
                        Sejarah, Visi Misi &amp; Nilai
                      </Link>
                      <Link
                        to="/profil/pimpinan"
                        onClick={closeAll}
                        className="block rounded-lg px-3.5 py-2.5 text-sm hover:bg-surface hover:text-primary"
                      >
                        Struktur &amp; Pimpinan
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
                className={`flex items-center gap-1 px-3 py-2.5 rounded-lg transition-colors ${
                  location.pathname.startsWith('/akademik')
                    ? 'text-[#082854] font-semibold bg-beige'
                    : 'hover:text-[#082854] hover:bg-beige-soft'
                }`}
              >
                Akademik <ChevronDown className="h-3.5 w-3.5 opacity-70" />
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
                        Ringkasan Akademik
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

            {/* Fasilitas & Mitra Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('ekosistem')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                className={`flex items-center gap-1 px-3 py-2.5 rounded-lg transition-colors ${
                  location.pathname.startsWith('/fasilitas') ||
                  location.pathname.startsWith('/kemitraan')
                    ? 'text-[#082854] font-semibold bg-beige'
                    : 'hover:text-[#082854] hover:bg-beige-soft'
                }`}
              >
                Kampus &amp; Mitra <ChevronDown className="h-3.5 w-3.5 opacity-70" />
              </button>
              <AnimatePresence>
                {openDropdown === 'ekosistem' && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 top-full pt-1.5 w-60"
                  >
                    <div className="rounded-xl border border-hairline bg-white p-1.5 text-ink shadow-xl">
                      <Link
                        to="/fasilitas"
                        onClick={closeAll}
                        className="block rounded-lg px-3.5 py-2.5 text-sm hover:bg-surface hover:text-primary"
                      >
                        Fasilitas Kampus
                      </Link>
                      <Link
                        to="/kemitraan"
                        onClick={closeAll}
                        className="block rounded-lg px-3.5 py-2.5 text-sm hover:bg-surface hover:text-primary"
                      >
                        Kerja Sama &amp; Kemitraan
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Admisi / PMB Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('admisi')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                className={`flex items-center gap-1 px-3 py-2.5 rounded-lg transition-colors ${
                  location.pathname.startsWith('/admisi')
                    ? 'text-[#082854] font-semibold bg-beige'
                    : 'hover:text-[#082854] hover:bg-beige-soft'
                }`}
              >
                PMB <ChevronDown className="h-3.5 w-3.5 opacity-70" />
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
                        Informasi PMB &amp; Form Minat
                      </Link>
                      <Link
                        to="/informasi/unduhan"
                        onClick={closeAll}
                        className="block rounded-lg px-3.5 py-2.5 text-sm hover:bg-surface hover:text-primary"
                      >
                        Brosur &amp; Panduan PDF
                      </Link>
                      <Link
                        to="/pmb/auth"
                        onClick={closeAll}
                        className="block rounded-lg px-3.5 py-2.5 text-sm font-semibold text-primary hover:bg-surface"
                      >
                        Portal Pendaftaran Online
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
                className={`flex items-center gap-1 px-3 py-2.5 rounded-lg transition-colors ${
                  location.pathname.startsWith('/informasi')
                    ? 'text-[#082854] font-semibold bg-beige'
                    : 'hover:text-[#082854] hover:bg-beige-soft'
                }`}
              >
                Informasi <ChevronDown className="h-3.5 w-3.5 opacity-70" />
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
                        Galeri &amp; Video Profil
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
                `px-3 py-2.5 rounded-lg transition-colors ${
                  isActive
                    ? 'text-[#082854] font-semibold bg-beige'
                    : 'hover:text-[#082854] hover:bg-beige-soft'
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
              className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#082854] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#00488C]"
            >
              {currentUser ? (
                <>
                  <UserCheck className="h-4 w-4 text-[#FCB418]" />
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
              className="xl:hidden rounded-lg border border-hairline p-2 text-[#082854] hover:bg-beige-soft"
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
              className="xl:hidden border-t border-white/10 bg-[#051C3C] overflow-hidden"
            >
              <div className="space-y-1 px-4 py-4 text-sm font-medium text-white/90 max-h-[80vh] overflow-y-auto">
                <Link to="/" onClick={closeAll} className="block rounded-lg px-3 py-2.5 hover:bg-white/10">
                  Beranda
                </Link>
                <div className="px-3 pt-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-[#FCB418]">
                  Profil
                </div>
                <Link to="/profil/tentang" onClick={closeAll} className="block rounded-lg px-3 py-2 hover:bg-white/10">
                  Sejarah, Visi Misi &amp; Nilai
                </Link>
                <Link to="/profil/pimpinan" onClick={closeAll} className="block rounded-lg px-3 py-2 hover:bg-white/10">
                  Struktur &amp; Pimpinan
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

                <div className="px-3 pt-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-[#FCB418]">
                  Akademik, Fasilitas &amp; Mitra
                </div>
                <Link to="/akademik" onClick={closeAll} className="block rounded-lg px-3 py-2 hover:bg-white/10">
                  Program Studi S1 Akuntansi
                </Link>
                <Link to="/fasilitas" onClick={closeAll} className="block rounded-lg px-3 py-2 hover:bg-white/10">
                  Fasilitas Kampus
                </Link>
                <Link to="/kemitraan" onClick={closeAll} className="block rounded-lg px-3 py-2 hover:bg-white/10">
                  Kerja Sama &amp; Kemitraan
                </Link>
                <Link to="/admisi" onClick={closeAll} className="block rounded-lg px-3 py-2 hover:bg-white/10">
                  PMB &amp; Formulir Minat
                </Link>

                <div className="px-3 pt-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-[#FCB418]">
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
                  Galeri &amp; Video Profil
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
                    className="block w-full rounded-lg bg-[#FCB418] px-4 py-2.5 text-center font-bold text-[#082854]"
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
      <footer className="border-t border-hairline bg-[#082854] text-white no-print">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
            <div className="md:col-span-2 space-y-3">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white p-1.5">
                  <img
                    src="/logo-mark.png"
                    alt="Logo STIE Cendikia Bangsa"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="font-logo leading-none text-white flex flex-col">
                  <span className="block text-[9.5px] sm:text-[10.5px] font-medium tracking-[0.02em] uppercase text-white/85">
                    SEKOLAH TINGGI ILMU EKONOMI
                  </span>
                  <span className="mt-1 block text-[14.5px] sm:text-[16px] font-bold tracking-[0.068em] uppercase">
                    CENDIKIA BANGSA
                  </span>
                </div>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-white/80">
                {siteSettings.tagline}. Portal resmi informasi akademik, fasilitas, kemitraan, berita kampus, dan layanan PMB.
              </p>
            </div>

            <div>
              <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#FCB418]">
                Navigasi Cepat
              </h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li><Link to="/profil/tentang" className="hover:text-white">Profil Kampus</Link></li>
                <li><Link to="/akademik" className="hover:text-white">S1 Akuntansi</Link></li>
                <li><Link to="/fasilitas" className="hover:text-white">Fasilitas Kampus</Link></li>
                <li><Link to="/kemitraan" className="hover:text-white">Kerja Sama &amp; Kemitraan</Link></li>
                <li><Link to="/admisi" className="hover:text-white">PMB &amp; Formulir Minat</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#FCB418]">
                Kontak Resmi
              </h4>
              <ul className="space-y-2.5 text-sm text-white/80">
                <li className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-[#FCB418]" />
                  <span>{siteSettings.address}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-[#FCB418]" />
                  <span>{siteSettings.phoneWa} (WhatsApp Admisi)</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-[#FCB418]" />
                  <span>{siteSettings.email}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/60 sm:flex-row">
            <p>© {new Date().getFullYear()} {siteSettings.siteName}. Seluruh hak cipta dilindungi.</p>
            <p>Preview Mode — Informasi detail menunggu penetapan resmi kampus</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Official Consultation Button */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Konsultasi WhatsApp Admin STIE Cendikia Bangsa"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#15803D] px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#166534] no-print"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">Tanya Admisi (WA)</span>
      </a>
    </div>
  );
}
