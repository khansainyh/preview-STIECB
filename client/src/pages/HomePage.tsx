import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Laptop,
  MapPin,
  PlayCircle,
  TrendingUp,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ScrollReveal } from '../components/ScrollReveal';

const HERO_SLIDES = [
  {
    url: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1600&q=80',
    caption: 'Kampus Utama STIE Cendikia Bangsa',
  },
  {
    url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80',
    caption: 'Suasana Perkuliahan & Kolaborasi Mahasiswa',
  },
  {
    url: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1600&q=80',
    caption: 'Pengukuhan Wisudawan STIE Cendikia Bangsa',
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
};

export function HomePage() {
  const { studyPrograms, posts, siteSettings } = useApp();
  const [heroIdx, setHeroIdx] = useState(0);
  const [pauseCarousel, setPauseCarousel] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const publishedPosts = posts.filter((p) => p.isPublished);
  const marqueePosts = [...publishedPosts, ...publishedPosts];
  const flagship = studyPrograms[0];

  const getPostRoute = (type: string, slug: string) => {
    if (type === 'NEWS') return `/informasi/berita?post=${slug}`;
    if (type === 'ANNOUNCEMENT') return `/informasi/pengumuman?post=${slug}`;
    return `/informasi/agenda?post=${slug}`;
  };

  return (
    <div>
      {/* 1. Full-Bleed Moving Background Gallery Hero (Logo Navy #082854 + Bright Photo) */}
      <section className="relative min-h-[540px] sm:min-h-[600px] flex items-center overflow-hidden bg-[#082854] text-white">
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

        {/* Directional Navy Scrim: keeps text crisp while showing the photo clearly */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(8,40,84,0.88) 0%, rgba(8,40,84,0.58) 52%, rgba(8,40,84,0.20) 100%)',
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="max-w-3xl space-y-6"
          >
            <div className="inline-flex items-center gap-2.5 border-l-2 border-[#FCB418] pl-3 text-xs font-semibold uppercase tracking-wider text-[#FCB418]">
              <span>Program Studi S1 Akuntansi • STIE Cendikia Bangsa</span>
            </div>

            <h1 className="text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[52px]">
              Akuntansi Modern dengan Penguatan Bisnis Digital &amp; Kewirausahaan.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#FAF7F0]/90 sm:text-lg">
              {siteSettings.tagline}. Kenali profil kampus, keunggulan akademik, dan sampaikan minat pendaftaran Anda melalui portal resmi.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/admisi"
                className="inline-flex items-center gap-2 rounded-lg bg-[#FCB418] px-6 py-3.5 text-sm font-bold text-[#082854] shadow-sm transition-colors hover:bg-[#E5A10D]"
              >
                Daftar Sekarang
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/akademik"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/35 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
              >
                Pelajari S1 Akuntansi
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          <div className="mt-12 flex flex-col justify-between gap-6 border-t border-white/20 pt-6 sm:flex-row sm:items-center">
            <div className="grid grid-cols-3 gap-6 sm:gap-10 text-white">
              <div>
                <p className="text-lg sm:text-xl font-bold text-[#FCB418]">S1 Akuntansi</p>
                <p className="text-xs text-white/80">Program Studi Utama</p>
              </div>
              <div>
                <p className="text-lg sm:text-xl font-bold">Bisnis Digital</p>
                <p className="text-xs text-white/80">Penguatan Kompetensi</p>
              </div>
              <div>
                <p className="text-lg sm:text-xl font-bold">Wirausaha</p>
                <p className="text-xs text-white/80">Berorientasi Praktik</p>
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
                    heroIdx === idx ? 'w-8 bg-[#FCB418]' : 'w-2 bg-white/45 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Institutional Character — Warm Beige Surface */}
      <section className="bg-white mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <motion.div {...fadeUp} className="lg:col-span-5 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Komitmen Akademik
            </p>
            <h2 className="text-2xl font-bold leading-snug text-primary sm:text-3xl">
              Memadukan Akuntansi, Bisnis Digital, dan Jiwa Kewirausahaan.
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              Dirancang agar lulusan tidak hanya cakap menyusun dan menganalisis laporan keuangan, namun juga adaptif terhadap teknologi bisnis modern dan siap membangun usaha mandiri.
            </p>
          </motion.div>

          <motion.div {...fadeUp} className="lg:col-span-7 divide-y divide-hairline border-y border-hairline">
            {[
              {
                num: '01',
                title: 'Akuntansi Keuangan, Audit & Perpajakan',
                desc: 'Pondasi kuat pelaporan keuangan, pengendalian internal, dan literasi perpajakan sesuai kebutuhan dunia usaha.',
              },
              {
                num: '02',
                title: 'Penguatan Kompetensi Bisnis Digital',
                desc: 'Pengenalan sistem informasi akuntansi berbasis cloud, transformasi digital, dan analisis data bisnis.',
              },
              {
                num: '03',
                title: 'Kewirausahaan & Praktik Terapan',
                desc: 'Membekali mahasiswa dengan pola pikir kreatif, pengelolaan keuangan UMKM, serta inkubasi model bisnis.',
              },
            ].map((item, idx) => (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.3, delay: idx * 0.08, ease: 'easeOut' }}
                className="group flex items-start gap-5 py-5 transition-colors hover:bg-beige-soft px-3 -mx-3 rounded-lg"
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

      {/* 3. Program Studi S1 Akuntansi (Warm Beige Section #F4EFE4) */}
      {flagship && (
        <section className="border-y border-hairline bg-beige py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  Akademik &amp; Program Studi
                </p>
                <h2 className="mt-1 text-2xl font-bold text-primary sm:text-3xl">
                  Program Studi {flagship.name}
                </h2>
              </div>
              <Link
                to={`/akademik/${flagship.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
              >
                Lihat gambaran lengkap <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <motion.div
              {...fadeUp}
              className="grid grid-cols-1 gap-8 rounded-2xl border border-hairline bg-white p-7 sm:p-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-md bg-[#082854] px-3 py-1 text-xs font-bold text-white">
                    {flagship.degreeLevel} • {flagship.code}
                  </span>
                  <span className="rounded-md bg-beige px-3 py-1 text-xs font-semibold text-primary">
                    Penguatan Bisnis Digital &amp; Kewirausahaan
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-primary">{flagship.name}</h3>
                <p className="text-sm leading-relaxed text-muted">{flagship.shortDescription}</p>

                <div className="grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-2">
                  {flagship.careerProspects.map((career) => (
                    <div key={career} className="flex items-center gap-2 text-sm text-ink">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B87B00]" />
                      <span>{career}</span>
                    </div>
                  ))}
                </div>

                {flagship.statusNotice && (
                  <div className="mt-4 flex items-start gap-2.5 rounded-lg bg-beige-soft border border-hairline p-3.5 text-xs text-muted">
                    <AlertCircle className="h-4 w-4 shrink-0 text-[#B87B00] mt-0.5" />
                    <span>{flagship.statusNotice}</span>
                  </div>
                )}
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between rounded-xl bg-beige-soft border border-hairline p-6 space-y-5">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-primary font-bold text-sm">
                    <Laptop className="h-4 w-4 text-accent" />
                    <span>Fokus Penguatan Kompetensi</span>
                  </div>
                  <ul className="space-y-2.5 text-xs leading-relaxed text-ink">
                    {flagship.competencies?.map((c) => (
                      <li key={c} className="rounded-lg bg-white border border-hairline px-3.5 py-2.5 font-medium">
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/admisi"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#082854] px-5 py-3 text-sm font-semibold text-white hover:bg-[#00488C]"
                >
                  Isi Formulir Minat PMB <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* 4. Nilai Tambah & Video Profil Kampus */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <motion.div {...fadeUp} className="lg:col-span-4 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Nilai Tambah Mahasiswa
            </p>
            <h2 className="text-2xl font-bold leading-snug text-primary sm:text-3xl">
              Peluang Nyata Saat Bergabung Bersama Kami
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              Didukung fasilitas praktikum, jejaring kemitraan industri, dan pembinaan kewirausahaan yang terarah.
            </p>
            <Link
              to="/fasilitas"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
            >
              Jelajahi Fasilitas Kampus <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          <div className="lg:col-span-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {[
              {
                icon: Briefcase,
                tag: 'KARIER INDUSTRI',
                title: 'Kesiapan Kerja & Magang',
                desc: 'Penjajakan kolaborasi magang bersama KAP, konsultan pajak, perbankan, dan pelaku bisnis digital.',
              },
              {
                icon: Award,
                tag: 'KOMPETENSI',
                title: 'Penguatan Akuntansi Digital',
                desc: 'Pelatihan penggunaan aplikasi akuntansi modern serta literasi pelaporan keuangan berbasis teknologi.',
              },
              {
                icon: TrendingUp,
                tag: 'KEWIRAUSAHAAN',
                title: 'Pembinaan Bisnis & UMKM',
                desc: 'Pendampingan merancang rencana bisnis, pengelolaan arus kas usaha, dan pemasaran digital.',
              },
              {
                icon: Building2,
                tag: 'MITRA & ALUMNI',
                title: 'Jejaring Kolaborasi',
                desc: 'Koneksi dengan praktisi industri, kuliah tamu, serta komunitas kewirausahaan mahasiswa.',
              },
            ].map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.3, delay: idx * 0.07, ease: 'easeOut' }}
                whileHover={{ y: -3 }}
                className="rounded-xl border border-hairline bg-white p-6 transition-all hover:border-primary/30 hover:shadow-md"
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

        {/* Video Profil Kampus Preview */}
        <motion.div
          {...fadeUp}
          className="grid grid-cols-1 gap-8 items-center rounded-2xl border border-hairline bg-beige-soft p-6 sm:p-10 lg:grid-cols-12"
        >
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Video Profil Kampus
            </p>
            <h2 className="text-2xl font-bold text-primary">
              Kenali Lebih Dekat Lingkungan STIE Cendikia Bangsa
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              Slot embed video profil kampus dan dokumentasi kegiatan mahasiswa. Link YouTube resmi dapat langsung diperbarui melalui CMS setelah aset video klien siap.
            </p>
            <Link
              to="/informasi/galeri"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
            >
              Lihat Galeri &amp; Video <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="lg:col-span-7">
            <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-xl border border-hairline bg-[#082854]">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
                alt="Thumbnail Video Profil Kampus"
                className="h-full w-full object-cover opacity-65"
              />
              <Link
                to="/informasi/galeri"
                className="absolute inline-flex items-center gap-2.5 rounded-full bg-[#FCB418] px-6 py-3 text-sm font-bold text-[#082854] shadow-lg transition-transform hover:scale-105"
              >
                <PlayCircle className="h-5 w-5" />
                Video Profil Kampus (Preview)
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 5. Kanal Informasi Auto-Scroll Marquee */}
      <section className="border-t border-hairline bg-beige py-16 overflow-hidden">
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
                duration: 30,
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
                  <span className="absolute left-3 top-3 rounded-md bg-[#082854]/95 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FCB418]">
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

      {/* 6. Pre-Footer CTA */}
      <section className="border-t border-hairline bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
          <div className="flex flex-col justify-between gap-8 rounded-2xl bg-[#082854] px-8 py-12 text-white sm:px-12 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#FCB418]">
                Penerimaan Mahasiswa Baru • {siteSettings.siteName}
              </p>
              <h2 className="text-2xl font-bold leading-snug sm:text-3xl">
                Tertarik Bergabung di Program Studi S1 Akuntansi?
              </h2>
              <p className="text-sm leading-relaxed text-white/80 sm:text-base">
                Isi formulir minat untuk mendapatkan tindak lanjut resmi dari tim admisi, atau unduh brosur ringkas kami terlebih dahulu.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <Link
                to="/admisi"
                className="inline-flex items-center gap-2 rounded-lg bg-[#FCB418] px-6 py-3.5 text-sm font-bold text-[#082854] transition-colors hover:bg-[#E5A10D]"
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
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
