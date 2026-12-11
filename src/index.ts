// ============================================================
// Parkeerin - Sistem Tarif dan Pengelolaan Data Parkir
// UAS Pemrograman Dasar - Kelompok 1 (T1B)
// ============================================================
import * as readlineSync from "readline-sync"

// ===== BAGIAN 1: TIPE DATA DAN DATA AWAL =====

// Cetakan data untuk satu transaksi parkir
interface Parkir {
  id: string; // kode unik, contoh "PKR-001"
  platNomor: string; // plat nomor kendaraan
  jenisKendaraan: number; // kode jenis kendaraan (1 = Motor, 2 = Mobil, 3 = Bus/Truk)
  lamaParkir: number; // lama parkir dalam jam
  hariParkir: number; // kode hari parkir (1 sampai 7)
  member: boolean; // true jika pelanggan adalah member
  karcisHilang: boolean; // true jika karcis hilang
  totalBayar: number; // total biaya setelah pembulatan (rupiah)
}

// Array penyimpanan seluruh data parkir, berisi 5 data awal (seed data)
const dataParkir: Parkir[] = [
  { id: "PKR-001", platNomor: "N 1234 AB", jenisKendaraan: 1, lamaParkir: 2, hariParkir: 1, member: false, karcisHilang: false, totalBayar: 3000 },
  { id: "PKR-002", platNomor: "N 5678 CD", jenisKendaraan: 2, lamaParkir: 3, hariParkir: 2, member: true, karcisHilang: false, totalBayar: 6000 },
  { id: "PKR-003", platNomor: "L 9012 EF", jenisKendaraan: 1, lamaParkir: 5, hariParkir: 6, member: false, karcisHilang: true, totalBayar: 19000 },
  { id: "PKR-004", platNomor: "AG 3456 GH", jenisKendaraan: 2, lamaParkir: 1, hariParkir: 7, member: false, karcisHilang: false, totalBayar: 7000 },
  { id: "PKR-005", platNomor: "N 7890 IJ", jenisKendaraan: 3, lamaParkir: 4, hariParkir: 3, member: true, karcisHilang: false, totalBayar: 16000 },
];

// ===== BAGIAN 2: FUNGSI BANTU VALIDASI INPUT =====

// Mengecek apakah teks tidak kosong (spasi di awal/akhir diabaikan)
function validasiTeks(teks: string): boolean {
  return teks.trim().length > 0;
}

// Mengecek apakah teks berupa angka yang valid (bukan kosong, bukan huruf, tidak negatif)
function validasiAngka(teks: string): boolean {
  const angka: number = Number(teks);
  return validasiTeks(teks) && !isNaN(angka) && angka >= 0;
}

// ===== BAGIAN 3: PERHITUNGAN TARIF DAN FITUR CREATE (Nara) =====
// Menghitung total bayar parkir sesuai aturan tarif, hasilnya dibulatkan ke bawah kelipatan 500
function hitungTarif(
  jenisKendaraan: number, // 1 = Motor, 2 = Mobil, 3 = Bus/Truk
  lamaParkir: number, // lama parkir dalam jam
  hariParkir: number, // 1 = Senin ... 5 = Jumat, 6 = Sabtu, 7 = Minggu
  member: boolean, // true jika pelanggan member
  karcisHilang: boolean // true jika karcis hilang
): number {
  let tarifJamPertama: number;
  let tarifJamLanjut: number;
  let tarifMaksimum: number;

  // SWITCH 1: tentukan tarif dasar berdasarkan jenis kendaraan
  switch (jenisKendaraan) {
    case 1: // Motor
      tarifJamPertama = 2000;
      tarifJamLanjut = 1000;
      tarifMaksimum = 8000;
      break;
    case 2: // Mobil
      tarifJamPertama = 4000;
      tarifJamLanjut = 2000;
      tarifMaksimum = 20000;
      break;
    case 3: // Bus/Truk
    default: // jenis lain diperlakukan sebagai Bus/Truk
      tarifJamPertama = 8000;
      tarifJamLanjut = 4000;
      tarifMaksimum = 40000;
  }

  // IF bersarang 3 tingkat: mobil, parkir lebih dari 9 jam, dan akhir pekan -> tarif maksimum naik 5000
  if (jenisKendaraan === 2) {
    if (lamaParkir > 9) {
      if (hariParkir === 6 || hariParkir === 7) {
        tarifMaksimum += 5000;
      }
    }
  }

  // SWITCH 2: tentukan biaya tambahan sesuai hari parkir
  let biayaHari: number;
  switch (hariParkir) {
    case 5: // Jumat
      biayaHari = 2000;
      break;
    case 6: // Sabtu
    case 7: // Minggu
      biayaHari = 3000;
      break;
    default: // Senin sampai Kamis
      biayaHari = 0;
  }

  // Hitung biaya parkir: 1 jam = tarif jam pertama, 2-5 jam = bertingkat (maks. tarif maksimum), lebih dari 5 jam = tarif maksimum
  const hargaPerJam: number = tarifJamPertama + (lamaParkir - 1) * tarifJamLanjut;
  let biayaParkir: number;
  if (lamaParkir === 1) {
    biayaParkir = tarifJamPertama;
  } else if (lamaParkir <= 5 && hargaPerJam <= tarifMaksimum) {
    biayaParkir = hargaPerJam;
  } else {
    biayaParkir = tarifMaksimum;
  }

  let total: number = biayaParkir + biayaHari;

  if (karcisHilang) {
    // Karcis hilang: kena denda dan tidak mendapat diskon
    total += 10000;
  } else if (member && lamaParkir >= 2) {
    // Member parkir minimal 2 jam: diskon 20%
    let diskon: number = total;
    diskon *= 20;
    diskon /= 100;
    total -= diskon;
    // Bonus potongan jika total setelah diskon masih >= 20000
    if (total >= 20000) {
      total -= 2000;
    }
  }

  // Pembulatan ke bawah kelipatan 500
  return total - (total % 500);
}

// Membaca teks dari pengguna, diulang sampai tidak kosong
function bacaTeksTidakKosong(pesan: string): string {
  let masukan: string = readlineSync.question(pesan).trim();
  while (!validasiTeks(masukan)) {
    console.log("Input tidak boleh kosong!");
    masukan = readlineSync.question(pesan).trim();
  }
  return masukan;
}

// Membaca angka bulat dalam rentang min-max, diulang sampai valid (menolak kosong, huruf, negatif, di luar rentang)
function bacaAngkaRentang(pesan: string, min: number, max: number): number {
  let hasil: number = 0;
  let valid: boolean = false;

  while (!valid) {
    const masukan: string = readlineSync.question(pesan);
    if (!validasiTeks(masukan)) {
      console.log("Input tidak boleh kosong!");
    } else if (isNaN(Number(masukan))) {
      console.log("Input harus berupa angka!");
    } else if (Number(masukan) < 0) {
      console.log("Input tidak boleh negatif!");
    } else if (!Number.isInteger(Number(masukan)) || Number(masukan) < min || Number(masukan) > max) {
      console.log(`Input harus berupa angka bulat ${min} sampai ${max}!`);
    } else {
      hasil = Number(masukan);
      valid = true;
    }
  }
  return hasil;
}

// Membaca jawaban Y/N dari pengguna, mengembalikan true jika Y
function bacaYaTidak(pesan: string): boolean {
  let jawaban: string = readlineSync.question(`${pesan} (Y/N): `).trim().toUpperCase();
  while (jawaban !== "Y" && jawaban !== "N") {
    console.log("Jawab dengan Y atau N!");
    jawaban = readlineSync.question(`${pesan} (Y/N): `).trim().toUpperCase();
  }
  return jawaban === "Y";
}

// Meminta teks opsional; input kosong mempertahankan nilai yang sudah tersimpan.
function bacaTeksOpsional(pesan: string, nilaiLama: string): string {
  const masukan: string = readlineSync.question(pesan).trim();
  return validasiTeks(masukan) ? masukan : nilaiLama;
}

// Meminta angka opsional dengan validasi rentang; input kosong mempertahankan nilai lama.
function bacaAngkaOpsional(pesan: string, min: number, max: number, nilaiLama: number): number {
  let hasil: number = nilaiLama;
  let valid: boolean = false;

  while (!valid) {
    const masukan: string = readlineSync.question(pesan);
    if (!validasiTeks(masukan)) {
      valid = true;
    } else if (isNaN(Number(masukan))) {
      console.log("Input harus berupa angka!");
    } else if (Number(masukan) < 0) {
      console.log("Input tidak boleh negatif!");
    } else if (!Number.isInteger(Number(masukan)) || Number(masukan) < min || Number(masukan) > max) {
      console.log(`Input harus berupa angka bulat ${min} sampai ${max}!`);
    } else {
      hasil = Number(masukan);
      valid = true;
    }
  }
  return hasil;
}

// Meminta jawaban Y/N opsional; input kosong mempertahankan nilai boolean yang lama.
function bacaYaTidakOpsional(pesan: string, nilaiLama: boolean): boolean {
  let jawaban: string = readlineSync.question(`${pesan} (Y/N, kosongkan untuk melewati): `).trim().toUpperCase();
  while (jawaban !== "" && jawaban !== "Y" && jawaban !== "N") {
    console.log("Jawab dengan Y atau N, atau kosongkan untuk melewati!");
    jawaban = readlineSync.question(`${pesan} (Y/N, kosongkan untuk melewati): `).trim().toUpperCase();
  }
  return jawaban === "" ? nilaiLama : jawaban === "Y";
}

// Mengecek apakah id sudah dipakai (huruf besar/kecil dianggap sama)
function idSudahAda(data: Parkir[], id: string): boolean {
  return data.some(item => item.id.toLowerCase() === id.toLowerCase());
}

// Membaca id baru dari pengguna, diulang sampai tidak kosong dan belum dipakai
function bacaIdBaru(data: Parkir[]): string {
  let id: string = bacaTeksTidakKosong("ID (contoh PKR-006): ");
  while (idSudahAda(data, id)) {
    console.log("ID sudah dipakai! Gunakan ID lain.");
    id = bacaTeksTidakKosong("ID (contoh PKR-006): ");
  }
  return id;
}

// FITUR CREATE: input semua properti, validasi, hitung total bayar, lalu simpan ke array
function tambahData(data: Parkir[]): void {
  console.log("\n--- TAMBAH DATA PARKIR ---");
  const id: string = bacaIdBaru(data);
  const platNomor: string = bacaTeksTidakKosong("Plat nomor: ").toUpperCase();
  const jenisKendaraan: number = bacaAngkaRentang("Jenis kendaraan (1 = Motor, 2 = Mobil, 3 = Bus/Truk): ", 1, 3);
  const lamaParkir: number = bacaAngkaRentang("Lama parkir dalam jam (1-24): ", 1, 24);
  const hariParkir: number = bacaAngkaRentang("Hari parkir (1 = Senin ... 7 = Minggu): ", 1, 7);
  const member: boolean = bacaYaTidak("Member?");
  const karcisHilang: boolean = bacaYaTidak("Karcis hilang?");

  // total bayar dihitung otomatis dari aturan tarif
  const totalBayar: number = hitungTarif(jenisKendaraan, lamaParkir, hariParkir, member, karcisHilang);

  const dataBaru: Parkir = { id, platNomor, jenisKendaraan, lamaParkir, hariParkir, member, karcisHilang, totalBayar };
  data.push(dataBaru);
  console.log(`Data berhasil ditambahkan. Total bayar: Rp${totalBayar}`);
}

// ===== BAGIAN 4: FITUR READ, UPDATE, DAN PERHITUNGAN (Hafiz) =====
// Mengubah kode jenis kendaraan menjadi nama (1 = Motor, 2 = Mobil, lainnya = Bus/Truk)
const namaJenis = (kode: number): string =>
  kode === 1 ? "Motor" : kode === 2 ? "Mobil" : "Bus/Truk";

// ===== READ =====
// Menampilkan ringkasan semua data parkir, satu baris per kendaraan
function tampilSemua(data: Parkir[]): void {
  // Hentikan fungsi jika belum ada data
  if (data.length === 0) {
    console.log("Data kosong.");
    return;
  }
  for (let i = 0; i < data.length; i++) {
    const p = data[i];
    if (!p) continue; // lewati jika elemen tidak ada
    console.log(
      `${i + 1}. ${p.id} | ${p.platNomor} | ${namaJenis(p.jenisKendaraan)} | ${p.lamaParkir} jam | Rp${p.totalBayar}`
    );
  }
}

// Menampilkan detail satu data berdasarkan id (tidak membedakan huruf besar/kecil)
function tampilDetail(data: Parkir[], id: string): void {
  const p = data.find(item => item.id.toLowerCase() === id.toLowerCase());
  // Beri pesan jika id tidak ditemukan
  if (!p) {
    console.log("Data dengan id tersebut tidak ditemukan.");
    return;
  }
  console.log(`Id            : ${p.id}`);
  console.log(`Plat Nomor    : ${p.platNomor}`);
  console.log(`Jenis         : ${namaJenis(p.jenisKendaraan)}`);
  console.log(`Lama Parkir   : ${p.lamaParkir} jam`);
  console.log(`Hari Parkir   : ${p.hariParkir}`);
  console.log(`Member        : ${p.member ? "Ya" : "Tidak"}`);
  console.log(`Karcis Hilang : ${p.karcisHilang ? "Ya" : "Tidak"}`);
  console.log(`Total Bayar   : Rp${p.totalBayar}`);
}

// Fitur Read lengkap: tampilkan semua data, lalu detail per id berulang sampai input dikosongkan
function lihatData(data: Parkir[]): void {
  console.log("\n--- DAFTAR DATA PARKIR ---");
  tampilSemua(data);
  // Tidak ada data, tidak perlu menanyakan id
  if (data.length === 0) return;

  let id: string = readlineSync.question("\nMasukkan ID untuk detail (kosongkan untuk kembali): ").trim();
  while (validasiTeks(id)) {
    console.log("\n--- DETAIL DATA ---");
    tampilDetail(data, id);
    id = readlineSync.question("\nMasukkan ID lain (kosongkan untuk kembali): ").trim();
  }
}

// ===== UPDATE =====
// Memperbarui data yang dipilih berdasarkan ID; kolom kosong tidak mengubah nilai lama.
function updateData(data: Parkir[]): void {
  console.log("\n--- UBAH DATA PARKIR ---");
  if (data.length === 0) {
    console.log("Data kosong, tidak ada yang dapat diubah.");
    return;
  }

  // Tampilkan daftar beserta ID agar pengguna tahu data mana yang bisa dipilih.
  tampilSemua(data);
  const id: string = bacaTeksTidakKosong("Masukkan ID data yang ingin diubah: ");
  const target = data.find(item => item.id.toLowerCase() === id.toLowerCase());
  if (!target) {
    console.log("Data dengan ID tersebut tidak ditemukan.");
    return;
  }

  // Tampilkan seluruh nilai saat ini agar pengguna dapat menentukan kolom yang perlu diubah.
  console.log("\nNilai data saat ini:");
  tampilDetail(data, target.id);
  console.log("\nKosongkan kolom yang tidak ingin diubah.");

  target.platNomor = bacaTeksOpsional("Plat nomor baru: ", target.platNomor).toUpperCase();
  target.jenisKendaraan = bacaAngkaOpsional(
    "Jenis kendaraan baru (1 = Motor, 2 = Mobil, 3 = Bus/Truk): ",
    1,
    3,
    target.jenisKendaraan
  );
  target.lamaParkir = bacaAngkaOpsional("Lama parkir baru (1-24 jam): ", 1, 24, target.lamaParkir);
  target.hariParkir = bacaAngkaOpsional("Hari parkir baru (1 = Senin ... 7 = Minggu): ", 1, 7, target.hariParkir);
  target.member = bacaYaTidakOpsional("Status member baru?", target.member);
  target.karcisHilang = bacaYaTidakOpsional("Status karcis hilang baru?", target.karcisHilang);

  // Hitung ulang pembayaran supaya perubahan pada data tarif langsung tercermin.
  target.totalBayar = hitungTarif(
    target.jenisKendaraan,
    target.lamaParkir,
    target.hariParkir,
    target.member,
    target.karcisHilang
  );
  console.log("Data berhasil diperbarui.");
}

// ===== PERHITUNGAN (return nilai) =====
// Menjumlahkan total bayar seluruh data menggunakan reduce
function hitungTotalPendapatan(data: Parkir[]): number {
  return data.reduce((total, item) => total + item.totalBayar, 0);
}

// Menghitung rata-rata total bayar, bernilai 0 jika data kosong
function hitungRataRata(data: Parkir[]): number {
  if (data.length === 0) return 0; // hindari pembagian dengan nol
  let total = 0;
  for (let i = 0; i < data.length; i++) {
    total += data[i]?.totalBayar ?? 0;
  }
  return total / data.length;
}

// Menghitung banyaknya kendaraan dengan kode jenis tertentu
function hitungJumlahPerJenis(data: Parkir[], kode: number): number {
  return data.filter(item => item.jenisKendaraan === kode).length;
}

// ===== VOID (tampil) =====
// Menampilkan total pendapatan, rata-rata bayar, serta jumlah motor dan mobil
function tampilRingkasan(data: Parkir[]): void {
  console.log(`Total pendapatan : Rp${hitungTotalPendapatan(data)}`);
  console.log(`Rata-rata bayar  : Rp${hitungRataRata(data)}`);
  console.log(`Jumlah motor     : ${hitungJumlahPerJenis(data, 1)}`);
  console.log(`Jumlah mobil     : ${hitungJumlahPerJenis(data, 2)}`);
}


// ===== BAGIAN 5: FITUR DELETE DAN SEARCH (Haikal) =====
// Menghapus data berdasarkan ID setelah menampilkan data dan meminta konfirmasi pengguna.
function hapusData(data: Parkir[]): void {
  console.log("\n--- HAPUS DATA PARKIR ---");
  if (data.length === 0) {
    console.log("Data kosong, tidak ada yang bisa dihapus.");
    return;
  }

  // Tampilkan daftar beserta ID sebelum meminta data yang akan dihapus.
  tampilSemua(data);
  const id: string = bacaTeksTidakKosong("Masukkan ID data yang ingin dihapus: ");
  const index: number = data.findIndex(item => item.id.toLowerCase() === id.toLowerCase());
  const target = data[index];
  if (index === -1 || !target) {
    console.log("Data dengan ID tersebut tidak ditemukan.");
    return;
  }

  // Tampilkan detail agar pengguna memastikan data yang akan dihapus sudah benar.
  console.log("\nData yang akan dihapus:");
  tampilDetail(data, target.id);
  if (!bacaYaTidak("Yakin ingin menghapus data ini?")) {
    console.log("Penghapusan dibatalkan.");
    return;
  }

  // Hapus satu elemen berdasarkan indeks agar isi array tetap konsisten.
  data.splice(index, 1);
  console.log("Data berhasil dihapus.");
}

// Membaca nilai numerik non-negatif untuk batas rentang harga.
function bacaNilaiNonNegatif(pesan: string): number {
  while (true) {
    const masukan: string = readlineSync.question(pesan).trim();
    const nilai: number = Number(masukan);
    if (validasiTeks(masukan) && Number.isFinite(nilai) && nilai >= 0) {
      return nilai;
    }
    console.log("Masukkan angka yang valid dan tidak negatif!");
  }
}

// Mencari data berdasarkan kata kunci dan minimal satu filter tambahan.
function cariData(data: Parkir[]): void {
  console.log("\n--- CARI DATA PARKIR ---");
  if (data.length === 0) {
    console.log("Data kosong, tidak ada yang bisa dicari.");
    return;
  }

  const kataKunci: string = bacaTeksTidakKosong("Masukkan kata kunci (ID, plat nomor, atau jenis kendaraan): ")
    .toLowerCase();

  console.log("\nPilih minimal satu filter tambahan:");
  let pakaiJenis: boolean;
  let pakaiRentangHarga: boolean;
  let pakaiStatusMember: boolean;
  do {
    pakaiJenis = bacaYaTidak("Filter berdasarkan jenis kendaraan?");
    pakaiRentangHarga = bacaYaTidak("Filter berdasarkan rentang total bayar?");
    pakaiStatusMember = bacaYaTidak("Filter berdasarkan status member?");
    if (!pakaiJenis && !pakaiRentangHarga && !pakaiStatusMember) {
      console.log("Pilih setidaknya satu filter tambahan.");
    }
  } while (!pakaiJenis && !pakaiRentangHarga && !pakaiStatusMember);

  let jenis: number = 0;
  if (pakaiJenis) {
    jenis = bacaAngkaRentang("Jenis kendaraan (1 = Motor, 2 = Mobil, 3 = Bus/Truk): ", 1, 3);
  }

  let hargaMinimum: number = 0;
  let hargaMaksimum: number = 0;
  if (pakaiRentangHarga) {
    hargaMinimum = bacaNilaiNonNegatif("Total bayar minimum (Rp): ");
    hargaMaksimum = bacaNilaiNonNegatif("Total bayar maksimum (Rp): ");
    while (hargaMaksimum < hargaMinimum) {
      console.log("Batas maksimum tidak boleh lebih kecil dari batas minimum.");
      hargaMaksimum = bacaNilaiNonNegatif("Total bayar maksimum (Rp): ");
    }
  }

  const statusMember: boolean = pakaiStatusMember
    ? bacaYaTidak("Cari data pelanggan member?")
    : false;

  const hasil: Parkir[] = data.filter(item => {
    const cocokKataKunci = [
      item.id,
      item.platNomor,
      namaJenis(item.jenisKendaraan),
    ].some(teks => teks.toLowerCase().includes(kataKunci));
    const cocokJenis = !pakaiJenis || item.jenisKendaraan === jenis;
    const cocokRentangHarga = !pakaiRentangHarga
      || (item.totalBayar >= hargaMinimum && item.totalBayar <= hargaMaksimum);
    const cocokStatusMember = !pakaiStatusMember || item.member === statusMember;
    return cocokKataKunci && cocokJenis && cocokRentangHarga && cocokStatusMember;
  });

  if (hasil.length === 0) {
    console.log("Data yang cocok tidak ditemukan.");
    return;
  }

  console.log(`\nDitemukan ${hasil.length} data yang cocok:`);
  hasil.forEach((item, i) => console.log(
    `${i + 1}. ${item.id} | ${item.platNomor} | ${namaJenis(item.jenisKendaraan)} | ${item.lamaParkir} jam | Rp${item.totalBayar}`
  ));
}


// ===== BAGIAN 6: MENU UTAMA =====
// Menampilkan daftar menu ke layar
function tampilkanMenu(): void {
  console.log("\n===== PARKEERIN =====");
  console.log(`Jumlah data tersimpan: ${dataParkir.length}`);
  console.log("1. Tambah data parkir (Create)");
  console.log("2. Lihat data parkir (Read)");
  console.log("3. Ubah data parkir (Update)");
  console.log("4. Hapus data parkir (Delete)");
  console.log("5. Cari data parkir (Search)");
  console.log("0. Keluar");
  console.log("=====================");
}

// Membaca pilihan menu dari pengguna, mengembalikan -1 jika input tidak valid
function bacaPilihanMenu(): number {
  const masukan: string = readlineSync.question("Pilih menu: ");
  // input harus berupa angka bulat, selain itu dianggap tidak valid
  if (!validasiAngka(masukan) || !Number.isInteger(Number(masukan))) {
    return -1;
  }
  return Number(masukan);
}

// Menjalankan menu berulang sampai pengguna memilih keluar (0)
function jalankanProgram(): void {
  let pilihan: number;

  do {
    tampilkanMenu();
    pilihan = bacaPilihanMenu();

    switch (pilihan) {
      case 1:
        tambahData(dataParkir);
        break;
      case 2:
        lihatData(dataParkir);
        break;
      case 3:
        updateData(dataParkir);
        break;
      case 4:
        hapusData(dataParkir);
        break;
      case 5:
        cariData(dataParkir);
        break;
      case 0:
        console.log("Terima kasih, program selesai.");
        break;
      default:
        // pilihan di luar 0-5 atau bukan angka bulat
        console.log("Pilihan tidak valid! Masukkan angka 0 sampai 5.");
    }
  } while (pilihan !== 0);
}

// Titik awal program
jalankanProgram();