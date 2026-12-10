const APP = [];
const ah = t => APP.push({ t: 'h2', text: t });
const ap = t => APP.push({ t: 'p', text: t });
const at = o => APP.push(Object.assign({ t: 'table' }, o));
ah('Lampiran A. Data Kinerja dan Catatan Data');
at({
  caption: 'Tabel A1. Kinerja Keuangan dan Operasional AHI 2019–2025',
  widths: [2549, 899, 899, 899, 899, 899, 899, 902], center: true, keepRows: 8,
  head: ['Ukuran', '2019', '2020', '2021', '2022', '2023', '2024', '2025'],
  rows: [
    ['Net sales (Rp miliar)', '8.142,7', '7.412,8', '6.543,4', '6.762,8', '7.611,9', '8.582,5', '8.638,7'],
    ['Gross margin (%)', '47,7', '49,4', '49,1', '48,3', '48,6', '48,7', '47,6'],
    ['Operating margin (%)', '16,0', '13,3', '14,1', '13,0', '13,1', '13,6', '10,1'],
    ['Net profit (Rp miliar)', '1.030,1', '733,2', '704,4', '664,3', '763,5', '892,0', '668,7'],
    ['Royalti Ace Hardware (Rp miliar)', '44,4', '41,2', '35,1', '36,9', '39,8', '45,4', '–'],
    ['Iklan dan promosi terhadap penjualan (%)', '0,81', '0,56', '0,59', '0,98', '1,21', '1,08', '1,72'],
    ['Jumlah toko Ace Hardware atau AZKO', '197', '208', '216', '228', '233', '245', '265'],
    ['Penjualan per toko (Rp miliar)', '41,3', '35,6', '30,3', '29,7', '32,7', '35,0', '32,6'],
  ],
  source: 'Sumber: [[ace19]]; [[ace20]]; [[ace21]]; [[ace22]]; [[ace23]]; [[ahi24]]; [[ahi25]], diolah.',
});
ap(`Angka keuangan diambil dari laporan tahunan yang memuat laporan keuangan auditan. *Net profit* 2021 disajikan kembali menjadi Rp690,8 miliar dan *net profit* 2023 menjadi Rp770,4 miliar pada laporan tahun berikutnya. Tabel A1 memakai angka asli agar konsisten dengan dokumen tahun bersangkutan. Royalti 2025 bernilai nihil karena lisensi berakhir pada 31 Desember 2024.`);
ap(`Penjualan per toko dihitung dari penjualan konsolidasian dibagi jumlah toko Ace Hardware atau AZKO pada akhir tahun. Penjualan konsolidasian juga memuat penjualan entitas anak sehingga angka tersebut merupakan pendekatan untuk melihat arah, bukan penjualan toko yang persis. *Core operating profit* adalah *gross profit* dikurangi *operating expense*, tanpa pendapatan dan beban lain-lain. *Core operating profit* sembilan bulan dihitung dari laporan keuangan interim, yaitu Rp661,5 miliar pada 2024, Rp441,3 miliar pada 2025 dan Rp499,4 miliar pada 2026 ([[ahi25fs]]; [[ahi26fs]]). SSSG AZKO dan SSSG MR.DIY diambil dari paparan tiap perusahaan sehingga cara hitungnya dapat berbeda.`);
ah('Lampiran B. Kronologi Keputusan dan Pelaksanaan');
at({
  caption: 'Tabel B1. Kronologi Keputusan AZKO 1996–2026',
  widths: [2200, 6645], keepRows: 0,
  head: ['Waktu', 'Peristiwa'],
  rows: [
    ['21 Mei 1996', 'Perjanjian lisensi dengan Ace Hardware Corporation ditandatangani ([[ace19]]).'],
    ['19 Januari 2010', 'Lisensi diperpanjang hingga 31 Desember 2024 dengan kewajiban pembelian minimum dan pembukaan toko ([[ahi24]]).'],
    ['7 Juni 2024', 'Rapat umum pemegang saham menyetujui nama baru PT Aspirasi Hidup Indonesia Tbk ([[ahi24]]).'],
    ['3 September 2024', 'Keputusan tidak melanjutkan lisensi diumumkan ([[puspadini]]).'],
    ['1 dan 9 Januari 2025', 'AZKO diluncurkan; toko percontohan dibuka di Alam Sutera dan Kelapa Gading ([[ahi24]]; [[ahi25ar]]).'],
    ['Agustus 2026', 'Toko Ace Hardware pertama di bawah MAP dibuka di Sunter Mall dan AEON BSD ([[map26a]]).'],
    ['Oktober 2026', 'Direktur AHI menyampaikan alasan mengenai royalti dan persyaratan baru dari pemilik merek ([[safitri]]).'],
  ],
  source: 'Sumber: sumber yang disebut dalam tabel.',
});
ah('Lampiran C. Rincian Rencana Implementasi 2027–2029');
at({
  caption: 'Tabel C1. Penanggung Jawab, Sumber Daya dan Mitigasi Risiko Tiap Program',
  widths: [2000, 1700, 2500, 2645], keepRows: 0,
  head: ['Program', 'Penanggung jawab', 'Sumber daya', 'Risiko dan mitigasi'],
  rows: [
    ['1. Ekuitas merek AZKO', 'Direktur pemasaran', 'Iklan dan promosi minimal 1,5% dari penjualan; survei merek tiap kuartal', 'Laba jangka pendek tertekan; iklan dipusatkan pada kota dengan toko terbanyak'],
    ['2. Pertahanan wilayah sekitar toko Ace Hardware', 'Direktur operasional', 'Program keanggotaan, ragam produk dan layanan di toko', 'Persaingan promosi dengan MAP; promosi tidak memakai potongan harga yang dalam'],
    ['3. Disiplin penambahan toko', 'Direktur pengembangan usaha', 'Capital expenditure dialihkan sebagian ke pembaruan toko lama', 'Lokasi diambil pesaing; lokasi baru dipilih secara selektif'],
    ['4. Uji format toko', 'Tim khusus di bawah direktur utama', 'Toko uji dengan luas 1.500–2.000 m² pada 2028', 'Penjualan toko besar di sekitarnya berkurang ([[dekimpe23]]); perluasan dihentikan bila target tidak tercapai'],
    ['5. Margin dan pengadaan', 'Direktur keuangan dan direktur pengadaan', 'Hedging, penambahan pemasok, merek produk sendiri kelas premium', 'Rupiah melemah; harga tidak dinaikkan melebihi pesaing sekelas'],
  ],
  source: 'Sumber: rancangan penulis berdasarkan Gambar 11.',
});

module.exports = { META, EXEC, KEYWORDS, B, APP };
