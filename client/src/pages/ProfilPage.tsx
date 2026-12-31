import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Award, Building2, Target, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';

type ProfilSection = 'tentang' | 'dosen' | 'akreditasi' | 'kemahasiswaan';

const SECTION_META: Record<
  ProfilSection,
  { title: string; subtitle: string }
> = {
  tentang: {
    title: 'Tentang & Visi Misi',
    subtitle: 'Identitas kelembagaan, visi, dan misi STIE Cendikia Bangsa.',
  },
  dosen: {
    title: 'Dosen & Tenaga Ahli',
    subtitle: 'Tenaga pengajar akademisi bergelar doktor dan praktisi industri aktif.',
  },
  akreditasi: {
    title: 'Akreditasi & Penjaminan Mutu',
    subtitle: 'Status akreditasi resmi BAN-PT dan LAMEMBA serta standar mutu kampus.',
  },
  kemahasiswaan: {
    title: 'Kemahasiswaan & Alumni',
    subtitle: 'Organisasi mahasiswa, inkubator bisnis, dan jaringan ikatan alumni.',
  },
};

export function ProfilPage() {
  const { section } = useParams<{ section?: string }>();
  const { lecturers, siteSettings } = useApp();

  const currentSection: ProfilSection =
    section === 'dosen' || section === 'akreditasi' || section === 'kemahasiswaan'
      ? section
      : 'tentang';

  const meta = SECTION_META[currentSection];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      {/* Header */}
      <div className="border-b border-hairline pb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          Profil Institusi
        </p>
        <h1 className="mt-1 text-3xl font-bold text-primary sm:text-4xl">
          {meta.title}
        </h1>
        <p className="mt-2 max-w-3xl text-base text-muted">{meta.subtitle}</p>
      </div>

      {/* 1. Tentang & Visi Misi */}
      {currentSection === 'tentang' && (
        <div className="space-y-8">
          <div className="rounded-xl border border-hairline bg-surface p-6 sm:p-8">
            <h2 className="text-xl font-bold text-primary">Mengenal {siteSettings.siteName}</h2>
            <p className="mt-3 text-base leading-relaxed text-ink">
              Berdiri dengan komitmen mencetak sarjana dan ahli madya ekonomi yang berintegritas, menguasai analisis bisnis modern, serta siap berkontribusi di ekosistem industri nasional maupun kewirausahaan.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-xl border border-hairline bg-white p-6 sm:p-8">
              <div className="mb-4 flex items-center gap-2.5 text-primary">
                <Target className="h-5 w-5 text-accent" />
                <h2 className="text-xl font-semibold">Visi Kami</h2>
              </div>
              <p className="text-base leading-relaxed text-ink">
                “Menjadi Sekolah Tinggi Ilmu Ekonomi yang unggul, inovatif, dan bereputasi di tingkat nasional dalam pengembangan ilmu manajemen, akuntansi, dan kewirausahaan berbasis teknologi pada tahun 2032.”
              </p>
            </div>

            <div className="rounded-xl border border-hairline bg-white p-6 sm:p-8">
              <div className="mb-4 flex items-center gap-2.5 text-primary">
                <Building2 className="h-5 w-5 text-accent" />
                <h2 className="text-xl font-semibold">Misi Institusi</h2>
              </div>
              <ul className="space-y-2.5 text-sm leading-relaxed text-muted list-disc pl-5">
                <li>Menyelenggarakan pendidikan tinggi ilmu ekonomi yang adaptif terhadap perkembangan ekonomi digital dan tata kelola modern.</li>
                <li>Melaksanakan penelitian terapan di bidang manajemen, akuntansi, dan perpajakan yang bermanfaat bagi UMKM dan korporasi.</li>
                <li>Membangun jejaring kemitraan strategis bersama industri untuk program magang, sertifikasi kompetensi, dan penempatan kerja lulusan.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* 2. Dosen & Tenaga Ahli */}
      {currentSection === 'dosen' && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {lecturers.map((dosen, idx) => (
            <motion.div
              key={dosen.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: idx * 0.06, ease: 'easeOut' }}
              whileHover={{ y: -3 }}
              className="rounded-xl border border-hairline bg-white p-6 transition-shadow hover:shadow-md"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-base font-bold text-primary">
                {dosen.name.split(' ')[0][0]}
                {dosen.name.split(' ')[1]?.[0] || ''}
              </div>
              <h2 className="text-base font-bold text-primary">{dosen.name}</h2>
              <p className="mt-1 text-xs font-medium text-accent">{dosen.role}</p>
              <p className="mt-3 text-xs text-muted">
                <strong className="text-ink">Bidang:</strong> {dosen.expertise}
              </p>
              <p className="mt-1 text-xs text-muted">{dosen.education}</p>
            </motion.div>
          ))}
        </div>
      )}

      {/* 3. Akreditasi */}
      {currentSection === 'akreditasi' && (
        <div className="rounded-xl border border-hairline bg-white p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-2.5 text-primary">
            <Award className="h-5 w-5 text-accent" />
            <h2 className="text-xl font-semibold">Status Akreditasi Program Studi &amp; Institusi</h2>
          </div>
          <p className="max-w-3xl text-sm leading-relaxed text-muted">
            Seluruh program studi di {siteSettings.siteName} telah terakreditasi resmi oleh BAN-PT dan LAMEMBA, dengan evaluasi kurikulum berkala setiap 2 tahun bersama dewan penasihat industri.
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 text-sm">
            {[
              { name: 'S1 Manajemen', status: 'Baik Sekali (BAN-PT)' },
              { name: 'S1 Akuntansi', status: 'Baik Sekali (LAMEMBA)' },
              { name: 'D3 Akuntansi & Perpajakan', status: 'Baik (BAN-PT)' },
              { name: 'S2 Magister Manajemen', status: 'Baik (LAMEMBA)' },
            ].map((item) => (
              <div key={item.name} className="rounded-xl border border-hairline bg-surface p-4">
                <p className="font-bold text-primary">{item.name}</p>
                <p className="mt-1 text-xs font-medium text-accent">{item.status}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. Kemahasiswaan & Alumni */}
      {currentSection === 'kemahasiswaan' && (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="rounded-xl border border-hairline bg-white p-6 sm:p-8 space-y-3">
            <div className="flex items-center gap-2.5 text-primary">
              <Users className="h-5 w-5 text-accent" />
              <h2 className="text-xl font-semibold">Organisasi &amp; Unit Kegiatan Mahasiswa</h2>
            </div>
            <p className="text-sm leading-relaxed text-muted">
              Mahasiswa aktif mengembangkan kepemimpinan melalui Badan Eksekutif Mahasiswa (BEM), Himpunan Mahasiswa Manajemen &amp; Akuntansi, Galeri Investasi Pasar Modal, serta Inkubator Bisnis Mahasiswa.
            </p>
          </div>
          <div className="rounded-xl border border-hairline bg-surface p-6 sm:p-8 space-y-3">
            <h2 className="text-xl font-semibold text-primary">Jejaring Ikatan Alumni</h2>
            <p className="text-sm leading-relaxed text-muted">
              Ikatan Alumni STIE Cendikia Bangsa tersebar di sektor perbankan nasional, BUMN, Kantor Akuntan Publik (KAP), konsultan pajak, hingga pendiri UMKM/startup yang aktif membimbing mahasiswa melalui program mentoring karier.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
