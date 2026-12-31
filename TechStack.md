# Technical Stack Specification (TECH_STACK.md)
## Portal Utama & Sistem PMB Terstruktur — STIE Cendikia Bangsa

### 1. Prinsip Arsitektur
* **Modular & Siap Ekspansi:** Struktur folder dan service dipisah jelas (publik, PMB/camaba, CMS/admin) supaya gampang dikembangkan menjadi modul **Student Desk** di fase berikutnya tanpa bongkar ulang fondasi.
* **Cepat Diiterasi & Stabil di VPS:** Menggunakan stack JavaScript/TypeScript modern yang ringan di resource server, mudah didebug, dan mendukung alur pengembangan iteratif serta CI/CD.
* **Keamanan Berbasis Peran & Kepemilikan Data:** Pemisahan akses publik vs. terautentikasi (*role-based*), serta proteksi akses berkas pendaftar (camaba) agar tidak terekspos sembarangan.

---

### 2. Rekomendasi Stack Utama

#### A. Frontend (Portal Publik, Dashboard Camaba, & Panel CMS)
* **Framework & Build Tool:** **React** + **Vite**
  * Cocok untuk membangun UI yang responsif, interaktif, dan animatif (micro-interactions halus) dengan waktu build yang cepat.
* **Styling & Animasi:** **Tailwind CSS** + **Framer Motion** (atau CSS transitions ringan)
  * Memudahkan penataan layout bersih/modern dan pergantian palet warna nanti ketika aset *branding* STIE Cendikia Bangsa sudah final.
  * Animasi dibatasi pada transisi halus (fade/slide ringan, hover state, indikator progres) agar tetap profesional dan tidak mengganggu keterbacaan.
* **Routing & State / Data Fetching:** **React Router** + **TanStack Query** (atau state management sederhana sesuai kebutuhan)
  * Memudahkan pengelolaan status loading, caching data berita/prodi, dan alur multi-step di dashboard camaba.
* **Form & Validasi:** **React Hook Form** + **Zod**
  * Validasi input biodata, pilihan prodi, dan unggahan berkas langsung di sisi klien sebelum dikirim ke API.

#### B. Backend & API
* **Runtime & Framework:** **Node.js** + **Express** (atau **Fastify**)
  * Ringan, fleksibel untuk REST API, dan menyatu dengan ekosistem JS/TS di frontend.
* **Autentikasi & Otorisasi:**
  * **JWT (Access Token + Refresh Token)** atau sesi aman berbasis **HTTP-only Cookie** untuk membedakan sesi **Calon Mahasiswa (`CAMABA`)** dan **Admin (`SUPER_ADMIN`, `CONTENT_ADMIN`, `VERIFIER_ADMIN`)**.
  * **RBAC (Role-Based Access Control)** middleware untuk mengunci endpoint CMS vs. endpoint verifikasi/export PMB.
* **Upload & Validasi File:** **Multer** (dengan validasi MIME type & ukuran file, serta penyimpanan terpisah untuk aset publik vs. berkas pribadi camaba).
* **Export Data PMB:** **SheetJS (`xlsx`)** atau generator **CSV** di backend/frontend untuk mengunduh rekap data camaba sesuai filter.
* **Email Notifikasi:** **Nodemailer** (terhubung ke SMTP kampus atau layanan email transaksional) untuk mengirim notifikasi perubahan status pendaftaran/seleksi camaba.

#### C. Database & ORM
* **Database:** **MySQL** atau **PostgreSQL** (pilih salah satu yang paling nyaman di lingkungan VPS—keduanya sangat cocok untuk data relasional terstruktur seperti akun, prodi, berkas, status seleksi, dan konten CMS).
* **ORM / Query Layer:** **Prisma ORM**
  * Mempercepat skema migrasi tabel, relasi data camaba–berkas–status, dan query aman.

---

### 3. Infrastruktur & Deployment (VPS)
* **Server:** **VPS Linux (Ubuntu)**
* **Reverse Proxy & SSL:** **Nginx** + **Certbot (Let's Encrypt HTTPS)**
  * Menangani routing domain utama, kompresi gzip/brotli, caching aset statis, dan sertifikat SSL gratis.
* **Process Manager:** **PM2**
  * Menjaga service backend Node.js tetap hidup, auto-restart saat crash, dan memudahkan pemantauan log.
* **CI/CD (Opsional / Direkomendasikan):** **GitHub Actions**
  * Otomatisasi build & deploy ke VPS setelah push ke branch utama, sehingga revisi fitur/konten lebih rapi.
* **Backup Rutin:**
  * Backup berkala untuk database dan folder berkas unggahan camaba ke penyimpanan terpisah/aman.

---

### 4. Alternatif / Pertimbangan Tambahan
* **CMS Siap Pakai (WordPress / Headless CMS) vs. Custom Full-Stack:**
  * Karena portal ini menggabungkan **informasi kampus + dashboard login camaba bertahap + verifikasi & export data PMB**, pendekatan **custom full-stack (React + Node.js + Database)** lebih fleksibel dibanding memaksakan WordPress untuk alur status pendaftaran & hak akses khusus.
* **Penyimpanan File Berkas Camaba:**
  * Untuk tahap awal di VPS, berkas camaba bisa disimpan di direktori privat server (dilayani lewat endpoint terautentikasi, bukan URL publik terbuka) atau dialihkan ke object storage (seperti S3-compatible/Supabase Storage) bila volume file mulai besar.

---

### 5. Struktur Direktori Proyek (Gambaran Awal)
```text
stie-portal-pmb/
├── client/                 # React + Vite frontend
│   ├── src/
│   │   ├── pages/          # Halaman publik, auth, dashboard camaba, panel admin
│   │   ├── components/     # UI kit, navbar, footer, form, modal, status badge
│   │   ├── layouts/        # PublicLayout, CamabaLayout, AdminLayout
│   │   ├── services/       # API client & hooks
│   │   └── routes/         # Konfigurasi rute & proteksi role
├── server/                 # Node.js backend REST API
│   ├── src/
│   │   ├── controllers/    # Auth, CMS, Prodi, PMB Camaba, Verifikasi & Export
│   │   ├── middleware/     # Auth guard, RBAC role check, upload handler
│   │   ├── routes/         # Definisi endpoint API
│   │   ├── services/       # Email mailer, export CSV/XLSX, validasi
│   │   └── prisma/         # Schema & migrations database
└── docs/
    ├── PRD.md
    └── TECH_STACK.md