# Jadwal Kuliah App (React Native + Expo)

Aplikasi tugas praktikum **Handling Lists & Data Rendering** — menampilkan jadwal kuliah menggunakan tiga teknik rendering list: `.map()`, `FlatList`, dan `SectionList`.

## Struktur Proyek

```
jadwal-kuliah-app/
├── App.js                     # Root app + custom bottom tab navigation
├── app.json
├── babel.config.js
├── package.json
├── theme.js                   # Warna & style bersama
├── data/
│   └── scheduleData.js        # Semua data statis (hardcode)
├── components/
│   └── ScreenHeader.js        # Header reusable
└── screens/
    ├── RingkasanScreen.js     # Halaman 1 — pakai .map()
    ├── PertemuanScreen.js     # Halaman 2 — pakai FlatList
    └── JadwalScreen.js        # Halaman 3 — pakai SectionList
```

## Cara Menjalankan

1. Pastikan sudah install **Node.js** dan **Expo CLI** (tidak wajib install global, `npx` sudah cukup).
2. Buka folder proyek ini di terminal, lalu install dependency:
   ```bash
   npm install
   ```
3. Jalankan proyek:
   ```bash
   npx expo start
   ```
4. Scan QR code yang muncul menggunakan aplikasi **Expo Go** di HP (Android/iOS), atau tekan `a` untuk membuka di Android emulator / `i` untuk iOS simulator.

## Checklist Sesuai Ketentuan Tugas

- **Halaman Ringkasan Mata Kuliah** (`RingkasanScreen.js`)
  - Menggunakan `.map()` pada array `mataKuliah`.
  - Menampilkan nama, kode, SKS, dan dosen.
  - `key` unik (`mk.id`) pada setiap item.

- **Halaman Daftar Pertemuan** (`PertemuanScreen.js`)
  - Menggunakan `FlatList` dengan data `daftarPertemuan` (12 item, memenuhi syarat minimal 10).
  - Implementasi 4 props wajib:
    - `keyExtractor` → `item.id`
    - `ItemSeparatorComponent` → garis pemisah antar item
    - `ListHeaderComponent` → judul "Semua Pertemuan" + total pertemuan
    - `ListEmptyComponent` → tampil kalau `data` kosong (coba ganti `daftarPertemuan` jadi `[]` di `data/scheduleData.js` untuk mengetesnya)

- **Halaman Jadwal per Hari** (`JadwalScreen.js`)
  - Menggunakan `SectionList` dengan data `jadwalMingguan` (dikelompokkan per hari: Senin–Jumat).
  - Header seksi (`renderSectionHeader`) punya gaya berbeda (background gelap + huruf kapital) dibanding item biasa.

- **Sumber data**: seluruhnya dari `data/scheduleData.js` (array statis / hardcode), tidak ada fetch API.

## Cara Pengumpulan

1. Push folder ini ke repository GitHub baru.
2. Sertakan link repository sesuai instruksi dosen.
3. (Jika diminta) rekam video demo aplikasi menjalankan ketiga halaman.

## Kustomisasi

- Ubah warna tema di `theme.js`.
- Tambah/ubah mata kuliah, pertemuan, atau jadwal langsung di `data/scheduleData.js` — semua layar akan otomatis menyesuaikan.
