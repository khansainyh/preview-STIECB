# Design System & UI/UX Specification (DESIGN.md)
## Portal Utama & Sistem PMB Terstruktur — STIE Cendikia Bangsa

### 1. Prinsip & Arah Visual
* **Karakter:** Bersih (*clean*), modern, terpercaya, dan profesional khas institusi pendidikan tinggi.
* **Animatif tapi Terkendali:** Menggunakan *micro-interactions* halus (transisi *fade-in*, *slide-up* tipis saat *scroll*, *hover state* lembut pada kartu/tombol, dan transisi *stepper* di dashboard PMB). Hindari animasi mencolok, gradien keras, atau elemen warna pastel/neon berlebihan.
* **Fleksibel untuk Rebranding:** Seluruh warna utama dan aksen didefinisikan lewat *CSS variables* / *design tokens* di Tailwind CSS agar mudah disesuaikan ketika klien menyerahkan logo dan panduan warna resmi.
* **Mobile-First & Scannable:** Prioritas keterbacaan di layar ponsel (karena mayoritas calon mahasiswa mengakses informasi dan mengisi PMB dari HP).

---

### 2. Sistem Warna (Placeholder Tokens)
> Gunakan token semantik agar pergantian tema warna nantinya cukup diubah dari satu file (`index.css` / `tailwind.config.js`).

| Token | Nilai Sementara (Netral–Profesional) | Penggunaan |
| :--- | :--- | :--- |
| `--color-primary` | `#0F2A4A` (Deep Academic Navy) | Header aksen, tombol utama (CTA), heading penting, *active state*. |
| `--color-primary-hover` | `#163B66` | Hover state tombol utama. |
| `--color-accent` | `#C89B3C` (Muted Gold) | Aksen tipis (badge unggulan, garis indikator aktif, sorotan CTA sekunder). |
| `--color-bg` | `#FFFFFF` | Latar belakang utama halaman. |
| `--color-surface` | `#F6F7F9` | Latar kartu, section selang-seling, sidebar dashboard. |
| `--color-border` | `#E2E5EB` | Garis pemisah tipis (*hairline border*) kartu, tabel, input. |
| `--color-text-primary` | `#1A202C` | Teks utama dan judul. |
| `--color-text-secondary` | `#4A5568` | Teks paragraf sekunder, meta info, label form. |

**Warna Status Semantik (PMB & CMS):**
* `Draft`: Abu-abu netral (`#64748B` / bg `#F1F5F9`)
* `Menunggu Verifikasi`: Biru/Kuning lembut (`#B45309` / bg `#FEF3C7`)
* `Perlu Perbaikan`: Oranye/Merah lembut (`#C2410C` / bg `#FFEDD5`)
* `Terverifikasi`: Biru informatif (`#1D4ED8` / bg `#DBEAFE`)
* `Diterima`: Hijau tenang (`#15803D` / bg `#DCFCE7`)
* `Belum Diterima`: Merah netral (`#B91C1C` / bg `#FEE2E2`)

---

### 3. Tipografi & Hierarki
* **Font Utama (Sans-Serif):** **Inter** atau **Plus Jakarta Sans** (bersih, modern, sangat mudah dibaca untuk teks akademik, form, maupun tabel data).
* **Skala Tipografi (Desktop → Mobile):**
  * `H1` (Hero): `48px` → `32px`, Bold (`700`), *line-height* `1.15`
  * `H2` (Judul Section): `32px` → `24px`, SemiBold (`600`), *line-height* `1.25`
  * `H3` (Judul Kartu / Sub-section): `20px` → `18px`, SemiBold (`600`), *line-height* `1.35`
  * `Body`: `16px` → `15px`, Regular (`400`), *line-height* `1.65`
  * `Caption / Meta`: `13px`, Medium (`500`), untuk tanggal berita, badge status, dan helper text.

---

### 4. Layout & Pola Antarmuka

#### A. Portal Publik (`PublicLayout`)
* **Navbar (Sticky, Tinggi 72px):**
  * Kiri: Logo STIE Cendikia Bangsa.
  * Tengah: `Beranda` · `Profil ▾` · `Akademik` · `Admisi ▾` · `Informasi ▾` · `Kontak`.
  * Kanan: Tombol CTA solid **Daftar / Masuk PMB**.
  * Mobile: *Hamburger menu* dengan *drawer* vertikal yang rapi.
* **Struktur Halaman Beranda:**
  1. **Hero Section:** Headline singkat + subheadline + 2 tombol (Daftar PMB / Jelajahi Program Studi) + foto/visual kampus bersih.
  2. **Ringkasan Profil & Nilai Utama:** 3–4 poin ringkas keunggulan kampus dalam layout grid bersih (tanpa *bento grid* yang penuh sesak).
  3. **Program Studi:** Kartu prodi dinamis dengan link ke halaman detail.
  4. **Alur Pendaftaran PMB:** 4 langkah horizontal/vertikal sederhana (Daftar Akun → Lengkapi Data & Berkas → Verifikasi → Pengumuman).
  5. **Informasi Terbaru:** Tab atau bagian terpisah untuk **Berita**, **Pengumuman**, dan **Agenda**.
  6. **Footer:** Ringkasan profil, tautan cepat menu, alamat/kontak resmi, dan ikon media sosial.

#### B. Dashboard Calon Mahasiswa (`CamabaLayout`)
* **Sidebar / Top Nav Ringkas:** `Ringkasan` · `Biodata` · `Program Studi` · `Upload Berkas` · `Status & Cetak Bukti` · `Keluar`.
* **Elemen Kunci:**
  * **Progress Bar / Stepper** di bagian atas untuk menunjukkan kelengkapan pendaftaran secara visual.
  * **Upload Dropzone:** Jelas menampilkan format yang diterima (`PDF/JPG/PNG`), batas ukuran, pratinjau file yang sudah diunggah, dan tombol ganti file.
  * **Banner Status & Catatan Admin:** Menonjol di bagian atas ringkasan (terutama saat status `Perlu Perbaikan` atau `Diterima`).
  * **Tombol Cetak Bukti:** Tampilan cetak khusus (`@media print` / PDF) yang rapi dan formal seperti surat resmi kampus.

#### C. Panel Admin / CMS (`AdminLayout`)
* **Sidebar Kiri (Menyesuaikan *Role*):**
  * `Dashboard Ringkas` (statistik konten & jumlah pendaftar)
  * `Program Studi` (*Admin Utama*)
  * `CMS Konten` — Berita, Pengumuman, Agenda, Galeri, Unduhan (*Admin Utama & Admin Konten*)
  * `PMB / Pendaftar` — Tabel Camaba & Verifikasi (*Admin Utama & Admin Verifikasi*)
  * `Pengaturan & Akun Admin` (*Admin Utama*)
* **Pola Tabel Data (Daftar Camaba):**
  * Search bar, filter dropdown (Prodi, Status, Tanggal), tombol **Export CSV/Excel**, pagination rapi.
  * Halaman detail pendaftar model *split view*: sisi kiri biodata & form ubah status + catatan, sisi kanan pratinjau dokumen/berkas langsung.

---

### 5. Pedoman Animasi & Interaksi (Framer Motion)
* **Durasi standar:** `200ms – 350ms` dengan kurva `easeOut` agar terasa responsif dan ringan.
* **Yang dianimasikan:**
  * *Entrance* ringan saat halaman/section pertama kali masuk viewport (`opacity: 0 → 1`, `y: 12 → 0`).
  * Dropdown navbar dan modal dengan transisi halus.
  * Perubahan tab dan *loading skeleton* saat data dari API sedang dimuat.
* **Aksesibilitas:** Hormati preferensi `prefers-reduced-motion` pada perangkat pengguna.