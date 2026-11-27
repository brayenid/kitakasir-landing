# Product Requirements Document (PRD) — KitaKasir Landing Page

**Proyek:** `kitakasir-landing`  
**Produk:** KitaKasir (Sistem Kasir / POS & Manajemen Bisnis Multi-Outlet)  
**Domain Target:** `https://kitakasir.com` (atau subdomain landing yang terhubung ke dashboard & APK)  
**Referensi Gaya UI:** Minimalis & bersih seperti [SumoPod](https://sumopod.com/) (tipografi tegas, ruang kosong lega, aksen warna terkendali, fokus pada kejelasan produk)  
**Status:** Draft Perencanaan v1.0

---

## 1. Ringkasan Eksekutif & Tujuan

`kitakasir-landing` adalah halaman web pengenalan resmi (marketing landing page) untuk **KitaKasir**. Halaman ini bertujuan memperkenalkan ekosistem KitaKasir—yang terdiri dari **Aplikasi Kasir Android (offline-first)** dan **Web Dashboard Pemilik Usaha**—secara ringkas, jelas, dan meyakinkan tanpa elemen visual yang berlebihan.

### Tujuan Utama
1. **Edukasi Cepat (< 15 detik):** Pengunjung langsung memahami apa itu KitaKasir, untuk siapa, dan keunggulan utamanya sejak *above the fold*.
2. **Konversi Pendaftaran & Unduhan:** Mengarahkan pengunjung untuk langsung mendaftar akun dashboard (`Register`) atau mengunduh aplikasi kasir Android (`kitakasir-latest.apk`).
3. **Kredibilitas Produk:** Menampilkan fitur nyata yang sudah tersedia di ekosistem KitaKasir secara terstruktur dan mudah dipindai (*scannable*).

### Target Audiens
- **Pemilik UMKM F&B:** Kedai kopi, kafe, warung makan, restoran (butuh manajemen meja, QR self-service, shift kasir).
- **Pemilik Toko Retail:** Minimarket, toko kelontong, butik, toko serba ada (butuh stok cepat, kasbon/piutang, cetak struk cepat).
- **Owner Multi-Cabang:** Pengusaha dengan lebih dari 1 outlet yang ingin memantau seluruh cabang dan staf dari satu dashboard.

---

## 2. Prinsip Desain & Arah Visual (Inspirasi SumoPod)

Mengadaptasi kesederhanaan UI SumoPod yang modern, bersih, dan langsung pada inti pesan:

- **Sederhana & Minim Aksen:** Latar belakang dominan putih bersih (`#FFFFFF`) dan abu-abu sangat lembut (`#F9FAFB`) dengan garis tepi tipis (`#E5E7EB`). Hindari gradasi mencolok, bayangan tebal, atau dekorasi berlebihan.
- **Palet Warna Terkendali:**
  - **Teks Utama & Tombol Primer:** Hitam/Charcoal (`#111827`) atau Indigo KitaKasir (`#4F46E5`) secara konsisten.
  - **Teks Sekunder:** Abu-abu netral (`#4B5563` / `#6B7280`).
  - **Aksen Brand:** Menggunakan warna biru-indigo dari logo `kitakasir-primary.png` hanya pada titik fokus (logo, badge halus, atau highlight penting).
- **Tipografi Compact & Tegas:** Menggunakan font sans-serif modern (`Inter` atau `Plus Jakarta Sans`) dengan skala ukuran yang padat (*compact*) — *heading* tidak terlalu raksasa, *letter-spacing* rapat (`-0.02em` s.d. `-0.03em`), *line-height* efisien (`1.15–1.25` untuk judul, `1.5` untuk isi), serta paragraf ringkas 1–2 baris agar informasi cepat dipindai tanpa banyak scroll.
- **Tata Letak Terstruktur & Padat:** Grid 12 kolom yang rapi, jarak antar-seksi proporsional (tidak terlalu boros ruang vertikal), dan kartu fitur dengan border tipis 1px tanpa efek visual berlebihan.
- **Mobile-First & Cepat:** Tampilan tetap rapi di layar HP maupun desktop, waktu muat halaman < 1,5 detik.

---

## 3. Arsitektur Informasi & Struktur Halaman

Berikut urutan seksi halaman landing dari atas ke bawah:

### 3.1. Navbar (Sticky, Minimalis)
- **Kiri:** Logo KitaKasir (`kitakasir-primary.png`).
- **Tengah:** Tautan navigasi singkat: `Fitur`, `Ekosistem`, `Harga`, `FAQ`.
- **Kanan:** Tombol teks `Masuk` (ke halaman login dashboard) + tombol utama `Mulai Gratis` (ke halaman register).
- **Mobile:** Menu hamburger sederhana dengan daftar tautan dan 2 tombol CTA.

### 3.2. Hero Section (*Above the Fold*)
- **Badge Kecil (Opsional):** Informasi versi terbaru atau status singkat (misal: *"Aplikasi Kasir Android & Dashboard Cloud"*).
- **Headline Utama:** Singkat, tegas, berorientasi hasil — contoh:  
  > **"Kelola Kasir & Banyak Cabang dalam Satu Sistem Sederhana."**
- **Subheadline:** 1–2 kalimat menjelaskan bahwa KitaKasir menggabungkan aplikasi kasir Android yang tetap jalan saat offline dengan dashboard web real-time untuk pemilik usaha.
- **Primary & Secondary CTA:**
  - Tombol Utama: `Daftar Gratis` (mengarah ke registrasi dashboard).
  - Tombol Sekunder: `Unduh Aplikasi Android` (langsung memicu unduhan `GET /api/app/download` atau scroll ke bagian unduhan).
- **Visual Preview:** Tangkapan layar / mockup bersih dari Dashboard Web KitaKasir & tampilan Kasir Android dalam frame minimalis.

### 3.3. Strip Sorotan Utama (Key Highlights)
Baris horizontal 4 item ringkas dengan ikon monokrom tipis:
1. **Tetap Jalan Saat Offline** — Transaksi tetap tercatat meski internet putus, sinkron otomatis saat online.
2. **Multi-Cabang Terpusat** — Pantau omzet, stok, dan staf dari semua outlet dalam satu akun.
3. **QR Self-Service & Meja** — Pelanggan bisa pesan langsung dari meja tanpa antre.
4. **Update Otomatis & Ringan** — Aplikasi Android ringan dengan pembaruan langsung di dalam aplikasi.

### 3.4. Pengenalan Fitur Inti (Feature Grid)
Disajikan dalam grid 2x3 kartu bersih (border 1px, ikon sederhana, judul, deskripsi 2 baris):

1. **Kasir Cepat & Manajemen Shift**
   - Proses transaksi cepat, pembukaan/penutupan shift kasir, serta rekonsiliasi laci kas harian yang transparan.
2. **Inventaris & Quick Inventory**
   - Kelola produk, kategori, dan pembaruan stok secara massal maupun cepat agar tidak pernah kehabisan barang.
3. **Manajemen Meja & Self-Service Menu**
   - Atur denah/status meja dan sediakan menu digital berbasis QR yang langsung masuk ke layar *Live Orders*.
4. **Pelanggan, Loyalitas & Voucher**
   - Catat data pelanggan, atur poin loyalitas, buat kode voucher promo, serta pantau piutang/kasbon cabang.
5. **Kontrol Multi-Outlet & Staf (Macro Owner)**
   - Kelola banyak cabang, atur peran & hak akses staf, serta pantau log aktivitas operasional secara menyeluruh.
6. **Laporan Penjualan & Pajak**
   - Ringkasan omzet harian/bulanan, riwayat transaksi lengkap, hingga laporan pajak yang siap pakai.

### 3.5. Seksi Ekosistem (Aplikasi Android + Web Dashboard)
Pembagian 2 kolom bersih untuk menjelaskan peran masing-masing platform:
- **Aplikasi Kasir Android (Untuk Kasir di Lapangan):**
  - Antarmuka kasir cepat & ramah layar sentuh.
  - Mode offline-first dengan sinkronisasi cloud otomatis.
  - Menampilkan info versi APK terbaru secara dinamis dari `GET /api/app/version` + tombol unduh langsung `GET /api/app/download`.
- **Web Dashboard (Untuk Pemilik & Manajer):**
  - Pantau *Live Orders*, laporan omzet, stok, staf, dan pengaturan seluruh cabang dari browser desktop maupun HP.

### 3.6. Cara Mulai dalam 3 Langkah
Tiga blok bernomor (`01`, `02`, `03`) secara horizontal:
1. **Daftar Akun Gratis** — Buat akun pemilik usaha dan atur profil toko pertama Anda dalam hitungan menit.
2. **Tambahkan Produk & Staf** — Input daftar menu/barang melalui Dashboard Web atau fitur *Quick Inventory*.
3. **Mulai Transaksi** — Login di Aplikasi Kasir Android dan langsung terima pesanan secara real-time.

### 3.7. Seksi Harga (Transparan dalam IDR)
Mengikuti gaya kartu harga minimalis seperti SumoPod:
- Menggunakan mata uang Rupiah (IDR) yang jelas.
- Struktur fleksibel (misalnya: **Starter / Gratis**, **Pro**, dan **Bisnis / Multi-Outlet**) dengan daftar fitur yang mudah dibandingkan.
- *Catatan:* Detail nominal dan batas kuota per tier akan diselaraskan dengan konfigurasi `PlatformTiersPage` pada backend KitaKasir.

### 3.8. FAQ (Pertanyaan Umum)
Accordion sederhana (5–6 pertanyaan):
- Apakah KitaKasir tetap bisa digunakan jika internet mati?
- Bagaimana cara mengunduh dan memperbarui aplikasi Android KitaKasir?
- Apakah mendukung banyak cabang dalam satu akun?
- Apakah cocok untuk usaha F&B (kafe/restoran) maupun retail?
- Bagaimana keamanan data transaksi dan sinkronisasinya?

### 3.9. Final CTA Section
Blok sederhana di atas footer dengan satu pesan ajakan kuat:
- Judul: **"Siap Merapikan Operasional Usaha Anda?"**
- Subjudul: *"Mulai gunakan KitaKasir hari ini — gratis tanpa ribet."*
- Tombol: `Buat Akun Sekarang` & `Unduh APK Android`.

### 3.10. Footer
- Logo KitaKasir + deskripsi singkat 1 kalimat.
- Kolom tautan: **Produk** (Fitur, Harga, Unduh APK), **Perusahaan/Bantuan** (FAQ, Kontak/WhatsApp Support), **Legal** (Kebijakan Privasi, Syarat & Ketentuan).
- Hak cipta: `© 2026 KitaKasir. All rights reserved.`

---

## 4. Kebutuhan Fungsional & Integrasi

| Fitur / Elemen | Perilaku / Integrasi |
| :--- | :--- |
| Tombol **Masuk** | Mengarah ke `https://kitakasir.com/login` (atau URL dashboard aktif) |
| Tombol **Daftar Gratis** | Mengarah ke `https://kitakasir.com/register` |
| Tombol **Unduh APK Android** | Mengarah ke `https://kitakasir.com/api/app/download` |
| Info Versi APK (Opsional) | Fetch `GET https://kitakasir.com/api/app/version` untuk menampilkan nomor versi terbaru (mis. `v1.0.x`) dengan fallback statis jika offline/gagal |
| Navigasi Anchor | Smooth scroll ke `#fitur`, `#ekosistem`, `#harga`, `#faq` |
| FAQ Accordion | Interaktif buka/tutup tanpa library berat |

---

## 5. Rekomendasi Tech Stack

Karena ini adalah halaman landing statis/marketing yang mengutamakan kecepatan, SEO, dan kesederhanaan:

- **Framework:** **Astro** atau **Vite + React + TypeScript** (disarankan **Vite + React + Tailwind CSS** agar seragam dengan `apps/dashboard` di repo `KASIR`, atau **Astro + Tailwind CSS** untuk performa statis & SEO maksimal).
- **Styling:** Tailwind CSS v4 (utility-first, bundle CSS sangat kecil).
- **Ikon:** `lucide-react` (garis tipis, seragam, minimalis).
- **Deployment:** Static build (`dist/`) yang mudah di-serve lewat Nginx di VPS yang sama (`/var/www/kasir` atau subdomain terpisah).

---

## 6. Kebutuhan Non-Fungsional

- **Performa:** Skor Lighthouse Performance ≥ 95, SEO ≥ 95, Accessibility ≥ 95.
- **SEO Dasar:** Meta title, meta description, Open Graph tags (`og:title`, `og:description`, `og:image`), canonical URL, dan favicon KitaKasir.
- **Responsivitas:** Diuji pada viewport Mobile (`375px`), Tablet (`768px`), dan Desktop (`1280px`–`1440px`).
- **Aksesibilitas:** Kontras teks minimal WCAG AA, elemen semantik (`header`, `main`, `section`, `footer`), dan fokus keyboard yang jelas.

---

## 7. Rencana Implementasi (Milestones)

1. **Fase 1 — Inisialisasi Proyek & Design Tokens**
   - Setup project di `kitakasir-landing`, konfigurasi Tailwind CSS, font (`Plus Jakarta Sans` / `Inter`), dan aset logo (`kitakasir-primary.png` & favicon).
2. **Fase 2 — Implementasi Layout & Seksi Utama**
   - Membangun Navbar, Hero Section, Strip Sorotan, Grid Fitur Inti, dan Seksi Ekosistem (Android + Web).
3. **Fase 3 — Seksi Konversi & Interaktivitas**
   - Membangun Cara Mulai (3 Langkah), Tabel/Kartu Harga, FAQ Accordion, Final CTA, Footer, serta integrasi link `Register`, `Login`, dan `Download APK`.
4. **Fase 4 — Polish, SEO & Verifikasi**
   - Optimasi gambar/mockup, pengecekan responsif mobile-desktop, verifikasi build produksi, dan penyesuaian copywriting akhir.

---

## 8. Catatan / Keputusan yang Perlu Dikonfirmasi

Sebelum masuk ke tahap coding, beberapa detail berikut bisa dikonfirmasi (atau menggunakan default yang disarankan):
1. **Tech stack pilihan:** Vite + React + Tailwind CSS *(seragam dengan dashboard)* atau Astro + Tailwind CSS *(statis super cepat)*?
2. **Detail Harga / Tier:** Apakah ingin menampilkan harga paket secara langsung di landing page (jika ya, sebutkan nama paket & harganya) atau menggunakan teks *"Gratis untuk mulai / Hubungi kami"* dulu?
3. **Kontak Support:** Nomor WhatsApp atau email support resmi yang ingin ditampilkan di footer (misal: `support@kitakasir.com`).
