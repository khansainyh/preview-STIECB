# System & User Workflow Specification (WORKFLOW.md)
## Portal Utama & Sistem PMB Terstruktur — STIE Cendikia Bangsa

### 1. Gambaran Arsitektur Alur (High-Level Flow)

```text
+-------------------------------------------------------------------+
|                        PORTAL PUBLIK (WEB)                        |
|  Beranda | Profil | Akademik (Prodi) | Admisi | Informasi | Kontak|
+-------------------------------------------------------------------+
         |                       |                       |
         | Baca info /           | Klik "Daftar /        | Kirim pesan
         | download brosur       | Masuk PMB"            | kontak umum
         v                       v                       v
+-----------------+    +-----------------------+    +---------------+
|  CMS KONTEN &   |    |   MODUL PMB & PORTAL  |    |  ADMIN PANEL  |
|  HALAMAN PUBLIK |    |   DASHBOARD CAMABA    |    |  (RBAC ROLES) |
+-----------------+    +-----------------------+    +---------------+
         ^                       ^                       ^
         |                       |                       |
         +-----------------------+-----------------------+
                                 |
                                 v
                  +------------------------------+
                  |  BACKEND REST API + AUTH/RBAC|
                  |  + File Storage + Email Mail |
                  +------------------------------+
                                 |
                                 v
                  +------------------------------+
                  |  RELATIONAL DATABASE (SQL)   |
                  +------------------------------+