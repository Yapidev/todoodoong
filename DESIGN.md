---
name: Todoodoong
description: Catat tugas, atur urutan, pilih tampilan sesuai kebutuhanmu.
colors:
  sky-prism: "#0284c7"
  sky-prism-dark: "#38bdf8"
  rose-alert: "#e11d48"
  emerald-clear: "#047857"
  amber-focus: "#d97706"
  mist-canvas: "#cfe2f5"
  abyss-canvas: "#070d19"
  ink-primary: "#0b1324"
  ink-muted: "#334155"
  snow-primary: "#f8fafc"
  snow-muted: "#cbd5e1"
typography:
  headline:
    fontFamily: "Geist, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Geist, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Geist, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.45
    letterSpacing: "-0.01em"
  label:
    fontFamily: "Geist, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.06em"
  mono:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "0.625rem"
    fontWeight: 500
    lineHeight: 1.2
rounded:
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  pill: "9999px"
spacing:
  xs: "6px"
  sm: "10px"
  md: "16px"
  lg: "24px"
components:
  button-primary:
    backgroundColor: "{colors.sky-prism}"
    textColor: "{colors.snow-primary}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
  button-danger:
    backgroundColor: "{colors.rose-alert}"
    textColor: "{colors.snow-primary}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
  card-task:
    backgroundColor: "{colors.mist-canvas}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.md}"
    padding: "12px 14px"
  input-glass:
    backgroundColor: "{colors.mist-canvas}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.sm}"
    padding: "10px 14px"
---

# Design System: Todoodoong

## Overview

**Creative North Star: "The Clear Glass Desk"**

Todoodoong adalah ruang kerja tugas harian bergaya *Transparent Liquid Glass* yang menempatkan keterbacaan dan kecepatan interaksi di atas dekorasi. Permukaan kaca bening dengan tepi spekular tipis membiarkan gradasi atmosfer latar menembus lembut tanpa mengorbankan kontras teks maupun performa GPU.

Seluruh antarmuka dibangun dalam mode *Operate*: mahasiswa dan pelajar dapat memindai status tugas, menyeret kartu antar kolom Kanban, atau berpindah ke tampilan Tabel, List, dan Checkbox dalam satu klik tanpa distraksi visual berlebih.

**Key Characteristics:**
- Kaca transparan satu-lapis (*single-pass blur*) pada bingkai jendela, dock mengambang, dan modal — tanpa blur bersarang di dalam kartu.
- Sorotan tepi atas (*top specular rim*) yang menandai batas bidang di mode terang maupun gelap.
- Hirarki aksi yang ketat: satu CTA utama (`+ Tambah Tugas`), aksi destruktif ditempatkan kontekstual di area tugas selesai.
- Indikator status seragam berbasis ikon geometris bersih (*Belum Mulai*, *Sedang Berjalan*, *Selesai*).

## Colors

Palet menggabungkan latar biru atmosferik yang tenang dengan satu aksen langit primer serta tiga warna semantik terukur untuk progres, fokus, dan keterlambatan.

### Primary
- **Sky Prism** (`colors.sky-prism` di mode terang, `colors.sky-prism-dark` di mode gelap): Aksen utama untuk tombol `+ Tambah Tugas`, ring progres, cincin fokus keyboard, dan sorotan drop zone Kanban.

### Secondary
- **Amber Focus** (`colors.amber-focus`): Penanda status *Sedang Berjalan* dan prioritas *Sedang*.
- **Emerald Clear** (`colors.emerald-clear`): Penanda status *Selesai*, kondisi *Semua terkendali*, dan notifikasi sukses.
- **Rose Alert** (`colors.rose-alert`): Penanda tenggat terlewat pada tugas aktif, prioritas *Tinggi*, aksi hapus permanen, dan notifikasi error.

### Neutral
- **Mist Canvas & Ink Primary** (`colors.mist-canvas`, `colors.ink-primary`, `colors.ink-muted`): Kanvas biru kabut mode terang dengan tinta biru-gelap kontras tinggi untuk teks utama dan sekunder.
- **Abyss Canvas & Snow Primary** (`colors.abyss-canvas`, `colors.snow-primary`, `colors.snow-muted`): Kanvas malam mode gelap dengan teks putih salju dan abu-abu sejuk yang tetap terbaca ≥4.5:1 di atas kaca gelap.

### Named Rules
**The Single-Pass Glass Rule.** Efek `backdrop-filter: blur()` hanya diterapkan pada kontainer mengambang terluar (jendela utama, kapsul dock/rail, modal, dropdown). Panel dan kartu di dalam jendela memakai lapisan gradien translusen tanpa blur bersarang agar scroll dan drag tetap 60fps.

## Typography

**Display & Body Font:** Geist (fallback `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`)
**Label/Mono Font:** System Monospace (`ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`)

**Character:** Sans-serif geometris modern dengan fitur OpenType aktif (`cv02`, `cv03`, `cv04`, `cv11`) dan angka tabular (`tabular-nums`) pada seluruh metrik, penghitung kolom, serta progres subtugas agar angka tidak bergeser saat berubah.

### Hierarchy
- **Headline** (600, 24px / `1.5rem`, line-height 1.25): Judul aplikasi utama di header.
- **Title** (600, 17px / `1.0625rem`, line-height 1.3): Judul dialog modal (*Tambah Tugas*, *Edit Tugas*, *Cari Tugas*).
- **Body** (500, 14px / `0.875rem`, line-height 1.45): Judul kartu tugas dan isi tabel/daftar.
- **Label** (500–600, 11–12px, tracking `0.06em` uppercase untuk header metrik): Label kartu telemetri, header kolom tabel, dan lencana metadata.
- **Mono** (500, 10px): Petunjuk pintasan keyboard (`N`, `/`, `1–4`).

### Named Rules
**The Tabular Metric Rule.** Setiap angka yang berubah dinamis (penghitung tugas aktif, persentase progres, jumlah kartu kolom, rasio subtugas `done/total`) wajib memakai `tabular-nums`.

## Layout

Ruang kerja utama dibungkus dalam satu jendela kaca terpusat (`max-width: 1320px`) dengan rail utilitas mengambang di kanan pada layar `lg` (≥1024px) dan dock pemilih tampilan mengambang di bawah (`bottom: 16px` + `env(safe-area-inset-bottom)`).

- **Desktop (`lg` ≥1024px):** Jendela terkunci ke tinggi viewport (`100dvh`), dengan scroll independen di dalam masing-masing kolom Kanban atau area daftar agar header, telemetri, dan dock selalu terjangkau.
- **Mobile & Tablet (`<1024px`):** Utilitas pencarian, tema, dan impor/ekspor berpindah ke baris header; kolom Kanban mendukung geser horizontal (`snap-x snap-mandatory`) yang otomatis nonaktif saat kartu sedang ditarik.

## Elevation & Depth

Kedalaman dibentuk melalui kombinasi lapisan transparansi kaca, sorotan tepi dalam atas (*inset top highlight*), dan bayangan lembut ber-offset di bawah bidang mengambang.

### Shadow Vocabulary
- **Floating Window** (`0 20px 44px -16px rgb(15 23 42 / 0.15), inset 0 1px 0 0 rgb(255 255 255 / 0.94)`): Jendela aplikasi utama di atas kanvas atmosfer.
- **Floating Capsule** (`0 12px 26px -10px rgb(15 23 42 / 0.16), inset 0 1px 0 0 rgb(255 255 255 / 0.96)`): Dock bawah, sidebar utilitas kanan, dan toast notifikasi.
- **Modal & Dropdown** (`0 20px 48px -14px rgb(15 23 42 / 0.22), inset 0 1px 0 0 rgb(255 255 255 / 0.98)`): Permukaan kaca dengan opasitas lebih pekat untuk keterbacaan fokus tinggi.
- **Task Card** (`0 4px 12px -6px rgb(15 23 42 / 0.10), inset 0 1px 0 0 rgb(255 255 255 / 0.94)`): Kartu tugas yang sedikit terangkat (`translateY(-2px)`) saat disentuh kursor.

### Named Rules
**The Specular Rim Rule.** Setiap bidang kaca wajib memiliki border tipis (`1px`) dan `inset 0 1px 0` di tepi atas agar batas bidang tetap tajam di atas gradasi gelap maupun terang.

## Shapes

Seluruh sistem memakai bahasa sudut membulat lembut yang meningkat seiring skala kontainer:
- **Input & dropdown item:** sudut membulat ringkas (`12px`).
- **Kartu tugas & panel telemetri:** sudut sedang (`16px`).
- **Kolom Kanban, tabel, dan modal:** sudut besar (`24px`).
- **Jendela utama:** sudut ekstra besar (`28px` mobile, `32px` desktop).
- **Tombol, lencana, filter, dan dock mengambang:** kapsul penuh (`9999px`).

## Components

### Buttons
- **Shape:** Kapsul penuh (`9999px`).
- **Primary:** Lapisan kaca biru langit ber-rim putih dengan teks putih (`padding: 8px 16px`), dipakai eksklusif untuk aksi utama (`+ Tambah Tugas`, `Simpan`, `Selesai`).
- **Danger:** Lapisan kaca merah mawar dengan teks putih, dipakai hanya di dialog konfirmasi hapus permanen.
- **Hover / Focus:** Opasitas gradien naik halus, border menguat, dan `focus-visible` menampilkan ring 2px warna aksen (`outline-offset: 2px`).
- **Subtle / Secondary:** Pil latar lembut (`min-h: 28px` desktop, `36–40px` di perangkat sentuh) untuk aksi kartu (`Edit`, `Hapus`, `Bersihkan`).

### Chips
- **Style:** Kapsul kecil (`9999px`, `11–12px`) untuk status, prioritas, tenggat, dan progres subtugas.
- **State:** Chip filter aktif menggunakan latar kaca lebih cerah dengan tepi spekular atas.

### Cards / Containers
- **Corner Style:** `16px` untuk kartu tugas, `24px` untuk kolom Kanban.
- **Background:** Gradien kaca translusen ringan tanpa nested blur.
- **Border & Internal Padding:** Border `1px` translusen dengan padding `12px 14px` pada kartu Kanban dan `14px 16px` pada baris List/Checkbox. Subtugas di dalam kartu dipisahkan oleh garis tipis (`border-t`), bukan kotak berborder tambahan.

### Inputs / Fields
- **Style:** Kaca cekung tipis (`12px` radius, `padding: 10px 14px`) dengan `inset` shadow halus.
- **Focus:** Latar lebih cerah, border aksen biru langit, dan ring fokus lembut `3px`.
- **Error:** Pesan validasi `role="alert"` berwarna merah mawar di bawah input disertai `aria-invalid="true"`.

### Navigation
- **Floating Bottom Dock:** Kapsul kaca mengambang berisi 4 tombol tampilan (*Kanban*, *Tabel*, *List*, *Checkbox*) dengan `aria-current="page"` dan tooltip pintasan (`1–4`).
- **Right Utility Rail (desktop):** Kapsul vertikal untuk *Cari*, *Ekspor*, *Impor*, dan *Ganti Tema* (berpindah ke header di layar `<1024px`).

### GlassSelect (Signature Component)
Dropdown kustom berportal (`createPortal` ke `document.body`) dengan posisi adaptif atas/bawah viewport, navigasi keyboard lengkap (`ArrowUp`, `ArrowDown`, `Home`, `End`, `Enter`, `Escape`), dan sinkronisasi `aria-activedescendant`.

## Do's and Don'ts

### Do:
- **Do** jaga kontras teks ≥4.5:1 di atas kaca terang maupun gelap (termasuk teks empty-state dan metadata).
- **Do** pertahankan target sentuh minimal `28×28px` di desktop dan `36–44px` pada perangkat `pointer: coarse`.
- **Do** bungkus `backdrop-filter` hanya di permukaan mengambang terluar agar performa scroll/drag tetap ringan.
- **Do** gunakan toast in-app (`Toast` dengan varian `success` / `error`) untuk umpan balik operasi, bukan dialog bawaan browser.

### Don't:
- **Don't** menumpuk `backdrop-filter` di dalam `.glass-window` atau menambahkan `backdrop-blur` penuh layar di overlay modal.
- **Don't** menambahkan `window.alert()` atau `window.confirm()` bawaan browser.
- **Don't** menandai tugas berstatus `done` sebagai `"Terlambat"` meski tanggal tenggatnya sudah lewat.
- **Don't** menambahkan lebih dari 3 gradien pada `.spatial-bg` demi kecepatan rasterisasi zoom/pan.
