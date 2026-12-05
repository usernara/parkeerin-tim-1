# Parkeerin

**Sistem Tarif dan Pengelolaan Data Parkir Berbasis Terminal**

Aplikasi console TypeScript untuk mencatat kendaraan parkir dan menghitung tarifnya secara otomatis. Dibuat untuk UAS Pemrograman Dasar, Kelas T1-B, Kelompok 1, Program Studi Teknologi Informasi, Fakultas Vokasi, Universitas Brawijaya.

## Latar Belakang

Pengelola area parkir "Parkeerin" masih mencatat kendaraan dan menghitung tarif secara manual. Tarif dipengaruhi jenis kendaraan, lama parkir, hari parkir, status member, dan karcis hilang, sehingga perhitungan manual rawan salah dan memperlambat antrean di gerbang keluar. Aplikasi ini menghitung total bayar otomatis dan menyimpan data parkir dalam satu program terminal.

## Fitur

| Menu | Fitur | Status |
|------|-------|--------|
| 1 | Create: tambah data parkir, ID unik, validasi input, total bayar dihitung otomatis | Selesai |
| 2 | Read: daftar semua data dan detail per ID | Selesai |
| 3 | Update: ubah data berdasarkan ID | Dalam pengerjaan |
| 4 | Delete: hapus data berdasarkan ID dengan konfirmasi Y/N | Belum |
| 5 | Search: cari plat nomor (tidak sensitif huruf besar/kecil) + filter | Belum |
| 0 | Keluar | Selesai |

Fitur pendukung yang sudah ada:
- Validasi input: kosong, bukan angka, negatif, di luar rentang, dan ID duplikat ditolak tanpa program berhenti.
- 5 data awal (seed data), `PKR-001` sampai `PKR-005`.
- Fungsi ringkasan: total pendapatan, rata-rata bayar, dan jumlah motor/mobil.

## Aturan Tarif

| Jenis Kendaraan | Jam Pertama | Jam Lanjutan | Maksimum |
|-----------------|-------------|--------------|----------|
| Motor (1) | Rp2.000 | Rp1.000 | Rp8.000 |
| Mobil (2) | Rp4.000 | Rp2.000 | Rp20.000 |
| Bus/Truk (3) | Rp8.000 | Rp4.000 | Rp40.000 |

- **Biaya parkir:** 1 jam = tarif jam pertama. 2 sampai 5 jam = bertingkat, tidak melebihi maksimum. Lebih dari 5 jam = tarif maksimum.
- **Tarif maksimum mobil** naik Rp5.000 jika parkir lebih dari 9 jam pada hari Sabtu atau Minggu.
- **Biaya tambahan hari:** Jumat Rp2.000, Sabtu/Minggu Rp3.000, Senin sampai Kamis Rp0.
- **Karcis hilang:** denda Rp10.000 dan tidak mendapat diskon.
- **Member** (karcis tidak hilang, parkir minimal 2 jam): diskon 20%. Jika total setelah diskon minimal Rp20.000, dapat potongan tambahan Rp2.000.
- **Pembulatan:** total bayar dibulatkan ke bawah, kelipatan Rp500.

## Cara Instal dan Menjalankan

Prasyarat: [Node.js](https://nodejs.org/) dan Git.

```bash
git clone https://github.com/usernara/parkeerin-tim-1.git
cd parkeerin-tim-1
npm install
npx ts-node src/index.ts
```

## Struktur Project

```
parkeerin-tim-1/
├── src/
│   └── index.ts      # seluruh program (tipe data, tarif, CRUD, menu)
├── docs/
│   └── UAS_T1B_Kelompok-01.docx   # laporan UAS
├── package.json
├── tsconfig.json
└── README.md
```

## Progress

### Progress 1: Fondasi
- [x] Setup repo dan project (@usernara)
- [x] Tipe data, seed data, dan menu utama (@usernara)
- [x] Laporan Bagian A (semua anggota)
- [x] Merge `develop` ke `main` (@haikalkasep)

### Progress 2: Fitur Dasar
- [x] Create dan validasi input (@usernara)
- [x] Read (@HafizNova)
- [ ] Delete (@haikalkasep)
- [ ] Merge `develop` ke `main` (@haikalkasep)

### Progress 3: Fitur Lanjutan dan Final
- [ ] Update (@HafizNova): fungsi `updateData()` sudah ada, belum terhubung ke menu
- [x] Perhitungan tarif dan ringkasan (@HafizNova)
- [ ] Search (@haikalkasep)
- [x] Flowchart menu utama (@haikalkasep)
- [ ] Merge final `develop` ke `main` (@haikalkasep)

## Tabel Kontribusi

| Anggota | NIM | GitHub | Bagian | Pull Request |
|---------|-----|--------|--------|--------------|
| Maulidina Zairah | 263140700111034 | [@usernara](https://github.com/usernara) | Fondasi, Menu, Create | [#6](https://github.com/usernara/parkeerin-tim-1/pull/6) |
| Hafiz Nova Dwi Pranata | 263140700111038 | [@HafizNova](https://github.com/HafizNova) | Read, Update, Perhitungan | [#8](https://github.com/usernara/parkeerin-tim-1/pull/8) |
| Haikal Adelia Putra | 263140700111003 | [@haikalkasep](https://github.com/haikalkasep) | Delete, Search, Flowchart | [#10](https://github.com/usernara/parkeerin-tim-1/pull/10) |

## Dokumen Laporan

- [Laporan UAS (Word)](docs/UAS_T1B_Kelompok-01.docx)