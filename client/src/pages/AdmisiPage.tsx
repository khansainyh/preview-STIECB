import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CalendarDays, CheckCircle2, Download, FileCheck2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function AdmisiPage() {
  const { studyPrograms } = useApp();
  const openPrograms = studyPrograms.filter((p) => p.isOpenPmb);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      <div className="border-b border-hairline pb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          Admisi & Penerimaan Mahasiswa Baru
        </p>
        <h1 className="mt-1 text-3xl font-bold text-primary sm:text-4xl">
          Informasi Jalur Masuk & Persyaratan PMB
        </h1>
        <p className="mt-3 max-w-2xl text-base text-muted">
          Pendaftaran dilakukan 100% secara online dan bertahap. Anda dapat membuat akun terlebih dahulu, lalu melengkapi biodata dan mengunggah berkas kapan saja sebelum batas gelombang berakhir.
        </p>
      </div>

      {/* Jalur Masuk */}
      <section className="space-y-5">
        <h2 className="text-xl font-semibold text-primary">Jalur Pendaftaran Tersedia</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              title: 'Jalur Reguler',
              badge: 'Umum',
              desc: 'Terbuka bagi lulusan SMA/SMK/MA/Paket C tahun 2024–2027. Seleksi berdasarkan kelengkapan administrasi dan tes potensi akademik online.',
            },
            {
              title: 'Jalur Nilai Rapor',
              badge: 'Bebas Tes',
              desc: 'Khusus siswa kelas XII dengan rata-rata nilai rapor semester 1–5 minimal 80. Bebas tes tulis masuk dan prioritas verifikasi cepat.',
            },
            {
              title: 'Jalur Prestasi',
              badge: 'Beasiswa s.d. 50%',
              desc: 'Diperuntukkan bagi pendaftar dengan prestasi akademik, olahraga, seni, atau organisasi tingkat kota/provinsi/nasional.',
            },
          ].map((track, idx) => (
            <motion.div
              key={track.title}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: idx * 0.07, ease: 'easeOut' }}
              whileHover={{ y: -3 }}
              className="rounded-xl border border-hairline bg-white p-6 transition-shadow hover:shadow-md"
            >
              <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                {track.badge}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-primary">{track.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{track.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Persyaratan Berkas & Jadwal */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="rounded-xl border border-hairline bg-surface p-6 sm:p-8">
          <div className="mb-4 flex items-center gap-2 text-primary">
            <FileCheck2 className="h-5 w-5 text-accent" />
            <h2 className="text-lg font-semibold">Berkas Persyaratan (Format PDF/JPG/PNG)</h2>
          </div>
          <ul className="space-y-3 text-sm text-ink">
            {[
              'Pas Foto terbaru ukuran 3x4 berlatar belakang merah/biru',
              'Scan KTP / Kartu Keluarga (KK)',
              'Scan Rapor Semester 1–5 atau Ijazah / Surat Keterangan Lulus (SKL)',
              'Sertifikat prestasi pendukung (khusus pendaftar Jalur Prestasi)',
              'Bukti transfer biaya pendaftaran (opsional / sesuai ketentuan gelombang)',
            ].map((req) => (
              <li key={req} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-hairline bg-white p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2 text-primary">
            <CalendarDays className="h-5 w-5 text-accent" />
            <h2 className="text-lg font-semibold">Jadwal Gelombang & Prodi Dibuka</h2>
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between rounded-lg bg-surface p-3.5">
              <div>
                <p className="font-semibold text-primary">Gelombang 1 (Early Bird)</p>
                <p className="text-xs text-muted">1 Januari – 31 Maret 2027</p>
              </div>
              <span className="rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-semibold text-[#15803D]">
                Sedang Dibuka
              </span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-hairline p-3.5">
              <div>
                <p className="font-semibold text-primary">Gelombang 2 (Reguler)</p>
                <p className="text-xs text-muted">1 April – 30 Juni 2027</p>
              </div>
              <span className="text-xs font-medium text-muted">Akan Datang</span>
            </div>
          </div>

          <div className="pt-2">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">
              Program Studi Dibuka Saat Ini:
            </p>
            <div className="flex flex-wrap gap-2">
              {openPrograms.map((p) => (
                <Link
                  key={p.id}
                  to={`/akademik/${p.slug}`}
                  className="rounded-lg border border-hairline bg-surface px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary hover:text-white transition-colors"
                >
                  {p.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-primary p-8 text-white sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold">Siap Memulai Pendaftaran?</h2>
          <p className="mt-1 text-sm text-white/80">
            Buat akun PMB sekarang atau unduh brosur resmi untuk mempelajari rincian biaya kuliah.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/informasi/unduhan"
            className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/20"
          >
            <Download className="h-4 w-4" /> Unduh Brosur
          </Link>
          <Link
            to="/pmb/auth"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-primary hover:opacity-95"
          >
            Daftar Sekarang <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
