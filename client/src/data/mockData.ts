import type {
  CampusFacility,
  CampusPartner,
  CmsDownload,
  CmsGallery,
  CmsPost,
  InterestLead,
  Lecturer,
  PmbApplication,
  SiteSettings,
  StudyProgram,
  User,
} from '../types';

export const initialSiteSettings: SiteSettings = {
  siteName: 'STIE Cendikia Bangsa',
  tagline: 'Mencetak Lulusan Akuntansi yang Unggul dalam Bisnis Digital & Kewirausahaan',
  address: 'Jl. Tongkol No. 17, RT.2/RW.5, Kelurahan Jati, Kecamatan Pulo Gadung, Kota Jakarta Timur, DKI Jakarta 13220.',
  email: 'admisi@stiecendikiabangsa.ac.id',
  phoneWa: '0812-3456-7890',
  officeHours: 'Senin – Jumat: 08.00 – 16.30 WIB | Sabtu: 08.00 – 13.00 WIB',
};

export const initialStudyPrograms: StudyProgram[] = [
  {
    id: 1,
    code: 'AKT-S1',
    name: 'S1 Akuntansi',
    slug: 's1-akuntansi',
    degreeLevel: 'S1',
    accreditation: 'Dalam Proses Pembaruan Resmi',
    shortDescription:
      'Program studi unggulan yang memadukan penguasaan pelaporan keuangan, audit, dan perpajakan dengan penguatan kompetensi Bisnis Digital serta Kewirausahaan modern.',
    competencies: [
      'Akuntansi Keuangan, Auditing & Perpajakan',
      'Penguatan Bisnis Digital & Sistem Informasi Akuntansi Cloud',
      'Kewirausahaan & Analisis Kelayakan Bisnis',
    ],
    curriculumSummary: [
      'Gambaran Tahap Awal: Dasar Akuntansi, Ekonomi & Bisnis, Literasi Digital',
      'Penguatan Inti: Akuntansi Keuangan, Perpajakan, Audit & Sistem Informasi Akuntansi',
      'Konsentrasi Kompetensi: Bisnis Digital, Analisis Data Keuangan & Kewirausahaan',
      'Persiapan Karier: Praktikum Terapan, Magang Industri & Tugas Akhir',
    ],
    careerProspects: [
      'Akuntan / Auditor Internal & Publik',
      'Konsultan & Administrator Pajak',
      'Analis Keuangan & Bisnis Digital',
      'Entrepreneur / Manajer Keuangan UMKM & Startup',
    ],
    isOpenPmb: true,
    displayOrder: 1,
    tuitionEstimate: 'Akan diumumkan setelah penetapan resmi kampus',
    statusNotice:
      'Informasi detail kurikulum, jadwal akademik, biaya kuliah, dan persyaratan pendaftaran akan diperbarui setelah memperoleh penetapan resmi dari pihak STIE Cendikia Bangsa.',
  },
];

export const initialFacilities: CampusFacility[] = [
  {
    id: 1,
    name: 'Laboratorium Akuntansi & Perpajakan',
    category: 'Laboratorium',
    description:
      'Ruang praktikum komputer untuk simulasi software akuntansi, pelaporan keuangan digital, dan administrasi perpajakan.',
    imageUrl:
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 2,
    name: 'Ruang Kuliah Multimedia',
    category: 'Akademik',
    description:
      'Ruang belajar ber-AC yang dilengkapi proyektor interaktif, koneksi internet cepat, dan tata ruang kolaboratif.',
    imageUrl:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 3,
    name: 'Perpustakaan & Ruang Baca',
    category: 'Literasi',
    description:
      'Koleksi buku referensi akuntansi, manajemen, bisnis digital, jurnal ilmiah, serta area baca yang nyaman.',
    imageUrl:
      'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 4,
    name: 'Inkubator Bisnis & Ruang Diskusi',
    category: 'Kewirausahaan',
    description:
      'Wadah kolaborasi mahasiswa untuk merancang model bisnis digital, mentoring wirausaha, dan diskusi kelompok.',
    imageUrl:
      'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=900&q=80',
  },
];

export const initialPartners: CampusPartner[] = [
  {
    id: 1,
    name: 'Kantor Akuntan Publik (KAP) Mitra Nasional',
    sector: 'Audit & Assurance',
    collaborationType: 'Magang Bersertifikat & Praktisi Mengajar',
  },
  {
    id: 2,
    name: 'Konsultan Pajak & Keuangan Terdaftar',
    sector: 'Perpajakan',
    collaborationType: 'Workshop Perpajakan & Uji Kompetensi',
  },
  {
    id: 3,
    name: 'Jaringan Perbankan & Fintech',
    sector: 'Keuangan Digital',
    collaborationType: 'Kuliah Umum & Penyaluran Karier Lulusan',
  },
  {
    id: 4,
    name: 'Komunitas & Asosiasi UMKM Digital',
    sector: 'Kewirausahaan',
    collaborationType: 'Pendampingan Pembukuan & Inkubasi Bisnis',
  },
];

export const initialLecturers: Lecturer[] = [
  {
    id: 1,
    name: 'Dr. Hendra Wijaya, S.E., M.M.',
    role: 'Ketua STIE Cendikia Bangsa',
    expertise: 'Manajemen Strategis & Kewirausahaan',
    education: 'S3 Ilmu Manajemen (Contoh Profil Sementara)',
    photoUrl:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
    bio: 'Berpengalaman memimpin pengembangan kurikulum berbasis industri dan pendampingan strategi bisnis bagi UMKM serta institusi pendidikan.',
  },
  {
    id: 2,
    name: 'Dr. Ratna Dewi Kusuma, S.E., M.Ak., Ak., CA.',
    role: 'Wakil Ketua I Bidang Akademik',
    expertise: 'Akuntansi Keuangan & Auditing',
    education: 'S3 Ilmu Akuntansi (Contoh Profil Sementara)',
    photoUrl:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    bio: 'Fokus pada penjaminan mutu akademik, standar pelaporan keuangan, serta pembinaan kompetensi audit profesional mahasiswa.',
  },
  {
    id: 3,
    name: 'Siti Aminah, S.E., M.Ak., BKP.',
    role: 'Ketua Program Studi S1 Akuntansi',
    expertise: 'Perpajakan & Sistem Informasi Akuntansi',
    education: 'S2 Akuntansi (Contoh Profil Sementara)',
    photoUrl:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80',
    bio: 'Praktisi perpajakan dan dosen pembimbing praktikum software akuntansi yang aktif mengintegrasikan teknologi cloud di kelas.',
  },
  {
    id: 4,
    name: 'Budi Santoso, S.E., M.Sc.',
    role: 'Koordinator Penguatan Bisnis Digital',
    expertise: 'Bisnis Digital & Strategi UMKM',
    education: 'S2 Manajemen Bisnis (Contoh Profil Sementara)',
    photoUrl:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    bio: 'Mendampingi mahasiswa merancang model bisnis digital, analisis pasar, serta pengelolaan keuangan bagi rintisan usaha baru.',
  },
];

export const initialPosts: CmsPost[] = [
  {
    id: 1,
    postType: 'ANNOUNCEMENT',
    title: 'Informasi Awal Penerimaan Mahasiswa Baru (PMB) STIE Cendikia Bangsa',
    slug: 'informasi-awal-pmb-stie-cendikia-bangsa',
    excerpt:
      'Calon mahasiswa sudah dapat mengisi formulir minat dan berkonsultasi mengenai Program Studi S1 Akuntansi sambil menunggu penetapan resmi jadwal & biaya.',
    content:
      'STIE Cendikia Bangsa membuka kanal informasi dan formulir minat bagi calon mahasiswa baru yang tertarik bergabung di Program Studi S1 Akuntansi dengan penguatan kompetensi Bisnis Digital dan Kewirausahaan.\n\nDetail kurikulum, biaya kuliah, jadwal akademik, serta persyaratan pendaftaran resmi akan diperbarui segera setelah memperoleh penetapan dari pihak kampus.',
    coverImageUrl:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80',
    isPublished: true,
    publishedAt: '2026-12-28T09:00:00Z',
    authorName: 'Tim Admisi STIE CB',
  },
  {
    id: 2,
    postType: 'NEWS',
    title: 'Penguatan Kompetensi Bisnis Digital & Kewirausahaan di Program S1 Akuntansi',
    slug: 'penguatan-bisnis-digital-kewirausahaan-s1-akuntansi',
    excerpt:
      'Program S1 Akuntansi membekali mahasiswa dengan kombinasi literasi keuangan, teknologi akuntansi modern, dan jiwa kewirausahaan.',
    content:
      'Di era transformasi digital, peran seorang akuntan tidak lagi terbatas pada pencatatan manual. STIE Cendikia Bangsa merancang penguatan kompetensi Bisnis Digital dan Kewirausahaan agar lulusan S1 Akuntansi siap beradaptasi di perusahaan modern maupun membangun usaha mandiri.',
    coverImageUrl:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80',
    isPublished: true,
    publishedAt: '2026-12-20T10:30:00Z',
    authorName: 'Humas Kampus',
  },
  {
    id: 3,
    postType: 'EVENT',
    title: 'Sesi Konsultasi Program Studi & Pengenalan Kampus STIE Cendikia Bangsa',
    slug: 'sesi-konsultasi-prodi-pengenalan-kampus',
    excerpt:
      'Kesempatan bagi calon mahasiswa dan orang tua untuk mengenal profil kampus, prospek lulusan S1 Akuntansi, dan fasilitas belajar.',
    content:
      'Acara pengenalan kampus terbuka bagi siswa SMA/SMK/MA, orang tua, dan mitra sekolah. Peserta dapat berdiskusi langsung mengenai penguatan kompetensi Bisnis Digital & Kewirausahaan serta jalur konsultasi pendaftaran.',
    coverImageUrl:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80',
    eventDate: '2027-01-24T09:00:00Z',
    eventLocation: 'Auditorium Kampus STIE Cendikia Bangsa',
    isPublished: true,
    publishedAt: '2026-12-18T08:00:00Z',
    authorName: 'Panitia Admisi',
  },
  {
    id: 4,
    postType: 'NEWS',
    title: 'Penjajakan Kerja Sama Kemitraan Industri & Praktisi Keuangan',
    slug: 'penjajakan-kerja-sama-kemitraan-industri',
    excerpt:
      'STIE Cendikia Bangsa terus memperluas kolaborasi dengan dunia usaha dan kantor profesional guna mendukung pengembangan mahasiswa.',
    content:
      'Melalui jejaring kemitraan, mahasiswa diharapkan memperoleh akses kuliah tamu dari praktisi, pelatihan kompetensi, serta peluang magang yang relevan dengan bidang akuntansi dan bisnis digital.',
    coverImageUrl:
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80',
    isPublished: true,
    publishedAt: '2026-12-10T14:00:00Z',
    authorName: 'Bidang Kerja Sama',
  },
];

export const initialGalleries: CmsGallery[] = [
  {
    id: 1,
    title: 'Kegiatan Wisuda & Pengukuhan Lulusan',
    category: 'Akademik',
    imageUrl:
      'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=900&q=80',
    caption: 'Dokumentasi kegiatan akademik dan seremoni kampus.',
    takenAt: '2026-11-14',
  },
  {
    id: 2,
    title: 'Seminar & Kuliah Umum Praktisi',
    category: 'Seminar',
    imageUrl:
      'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=900&q=80',
    caption: 'Diskusi interaktif mengenai perkembangan ekonomi dan bisnis digital.',
    takenAt: '2026-10-22',
  },
  {
    id: 3,
    title: 'Laboratorium Komputer & Akuntansi',
    category: 'Fasilitas',
    imageUrl:
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=900&q=80',
    caption: 'Fasilitas praktikum software akuntansi dan administrasi perpajakan.',
    takenAt: '2026-09-08',
  },
  {
    id: 4,
    title: 'Kolaborasi Kewirausahaan Mahasiswa',
    category: 'Kemahasiswaan',
    imageUrl:
      'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=900&q=80',
    caption: 'Ruang diskusi dan pameran proyek bisnis mahasiswa.',
    takenAt: '2026-11-28',
  },
];

export const initialDownloads: CmsDownload[] = [
  {
    id: 1,
    title: 'Brosur Ringkas STIE Cendikia Bangsa (Versi Preview)',
    category: 'Brosur PMB',
    description: 'Gambaran profil kampus dan Program Studi S1 Akuntansi beserta penguatan Bisnis Digital & Kewirausahaan.',
    fileSizeLabel: '2.1 MB • PDF',
    downloadCount: 248,
    updatedAt: '2026-12-27',
  },
  {
    id: 2,
    title: 'Panduan Awal Konsultasi & Pendaftaran PMB',
    category: 'Panduan PMB',
    description: 'Panduan mengisi formulir minat dan langkah tindak lanjut bersama tim admisi (diperbarui setelah penetapan resmi).',
    fileSizeLabel: '980 KB • PDF',
    downloadCount: 164,
    updatedAt: '2026-12-27',
  },
];

export const initialLeads: InterestLead[] = [
  {
    id: 1,
    fullName: 'Farhan Alamsyah',
    phoneWa: '081234500112',
    email: 'farhan.alamsyah@example.com',
    originSchool: 'SMA Negeri 3 Depok',
    graduationYear: '2026',
    programInterest: 'S1 Akuntansi (Bisnis Digital & Kewirausahaan)',
    purpose: 'Ingin menanyakan estimasi biaya kuliah dan jadwal pembukaan PMB resmi.',
    createdAt: '2026-12-30T11:20:00Z',
  },
  {
    id: 2,
    fullName: 'Citra Dewi Lestari',
    phoneWa: '085712340099',
    email: '',
    originSchool: 'SMK Negeri 2 Bogor',
    graduationYear: '2026',
    programInterest: 'S1 Akuntansi',
    purpose: 'Konsultasi pendaftaran awal dan informasi beasiswa.',
    createdAt: '2026-12-31T09:15:00Z',
  },
];

export const demoUsers: User[] = [
  {
    id: 101,
    fullName: 'Nadia Putri Maharani',
    email: 'nadia.camaba@example.com',
    phoneWa: '081298765432',
    role: 'CAMABA',
    isActive: true,
    lastLoginAt: '2026-12-31T10:15:00Z',
  },
  {
    id: 1,
    fullName: 'Drs. Arif Rahman (Super Admin)',
    email: 'superadmin@stiecendikiabangsa.ac.id',
    role: 'SUPER_ADMIN',
    isActive: true,
    lastLoginAt: '2026-12-31T08:00:00Z',
  },
  {
    id: 2,
    fullName: 'Rina Marlina (Admin Konten)',
    email: 'konten@stiecendikiabangsa.ac.id',
    role: 'CONTENT_ADMIN',
    isActive: true,
    lastLoginAt: '2026-12-30T15:30:00Z',
  },
  {
    id: 3,
    fullName: 'Bagus Pratama (Admin Verifikasi)',
    email: 'verifikasi@stiecendikiabangsa.ac.id',
    role: 'VERIFIER_ADMIN',
    isActive: true,
    lastLoginAt: '2026-12-31T09:45:00Z',
  },
];

export const initialApplications: PmbApplication[] = [
  {
    id: 1,
    registrationNumber: 'PMB-2027-0001',
    userId: 101,
    applicantName: 'Nadia Putri Maharani',
    applicantEmail: 'nadia.camaba@example.com',
    applicantWa: '081298765432',
    choice1ProgramId: 1,
    choice2ProgramId: null,
    admissionTrack: 'Jalur Reguler',
    nik: '3276055408080003',
    birthPlace: 'Depok',
    birthDate: '2008-08-14',
    gender: 'P',
    address: 'Jl. Melati Indah Blok C4 No. 12, Sukmajaya',
    city: 'Kota Depok',
    province: 'Jawa Barat',
    originSchool: 'SMA Negeri 1 Depok',
    graduationYear: '2026',
    parentName: 'Hendra Maharani',
    parentPhone: '081311223344',
    status: 'NEEDS_REVISION',
    adminNote:
      'Scan rapor semester 1–5 halaman nilai masih kurang jelas (terpotong di bagian kanan). Mohon unggah ulang dengan resolusi yang lebih terang.',
    submittedAt: '2026-12-29T13:20:00Z',
    verifiedAt: null,
    documents: [
      {
        id: 1,
        applicationId: 1,
        docType: 'PHOTO',
        label: 'Pas Foto 3x4 Latar Merah',
        fileName: 'pas-foto-nadia.jpg',
        mimeType: 'image/jpeg',
        fileSize: 342000,
        verificationStatus: 'APPROVED',
        uploadedAt: '2026-12-29T13:10:00Z',
      },
      {
        id: 2,
        applicationId: 1,
        docType: 'ID_CARD',
        label: 'KTP / Kartu Keluarga',
        fileName: 'kk-nadia-putri.pdf',
        mimeType: 'application/pdf',
        fileSize: 780000,
        verificationStatus: 'APPROVED',
        uploadedAt: '2026-12-29T13:12:00Z',
      },
      {
        id: 3,
        applicationId: 1,
        docType: 'DIPLOMA_OR_GRADE',
        label: 'Rapor Semester 1–5 / Ijazah',
        fileName: 'rapor-sem-1-5.pdf',
        mimeType: 'application/pdf',
        fileSize: 1240000,
        verificationStatus: 'REJECTED',
        reviewNote: 'Halaman nilai semester 4 terpotong',
        uploadedAt: '2026-12-29T13:15:00Z',
      },
    ],
    statusLogs: [
      {
        id: 1,
        oldStatus: null,
        newStatus: 'DRAFT',
        note: 'Akun calon mahasiswa dibuat.',
        changedByName: 'Sistem',
        createdAt: '2026-12-29T12:50:00Z',
      },
      {
        id: 2,
        oldStatus: 'DRAFT',
        newStatus: 'PENDING_VERIFICATION',
        note: 'Camaba mengajukan verifikasi berkas.',
        changedByName: 'Nadia Putri Maharani',
        createdAt: '2026-12-29T13:20:00Z',
      },
      {
        id: 3,
        oldStatus: 'PENDING_VERIFICATION',
        newStatus: 'NEEDS_REVISION',
        note: 'Scan rapor semester 1–5 halaman nilai masih kurang jelas (terpotong di bagian kanan).',
        changedByName: 'Bagus Pratama (Admin Verifikasi)',
        createdAt: '2026-12-30T10:05:00Z',
      },
    ],
  },
];
