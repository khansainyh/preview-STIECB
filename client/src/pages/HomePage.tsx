import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Building2,
  Calendar,
  MapPin,
  TrendingUp,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const HERO_SLIDES = [
  {
    url: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1600&q=80',
    caption: 'Kampus Utama STIE Cendikia Bangsa',
  },
  {
    url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1600&q=80',
    caption: 'Suasana Perkuliahan & Kolaborasi Mahasiswa',
  },
  {
    url: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1600&q=80',
    caption: 'Pengukuhan Wisudawan Berprestasi',
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-40px' },
  transition: { duration: 0.28, ease: 'easeOut' as const },
};

export function HomePage() {
  const { studyPrograms, posts, siteSettings } = useApp();
  const [heroIdx, setHeroIdx] = useState(0);
  const [pauseCarousel, setPauseCarousel] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const publishedPosts = posts.filter((p) => p.isPublished);
  // Duplicate items for seamless infinite marquee scroll
  const marqueePosts = [...publishedPosts, ...publishedPosts];

  const flagshipPrograms = studyPrograms.filter((p) => p.degreeLevel === 'S1');
  const otherPrograms = studyPrograms.filter((p) => p.degreeLevel !== 'S1');

  const getPostRoute = (type: string, slug: string) => {
    if (type === 'NEWS') return `/informasi/berita?post=${slug}`;
    if (type === 'ANNOUNCEMENT') return `/informasi/pengumuman?post=${slug}`;
    return `/informasi/agenda?post=${slug}`;
  };

  return (
    <div>
      {/* 1. Full-Bleed Moving Background Gallery Hero */}
      <section className="relative min-h-[540px] sm:min-h-[600px] flex items-center overflow-hidden bg-[#0F2A4A] text-white">
        <AnimatePresence mode="sync">
          <motion.img
            key={HERO_SLIDES[heroIdx].url}
            src={HERO_SLIDES[heroIdx].url}
            alt={HERO_SLIDES[heroIdx].caption}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 0.78, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.0, ease: 'easeOut' },
              scale: { duration: 6.0, ease: 'easeOut' },
            }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>

        {/* Directional Navy Scrim: keeps text readable on the left while letting the photo shine on the right */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(15,42,74,0.86) 0%, rgba(15,42,74,0.58) 52%, rgba(15,42,74,0.22) 100%)',
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="max-w-3xl space-y-6"
          >
            <div className="inline-flex items-center gap-2.5 border-l-2 border-[#C89B3C] pl-3 text-xs font-semibold uppercase tracking-wider text-[#C89B3C]">
              <span>Penerimaan Mahasiswa Baru • TA 2027/2028</span>
            </div>

            <h1 className="text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[54px]">
              Pendidikan Tinggi Ekonomi &amp; Bisnis yang Terukur dan Siap Industri.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              {siteSettings.tagline}. Daftar secara bertahap dan pantau progres seleksi Anda secara transparan dari portal resmi {siteSettings.siteName}.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/pmb/auth"
                className="inline-flex items-center gap-2 rounded-lg bg-[#C89B3C] px-6 py-3.5 text-sm font-bold text-[#0F2A4A] shadow-sm transition-all hover:brightness-105"
              >
                Daftar Sekarang
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/akademik"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/30 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
              >
                Jelajahi Program Studi
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          {/* Bottom Bar: Slide Indicators & Quick Stats */}
          <div className="mt-12 flex flex-col justify-between gap-6 border-t border-white/15 pt-6 sm:flex-row sm:items-center">
            <div className="grid grid-cols-3 gap-6 sm:gap-10 text-white">
              <div>
                <p className="text-xl font-bold">4 Prodi</p>
                <p className="text-xs text-white/70">Vokasi D3, S1 &amp; S2</p>
              </div>
              <div>
                <p className="text-xl font-bold">15+ Mitra</p>
                <p className="text-xs text-white/70">Magang Bersertifikat</p>
              </div>
              <div>
                <p className="text-xl font-bold">92%</p>
                <p className="text-xs text-white/70">Serapan Lulusan</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.caption}
                  type="button"
                  aria-label={`Slide ${idx + 1}`}
                  onClick={() => setHeroIdx(idx)}
                  className={`h-2 rounded-full transition-all ${
                    heroIdx === idx ? 'w-8 bg-[#C89B3C]' : 'w-2 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Institutional Character — Asymmetric Editorial Layout */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <motion.div {...fadeUp} className="lg:col-span-5 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Komitmen Akademik
            </p>
            <h2 className="text-2xl font-bold leading-snug text-primary sm:text-3xl">
              Fondasi keilmuan ekonomi yang dipadukan dengan praktik bisnis aktual.
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              Setiap program studi dirancang bersama praktisi keuangan, akuntan beregister, dan pimpinan industri agar lulusan siap bersaing di dunia kerja maupun kewirausahaan.
            </p>
          </motion.div>

          <motion.div {...fadeUp} className="lg:col-span-7 divide-y divide-hairline border-y border-hairline">
            {[
              {
                num: '01',
                title: 'Akreditasi Resmi BAN-PT & LAMEMBA',
                desc: 'Penjaminan mutu akademik berkala dengan kurikulum yang diperbarui setiap dua tahun mengikuti standar industri.',
              },
              {
                num: '02',
                title: 'Laboratorium Akuntansi, Pajak & Pasar Modal',
                desc: 'Mahasiswa berlatih langsung menggunakan software pembukuan, simulasi Coretax/e-SPT, dan Galeri Investasi.',
              },
              {
                num: '03',
                title: 'Dosen Akademisi & Praktisi Aktif',
                desc: 'Bimbingan langsung oleh doktor ilmu ekonomi, akuntan publik (CA), dan konsultan pajak bersertifikat (BKP).',
              },
            ].map((item, idx) => (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.3, delay: idx * 0.08, ease: 'easeOut' }}
                className="group flex items-start gap-5 py-5 transition-colors hover:bg-surface/50 px-2 -mx-2 rounded-lg"
              >
                <span className="font-mono text-xs font-bold text-accent pt-1 transition-transform group-hover:translate-x-0.5">
                  {item.num}
                </span>
                <div>
                  <h3 className="text-base font-semibold text-primary">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 3. Program Studi — Hierarchy-driven */}
      <section className="border-y border-hairline bg-surface py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                Program Studi
              </p>
              <h2 className="mt-1 text-2xl font-bold text-primary sm:text-3xl">
                Pilihan Pendidikan Tinggi
              </h2>
            </div>
            <Link
              to="/akademik"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
            >
              Lihat semua program studi <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {flagshipPrograms.map((prodi, idx) => (
              <motion.div
                key={prodi.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.3, delay: idx * 0.08, ease: 'easeOut' }}
                whileHover={{ y: -3 }}
                className="group flex flex-col justify-between rounded-xl border border-hairline bg-white p-7 transition-shadow hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-hairline pb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-primary">
                      Program Sarjana ({prodi.degreeLevel}) • {prodi.code}
                    </span>
                    <span className="text-xs font-semibold text-[#15803D]">
                      {prodi.isOpenPmb ? 'PMB Dibuka' : 'Tutup'}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-primary">{prodi.name}</h3>
                  <p className="mt-1 text-xs font-medium text-muted">{prodi.accreditation}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {prodi.shortDescription}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-hairline pt-4">
                  <span className="text-xs font-medium text-ink">{prodi.tuitionEstimate}</span>
                  <Link
                    to={`/akademik/${prodi.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    Kurikulum &amp; Prospek <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="divide-y divide-hairline rounded-xl border border-hairline bg-white">
            {otherPrograms.map((prodi) => (
              <div
                key={prodi.id}
                className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5">
                    <span className="rounded bg-surface px-2 py-0.5 text-xs font-bold text-primary">
                      {prodi.degreeLevel}
                    </span>
                    <h3 className="text-base font-bold text-primary">{prodi.name}</h3>
                    <span className="text-xs text-muted">• {prodi.accreditation}</span>
                  </div>
                  <p className="text-sm text-muted">{prodi.shortDescription}</p>
                </div>
                <Link
                  to={`/akademik/${prodi.slug}`}
                  className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  Detail <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Keunggulan & Peluang Karier (USP Kampus) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <motion.div {...fadeUp} className="lg:col-span-4 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Nilai Tambah Mahasiswa
            </p>
            <h2 className="text-2xl font-bold leading-snug text-primary sm:text-3xl">
              Peluang Nyata Saat Bergabung Bersama Kami
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              Lebih dari sekadar perkuliahan di kelas, mahasiswa mendapatkan akses jalur percepatan karier, sertifikasi profesi, dan dukungan beasiswa.
            </p>
            <Link
              to="/admisi"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
            >
              Cek Jalur &amp; Beasiswa Masuk <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          <div className="lg:col-span-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {[
              {
                icon: Briefcase,
                tag: 'KARIER INDUSTRI',
                title: 'Magang Bersertifikat 15+ Perusahaan',
                desc: 'Konversi hingga 20 SKS melalui program magang terstruktur di sektor perbankan, fintech, dan Kantor Akuntan Publik.',
              },
              {
                icon: Award,
                tag: 'BEASISWA',
                title: 'Beasiswa Prestasi hingga 50%',
                desc: 'Potongan biaya kuliah khusus bagi pendaftar berprestasi akademik, non-akademik, maupun jalur nilai rapor unggulan.',
              },
              {
                icon: TrendingUp,
                tag: 'SERTIFIKASI',
                title: 'Sertifikasi Kompetensi Profesi',
                desc: 'Bekal uji sertifikasi Brevet Pajak A/B, Teknisi Akuntansi, dan Manajemen Pemasaran Digital sebelum lulus.',
              },
              {
                icon: Building2,
                tag: 'EKOSISTEM BISNIS',
                title: 'Inkubator Bisnis & Jaringan Alumni',
                desc: 'Pendampingan merintis usaha mahasiswa serta koneksi langsung ke jaringan alumni di BUMN dan korporasi nasional.',
              },
            ].map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.3, delay: idx * 0.07, ease: 'easeOut' }}
                whileHover={{ y: -3 }}
                className="group rounded-xl border border-hairline bg-white p-6 transition-all hover:border-primary/30 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold tracking-wider text-accent">
                    {item.tag}
                  </span>
                  <item.icon className="h-4 w-4 text-primary/70" />
                </div>
                <h3 className="mt-3 text-base font-bold text-primary">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Kanal Informasi dengan Gambar & Auto-Scroll Carousel */}
      <section className="border-t border-hairline bg-surface py-16 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Kanal Informasi
            </p>
            <h2 className="mt-1 text-2xl font-bold text-primary sm:text-3xl">
              Berita, Pengumuman &amp; Agenda Terbaru
            </h2>
          </div>
          <div className="flex items-center gap-4 text-sm font-semibold text-primary">
            <Link to="/informasi/berita" className="hover:underline">
              Berita
            </Link>
            <span className="text-hairline">|</span>
            <Link to="/informasi/pengumuman" className="hover:underline">
              Pengumuman
            </Link>
            <span className="text-hairline">|</span>
            <Link to="/informasi/agenda" className="hover:underline">
              Agenda
            </Link>
          </div>
        </div>

        {/* Auto-scrolling horizontal strip (pauses on hover) */}
        <div
          className="relative w-full overflow-hidden"
          onMouseEnter={() => setPauseCarousel(true)}
          onMouseLeave={() => setPauseCarousel(false)}
        >
          <motion.div
            className="flex gap-6 px-4"
            animate={pauseCarousel ? undefined : { x: ['0%', '-50%'] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: 'loop',
                duration: 32,
                ease: 'linear',
              },
            }}
            style={{ width: 'max-content' }}
          >
            {marqueePosts.map((post, i) => (
              <Link
                key={`${post.id}-${i}`}
                to={getPostRoute(post.postType, post.slug)}
                className="group w-[310px] sm:w-[360px] shrink-0 overflow-hidden rounded-xl border border-hairline bg-white transition-shadow hover:shadow-md flex flex-col"
              >
                <div className="relative h-44 w-full overflow-hidden">
                  <img
                    src={post.coverImageUrl}
                    alt={post.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-md bg-[#0F2A4A]/90 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                    {post.postType === 'NEWS'
                      ? 'Berita'
                      : post.postType === 'ANNOUNCEMENT'
                      ? 'Pengumuman'
                      : 'Agenda'}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="flex items-center gap-1.5 text-xs text-muted">
                      <Calendar className="h-3.5 w-3.5 text-accent" />
                      {post.postType === 'EVENT' && post.eventDate
                        ? new Date(post.eventDate).toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })
                        : new Date(post.publishedAt).toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                    </p>
                    <h3 className="mt-2 text-base font-bold text-primary line-clamp-2 group-hover:underline">
                      {post.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>
                  {post.eventLocation && (
                    <p className="mt-3 flex items-center gap-1 text-[11px] font-medium text-muted">
                      <MapPin className="h-3 w-3 shrink-0 text-accent" />
                      <span className="truncate">{post.eventLocation}</span>
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 6. Pre-Footer CTA Section */}
      <section className="border-t border-hairline bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 rounded-2xl bg-[#0F2A4A] px-8 py-12 text-white sm:px-12 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C89B3C]">
                PMB Gelombang 1 • Tahun Akademik 2027/2028
              </p>
              <h2 className="text-2xl font-bold leading-snug sm:text-3xl">
                Siap Memulai Langkah Akademik Anda di {siteSettings.siteName}?
              </h2>
              <p className="text-sm leading-relaxed text-white/80 sm:text-base">
                Buat akun pendaftaran sekarang untuk mengamankan kuota Gelombang 1, atau konsultasikan pilihan program studi bersama tim admisi kami.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <Link
                to="/pmb/auth"
                className="inline-flex items-center gap-2 rounded-lg bg-[#C89B3C] px-6 py-3.5 text-sm font-bold text-[#0F2A4A] transition-all hover:brightness-105"
              >
                Daftar Sekarang
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/kontak"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                Hubungi Admisi
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
