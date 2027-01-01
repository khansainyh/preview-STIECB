import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  GraduationCap,
  Laptop,
  MessageCircle,
  Rocket,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ScrollReveal } from '../components/ScrollReveal';

export function AkademikPage() {
  const { slug } = useParams();
  const { studyPrograms, siteSettings } = useApp();

  const waHref = `https://wa.me/${siteSettings.phoneWa.replace(/[^0-9]/g, '').replace(/^0/, '62')}?text=${encodeURIComponent(
    'Halo Admin STIE Cendikia Bangsa, saya ingin berkonsultasi mengenai informasi Akademik & Program Studi S1 Akuntansi.'
  )}`;

  // ------------------------------------------------------------------
  // DETAIL PAGE: /akademik/:slug (e.g., /akademik/s1-akuntansi)
  // ------------------------------------------------------------------
  if (slug) {
    const prodi = studyPrograms.find((p) => p.slug === slug);
    if (!prodi) {
      return (
        <div className="mx-auto max-w-4xl px-4 py-16 text-center">
          <h1 className="text-2xl font-bold text-primary">Program Studi Tidak Ditemukan</h1>
          <Link to="/akademik" className="mt-4 inline-block text-sm font-semibold text-primary underline">
            Kembali ke Ringkasan Akademik
          </Link>
        </div>
      );
    }

    const pillars = [
      {
        icon: ShieldCheck,
        tag: 'PILAR 01',
        title: 'Akuntansi, Audit & Perpajakan',
        desc: 'Menguasai penyusunan laporan keuangan sesuai standar, pengendalian internal, analisis biaya, serta administrasi perpajakan perusahaan.',
        outcome: 'Siap berperan di tim keuangan, KAP, & konsultan pajak',
      },
      {
        icon: Laptop,
        tag: 'PILAR 02',
        title: 'Penguatan Bisnis Digital',
        desc: 'Memadukan ilmu akuntansi dengan sistem informasi akuntansi berbasis cloud, literasi data keuangan, dan pemanfaatan teknologi bisnis modern.',
        outcome: 'Adaptif terhadap transformasi digital & otomasi keuangan',
      },
      {
        icon: Rocket,
        tag: 'PILAR 03',
        title: 'Kewirausahaan Berbasis Praktik',
        desc: 'Melatih perencanaan bisnis, pengelolaan arus kas UMKM, analisis kelayakan usaha, hingga pemasaran digital melalui studi kasus nyata.',
        outcome: 'Mampu merintis & mengelola usaha secara profesional',
      },
    ];

    const sellingPoints = [
      {
        icon: TrendingUp,
        title: 'Bukan Sekadar Teori, Berorientasi Praktik',
        desc: 'Pembelajaran menekankan studi kasus industri dan simulasi kerja nyata agar mahasiswa terbiasa mengambil keputusan bisnis sejak di bangku kuliah.',
      },
      {
        icon: Briefcase,
        title: 'Relevan dengan Kebutuhan Dunia Kerja',
        desc: 'Perpaduan kompetensi akuntansi + digital + bisnis menjawab kebutuhan perusahaan modern, startup, hingga lembaga keuangan saat ini.',
      },
      {
        icon: Award,
        title: 'Peluang Karier & Wirausaha Ganda',
        desc: 'Lulusan fleksibel memilih jalur profesional (auditor, analis, konsultan pajak) maupun jalur mandiri sebagai pelaku bisnis dan konsultan UMKM.',
      },
    ];

    return (
      <div className="bg-white">
        {/* Hero Showcase Program Studi */}
        <section className="border-b border-hairline bg-[#082854] text-white">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
            <Link
              to="/akademik"
              className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-white/75 hover:text-[#FCB418]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Kembali ke Ringkasan Akademik
            </Link>

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32 }}
                className="lg:col-span-7 space-y-5"
              >
                <div className="inline-flex flex-wrap items-center gap-2.5">
                  <span className="rounded-md bg-[#FCB418] px-3 py-1 text-xs font-bold text-[#082854]">
                    {prodi.degreeLevel} • {prodi.code}
                  </span>
                  <span className="rounded-md border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold text-white">
                    Bisnis Digital &amp; Kewirausahaan
                  </span>
                </div>

                <h1 className="text-3xl font-bold leading-tight sm:text-5xl">
                  {prodi.name}: Akuntan Modern yang Paham Teknologi &amp; Bisnis
                </h1>

                <p className="max-w-2xl text-base leading-relaxed text-[#FAF7F0]/85 sm:text-lg">
                  Di era ekonomi digital, dunia kerja mencari lulusan akuntansi yang tak hanya rapi mencatat angka, tetapi juga menguasai sistem digital, tajam menganalisis strategi bisnis, dan berjiwa wirausaha.
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <Link
                    to="/admisi"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#FCB418] px-6 py-3.5 text-sm font-bold text-[#082854] transition-colors hover:bg-[#E5A10D]"
                  >
                    Isi Formulir Minat <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white hover:bg-white/20"
                  >
                    <MessageCircle className="h-4 w-4" /> Konsultasi Program
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.08 }}
                className="lg:col-span-5"
              >
                <div className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-xs p-6 space-y-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#FCB418]">
                    Keunggulan Utama Lulusan
                  </p>
                  <ul className="space-y-3 text-sm text-white/90">
                    {[
                      'Menguasai akuntansi keuangan, audit & perpajakan',
                      'Cakap memanfaatkan aplikasi & bisnis digital',
                      'Memiliki bekal perencanaan & keuangan usaha',
                      'Siap berkarier di korporasi, KAP, atau wirausaha',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FCB418]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 3 Pilar Kompetensi */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Diferensiasi Program
            </p>
            <h2 className="mt-1 text-2xl font-bold text-primary sm:text-3xl">
              Tiga Pilar Kompetensi yang Membuat Lulusan Berbeda
            </h2>
            <p className="mt-2 text-sm text-muted">
              Kombinasi keilmuan inti akuntansi dengan penguatan bisnis digital dan kewirausahaan yang dirancang menjawab tantangan industri.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {pillars.map((p, idx) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.28, delay: idx * 0.07 }}
                whileHover={{ y: -3 }}
                className="flex flex-col justify-between rounded-2xl border border-hairline bg-white p-7 transition-shadow hover:shadow-md"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold tracking-wider text-accent">
                      {p.tag}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-beige text-primary">
                      <p.icon className="h-5 w-5" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-primary">{p.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{p.desc}</p>
                </div>
                <div className="mt-5 rounded-lg bg-beige-soft border border-hairline px-3.5 py-2.5 text-xs font-semibold text-primary">
                  {p.outcome}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Mengapa Memilih S1 Akuntansi STIE CB */}
        <section className="border-y border-hairline bg-beige py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                Mengapa Memilih Kami
              </p>
              <h2 className="mt-1 text-2xl font-bold text-primary sm:text-3xl">
                Nilai Tambah Nyata bagi Masa Depan Karier Anda
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {sellingPoints.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.28, delay: idx * 0.06 }}
                  className="rounded-xl border border-hairline bg-white p-6 space-y-2.5"
                >
                  <item.icon className="h-5 w-5 text-accent" />
                  <h3 className="text-base font-bold text-primary">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Gambaran Bidang Pembelajaran & Prospek Karier */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <ScrollReveal>
            <div className="h-full rounded-xl border border-hairline bg-white p-7">
              <div className="mb-4 flex items-center gap-2 text-primary">
                <GraduationCap className="h-5 w-5 text-accent" />
                <h2 className="text-lg font-bold">Gambaran Bidang Pembelajaran</h2>
              </div>
              <ul className="space-y-3 text-sm text-muted">
                {prodi.curriculumSummary.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B87B00]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
            <div className="h-full rounded-xl border border-hairline bg-white p-7">
              <div className="mb-4 flex items-center gap-2 text-primary">
                <Briefcase className="h-5 w-5 text-accent" />
                <h2 className="text-lg font-bold">Prospek Karier Lulusan</h2>
              </div>
              <ul className="space-y-2.5 text-sm text-ink">
                {prodi.careerProspects.map((career) => (
                  <li
                    key={career}
                    className="rounded-lg bg-beige-soft border border-hairline px-4 py-3 font-medium"
                  >
                    {career}
                  </li>
                ))}
              </ul>
            </div>
            </ScrollReveal>
          </div>

          {prodi.statusNotice && (
            <ScrollReveal>
            <div className="flex items-start gap-3 rounded-xl border border-[#FCB418]/50 bg-[#FAF7F0] p-4 text-xs sm:text-sm text-primary">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#B87B00]" />
              <p>{prodi.statusNotice}</p>
            </div>
            </ScrollReveal>
          )}

          <ScrollReveal>
          <div className="flex flex-col items-start justify-between gap-5 rounded-2xl bg-[#082854] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="text-xl font-bold">Siap Memilih {prodi.name}?</h3>
              <p className="mt-1 text-sm text-white/80">
                Daftarkan minat Anda sekarang agar tim admisi kami segera menghubungi dengan informasi terbaru.
              </p>
            </div>
            <Link
              to="/admisi"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#FCB418] px-6 py-3 text-sm font-bold text-[#082854] hover:bg-[#E5A10D]"
            >
              Daftar Sekarang <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          </ScrollReveal>
        </section>
      </div>
    );
  }

  // ------------------------------------------------------------------
  // GENERAL OVERVIEW PAGE: /akademik
  // ------------------------------------------------------------------
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      {/* General Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28 }}
        className="border-b border-hairline pb-8 space-y-3"
      >
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          Akademik
        </p>
        <h1 className="text-3xl font-bold text-primary sm:text-4xl">
          Ringkasan Akademik {siteSettings.siteName}
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-muted">
          Penyelenggaraan pendidikan tinggi yang menekankan keseimbangan antara fondasi keilmuan ekonomi, penguasaan teknologi bisnis digital, serta pembelajaran berbasis praktik yang relevan dengan kebutuhan dunia kerja dan kewirausahaan.
        </p>
      </motion.div>

      {/* General Academic Approach */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {[
          {
            icon: BookOpen,
            title: 'Kurikulum Berbasis Praktik',
            desc: 'Materi perkuliahan dirancang dekat dengan studi kasus nyata di perusahaan, kantor profesional, dan ekosistem UMKM.',
          },
          {
            icon: Laptop,
            title: 'Adaptif Bisnis Digital',
            desc: 'Mahasiswa dibiasakan menggunakan perangkat lunak dan sistem informasi modern dalam pengolahan data ekonomi & bisnis.',
          },
          {
            icon: TrendingUp,
            title: 'Fokus Karier & Wirausaha',
            desc: 'Mengarahkan lulusan agar memiliki kesiapan kerja yang kuat sekaligus keberanian membangun usaha yang berkelanjutan.',
          },
        ].map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: idx * 0.06 }}
            whileHover={{ y: -3 }}
            className="rounded-xl border border-hairline bg-beige-soft p-6 space-y-2.5 transition-shadow hover:shadow-md"
          >
            <item.icon className="h-5 w-5 text-accent" />
            <h2 className="text-base font-bold text-primary">{item.title}</h2>
            <p className="text-sm leading-relaxed text-muted">{item.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Program Studi Catalog */}
      <section className="space-y-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Program Studi
            </p>
            <h2 className="mt-1 text-2xl font-bold text-primary">
              Program Studi yang Tersedia
            </h2>
          </div>
          <span className="text-xs text-muted">
            {studyPrograms.length} Program Studi Aktif
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {studyPrograms.map((prodi, idx) => (
            <motion.div
              key={prodi.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: 0.08 + idx * 0.07 }}
              whileHover={{ y: -3 }}
              className="flex flex-col justify-between rounded-2xl border border-hairline bg-white p-7 transition-shadow hover:shadow-md"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md bg-[#082854] px-2.5 py-1 text-xs font-bold text-white">
                    {prodi.degreeLevel} • {prodi.code}
                  </span>
                  <span className="rounded-md bg-beige px-2.5 py-1 text-[11px] font-semibold text-primary">
                    {prodi.isOpenPmb ? 'PMB Dibuka' : 'Segera Dibuka'}
                  </span>
                </div>
                <h3 className="mt-4 text-2xl font-bold text-primary">{prodi.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{prodi.shortDescription}</p>
                {prodi.competencies && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {prodi.competencies.map((c) => (
                      <span
                        key={c}
                        className="rounded-md bg-beige-soft border border-hairline px-2.5 py-1 text-xs font-medium text-ink"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-hairline pt-4">
                <span className="text-xs text-muted">Lihat keunggulan &amp; prospek lulusan</span>
                <Link
                  to={`/akademik/${prodi.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#082854] px-4 py-2 text-xs font-bold text-white hover:bg-[#00488C]"
                >
                  Selengkapnya <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Notice for future official updates */}
      <div className="flex items-start gap-3 rounded-xl border border-[#FCB418]/50 bg-[#FAF7F0] p-4 text-xs sm:text-sm text-primary">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#B87B00]" />
        <p>
          Daftar program studi tambahan, detail kurikulum resmi, jadwal akademik, serta biaya kuliah akan diperbarui melalui panel CMS setelah memperoleh penetapan resmi dari pihak STIE Cendikia Bangsa.
        </p>
      </div>
    </div>
  );
}
