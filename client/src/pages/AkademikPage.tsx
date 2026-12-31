import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Award, Briefcase, CheckCircle2, GraduationCap } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function AkademikPage() {
  const { slug } = useParams();
  const { studyPrograms } = useApp();

  if (slug) {
    const prodi = studyPrograms.find((p) => p.slug === slug);
    if (!prodi) {
      return (
        <div className="mx-auto max-w-4xl px-4 py-16 text-center">
          <h1 className="text-2xl font-bold text-primary">Program Studi Tidak Ditemukan</h1>
          <Link to="/akademik" className="mt-4 inline-block text-sm font-semibold text-primary underline">
            Kembali ke Daftar Program Studi
          </Link>
        </div>
      );
    }

    return (
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
        <Link
          to="/akademik"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" /> Kembali ke Program Studi
        </Link>

        <div className="rounded-2xl border border-hairline bg-surface p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-md bg-primary px-3 py-1 text-xs font-bold text-white">
              Jenjang {prodi.degreeLevel}
            </span>
            <span className="inline-flex items-center gap-1 rounded-md bg-white px-3 py-1 text-xs font-semibold text-primary border border-hairline">
              <Award className="h-3.5 w-3.5 text-accent" /> {prodi.accreditation}
            </span>
            <span
              className={`rounded-md px-3 py-1 text-xs font-semibold ${
                prodi.isOpenPmb ? 'bg-[#DCFCE7] text-[#15803D]' : 'bg-[#F1F5F9] text-[#64748B]'
              }`}
            >
              {prodi.isOpenPmb ? 'Pendaftaran PMB Dibuka' : 'PMB Belum Dibuka'}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-bold text-primary sm:text-4xl">{prodi.name}</h1>
          <p className="mt-3 text-base leading-relaxed text-muted">{prodi.shortDescription}</p>
          {prodi.tuitionEstimate && (
            <p className="mt-4 text-sm font-medium text-primary">
              Estimasi Biaya Kuliah: <span className="font-bold">{prodi.tuitionEstimate}</span>
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-xl border border-hairline bg-white p-6">
            <div className="mb-4 flex items-center gap-2 text-primary">
              <GraduationCap className="h-5 w-5 text-accent" />
              <h2 className="text-lg font-semibold">Ringkasan Kurikulum</h2>
            </div>
            <ul className="space-y-3 text-sm text-muted">
              {prodi.curriculumSummary.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-hairline bg-white p-6">
            <div className="mb-4 flex items-center gap-2 text-primary">
              <Briefcase className="h-5 w-5 text-accent" />
              <h2 className="text-lg font-semibold">Prospek Karier Lulusan</h2>
            </div>
            <ul className="space-y-2.5 text-sm text-muted">
              {prodi.careerProspects.map((career) => (
                <li key={career} className="rounded-lg bg-surface px-3.5 py-2.5 font-medium text-ink">
                  {career}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {prodi.isOpenPmb && (
          <div className="flex flex-col items-start justify-between gap-4 rounded-xl bg-primary p-6 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-semibold">Tertarik Memilih {prodi.name}?</h3>
              <p className="text-sm text-white/80">
                Daftar akun PMB sekarang dan pilih program studi ini sebagai prioritas Anda.
              </p>
            </div>
            <Link
              to="/pmb/auth"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-primary hover:opacity-95"
            >
              Daftar PMB Online <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      <div className="border-b border-hairline pb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          Akademik & Kurikulum
        </p>
        <h1 className="mt-1 text-3xl font-bold text-primary sm:text-4xl">
          Program Studi STIE Cendikia Bangsa
        </h1>
        <p className="mt-3 max-w-2xl text-base text-muted">
          Pilih program studi vokasi, sarjana, maupun pascasarjana yang dirancang selaras dengan kebutuhan industri ekonomi, bisnis, dan keuangan.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {studyPrograms.map((prodi, idx) => (
          <motion.div
            key={prodi.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: idx * 0.07, ease: 'easeOut' }}
            whileHover={{ y: -3 }}
            className="flex flex-col justify-between rounded-xl border border-hairline bg-white p-6 transition-shadow hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-md bg-primary/10 px-2.5 py-1 text-xs font-bold text-primary">
                  {prodi.degreeLevel} • {prodi.code}
                </span>
                <span className="text-xs font-medium text-accent">{prodi.accreditation}</span>
              </div>
              <h2 className="mt-4 text-xl font-bold text-primary">{prodi.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{prodi.shortDescription}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {prodi.careerProspects.slice(0, 3).map((c) => (
                  <span key={c} className="rounded-md bg-surface px-2.5 py-1 text-xs text-muted">
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-hairline pt-4">
              <span className="text-xs font-medium text-muted">
                {prodi.isOpenPmb ? 'Status: Dibuka di PMB' : 'Status: Tutup Sementara'}
              </span>
              <Link
                to={`/akademik/${prodi.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
              >
                Lihat Detail <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
