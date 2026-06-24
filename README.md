# 🧺 WashTrack — Platform Tracking Laundry Real-Time & Kasir Pintar

[![Next.js](https://img.shields.io/badge/Next.js-16.2.9-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.0.0-blue?style=flat-square&logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38bdf8?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](#)

**WashTrack** adalah platform pelacakan status laundry secara real-time yang dirancang khusus untuk memecahkan masalah komunikasi antara pemilik laundry (kasir) dan mahasiswa kos (pelanggan). Aplikasi ini menyederhanakan pelacakan pengerjaan pakaian mulai dari pertama kali masuk hingga siap diambil menggunakan teknologi QR Code dan notifikasi WhatsApp otomatis.

---

## 📐 Alur Pengerjaan & Skema Sistem (System Workflow & Architecture)

WashTrack menghubungkan dua peran utama: **Kasir** (melalui Dashboard Kasir) dan **Pelanggan/Mahasiswa** (melalui Portal Tracking & Struk Digital) dengan skema alur kerja terintegrasi sebagai berikut:

### 1. Diagram Alur Sistem (System Flowchart)

```mermaid
graph TD
    %% Penerimaan Order
    A[Pelanggan Bawa Pakaian] --> B[Kasir Input Order & Pilih Layanan]
    B --> C{Pilihan Layanan}
    
    %% Alur Kerja Dinamis
    C -- "Cuci Setrika" --> D1[Diterima] --> D2[Dicuci] --> D3[Dikeringkan] --> D4[Disetrika] --> D5[Siap Ambil]
    C -- "Cuci / Cuci Lipat" --> E1[Diterima] --> E2[Dicuci] --> E3[Dikeringkan] --> E5[Siap Ambil]
    C -- "Setrika Saja" --> F1[Diterima] --> F4[Disetrika] --> F5[Siap Ambil]
    
    %% Pemicu Notifikasi WA Pertama
    B -. "Kirim WhatsApp Otomatis<br>#40;Struk Masuk & Link QR#41;" .-> WA1((WhatsApp Pelanggan))
    
    %% Penyelesaian & Notifikasi WA Kedua
    D5 & E5 & F5 --> G[Kasir Update Siap Ambil]
    G -. "Kirim WhatsApp Otomatis<br>#40;Notifikasi Siap Ambil & QRIS#41;" .-> WA2((WhatsApp Pelanggan))
    
    %% Pembayaran & Pengambilan
    G --> H[Pelanggan Bayar via QRIS Simulasi]
    H --> I[Pelanggan Tunjukkan QR Code Struk]
    I --> J[Kasir Scan QR Code Pelanggan]
    J --> K[Sistem Cocokkan & Tandai Selesai]
    K --> L[Selesai & Pakaian Diambil]
```

---

### 2. Penjelasan Tahapan Skema Kerja

#### Tahap 1: Pendaftaran & Penerimaan Pesanan (*Order Entry*)
1. Kasir menerima pakaian kotor dari pelanggan.
2. Kasir membuka **Dashboard Kasir (`/dashboard`)**, mengklik **Order Baru**, lalu memasukkan data pelanggan (Nama, No. WA), rincian item, berat (kg), serta memilih jenis layanan (Cuci Saja, Setrika Saja, Cuci Lipat, atau Cuci Setrika).
3. Setelah tombol **Simpan** diklik:
   - Sistem mendaftarkan order dan membuat **Tanda Terima Digital** dengan ID Invoice unik (contoh: `WT-008`).
   - Sistem memicu notifikasi WhatsApp pertama berisi tanda terima masuk, rincian biaya, dan tautan pelacakan langsung.

#### Tahap 2: Proses Pengerjaan Pakaian (*Work in Progress*)
Status pakaian diproses oleh kasir selangkah demi selangkah melalui dashboard. Sistem secara dinamis memetakan alur pengerjaan agar alurnya realistis:
* **Setrika Saja**: Melewati tahap pencucian dan pengeringan. Status langsung beralih dari `Diterima` ➔ `Disetrika`.
* **Cuci Saja & Cuci Lipat**: Melewati tahap penyetrikaan. Status mengalir dari `Diterima` ➔ `Dicuci` ➔ `Dikeringkan` ➔ `Siap Ambil`.
* **Cuci Setrika**: Menjalani seluruh siklus status lengkap dari awal sampai akhir.

Setiap pembaruan status kasir disinkronkan secara real-time ke halaman **Struk Pelanggan (`/pay/[id]`)** menggunakan sinkronisasi LocalStorage pintar, sehingga pelanggan dapat memantau progres cucian mereka secara instan dari kos.

#### Tahap 3: Notifikasi Pengambilan (*Ready for Pickup*)
1. Ketika kasir memindahkan status pesanan ke **Siap Ambil**, sistem akan membuka WhatsApp secara otomatis untuk mengirim pesan konfirmasi pengambilan ke pelanggan.
2. Pesan WhatsApp menyertakan rincian biaya akhir, lokasi jemput, tautan pelacakan, serta tautan QR Code digital.

#### Tahap 4: Pembayaran & Pengambilan Cucian (*Checkout & Verification*)
1. Pelanggan membuka tautan pelacakan dari WhatsApp, lalu dapat melakukan simulasi transaksi non-tunai (QRIS) pada halaman struk digital.
2. Pelanggan datang ke outlet laundry dan menunjukkan QR Code tanda terima yang ada di layar ponsel mereka.
3. Kasir memindai QR Code tersebut menggunakan kamera scanner di menu **Scan QR (`/dashboard`)** atau **Portal Scanner (`/track`)**.
4. Begitu sistem mengenali ID pesanan yang sesuai, status otomatis diperbarui menjadi **Selesai**, menandakan transaksi selesai dan pakaian telah diserahkan.

---

## ✨ Fitur Utama

### 1. 📊 Dashboard Admin Kasir (`/dashboard`)
* **Manajemen Pesanan**: Melihat daftar semua cucian aktif, pendapatan harian, dan jumlah pakaian siap ambil.
* **Form Pembuatan Order Realistis**: Kalkulasi total biaya secara instan berdasarkan tarif layanan dikalikan berat kg pakaian.
* **Notifikasi WhatsApp Bebas Rusak (Emoji Safe)**: Menggunakan unicode dinamis (`String.fromCodePoint`) agar emoji (📥, ✅, 👔, 🏁) tetap terbaca dengan sempurna di berbagai platform/OS.

### 2. 🔍 Portal Pencarian Pelacakan (`/track`)
* Pelanggan dapat mencari status pakaian mereka secara mandiri menggunakan kode invoice (misal: `WT-001`).
* Terintegrasi dengan **Kamera Scanner QR Code** langsung di browser.

### 3. 📷 Scanner QR Code Kustom & Berperforma Tinggi
* Menggunakan library decoder `jsQR` dengan optimasi framerate tinggi.
* **Downscaling Video Pintar**: Mengurangi resolusi frame kamera secara internal sebelum diproses untuk menghemat daya CPU dan mencegah lag pada perangkat mobile/low-end.
* **Anti Double-Firing**: Memiliki jeda scan selama 1.5 detik setelah kode berhasil dibaca demi kenyamanan pengguna.
* Menyediakan opsi **Kamera Simulasi** jika device pengujian tidak dilengkapi webcam/kamera aktif.

### 4. 💳 Struk Digital & Pembayaran QRIS Simulasi (`/pay/[id]`)
* Menampilkan visualisasi progress bar status pakaian yang hidup dan interaktif didukung animasi mikro `Framer Motion`.
* Dilengkapi dengan simulasi tombol bayar digital (QRIS/E-Wallet).

---

## 🛠️ Tech Stack & Arsitektur

* **Framework Utama**: Next.js v16.2.9 (App Router, Turbopack) & React v19.
* **Desain & Styling**: Tailwind CSS v4 (Sistem desain modern, warna harmonis, glassmorphism, dan transisi halus).
* **Animasi**: Framer Motion (Menyediakan micro-animations pada status progress dan transisi halaman).
* **Pustaka QR**: 
  * `qrcode.react` (untuk generate SVG QR Code unik per pesanan).
  * `jsqr` (untuk mengurai/mendekode gambar kamera menjadi kode teks).
* **Manajemen State**: Sinkronisasi instan via `LocalStorage` & `StorageEvent` API. Memungkinkan data tersinkronisasi secara real-time apabila kasir membuka dashboard dan pelanggan membuka struk digital di tab/jendela browser yang berbeda secara bersamaan.

---

## 📦 Menjalankan Proyek Secara Lokal

### 1. Prasyarat
Pastikan Anda sudah menginstal [Node.js](https://nodejs.org/) (versi 18 ke atas disarankan).

### 2. Kloning & Install Dependensi
```bash
# Clone repositori
git clone https://github.com/aryayaya11/washtrack.git
cd washtrack

# Install seluruh package pendukung
npm install
```

### 3. Menjalankan Server Development
```bash
npm run dev
```
Buka browser Anda dan akses [http://localhost:3000](http://localhost:3000).

### 4. Kompilasi & Build Produksi
Untuk memastikan semua tipe data aman dan siap dideploy ke server produksi (Vercel, Netlify, dsb.):
```bash
# Verifikasi linter
npm run lint

# Verifikasi TypeScript compile
npx tsc --noEmit

# Build production
npm run build
```

---

## 💡 Panduan Mencoba Demo (Untuk Penguji)
1. **Akses Dashboard**: Buka `/dashboard` di browser Anda.
2. **Uji Notifikasi WhatsApp**:
   - Di daftar pesanan, temukan baris bertanda **"Demo Aktif — Nomor kamu sendiri!"** (Order ID: `WT-003`).
   - Ubah nomor telepon tersebut ke nomor WhatsApp Anda yang aktif.
   - Klik tombol **"Tandai Siap Ambil + Kirim WA"** di baris detail pesanan tersebut.
   - Sistem akan otomatis mengarahkan ke tab WhatsApp Web/App dengan isi teks template rapi lengkap dengan emoji yang terbaca sempurna. Kirim pesan tersebut.
   - Buka tautan pelacakan yang ada di dalam pesan tersebut untuk melihat progres laundry Anda.
3. **Uji Scanner**: Buka `/track`, aktifkan kamera, lalu scan gambar QR Code dari pesanan yang dicetak di dashboard. Anda akan langsung diarahkan ke halaman invoice yang sesuai.

---
