# Parkeerin

Sistem Tarif dan Pengelolaan Data Parkir berbasis terminal (console) menggunakan TypeScript.
Proyek tim UAS Pemrograman Dasar, Teknologi Informasi, Fakultas Vokasi, Universitas Brawijaya (Kelas T1-B, Kelompok 1).

## Deskripsi

Parkeerin membantu petugas gerbang parkir mencatat data kendaraan dan menghitung tarif parkir otomatis.
Tarif dipengaruhi jenis kendaraan, lama parkir, hari parkir, status member, dan karcis hilang. Total bayar dibulatkan ke bawah kelipatan Rp500.
Seluruh data disimpan di memori (array) dan diawali 5 data contoh (seed).

## Fitur

- Menu utama berulang sampai pengguna memilih keluar, input menu tidak valid ditangani
- Create: tambah data parkir dengan ID unik dan validasi input, total bayar dihitung otomatis
- Read: tampil seluruh data, detail per ID, pesan khusus jika data kosong
- Update: ubah data berdasarkan ID, kolom kosong tidak mengubah nilai lama, total bayar dihitung ulang
- Delete: hapus data berdasarkan ID dengan konfirmasi (Y/N)
- Search: cari data berdasarkan plat nomor (tidak sensitif huruf besar/kecil) dengan filter tambahan <jenis kendaraan / status member>, menampilkan jumlah hasil dan pesan jika tidak ada yang cocok

## Cara Instal dan Menjalankan

Prasyarat: Node.js dan npm sudah terpasang.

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
│   └── index.ts        (tipe data, seed data, fungsi CRUD + Search, menu utama)
├── docs/               (laporan UAS .docx)
├── package.json
├── tsconfig.json
├── .gitignore
└── README.md
```

## Progress

Branch: `main` (selalu bisa dijalankan), `develop` (integrasi), `feature/<nama-fitur>` (satu branch per fitur).
Setiap fitur digabung ke `develop` lewat Pull Request yang di-review anggota lain, lalu `develop` digabung ke `main` di setiap batas progress.

### Progress 1 (Senin, 23 Nov): Repository, Pembagian Tugas, Proposal
- [x] Setup repo Public, `.gitignore`, `tsconfig.json`, `src/index.ts` (@usernara)
- [x] Laporan Bagian A: 1.1 Deskripsi Masalah dan 1.2 Decomposition (semua anggota)
- [x] README awal dan tabel kontribusi (semua anggota)
- [x] Merge `develop` ke `main`

### Progress 2 (Jumat, 27 Nov): Flowchart, Struktur Data, Kerangka Menu
- [x] Tipe data, seed data, fondasi materi UTS, dan menu utama (@usernara)
- [x] Flowchart menu utama dan laporan 1.3 sampai 1.5 (menu utama) (@haikalkasep)
- [x] Merge `develop` ke `main`

### Progress 3 (Senin, 30 Nov): Create dan Validasi Input
- [x] Fitur Create, `hitungTarif()`, dan validasi input (@usernara)
- [x] Merge `develop` ke `main`

### Progress 4 (Rabu, 2 Des): Read
- [x] Fitur Read: tampil semua data, detail per ID, penanganan data kosong (@HafizNova)
- [x] Merge `develop` ke `main`

### Progress 5 (Jumat, 4 Des): Update dan Delete
- [x] Fitur Update (@HafizNova)
- [x] Fitur Delete dengan konfirmasi Y/N (@haikalkasep)
- [x] Merge `develop` ke `main`

### Progress 6 (Senin, 7 Des): Search dan Integrasi Materi
- [x] Fitur Search: kata kunci plat nomor + 1 filter tambahan + jumlah hasil (@haikalkasep)
- [x] Pelengkapan tabel 3.1 laporan dan Screenshot 6 (semua anggota)
- [x] Merge `develop` ke `main`

### Progress 7 (Jumat, 11 Des): Finalisasi
- [x] Code freeze, laporan `.docx` final, README final (semua anggota)
- [x] Screenshot hasil program dan bukti kontribusi GitHub
- [x] Merge final `develop` ke `main`

## Tabel Kontribusi

| Nama | NIM | Akun GitHub | Fitur / Bagian Kode | Pull Request Utama |
|------|-----|-------------|---------------------|--------------------|
| Maulidina Zairah | 263140700111034 | [@usernara](https://github.com/usernara) | Fondasi, Menu, Create | [PR #6](https://github.com/usernara/parkeerin-tim-1/pull/6), [PR #20](https://github.com/usernara/parkeerin-tim-1/pull/20) |
| Hafiz Nova Dwi Pranata | 263140700111038 | [@HafizNova](https://github.com/HafizNova) | Read, Update, Perhitungan | [PR #8](https://github.com/usernara/parkeerin-tim-1/pull/8) |
| Haikal Adelia Putra | 263140700111003 | [@haikalkasep](https://github.com/haikalkasep) | Delete, Search, Flowchart | [PR #10](https://github.com/usernara/parkeerin-tim-1/pull/10), [PR #13] (https://github.com/usernara/parkeerin-tim-1/pull/13) |

## Dokumen Laporan
- [Laporan UAS (Word)](docs/UAS_T1B_Kelompok-01.docx)

## Screenshot
<img width="429" height="417" alt="image" src="https://github.com/user-attachments/assets/e769ad4b-d330-4fe0-b5e6-b5cbbd2d158c"/>
<img width="439" height="564" alt="image" src="https://github.com/user-attachments/assets/b23043ea-f4d7-4f53-8038-17d72ac0ce01"/>
<img width="417" height="568" alt="image" src="https://github.com/user-attachments/assets/ba5f708e-3c7c-4b9b-84ef-5233a4db7f44"/>
<img width="419" height="518" alt="image" src="https://github.com/user-attachments/assets/1f70d00f-f22c-4396-b4cc-885fbd8e0312" />


