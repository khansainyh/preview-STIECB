import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Award, Building2, Compass, Shield, Target, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';

type ProfilSection = 'tentang' | 'pimpinan' | 'dosen' | 'akreditasi' | 'kemahasiswaan';

const SECTION_META: Record<ProfilSection, { title: string; subtitle: string }> = {
  tentang: {
    title: 'Sejarah, Visi Misi & Nilai Institusi',
    subtitle: 'Latar belakang, tujuan strategis, serta nilai dasar STIE Cendikia Bangsa.',
  },
  pimpinan: {
    title: 'Struktur Organisasi & Profil Pimpinan',
    subtitle: 'Jajaran pimpinan yang mengawal mutu akademik dan pengembangan institusi.',
  },
  dosen: {
    title: 'Dosen & Tenaga Ahli',
    subtitle: 'Tenaga pengajar akademisi dan praktisi aktif bidang akuntansi, bisnis digital, dan kewirausahaan.',
  },
  akreditasi: {
    title: 'Akreditasi & Penjaminan Mutu',
    subtitle: 'Komitmen penjaminan mutu pendidikan tinggi dan standar evaluasi berkala.',
  },
  kemahasiswaan: {
    title: 'Kemahasiswaan & Alumni',
    subtitle: 'Pengembangan organisasi mahasiswa, kewirausahaan, dan jaringan alumni.',
  },
};

export function ProfilPage() {
  const { section } = useParams<{ section?: string }>();
  const { lecturers, siteSettings } = useApp();

  const currentSection: ProfilSection =
    section === 'pimpinan' ||
    section === 'dosen' ||
    section === 'akreditasi' ||
    section === 'kemahasiswaan'
      ? section
      : 'tentang';

  const meta = SECTION_META[currentSection];

  return (
    <motion.div
      key={currentSection}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10"
    >
      <div className="border-b border-hairline pb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          Profil Institusi
        </p>
        <h1 className="mt-1 text-3xl font-bold text-primary sm:text-4xl">
          {meta.title}
        </h1>
        <p className="mt-2 max-w-3xl text-base text-muted">{meta.subtitle}</p>
      </div>

      {/* 1. Sejarah, Visi Misi, Tujuan & Nilai */}
      {currentSection === 'tentang' && (
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.05 }}
            className="rounded-xl border border-hairline bg-beige p-6 sm:p-8 space-y-3"
          >
            <h2 className="text-xl font-bold text-primary">Sejarah &amp; Latar Belakang</h2>
            <p className="text-base leading-relaxed text-ink">
              {siteSettings.siteName} hadir untuk menjawab kebutuhan tenaga profesional bidang akuntansi yang tidak hanya mahir mengelola laporan keuangan, namun juga adaptif terhadap perkembangan bisnis digital dan memiliki semangat kewirausahaan.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="rounded-xl border border-hairline bg-white p-6 sm:p-8"
            >
              <div className="mb-4 flex items-center gap-2.5 text-primary">
                <Target className="h-5 w-5 text-accent" />
                <h2 className="text-xl font-semibold">Visi</h2>
              </div>
              <p className="text-base leading-relaxed text-ink">
                Mewujudkan perguruan tinggi yang unggul dalam pengembangan kompetensi bisnis, akuntansi, dan kewirausahaan berbasis praktik serta kebutuhan industri.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.15 }}
              className="rounded-xl border border-hairline bg-white p-6 sm:p-8"
            >
              <div className="mb-4 flex items-center gap-2.5 text-primary">
                <Building2 className="h-5 w-5 text-accent" />
                <h2 className="text-xl font-semibold">Misi</h2>
              </div>
              <ol className="space-y-2.5 text-sm leading-relaxed text-muted list-decimal pl-5">
                <li>Menyelenggarakan pendidikan tinggi berkualitas dan relevan dengan kebutuhan dunia kerja.</li>
                <li>Mengembangkan kemampuan bisnis, akuntansi, dan kewirausahaan mahasiswa.</li>
                <li>Mendorong pembelajaran berbasis praktik dan pengalaman industri.</li>
                <li>Membangun kerja sama strategis dengan perusahaan dan institusi pendidikan.</li>
                <li>Menghasilkan lulusan yang mandiri, inovatif, dan berdaya saing.</li>
              </ol>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {[
              { icon: Shield, title: 'Integritas', desc: 'Menjunjung etika profesi, kejujuran, dan tanggung jawab akademik.' },
              { icon: Compass, title: 'Adaptif', desc: 'Responsif terhadap perkembangan bisnis digital dan teknologi akuntansi.' },
              { icon: Award, title: 'Berdaya Saing', desc: 'Mendorong kompetensi nyata dan kesiapan berkarier maupun berwirausaha.' },
            ].map((val, idx) => (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: 0.2 + idx * 0.06 }}
                whileHover={{ y: -3 }}
                className="rounded-xl border border-hairline bg-beige-soft p-6 transition-shadow hover:shadow-md"
              >
                <val.icon className="h-5 w-5 text-primary mb-2" />
                <h3 className="text-base font-bold text-primary">{val.title}</h3>
                <p className="mt-1 text-sm text-muted">{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* 2. Struktur Organisasi & Profil Pimpinan */}
      {currentSection === 'pimpinan' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {lecturers.slice(0, 3).map((leader, idx) => (
              <motion.div
                key={leader.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: idx * 0.07 }}
                whileHover={{ y: -3 }}
                className="overflow-hidden rounded-xl border border-hairline bg-white transition-shadow hover:shadow-md flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-beige">
                  <img
                    src={leader.photoUrl}
                    alt={leader.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="p-6 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <h2 className="text-base font-bold text-primary">{leader.name}</h2>
                    <p className="mt-0.5 text-xs font-semibold text-accent">{leader.role}</p>
                    <p className="mt-3 text-xs leading-relaxed text-muted">{leader.bio}</p>
                  </div>
                  <p className="pt-3 border-t border-hairline text-[11px] font-medium text-ink">
                    {leader.education}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="rounded-xl border border-hairline bg-beige-soft p-5 text-xs text-muted">
            Foto dan profil pimpinan saat ini merupakan data sementara untuk preview. Materi resmi akan diperbarui setelah disetujui pihak kampus.
          </div>
        </div>
      )}

      {/* 3. Dosen & Tenaga Ahli */}
      {currentSection === 'dosen' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {lecturers.map((dosen, idx) => (
              <motion.div
                key={dosen.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: idx * 0.06, ease: 'easeOut' }}
                whileHover={{ y: -3 }}
                className="overflow-hidden rounded-xl border border-hairline bg-white transition-shadow hover:shadow-md flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-beige">
                  <img
                    src={dosen.photoUrl}
                    alt={dosen.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h2 className="text-sm font-bold text-primary leading-snug">{dosen.name}</h2>
                    <p className="mt-1 text-xs font-semibold text-accent">{dosen.role}</p>
                    <p className="mt-2.5 text-xs leading-relaxed text-muted">{dosen.bio}</p>
                  </div>
                  <div className="pt-3 border-t border-hairline space-y-1">
                    <p className="text-[11px] text-muted">
                      <strong className="text-ink">Bidang:</strong> {dosen.expertise}
                    </p>
                    <p className="text-[11px] text-muted">{dosen.education}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="rounded-xl border border-hairline bg-beige-soft p-5 text-xs text-muted">
            Foto dan biodata dosen merupakan contoh sementara untuk keperluan preview klien.
          </div>
        </div>
      )}

      {/* 4. Akreditasi */}
      {currentSection === 'akreditasi' && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.06 }}
          className="rounded-xl border border-hairline bg-white p-6 sm:p-8 space-y-6"
        >
          <div className="flex items-center gap-2.5 text-primary">
            <Award className="h-5 w-5 text-accent" />
            <h2 className="text-xl font-semibold">Penjaminan Mutu &amp; Akreditasi</h2>
          </div>
          <p className="max-w-3xl text-sm leading-relaxed text-muted">
            {siteSettings.siteName} berkomitmen menjaga standar mutu pendidikan tinggi nasional. Dokumen dan status resmi akreditasi akan ditampilkan setelah penetapan resmi dari pihak kampus.
          </p>
          <div className="rounded-xl border border-hairline bg-beige-soft p-5 max-w-md">
            <p className="font-bold text-primary">S1 Akuntansi</p>
            <p className="mt-1 text-xs font-medium text-accent">Informasi resmi dalam tahap pembaruan</p>
          </div>
        </motion.div>
      )}

      {/* 5. Kemahasiswaan & Alumni */}
      {currentSection === 'kemahasiswaan' && (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.06 }}
            whileHover={{ y: -3 }}
            className="rounded-xl border border-hairline bg-white p-6 sm:p-8 space-y-3 transition-shadow hover:shadow-md"
          >
            <div className="flex items-center gap-2.5 text-primary">
              <Users className="h-5 w-5 text-accent" />
              <h2 className="text-xl font-semibold">Kegiatan &amp; Organisasi Mahasiswa</h2>
            </div>
            <p className="text-sm leading-relaxed text-muted">
              Ruang pengembangan kepemimpinan, komunitas bisnis digital, dan kewirausahaan bagi mahasiswa S1 Akuntansi untuk mengasah soft skill di luar perkuliahan.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.12 }}
            whileHover={{ y: -3 }}
            className="rounded-xl border border-hairline bg-beige p-6 sm:p-8 space-y-3 transition-shadow hover:shadow-md"
          >
            <h2 className="text-xl font-semibold text-primary">Jejaring Alumni</h2>
            <p className="text-sm leading-relaxed text-muted">
              Wadah silaturahmi dan kolaborasi karier lulusan guna mendukung mentoring mahasiswa serta informasi lowongan kerja dan peluang usaha.
            </p>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}
