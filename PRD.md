# Product Requirements Document (PRD)
## Portal Utama & Sistem PMB Terstruktur — STIE Cendikia Bangsa

### 1. Ringkasan Produk
Portal Utama STIE Cendikia Bangsa adalah platform web informasi kampus resmi yang terintegrasi dengan sistem **Penerimaan Mahasiswa Baru (PMB) Terstruktur** dan **Content Management System (CMS)**. Portal ini berfungsi sebagai wajah digital kampus sekaligus kanal utama bagi calon mahasiswa untuk mendaftar akun, melengkapi berkas secara bertahap, dan memantau status seleksi.

* **Target Pengguna:** Calon mahasiswa baru (camaba), orang tua/wali, sekolah/mitra, dan tim internal kampus (admin).
* **Bahasa:** Bahasa Indonesia.
* **Arah Desain:** Bersih (*clean*), modern, profesional, dengan animasi mikro (*micro-interactions*) yang halus dan tidak berlebihan. Palet warna akan ditentukan kemudian (sementara gunakan warna netral + aksen profesional yang siap diganti saat aset *branding* klien masuk).
* **Arsitektur Dasar:** *Full-stack web app* (*frontend* React, backend REST API, *relational database*, di-*deploy* di VPS) agar fleksibel dikembangkan ke modul *Student Desk* nantinya.

---

### 2. Optimasi Struktur Menu & Navigasi (Sitemap)

Supaya *header* tidak terlalu padat tapi semua kanal tetap mudah dicari, struktur navigasi dioptimalkan menjadi **6 menu utama** (plus 1 tombol CTA di kanan):

| Menu Utama (*Header*) | Sub-menu / Isi Halaman | Keterangan |
| :--- | :--- | :--- |
| **Beranda** | Hero banner, ringkasan profil, program studi unggulan, berita/pengumuman terbaru, alur singkat PMB, dan CTA daftar. | Halaman pembuka utama. |
| **Profil** | • Tentang & Visi Misi<br>• Dosen & Tenaga Ahli<br>• Akreditasi<br>• Kemahasiswaan & Alumni | Semua informasi kelembagaan. |
| **Akademik** | Daftar & detail Program Studi (dinamis dari CMS: deskripsi, prospek karier, ringkasan kurikulum). | Mudah ditambah/ubah lewat admin. |
| **Admisi** | • Informasi Jalur & Syarat<br>• Brosur & Panduan<br>• Pendaftaran Online (PMB) | Pintu masuk utama calon mahasiswa. |
| **Informasi** | • Berita<br>• Pengumuman<br>• Agenda<br>• Galeri<br>• Unduhan Dokumen & Brosur | Optimasi kanal konten agar navbar tetap ringkas. |
| **Kontak** | Alamat kampus, peta lokasi, email, WhatsApp/medsos, dan formulir pesan singkat. | Kanal komunikasi publik. |
| **CTA Button** | **Daftar / Masuk PMB** | Mengarah ke halaman login/register akun camaba. |

---

### 3. Kebutuhan Fungsional (Functional Requirements)

#### A. Portal Publik (Pengunjung Umum)
1. **Beranda Dinamis:** Menampilkan banner utama, sorotan program studi, berita/pengumuman terbaru, dan ringkasan alur pendaftaran.
2. **Halaman Profil & Akademik:** Menampilkan halaman statis/dinamis profil kampus serta katalog program studi beserta detailnya.
3. **Kanal Informasi:**
   * Daftar & detail **Berita**, **Pengumuman**, dan **Agenda** (dengan filter kategori dan pencarian sederhana).
   * **Galeri** foto/kegiatan kampus.
   * **Pusat Unduhan** untuk brosur PMB dan dokumen publik (PDF).
4. **Halaman Kontak:** Menampilkan informasi kontak resmi dan *form* pertanyaan umum yang masuk ke panel admin/email.

#### B. Modul PMB Terstruktur & Dashboard Calon Mahasiswa (Camaba)
Karena belum ada *payment gateway* otomatis dan *workflow* lengkap masih fleksibel, alur dibuat sederhana dan bertahap (*progressive completion*):

1. **Registrasi & Login Akun:**
   * Camaba cukup mendaftar akun dengan **Nama Lengkap, Email, Nomor WhatsApp, dan Password** (tanpa harus langsung unggah berkas di awal).
   * Login/Logout menggunakan autentikasi aman serta fitur lupa password sederhana.
2. **Dashboard Camaba:**
   * **Indikator Progres:** Menampilkan status kelengkapan data (misal: Biodata → Prodi → Berkas → Submit/Verifikasi).
   * **Lengkapi Biodata:** Data diri, asal sekolah, kontak orang tua/wali, dan alamat.
   * **Pilih Program Studi & Jalur Masuk:** Mengambil data prodi yang aktif dari CMS (pilihan prodi 1 dan opsional prodi 2).
   * **Unggah Berkas Dokumen:** Upload berkas bertahap (misal: Pas Foto, KTP/KK, Ijazah/SKL/Rapor, dan *opsional* bukti transfer manual jika ada biaya pendaftaran). Format PDF/JPG/PNG dengan batas ukuran file.
   * **Status Verifikasi & Seleksi:** Menampilkan *badge* status real-time (`Draft` → `Menunggu Verifikasi` → `Perlu Perbaikan` → `Terverifikasi` → `Diterima` / `Belum Diterima`) beserta catatan dari admin bila ada.
   * **Cetak Bukti:** Tombol unduh/cetak **Bukti Pendaftaran** (dan Bukti Diterima saat status sudah lolos) dalam format siap cetak/PDF.
3. **Notifikasi:**
   * Perubahan status penting ditampilkan langsung di **dashboard camaba** dan dikirimkan melalui **email notifikasi otomatis**.

#### C. Panel Admin / CMS (Role-Based Access Control)
Terdapat **3 peran (*role*)** di dalam satu dashboard admin dengan hak akses berbeda:

| Role | Hak Akses Utama |
| :--- | :--- |
| **Admin Utama Kampus** | Akses penuh ke semua modul, kelola akun admin & *role*, kelola data Program Studi, kelola pengaturan situs/kontak, serta akses penuh CMS dan PMB. |
| **Admin Konten & Berita** | Kelola Berita, Pengumuman, Agenda, Galeri, Dokumen/Brosur Unduhan, serta halaman profil/informasi dasar. Tidak dapat mengubah data/status seleksi camaba. |
| **Admin Verifikasi Pendaftaran** | Melihat tabel daftar camaba, memfilter berdasarkan prodi/status, memeriksa kelengkapan biodata & berkas yang diunggah, mengubah status verifikasi/seleksi + memberi catatan revisi, serta **export data camaba (CSV/Excel)**. |

**Fitur Utama Panel Admin:**
1. **CMS Konten & Halaman:** CRUD (Create, Read, Update, Delete) untuk Berita, Pengumuman, Agenda, Galeri, Unduhan, serta editor informasi dasar halaman.
2. **Manajemen Program Studi:** CRUD daftar prodi, jenjang, deskripsi, dan status aktif/nonaktif untuk pendaftaran.
3. **Manajemen Pendaftar (PMB):**
   * Tabel camaba dengan pencarian, filter (prodi, status, tanggal daftar).
   * Halaman detail pendaftar untuk *preview* dokumen dan ubah status (`Menunggu Verifikasi`, `Perlu Perbaikan`, `Terverifikasi`, `Diterima`, `Belum Diterima`).
   * **Export Data** ke format CSV/Excel untuk kebutuhan rekap tim kampus.

---

### 4. Kebutuhan Non-Fungsional (Non-Functional Requirements)
* **Responsif:** Tampilan nyaman di desktop, tablet, dan ponsel (prioritas *mobile-friendly* karena mayoritas camaba akses dari HP).
* **Performa & SEO:** Struktur heading rapi, meta tag per halaman/berita, dan optimasi ukuran gambar agar loading cepat.
* **Keamanan Dasar:** Password terenkripsi (*hashing*), validasi tipe & ukuran file unggahan (terutama di folder berkas camaba agar tidak bisa diakses publik tanpa izin), serta pemisahan akses berdasarkan *role*.
* **Skalabilitas:** Struktur backend dan database dirancang modular agar ke depannya bisa langsung diintegrasikan atau disambungkan dengan modul **Student Desk** tanpa bongkar ulang.

---

### 5. Ruang Lingkup di Luar Fase Ini (*Out of Scope*)
* *Payment gateway* otomatis (cek mutasi/VA otomatis).
* Integrasi WhatsApp API otomatis berbayar (sementara cukup link manual atau notifikasi email).
* Modul akademik pasca-diterima (KRS, jadwal kuliah, KHS, LMS) — masuk ke proyek **Student Desk**.