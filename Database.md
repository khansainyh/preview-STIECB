# Database Schema Specification (DATABASE.md)
## Portal Utama & Sistem PMB Terstruktur — STIE Cendikia Bangsa

### 1. Prinsip Desain Database
* **Relasional & Terstruktur:** Menggunakan database relasional (MySQL / PostgreSQL via Prisma ORM) dengan *foreign key* dan *enum* yang jelas agar integritas data terjaga.
* **Pemisahan Akun & Peran (RBAC):** Memisahkan tabel akun/auth dari detail profil camaba dan hak akses admin, sehingga mudah diperluas saat menambah peran di fase *Student Desk*.
* **Audit & Riwayat Status PMB:** Setiap perubahan status verifikasi/seleksi camaba dicatat ke tabel riwayat (`pmb_status_logs`) beserta catatan admin agar transparan dan mudah ditelusuri.
* **Konten Fleksibel:** Kanal **Berita**, **Pengumuman**, dan **Agenda** dikelola dalam struktur konten yang terorganisir dengan tipe/kategori yang jelas.

---

### 2. Ringkasan Entitas & Relasi Utama
* `users` (1) ── (0..1) `camaba_profiles`
* `users` (1) ── (0..1) `admin_profiles`
* `study_programs` (1) ── (0..*) `pmb_applications` (pilihan prodi 1 & pilihan prodi 2)
* `pmb_applications` (1) ── (0..*) `pmb_documents`
* `pmb_applications` (1) ── (0..*) `pmb_status_logs`
* `users` (1) ── (0..*) `cms_posts` (penulis/pengelola konten)
* `cms_posts` (1) ── (0..*) `cms_media` (galeri/lampiran)

---

### 3. Spesifikasi Tabel

#### A. Autentikasi & Peran Pengguna

##### `users`
Menyimpan kredensial dan peran dasar seluruh pengguna sistem (Camaba maupun Admin).
* `id` (`UUID` / `BIGINT` PK, auto-increment/unique)
* `full_name` (`VARCHAR(150)`, not null)
* `email` (`VARCHAR(150)`, unique, not null)
* `phone_wa` (`VARCHAR(30)`, nullable — wajib saat registrasi camaba)
* `password_hash` (`VARCHAR(255)`, not null)
* `role` (`ENUM`: `'CAMABA'`, `'SUPER_ADMIN'`, `'CONTENT_ADMIN'`, `'VERIFIER_ADMIN'`, not null)
* `is_active` (`BOOLEAN`, default `true`)
* `email_verified_at` (`TIMESTAMP`, nullable)
* `last_login_at` (`TIMESTAMP`, nullable)
* `created_at` (`TIMESTAMP`, default now)
* `updated_at` (`TIMESTAMP`, on update)

##### `admin_profiles`
Informasi tambahan khusus akun admin/staf pengelola.
* `id` (`BIGINT` PK)
* `user_id` (`BIGINT` FK -> `users.id`, unique, on delete cascade)
* `staff_code` (`VARCHAR(50)`, nullable)
* `department` (`VARCHAR(100)`, nullable)
* `notes` (`TEXT`, nullable)

---

#### B. Program Studi & PMB Terstruktur

##### `study_programs`
Daftar jurusan/program studi yang dikelola di panel admin dan muncul di portal akademik serta pilihan pendaftaran PMB.
* `id` (`BIGINT` PK)
* `code` (`VARCHAR(30)`, unique, nullable)
* `name` (`VARCHAR(150)`, not null — contoh: *S1 Akuntansi*, *S1 Manajemen*)
* `slug` (`VARCHAR(160)`, unique, not null)
* `degree_level` (`ENUM`: `'D3'`, `'S1'`, `'S2'`, default `'S1'`)
* `accreditation` (`VARCHAR(50)`, nullable)
* `short_description` (`TEXT`, not null)
* `curriculum_summary` (`LONGTEXT` / `TEXT`, nullable)
* `career_prospects` (`TEXT`, nullable)
* `is_open_pmb` (`BOOLEAN`, default `true` — aktif untuk dipilih camaba)
* `display_order` (`INT`, default `0`)
* `created_at` (`TIMESTAMP`)
* `updated_at` (`TIMESTAMP`)

##### `pmb_applications`
Data utama pendaftaran dan status seleksi satu calon mahasiswa.
* `id` (`BIGINT` PK)
* `registration_number` (`VARCHAR(40)`, unique, nullable — digenerate saat submit/terverifikasi, contoh: `PMB-2027-0001`)
* `user_id` (`BIGINT` FK -> `users.id`, unique, on delete cascade)
* `choice_1_program_id` (`BIGINT` FK -> `study_programs.id`, nullable)
* `choice_2_program_id` (`BIGINT` FK -> `study_programs.id`, nullable)
* `admission_track` (`VARCHAR(80)`, nullable — contoh: *Reguler*, *Prestasi*, *Rapor*)
* **Biodata Camaba:**
  * `nik` (`VARCHAR(25)`, nullable)
  * `birth_place` (`VARCHAR(100)`, nullable)
  * `birth_date` (`DATE`, nullable)
  * `gender` (`ENUM`: `'L'`, `'P'`, nullable)
  * `address` (`TEXT`, nullable)
  * `city` (`VARCHAR(100)`, nullable)
  * `province` (`VARCHAR(100)`, nullable)
  * `origin_school` (`VARCHAR(150)`, nullable)
  * `graduation_year` (`YEAR` / `INT`, nullable)
  * `parent_name` (`VARCHAR(150)`, nullable)
  * `parent_phone` (`VARCHAR(30)`, nullable)
* **Status & Verifikasi:**
  * `status` (`ENUM`: `'DRAFT'`, `'PENDING_VERIFICATION'`, `'NEEDS_REVISION'`, `'VERIFIED'`, `'ACCEPTED'`, `'REJECTED'`, default `'DRAFT'`)
  * `admin_note` (`TEXT`, nullable — catatan revisi/verifikasi terkini untuk camaba)
  * `verified_by` (`BIGINT` FK -> `users.id`, nullable)
  * `verified_at` (`TIMESTAMP`, nullable)
  * `submitted_at` (`TIMESTAMP`, nullable)
* `created_at` (`TIMESTAMP`)
* `updated_at` (`TIMESTAMP`)

##### `pmb_documents`
Menyimpan berkas/dokumen yang diunggah camaba secara bertahap.
* `id` (`BIGINT` PK)
* `application_id` (`BIGINT` FK -> `pmb_applications.id`, on delete cascade)
* `doc_type` (`ENUM`: `'PHOTO'`, `'ID_CARD'`, `'DIPLOMA_OR_GRADE'`, `'PAYMENT_PROOF'`, `'OTHER'`, not null)
* `label` (`VARCHAR(120)`, not null)
* `file_path` (`VARCHAR(255)`, not null — path privat di server/storage)
* `original_name` (`VARCHAR(255)`, not null)
* `mime_type` (`VARCHAR(80)`, not null)
* `file_size` (`INT`, not null — dalam bytes)
* `verification_status` (`ENUM`: `'PENDING'`, `'APPROVED'`, `'REJECTED'`, default `'PENDING'`)
* `review_note` (`VARCHAR(255)`, nullable)
* `uploaded_at` (`TIMESTAMP`, default now)

##### `pmb_status_logs`
Log perubahan status pendaftaran untuk keperluan audit dan jejak verifikasi.
* `id` (`BIGINT` PK)
* `application_id` (`BIGINT` FK -> `pmb_applications.id`, on delete cascade)
* `old_status` (`VARCHAR(40)`, nullable)
* `new_status` (`VARCHAR(40)`, not null)
* `note` (`TEXT`, nullable)
* `changed_by` (`BIGINT` FK -> `users.id`, nullable)
* `created_at` (`TIMESTAMP`, default now)

---

#### C. CMS Konten, Profil & Unduhan

##### `cms_posts`
Menampung konten dinamis untuk **Berita**, **Pengumuman**, dan **Agenda**.
* `id` (`BIGINT` PK)
* `post_type` (`ENUM`: `'NEWS'`, `'ANNOUNCEMENT'`, `'EVENT'`, not null)
* `title` (`VARCHAR(220)`, not null)
* `slug` (`VARCHAR(240)`, unique, not null)
* `excerpt` (`TEXT`, nullable)
* `content` (`LONGTEXT` / `TEXT`, not null)
* `cover_image_url` (`VARCHAR(255)`, nullable)
* `event_date` (`DATETIME`, nullable — relevan untuk `'EVENT'` / agenda)
* `event_location` (`VARCHAR(180)`, nullable)
* `is_published` (`BOOLEAN`, default `false`)
* `published_at` (`TIMESTAMP`, nullable)
* `author_id` (`BIGINT` FK -> `users.id`, nullable)
* `created_at` (`TIMESTAMP`)
* `updated_at` (`TIMESTAMP`)

##### `cms_galleries`
Menyimpan item foto/kegiatan untuk halaman **Galeri**.
* `id` (`BIGINT` PK)
* `title` (`VARCHAR(180)`, not null)
* `category` (`VARCHAR(100)`, nullable)
* `image_url` (`VARCHAR(255)`, not null)
* `caption` (`TEXT`, nullable)
* `taken_at` (`DATE`, nullable)
* `is_published` (`BOOLEAN`, default `true`)
* `created_at` (`TIMESTAMP`)

##### `cms_downloads`
Menyimpan file brosur, panduan PMB, dan dokumen resmi yang bisa diunduh publik.
* `id` (`BIGINT` PK)
* `title` (`VARCHAR(180)`, not null)
* `category` (`VARCHAR(100)`, nullable — contoh: *Brosur PMB*, *Panduan Akademik*, *Dokumen Publik*)
* `description` (`TEXT`, nullable)
* `file_url` (`VARCHAR(255)`, not null)
* `file_size` (`INT`, nullable)
* `download_count` (`INT`, default `0`)
* `is_published` (`BOOLEAN`, default `true`)
* `created_at` (`TIMESTAMP`)
* `updated_at` (`TIMESTAMP`)

##### `site_pages` & `site_settings`
Untuk mengelola konten halaman profil/informasi dasar serta pengaturan situs/kontak.
* `site_pages`: `id`, `page_key` (`ABOUT`, `VISION_MISSION`, `LECTURERS`, `ACCREDITATION`, `STUDENT_ALUMNI`, `ADMISSION_INFO`, `CONTACT`), `title`, `content` (`LONGTEXT`), `updated_by`, `updated_at`.
* `site_settings`: `id`, `setting_key` (unique — contoh: `site_name`, `tagline`, `address`, `email`, `phone_wa`, `maps_embed_url`, `theme_primary_color`, `theme_accent_color`), `setting_value` (`TEXT`), `updated_at`.

##### `contact_messages`
Menyimpan pesan masuk dari halaman **Kontak** publik.
* `id` (`BIGINT` PK)
* `sender_name` (`VARCHAR(150)`, not null)
* `sender_email` (`VARCHAR(150)`, not null)
* `sender_phone` (`VARCHAR(30)`, nullable)
* `subject` (`VARCHAR(180)`, nullable)
* `message` (`TEXT`, not null)
* `is_read` (`BOOLEAN`, default `false`)
* `created_at` (`TIMESTAMP`)