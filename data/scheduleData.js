// ==========================================================
// scheduleData.js
// Semua data di aplikasi ini bersifat statis (hardcode)
// sesuai ketentuan tugas (Poin III.4)
// Data jadwal diambil dari jadwal kuliah asli semester ini.
// ==========================================================

// A. Data untuk Halaman Ringkasan Mata Kuliah (.map())
// SKS = total Teori + Praktikum untuk mata kuliah yang sama
export const mataKuliah = [
  {
    id: 'MK001',
    nama: 'Big Data',
    kode: 'IF-501',
    sks: 3,
    dosen: 'Mulyanto, S.T., M.Cs., Ph.D',
    warna: '#6C5CE7',
  },
  {
    id: 'MK002',
    nama: 'Pemrograman Mobile',
    kode: 'IF-502',
    sks: 3,
    dosen: 'M Rizki Fadhilah, S.T., M.Eng',
    warna: '#0984E3',
  },
  {
    id: 'MK003',
    nama: 'Routing & Switching',
    kode: 'IF-503',
    sks: 3,
    dosen: 'Dr. Apri Siswanto, S.Kom., M.Kom',
    warna: '#00B894',
  },
  {
    id: 'MK004',
    nama: 'Implementasi dan Pengujian Perangkat Lunak',
    kode: 'IF-504',
    sks: 3,
    dosen: 'Panji Rachmat Setiawan, S.Kom., MMSI',
    warna: '#E17055',
  },
  {
    id: 'MK005',
    nama: 'Machine Learning',
    kode: 'IF-505',
    sks: 3,
    dosen: 'Mutia Fadhilla, S.ST., M.Sc',
    warna: '#E84393',
  },
  {
    id: 'MK006',
    nama: 'Natural Language Processing',
    kode: 'IF-506',
    sks: 3,
    dosen: 'Dr. Arbi Haza Nasution, B.IT.(Hons), M.IT',
    warna: '#00CEC9',
  },
];

// B. Data untuk Halaman Daftar Pertemuan (FlatList) — minimal 10 item
// Berisi pertemuan pertama dari tiap sesi (Teori/Praktikum) sesuai jadwal
export const daftarPertemuan = [
  { id: 'PT001', matkul: 'Big Data', jenis: 'Teori', pertemuanKe: 1, topik: 'Pengantar Big Data & Ekosistem Hadoop', tanggal: '1 Sep 2025' },
  { id: 'PT002', matkul: 'Pemrograman Mobile', jenis: 'Praktikum', pertemuanKe: 1, topik: 'Setup Environment React Native', tanggal: '1 Sep 2025' },
  { id: 'PT003', matkul: 'Pemrograman Mobile', jenis: 'Teori', pertemuanKe: 1, topik: 'Konsep Dasar Pengembangan Aplikasi Mobile', tanggal: '1 Sep 2025' },
  { id: 'PT004', matkul: 'Routing & Switching', jenis: 'Praktikum', pertemuanKe: 1, topik: 'Konfigurasi Dasar Router & Switch', tanggal: '2 Sep 2025' },
  { id: 'PT005', matkul: 'Routing & Switching', jenis: 'Teori', pertemuanKe: 1, topik: 'Konsep Routing Statis dan Dinamis', tanggal: '2 Sep 2025' },
  { id: 'PT006', matkul: 'Implementasi dan Pengujian Perangkat Lunak', jenis: 'Teori', pertemuanKe: 1, topik: 'Pengantar Software Testing & Quality Assurance', tanggal: '3 Sep 2025' },
  { id: 'PT007', matkul: 'Machine Learning', jenis: 'Teori', pertemuanKe: 1, topik: 'Pengantar Machine Learning & Supervised Learning', tanggal: '3 Sep 2025' },
  { id: 'PT008', matkul: 'Machine Learning', jenis: 'Praktikum', pertemuanKe: 1, topik: 'Implementasi Model Klasifikasi dengan Python', tanggal: '4 Sep 2025' },
  { id: 'PT009', matkul: 'Big Data', jenis: 'Praktikum', pertemuanKe: 1, topik: 'Praktik Pengolahan Data dengan Apache Spark', tanggal: '4 Sep 2025' },
  { id: 'PT010', matkul: 'Natural Language Processing', jenis: 'Praktikum', pertemuanKe: 1, topik: 'Text Preprocessing & Tokenisasi', tanggal: '4 Sep 2025' },
  { id: 'PT011', matkul: 'Natural Language Processing', jenis: 'Teori', pertemuanKe: 1, topik: 'Pengantar NLP & Representasi Teks', tanggal: '5 Sep 2025' },
];

// C. Data untuk Halaman Jadwal per Hari (SectionList)
// Sesuai jadwal kuliah mingguan asli
export const jadwalMingguan = [
  {
    title: 'Senin',
    data: [
      { id: 'S001', matkul: 'Big Data', jenis: 'Teori', sks: 2, ruang: '3A.1.08', gedung: 'Teknik A', dosen: 'Mulyanto, S.T., M.Cs., Ph.D', jam: '07.00 - 08.40' },
      { id: 'S002', matkul: 'Pemrograman Mobile', jenis: 'Praktikum', sks: 1, ruang: 'Mobile Lab', gedung: 'Teknik D', dosen: 'M Rizki Fadhilah, S.T., M.Eng', jam: '08.45 - 10.25' },
      { id: 'S003', matkul: 'Pemrograman Mobile', jenis: 'Teori', sks: 2, ruang: '3C.2.05', gedung: 'Teknik C', dosen: 'M Rizki Fadhilah, S.T., M.Eng', jam: '13.00 - 14.40' },
    ],
  },
  {
    title: 'Selasa',
    data: [
      { id: 'S004', matkul: 'Routing & Switching', jenis: 'Praktikum', sks: 1, ruang: 'Network Computer Lab', gedung: 'Teknik C', dosen: 'Dr. Apri Siswanto, S.Kom., M.Kom', jam: '08.45 - 10.25' },
      { id: 'S005', matkul: 'Routing & Switching', jenis: 'Teori', sks: 2, ruang: '3C.2.08', gedung: 'Teknik C', dosen: 'Dr. Apri Siswanto, S.Kom., M.Kom', jam: '14.45 - 16.25' },
    ],
  },
  {
    title: 'Rabu',
    data: [
      { id: 'S006', matkul: 'Implementasi dan Pengujian Perangkat Lunak', jenis: 'Teori', sks: 3, ruang: '3C.2.07', gedung: 'Teknik C', dosen: 'Panji Rachmat Setiawan, S.Kom., MMSI', jam: '08.45 - 11.15' },
      { id: 'S007', matkul: 'Machine Learning', jenis: 'Teori', sks: 2, ruang: '3C.1.03', gedung: 'Teknik C', dosen: 'Mutia Fadhilla, S.ST., M.Sc', jam: '13.00 - 14.40' },
    ],
  },
  {
    title: 'Kamis',
    data: [
      { id: 'S008', matkul: 'Machine Learning', jenis: 'Praktikum', sks: 1, ruang: 'AI Lab', gedung: 'Teknik D', dosen: 'Mutia Fadhilla, S.ST., M.Sc', jam: '07.00 - 09.00' },
      { id: 'S009', matkul: 'Big Data', jenis: 'Praktikum', sks: 1, ruang: 'AI Lab', gedung: 'Teknik D', dosen: 'Mulyanto, S.T., M.Cs., Ph.D', jam: '13.00 - 14.40' },
      { id: 'S010', matkul: 'Natural Language Processing', jenis: 'Praktikum', sks: 1, ruang: 'Computer System Lab', gedung: 'Teknik C', dosen: 'Dr. Arbi Haza Nasution, B.IT.(Hons), M.IT', jam: '14.45 - 16.25' },
    ],
  },
  {
    title: "Jum'at",
    data: [
      { id: 'S011', matkul: 'Natural Language Processing', jenis: 'Teori', sks: 2, ruang: '3C.1.04', gedung: 'Teknik C', dosen: 'Dr. Arbi Haza Nasution, B.IT.(Hons), M.IT', jam: '10.30 - 12.10' },
    ],
  },
];

// Tabel warna per mata kuliah, dipakai bersama di beberapa layar
export const warnaMatkul = mataKuliah.reduce((acc, mk) => {
  acc[mk.nama] = mk.warna;
  return acc;
}, {});
