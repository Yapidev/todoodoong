# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Pengguna utama:** Mahasiswa dan pelajar yang mengelola tugas kuliah, proyek, serta tenggat waktu (*deadline*) harian maupun mingguan secara mandiri.
- **Situasi & pekerjaan utama:** Mencatat tugas baru dengan cepat saat mendapat instruksi, melacak progres dari *Belum Mulai* ke *Sedang Berjalan* hingga *Selesai*, memecah tugas besar menjadi subtugas, serta memantau tenggat dan prioritas tanpa hambatan proses pendaftaran atau login.

## Product Purpose

Todoodoong adalah aplikasi manajemen tugas berbasis web yang gratis dan *offline-first*. Aplikasi ini memungkinkan pengguna langsung mencatat, mengurutkan, dan menyelesaikan tugas dari berbagai sudut pandang (*Kanban*, *Tabel*, *List*, dan *Checkbox*) di perangkat mereka sendiri. Keberhasilan berarti pengguna dapat membuka aplikasi dan langsung mengelola daftar tugas serta tenggatnya secara cepat, andal, dan tanpa gangguan, baik saat online maupun offline.

## Positioning

Manajemen tugas multi-tampilan (*Kanban* dengan *drag-and-drop* lintas kolom & pengurutan ulang, *Tabel*, *List*, *Checkbox*) yang berjalan **100% lokal di browser (`localStorage`)** tanpa akun, tanpa backend, dan tanpa pelacakan — namun tetap mendukung instalasi PWA offline, sinkronisasi otomatis antar-tab, serta pencadangan manual melalui impor/ekspor JSON.

## Operating Context

- Digunakan langsung di browser desktop maupun mobile (serta dapat diinstal sebagai PWA untuk penggunaan offline).
- Seluruh data tersimpan di `localStorage` perangkat pengguna dengan sinkronisasi real-time antar-tab browser.
- Mendukung alur kerja cepat melalui pintasan keyboard (`N` untuk tambah tugas, `/` untuk pencarian, `1–4` untuk ganti tampilan) serta interaksi sentuh (*touch*) dan *drag-and-drop* pada papan Kanban.

## Capabilities and Constraints

- **Fitur terkonfirmasi:**
  - Papan *Kanban* 3 kolom (*Belum Mulai*, *Sedang Berjalan*, *Selesai*) dengan *drag-and-drop* (mouse, sentuh, dan keyboard) serta *quick add* langsung di kolom.
  - Empat mode tampilan yang dapat diganti dan diingat preferensinya: *Kanban*, *Tabel*, *List*, dan *Checkbox*.
  - Prioritas, tenggat waktu (*due date*) dengan penandaan keterlambatan untuk tugas aktif, subtugas berprogres, pencarian, filter status, dan pengurutan (terbaru, terlama, prioritas, tenggat).
  - Konfirmasi hapus dengan aksi *Urungkan* (*undo*), pembersihan massal tugas selesai, mode terang/gelap (mengikuti sistem atau manual), impor/ekspor data JSON, serta migrasi otomatis skema `localStorage` lama.
- **Batasan permanen:**
  - Tetap **100% lokal (`localStorage` / *offline-first*)** tanpa akun, tanpa backend, dan tanpa layanan pelacakan.
  - Bahasa antarmuka utama adalah **Bahasa Indonesia** (terminologi inti: *Belum Mulai*, *Sedang Berjalan*, *Selesai*, *Tenggat*, *Prioritas*, *Urungkan*).
  - Terbuka sebagai proyek *open-source* berlisensi MIT.

## Brand Commitments

- **Nama produk:** Todoodoong.
- **Bahasa & nada:** Bahasa Indonesia yang ringkas, langsung, dan ramah untuk keseharian mahasiswa/pelajar (contoh tagline yang digunakan: *"Catat tugas, atur urutan, pilih tampilan sesuai kebutuhanmu."*).
- **Aset identitas terkonfirmasi:** Logo aplikasi (`public/logo.png`) dan ikon PWA (`public/manifest.json` serta aset ikon di `public/`).

## Evidence on Hand

- **Live demo:** `https://todoodoong.vercel.app`
- **Repositori publik:** `https://github.com/Yapidev/todoodoong` (lisensi MIT di `LICENSE`, panduan kontribusi di `CONTRIBUTING.md`, CI workflow di `.github/workflows/ci.yml`).
- **Aset & dokumentasi yang ada:** `README.md`, `public/screenshot.png`, `public/logo.png`, `public/manifest.json`.
- **Yang belum ada (jangan dikarang):** Testimoni pengguna, jumlah pengguna aktif, studi kasus, atau klaim benchmark eksternal.

## Product Principles

1. **Langsung pakai tanpa hambatan:** Tanpa registrasi, tanpa login, dan tanpa ketergantungan jaringan — begitu dibuka, pengguna langsung bisa mencatat dan mengatur tugas.
2. **Privasi dan kendali penuh di perangkat pengguna:** Seluruh data hidup di browser pengguna dengan jalur keluar-masuk yang transparan lewat impor/ekspor JSON.
3. **Satu data, tampilan fleksibel:** Tugas yang sama dapat dilihat sebagai alur kerja (*Kanban*), ringkasan terstruktur (*Tabel*), daftar ringkas (*List*), atau daftar periksa (*Checkbox*) sesuai kebutuhan saat itu.
4. **Kejelasan tenggat tanpa kecemasan palsu:** Prioritas dan tenggat harus membantu mahasiswa memfokuskan tugas yang masih aktif, bukan menandai pekerjaan yang sudah tuntas sebagai terlambat.

## Accessibility & Inclusion

- Mendukung pengoperasian penuh lewat keyboard (termasuk *drag-and-drop* Kanban berbasis keyboard dan pintasan `N`, `/`, `1–4`) serta interaksi sentuh yang rapi di perangkat mobile.
- Standar kepatuhan formal (seperti audit WCAG AA/AAA menyeluruh) belum ditetapkan sebagai syarat wajib saat ini.
