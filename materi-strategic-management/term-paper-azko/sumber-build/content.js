// Isi paper AZKO. Markup: *miring*, **tebal**, [[kunci]] sitasi dalam kurung, [[kunci_n]] sitasi naratif.
const B = [];
const h1 = t => B.push({ t: 'h1', text: t });
const h2 = t => B.push({ t: 'h2', text: t });
const p = t => B.push({ t: 'p', text: t });
const table = o => B.push(Object.assign({ t: 'table' }, o));
const fig = o => B.push(Object.assign({ t: 'fig' }, o));

const META = {
  title: ['Analisis Keputusan Strategis PT Aspirasi Hidup Indonesia Tbk', 'Melepas Lisensi Ace Hardware dan Beralih ke Merek AZKO'],
  name: 'Aulia Sisca Rahmadiyanti', nim: '25/574305/PEK/31789', kelas: '',
  docTitle: 'Term Paper Strategic Management: Keputusan AZKO',
};

const EXEC = [
  `PT Aspirasi Hidup Indonesia Tbk (AHI) memutuskan untuk tidak memperpanjang lisensi Ace Hardware yang sudah dipakainya selama 29 tahun, lalu mengganti nama seluruh 245 tokonya menjadi AZKO pada 1 Januari 2025 ([[cnbc_pamit]]; [[detik_azko]]). *Term paper* ini meninjau keputusan yang sudah diambil tersebut: latar belakangnya, cara pelaksanaannya, dampaknya, serta hal yang mungkin keliru dan perlu diperbaiki. Perusahaan ini hanya menjalankan satu bisnis, yaitu ritel perlengkapan rumah dan gaya hidup, sehingga laporan keuangannya mencerminkan langsung akibat keputusan itu.`,
  `Diagnosis memakai *SCP paradigm*, PESTEL, *Five Forces*, *VRIN test*, *benchmarking*, dan SWOT. Hasilnya menunjukkan tiga hal. Pertama, royalti yang dihemat kecil, yaitu Rp45,38 miliar atau sekitar 0,5% penjualan 2024, sehingga alasan keputusan ini adalah kendali strategis dan bukan penghematan ([[pintarsaham]]). Kedua, sumber daya yang paling sulit ditiru, yaitu merek Ace, justru bukan milik perusahaan. Ketiga, AZKO lahir ketika indeks penjualan riil perlengkapan rumah tangga turun pada 12 dari 15 triwulan dan MR.DIY menambah sekitar 270 toko per tahun dengan harga lebih murah ([[bi_spe]]; [[bareksa_mdiy]]).`,
  `Penilaian *term paper* ini adalah bahwa arah keputusan dapat dibenarkan, tetapi waktu dan pelaksanaannya mahal. Penjualan 2025 tetap naik 0,7%, namun penjualan toko yang sama berbalik dari +8,8% menjadi sekitar −4,2% dan laba bersih turun 25% menjadi Rp668,7 miliar ([[idx_fy25]]; [[brids_jan26]]). Laba sembilan bulan 2026 pulih 25,7%, tetapi sebagian pemulihan berasal dari laba selisih kurs. Selain itu, merek Ace kembali ke Indonesia lewat Mitra Adiperkasa sembilan belas bulan setelah dilepas ([[kat_ace26]]).`,
  `Karena merek lama sudah dipegang pesaing, pilihan yang tersisa adalah melanjutkan AZKO dengan lima perbaikan: papan skor kesehatan merek yang diukur pihak independen, pertahanan di wilayah yang tumpang tindih dengan Ace, perluasan NEKA dengan gerbang kelayakan per toko, perlindungan margin dari pelemahan rupiah, serta disiplin biaya dan pelaporan laba inti. Dampak dievaluasi dengan *balanced scorecard* dan *triple bottom line* pada tiga horizon waktu.`,
];
const KEYWORDS = 'AZKO, Ace Hardware, *rebranding*, lisensi merek, *VRIN test*, strategi diferensiasi, ritel perlengkapan rumah.';

// ================= I =================
h1('I. COMPANY AND INDUSTRY CONTEXT');
h2('1.1 Profil Perusahaan dan Berakhirnya Lisensi Ace Hardware');
p(`AHI, dengan kode saham ACES, adalah peritel perlengkapan rumah dan gaya hidup di bawah Kawan Lama Group. Perusahaan berdiri pada 1995 dengan nama PT Ace Hardware Indonesia dan membuka toko pertamanya pada 1996 di Karawaci ([[kat_gantinama]]). Selama 29 tahun perusahaan memakai merek Ace Hardware berdasarkan lisensi dari ACE Hardware International Holdings, Ltd. ([[cnbc_pamit]]). Bauran penjualannya terdiri atas perbaikan rumah 53%, gaya hidup 42%, dan mainan 5%, sehingga perusahaan ini pada dasarnya menjalankan satu bisnis ([[investing_q1]]). Susunan itu membuat setiap keputusan tentang merek langsung terlihat pada kinerja seluruh perusahaan.`);
p(`Keputusan melepas lisensi diambil oleh pihak perusahaan sendiri. Rapat umum pemegang saham pada 7 Juni 2024 menyetujui nama baru PT Aspirasi Hidup Indonesia Tbk, dan pada 3 September 2024 perusahaan mengumumkan bahwa lisensi berakhir pada 31 Desember 2024 ([[fortune_rups24]]; [[cnbc_pamit]]). Manajemen menyebut langkah ini bagian dari rencana menjadi bisnis yang lebih adaptif dan menyatakan keputusannya tidak berhubungan dengan kondisi keuangan ([[kat_gantinama]]). Sebuah ulasan analis menambahkan bahwa perjanjian lisensi memuat royalti atas penjualan toko, batas pembelian minimum, dan kewajiban membuka sedikitnya dua toko per tahun ([[mikirduit]]). Royalti yang dibayar pada 2024 adalah Rp45,38 miliar, sekitar 0,5% penjualan menurut hitungan penulis ([[pintarsaham]]). Artinya, yang dibeli perusahaan dengan keputusan ini adalah keleluasaan, bukan penghematan biaya.`);
h2('1.2 Kinerja Keuangan 2019–2026');
p(`Lisensi dilepas ketika kinerja sedang berada di puncak pemulihan. Tabel 1 dan Gambar 1 menunjukkan bahwa penjualan turun dari Rp8,14 triliun pada 2019 menjadi Rp6,54 triliun pada 2021 akibat pandemi, lalu naik kembali menjadi Rp8,58 triliun pada 2024 dengan pertumbuhan penjualan toko yang sama (*same store sales growth*, SSSG) sebesar 8,8% ([[industry_2019]]; [[emiten_2024]]). Pada tahun pertama AZKO, penjualan hanya naik 0,7%, SSSG berbalik menjadi sekitar −4,2%, dan laba bersih turun 25% menjadi Rp668,7 miliar ([[idx_fy25]]; [[brids_jan26]]). Dengan demikian, titik balik kinerja jatuh tepat pada tahun pergantian merek.`);
p(`Pelemahan 2025 terjadi merata, bukan hanya di satu wilayah. SSSG turun 4,1% di Jakarta, 5,2% di Jawa luar Jakarta, dan 3,1% di luar Jawa, dengan titik terendah pada April sebesar −14,1% dan Desember sebesar −9,9% ([[brids_jan26]]; [[technoz_cerai]]). Sampai sembilan bulan 2025 angka kumulatifnya sudah −3,6% ([[brids_nov25]]). Pola yang seragam itu mengindikasikan penyebab berskala nasional, yaitu daya beli dan pergantian merek, bukan persaingan di satu kota.`);
table({
  caption: 'Tabel 1. Kinerja Keuangan dan Operasional AHI 2019–2025',
  widths: [2565, 897, 897, 897, 897, 897, 897, 898], center: true,
  head: ['Ukuran', '2019', '2020', '2021', '2022', '2023', '2024', '2025'],
  rows: [
    ['Penjualan bersih (Rp triliun)', '8,14', '7,41', '6,54', '6,76', '7,61', '8,58', '8,64'],
    ['Laba bersih (Rp miliar)', '1.030', '733', '691 a)', '664', '764 b)', '892', '669'],
    ['Margin kotor (%)', 't.a.', 't.a.', 't.a.', '48,3', '48,6', '48,7', '47,6'],
    ['SSSG (%)', '5,5', 't.a.', 't.a.', '0,9', '8,1', '8,8', '−4,2'],
    ['Jumlah toko Ace atau AZKO', 't.a.', 't.a.', 't.a.', '228', '236', '245', '265'],
  ],
  source: 'Sumber: [[industry_2019]]; [[swa_2019]]; [[okezone_2020]]; [[okezone_2022]]; [[fortune_2023]]; [[emiten_2024]]; [[idx_fy25]]; [[brids_feb25]]; [[brids_jun26]]; [[stockanalysis]], diolah penulis. t.a. = tidak tersedia pada sumber yang terbaca. a) Angka yang disajikan kembali. b) Angka saat pertama dilaporkan.',
});
fig({
  caption: 'Gambar 1. Penjualan Bersih dan Laba Bersih AHI 2019–2025',
  path: 'fig/fig1.png', w: 5.9, h: 2.75,
  source: 'Sumber: Tabel 1, diolah penulis.',
});
p(`Pemulihan mulai terlihat pada 2026. Penjualan sembilan bulan naik 8,3% menjadi Rp6,86 triliun, laba bersih naik 25,7% menjadi Rp604,7 miliar, dan SSSG kembali positif di 2,4% ([[fortune_9m26]]; [[kabar_okt26]]). Namun, laba itu baru sekitar 5% di atas laba sembilan bulan 2024 yang sebesar Rp574,22 miliar ([[swa_9m25]]), padahal jumlah toko AZKO sudah bertambah dari 245 menjadi 282. Pemulihan itu dipimpin Jakarta dengan SSSG 4,8%, sedangkan luar Jawa hanya tumbuh 0,6% ([[kabar_okt26]]). Perbandingan itu mengindikasikan bahwa hampir dua tahun setelah berganti merek, perusahaan baru kembali ke titik berangkatnya.`);
h2('1.3 Kondisi Industri Ritel Perlengkapan Rumah');
p(`*SCP paradigm* menyatakan bahwa struktur pasar membentuk perilaku pelaku, lalu perilaku menentukan kinerja ([[bain]]). Dari sisi struktur, pasar ini terpecah: peritel modern baru memegang 38,4% nilai ritel perbaikan rumah pada 2025, dan tidak ada satu perusahaan pun yang menguasai lebih dari 2% kategori rumah dan taman ([[ken]]; [[euromonitor]]). Dari sisi permintaan, Gambar 2 menunjukkan bahwa indeks penjualan riil kelompok perlengkapan rumah tangga lainnya turun pada 12 dari 15 triwulan sejak 2023, termasuk tiga triwulan terakhir sebelum AZKO diluncurkan ([[bi_spe]]). Dengan kata lain, AZKO lahir di kategori yang sedang menyusut.`);
fig({
  caption: 'Gambar 2. Indeks Penjualan Riil Perlengkapan Rumah Tangga Lainnya per Triwulan (% yoy)',
  path: 'fig/fig2.png', w: 5.9, h: 2.6,
  source: 'Sumber: [[bi_spe]], diolah penulis. Angka triwulanan adalah rata-rata pertumbuhan tahunan tiap bulan.',
});
p(`Dari sisi perilaku, pesaing berharga murah berekspansi cepat. MR.DIY menambah jumlah tokonya dari 961 pada akhir 2024 menjadi 1.416 pada September 2026, menaikkan pendapatan 16,7% menjadi Rp7,92 triliun pada 2025, dan menjual dengan harga yang disebut hingga 30% lebih rendah daripada pesaing ([[mdiy_pubex]]; [[fortune_mdiy]]; [[pasardana]]; [[bareksa_mdiy]]). Sementara itu, AZKO diposisikan untuk segmen menengah ke atas di pusat belanja utama ([[jawapos_neka]]). Akibatnya terlihat pada kinerja: permintaan tidak hilang, melainkan berpindah ke format yang lebih murah, dan margin kotor AHI turun dari 48,7% menjadi 47,6%.`);

// ================= II =================
h1('II. STRATEGIC DIAGNOSIS');
h2('2.1 *Strategic Problem*');
p(`Permasalahan strategis dalam *term paper* ini adalah apakah keputusan melepas lisensi Ace Hardware menciptakan nilai yang lebih besar daripada nilai merek yang ditinggalkan. Keputusan itu menghapus ketergantungan pada pemilik merek, tetapi sekaligus mewajibkan perusahaan membangun merek dari nol di kategori yang menyusut, melawan pesaing yang lebih murah, sementara merek lamanya bebas dipakai pihak lain. Oleh karena itu, diagnosis berikut tidak hanya menilai tepat atau tidaknya keputusan, tetapi juga mencari apa yang harus diperbaiki agar keleluasaan yang sudah dibayar mahal benar-benar dimanfaatkan.`);
h2('2.2 Analisis PESTEL');
p(`Analisis PESTEL pada Tabel 2 memetakan faktor makro yang menyertai peluncuran AZKO ([[thompson]]). Tekanan terbesar datang dari sisi ekonomi dan sosial, yaitu daya beli kelas menengah yang melemah dan nilai tukar yang menaikkan biaya barang impor. Sebaliknya, tidak ada faktor hukum yang memaksa perusahaan berganti merek, sehingga waktu peluncuran sepenuhnya merupakan pilihan manajemen.`);
table({
  caption: 'Tabel 2. Analisis PESTEL',
  widths: [1500, 5045, 2300], keepRows: 6,
  head: ['Dimensi', 'Temuan', 'Arah bagi AZKO'],
  rows: [
    ['Politik dan hukum', 'Tarif efektif PPN barang nonmewah tetap 11% pada 1 Januari 2025, hari peluncuran AZKO ([[cnbc_ppn]]). Upah minimum 2025 naik 6,5% di semua daerah ([[kat_ump]]).', 'Netral pada harga jual, negatif pada biaya toko.'],
    ['Ekonomi', 'Konsumsi rumah tangga tumbuh 4,94% (2024) dan 4,98% (2025), di bawah pertumbuhan ekonomi ([[infobank_2024]]; [[suara_2025]]). Rupiah melemah dari Rp16.680 pada akhir 2025 menjadi Rp18.385 per dolar AS pada 30 November 2026 ([[jawapos_rupiah]]; [[cnbc_rupiah]]).', 'Negatif: permintaan lemah dan biaya impor naik.'],
    ['Sosial', 'Kelas menengah turun dari 47,9 juta (2024) menjadi 46,7 juta orang (2025) ([[goodstats]]). Pengunjung mal makin banyak yang hanya melihat tanpa membeli ([[kat_rojali]]).', 'Negatif bagi posisi menengah ke atas.'],
    ['Teknologi', 'Saluran daring mengungguli toko fisik untuk pembelian kecil dan berulang ([[euromonitor]]).', 'Ancaman bagi barang kecil, peluang bagi layanan lintas saluran.'],
    ['Lingkungan', 'Program sosial perusahaan mendonasikan lebih dari 26.000 lampu LED pada 2026 ([[detik_rups26]]).', 'Peluang reputasi bagi merek baru.'],
    ['Properti', 'Penjualan rumah primer turun 8,43% pada triwulan III 2026, dan rumah tipe menengah turun 15,42% ([[bi_shpr]]; [[it_rumah]]).', 'Negatif: pemicu belanja perlengkapan rumah melemah.'],
  ],
  source: 'Sumber: Diolah penulis dari sumber yang disebut pada tiap baris.',
});
h2('2.3 Analisis *Five Forces* dan *Key Success Factors*');
p(`Tabel 3 menerapkan *Five Forces* pada ritel perlengkapan rumah ([[porter]]). Tiga dari lima kekuatan menekan dengan kuat, yaitu persaingan antarpemain, daya tawar pembeli, dan ancaman pendatang baru. Temuan terpenting adalah bahwa pendatang baru yang paling berbahaya ternyata merek lama perusahaan sendiri.`);
table({
  caption: 'Tabel 3. Analisis Five Forces',
  widths: [1900, 1400, 5545], centerCols: [1],
  head: ['Kekuatan', 'Tekanan', 'Dasar penilaian'],
  rows: [
    ['Persaingan antarpemain', 'Tinggi', 'MR.DIY memiliki 1.416 toko dan harga lebih murah; Ace Hardware kembali melalui Mitra Adiperkasa dengan sasaran lima sampai tujuh toko ([[pasardana]]; [[kat_ace26]]).'],
    ['Ancaman pendatang baru', 'Tinggi', 'Pasar terpecah dan tidak ada pemain di atas 2% ([[euromonitor]]). Merek Ace masuk lagi sembilan belas bulan setelah dilepas.'],
    ['Ancaman substitusi', 'Sedang', 'Lokapasar daring unggul untuk pembelian kecil dan berulang ([[euromonitor]]).'],
    ['Daya tawar pembeli', 'Tinggi', 'Daya beli melemah, biaya berpindah toko rendah, dan konsumen beralih ke barang lebih murah ([[bareksa_mdiy]]).'],
    ['Daya tawar pemasok', 'Rendah sampai sedang', 'Perusahaan memiliki 52 merek sendiri yang menyumbang sekitar 75% bisnis, tetapi margin kotor turun ke 46,3% pada kuartal I 2026 karena rupiah melemah terhadap yuan ([[investing_q1]]; [[industry_mei26]]).'],
  ],
  source: 'Sumber: Penilaian penulis berdasarkan sumber yang disebut pada tiap baris.',
});
p(`Dari PESTEL dan *Five Forces*, *key success factors* industri ini mengerucut pada empat hal: harga yang terjangkau, jangkauan toko, merek sendiri bermargin tinggi, dan pengalaman berbelanja ([[thompson]]). AZKO kuat pada tiga faktor terakhir, tetapi lemah pada faktor pertama, yaitu faktor yang paling dicari konsumen ketika daya beli turun.`);
h2('2.4 Analisis VRIN dan *Benchmarking*');
p(`*VRIN test* menilai apakah suatu sumber daya bernilai, langka, sulit ditiru, dan tidak tergantikan ([[barney]]). Tabel 4 menunjukkan temuan yang menjadi inti kasus ini: satu-satunya sumber daya yang lolos hampir semua uji adalah merek Ace, padahal merek itu hanya dipinjam. Sumber daya yang benar-benar dimiliki perusahaan bernilai, tetapi dapat ditiru pesaing.`);
table({
  caption: 'Tabel 4. Analisis VRIN atas Sumber Daya AHI',
  widths: [2300, 650, 950, 950, 950, 3045], centerCols: [1, 2, 3, 4],
  head: ['Sumber daya', 'V', 'R', 'I', 'N', 'Catatan'],
  rows: [
    ['Merek Ace Hardware (lisensi)', 'Ya', 'Ya', 'Ya', 'Sebagian', 'Dibangun 29 tahun, tetapi milik pemberi lisensi dan kini dipakai Mitra Adiperkasa.'],
    ['Jaringan 265 toko AZKO di 90 kota', 'Ya', 'Ya', 'Sebagian', 'Sebagian', 'Lokasi dan sewa dikuasai perusahaan; pesaing dapat membangun jaringan sendiri ([[cnbc_mei26]]).'],
    ['52 merek sendiri dan rantai pasok impor', 'Ya', 'Sebagian', 'Tidak', 'Tidak', 'Sekitar 75% bisnis; model serupa dijalankan MR.DIY ([[investing_q1]]).'],
    ['Merek AZKO', 'Ya', 'Belum', 'Ya', 'Tidak', 'Dimiliki penuh, tetapi ekuitasnya masih di bawah Ace menurut satu survei ([[rizkiana]]).'],
    ['Organisasi toko dengan 14.508 karyawan', 'Ya', 'Sebagian', 'Sebagian', 'Tidak', 'Manajemen menyatakan pergantian nama tidak berdampak pada tenaga kerja ([[stockanalysis]]; [[okezone_nasib]]).'],
  ],
  source: 'Sumber: Penilaian penulis. V = valuable, R = rare, I = inimitable, N = nonsubstitutable.',
});
p(`Temuan itu sejalan dengan literatur. [[frazer_n]] menemukan bahwa penerima waralaba memilih berjalan sendiri ketika ketergantungan tinggi dan tujuannya tidak lagi selaras dengan pemilik merek. Namun, [[keller_n]] menegaskan bahwa ekuitas merek terletak pada kesadaran dan asosiasi di benak pelanggan, dan [[steenkamp_n]] menunjukkan bahwa merek yang dipersepsikan global dinilai lebih berkualitas dan bergengsi. Kedua hal itu melekat pada nama Ace dan tidak ikut pindah ke AZKO.`);
p(`Analisis *value chain* memperjelas apa yang sebenarnya dilepas ([[thompson]]). Lisensi terutama menyentuh aktivitas pemasaran, yaitu nama dan identitas toko. Pengadaan, logistik, operasi toko, dan layanan dijalankan perusahaan sendiri, sehingga manajemen dapat menyatakan bahwa pergantian nama tidak mengubah kepemilikan, tenaga kerja, maupun model bisnis ([[okezone_nasib]]). Karena itu peralihan dapat dilakukan dalam satu hari tanpa menutup toko. Namun, aktivitas yang tersentuh itu adalah aktivitas yang paling dekat dengan pelanggan.`);
p(`Selain itu, *benchmarking* menunjukkan letak kesenjangan yang sebenarnya. Margin kotor AHI pada 2025 adalah 47,6% dengan margin laba usaha sekitar 10%, sedangkan MR.DIY Indonesia mencatat margin kotor 55,0% dan margin laba usaha sekitar 23% pada 2024 menurut hitungan penulis ([[pintarsaham]]; [[mdiy_pubex]]). MR D.I.Y. Group di Malaysia, yang memakai model serupa, memiliki margin kotor 47,5%, hampir sama dengan AHI, tetapi margin laba usahanya 18,6% ([[kenanga]]). Jadi, kelemahan AHI ada pada biaya operasi toko besar di dalam mal, bukan pada harga beli barang. Beban gaji saja mencapai 21,4% penjualan pada kuartal I 2025, sebagian karena tunjangan hari raya jatuh pada kuartal itu ([[investing_q1]]).`);
h2('2.5 Analisis SWOT');
p(`Tabel 5 merangkum diagnosis internal dan eksternal ke dalam SWOT ([[thompson]]).`);
table({
  caption: 'Tabel 5. Analisis SWOT Setelah Pergantian Merek',
  widths: [4422, 4423], keepRows: 6, headRows: [1],
  head: ['*Strengths*', '*Weaknesses*'],
  rows: [
    ['Jaringan 282 toko AZKO dan 31 toko NEKA; 52 merek sendiri; kas Rp2,31 triliun pada akhir 2025; merek kini dimiliki penuh.', 'Ekuitas merek AZKO belum teruji; posisi harga menengah ke atas; biaya operasi toko tinggi; ketergantungan pada barang impor.'],
    ['**Opportunities**', '**Threats**'],
    ['Bebas dari syarat lisensi untuk membuka format baru seperti NEKA; peritel modern baru memegang 38,4% pasar; kota lapis kedua dan ketiga.', 'Ace kembali lewat Mitra Adiperkasa; MR.DIY berekspansi dengan harga murah; kelas menengah menyusut; rupiah melemah.'],
  ],
  source: 'Sumber: Diolah penulis dari Bagian I dan II; kas dari [[stockanalysis]].',
});
p(`Diagnosis tersebut mengerucut pada satu simpulan. Perusahaan menukar keunggulan yang kuat tetapi dipinjam dengan aset yang dimiliki tetapi belum terbukti, pada saat pasar bergerak ke arah harga murah. Pertukaran itu hanya menguntungkan bila kebebasan yang diperoleh dipakai untuk menjawab pergeseran pasar tersebut.`);

// ================= III =================
h1('III. HOLISTIC STRATEGIC RECOMMENDATION');
h2('3.1 Evaluasi Opsi Strategi');
p(`Agar keputusan dapat dinilai secara adil, Tabel 6 membandingkan tiga opsi yang tersedia pada 2024 dengan lima kriteria berbobot. Opsi pertama adalah memperpanjang lisensi. Opsi kedua adalah beralih penuh ke merek sendiri, yaitu opsi yang dipilih. Opsi ketiga adalah peralihan bertahap dengan perpanjangan singkat, yang hanya mungkin bila pemberi lisensi setuju. Opsi kedua memperoleh skor tertinggi, yaitu 3,50, tetapi selisihnya tipis. Tanpa kriteria kendali strategis, memperpanjang lisensi justru unggul dengan skor 3,00 berbanding 2,25 menurut hitungan penulis. Artinya, keputusan ini benar sejauh kendali strategis memang dimanfaatkan.`);
table({
  caption: 'Tabel 6. Evaluasi Opsi Strategi dengan Kriteria Berbobot (skala 1–5)',
  widths: [2845, 800, 1800, 1700, 1700], center: true, keepRows: 6,
  head: ['Kriteria', 'Bobot', 'A. Memperpanjang lisensi', 'B. Beralih penuh ke AZKO', 'C. Peralihan bertahap'],
  rows: [
    ['Kendali strategis', '0,25', '1', '5', '3'],
    ['Perlindungan ekuitas merek', '0,25', '5', '2', '4'],
    ['Biaya dan risiko jangka pendek', '0,20', '5', '2', '3'],
    ['Keleluasaan format dan harga', '0,15', '2', '5', '3'],
    ['Kelayakan pelaksanaan', '0,15', '3', '4', '2'],
    ['**Skor tertimbang**', '**1,00**', '**3,25**', '**3,50**', '**3,10**'],
  ],
  source: 'Sumber: Penilaian penulis berdasarkan data Bagian I dan II.',
});
h2('3.2 Strategi yang Direkomendasikan');
p(`*Term paper* ini merekomendasikan agar perusahaan melanjutkan AZKO, karena keputusan itu tidak dapat dibalik setelah merek Ace dipegang pesaing. Dalam kerangka *five generic competitive strategies*, AZKO menjalankan *broad differentiation* untuk segmen menengah ke atas, sedangkan NEKA dibuka untuk segmen menengah ke bawah dengan toko 400 sampai 800 meter persegi ([[thompson]]; [[fortune_neka]]). Susunan dua format itu adalah jawaban yang tepat atas pergeseran pasar, dan baru mungkin dijalankan setelah perusahaan lepas dari lisensi.`);
p(`Literatur mendukung arah tersebut dengan satu syarat. [[horsky_n]] menemukan bahwa nama baru tidak menaikkan permintaan dengan sendirinya, melainkan berfungsi sebagai tanda bahwa perbaikan lain akan dijalankan. [[zhao_n]] membedakan perubahan identitas dari perubahan strategi dan menunjukkan bahwa investor menilai kesesuaian keduanya. Pada tahun pertama, AZKO baru mengubah identitas, sedangkan harga dan posisinya tetap. Oleh karena itu, rekomendasi berikut berisi lima perbaikan yang mengubah strategi, bukan sekadar nama: papan skor kesehatan merek, pertahanan wilayah tumpang tindih dengan Ace, perluasan NEKA dengan gerbang kelayakan, perlindungan margin, serta disiplin biaya dan pelaporan laba inti. Rinciannya disajikan pada Bagian 4.2.`);

// ================= IV =================
h1('IV. STRATEGIC IMPLEMENTATION');
h2('4.1 Bagaimana Keputusan Dieksekusi');
p(`Eksekusi dilakukan dengan cara serentak, bukan bertahap. Tabel 7 menunjukkan bahwa seluruh toko berganti nama dalam satu hari, sedangkan pembaruan konsep toko dijadwalkan tiga tahun. Biaya promosi melonjak pada kuartal pertama, lalu dipangkas pada paruh kedua 2025 ketika penjualan melemah.`);
table({
  caption: 'Tabel 7. Kronologi Eksekusi Keputusan',
  widths: [1900, 6945],
  head: ['Waktu', 'Langkah'],
  rows: [
    ['7 Juni 2024', 'Rapat umum pemegang saham menyetujui nama PT Aspirasi Hidup Indonesia Tbk ([[fortune_rups24]]).'],
    ['3 September 2024', 'Perusahaan mengumumkan lisensi berakhir pada 31 Desember 2024 ([[cnbc_pamit]]).'],
    ['1 Januari 2025', 'AZKO diluncurkan serentak di 245 toko pada 75 kota, dengan arti nama produk lengkap dari A sampai Z ([[detik_azko]]; [[cnbc_arti]]).'],
    ['9 Januari 2025', 'Toko konsep baru pertama dibuka; 245 toko direncanakan diperbarui dalam tiga tahun dengan biaya sekitar Rp2 juta per meter persegi ([[detik_rombak]]; [[bareksa_jan25]]).'],
    ['Kuartal I 2025', 'Beban iklan dan promosi naik menjadi 4,7% penjualan dari 1,2% setahun sebelumnya ([[investing_q1]]).'],
    ['Semester II 2025', 'Anggaran iklan dan promosi dipangkas dari 2,5% menjadi 1,5% penjualan dan perekrutan dibekukan ([[kat_mapi_sep]]).'],
    ['13 Agustus 2025', 'Mitra Adiperkasa dikabarkan menyampaikan kerja sama dengan Ace Hardware dalam paparan kinerja kepada analis ([[kat_mapi_aug]]).'],
    ['Kuartal III 2025', 'NEKA pertama dibuka; 10 toko pada akhir 2025 ([[fortune_neka]]; [[ahi_neka]]).'],
    ['April 2026', 'Harga jual rata-rata dinaikkan sekitar 10% pada 5.000 sampai 10.000 barang utama ([[industry_mei26]]).'],
    ['Akhir Juli 2026', 'Mitra Adiperkasa membuka kembali toko Ace Hardware pertama di Sunter Mall ([[kat_ace26]]).'],
    ['September 2026', 'Jaringan mencapai 282 toko AZKO dan 31 toko NEKA ([[fortune_9m26]]).'],
  ],
  source: 'Sumber: Diolah penulis dari sumber yang disebut pada tiap baris.',
});
p(`Bila diukur dengan enam prinsip *rebranding* dari [[merrilees_n]], eksekusi ini kuat pada tiga prinsip dan lemah pada tiga lainnya. Perusahaan mempertahankan inti usahanya, menyasar segmen baru, dan berpromosi besar. Sebaliknya, merek lama tidak dijembatani ke merek baru, dukungan investor tidak diperoleh karena kapitalisasi pasar turun 48% sepanjang 2025, dan penyelarasan toko baru selesai dalam tiga tahun ([[stockanalysis]]). [[miller_n]] menempatkan kepemimpinan dan koordinasi lintas fungsi sebagai penentu keberhasilan, dan [[joseph_n]] menekankan komunikasi pimpinan kepada karyawan. Pada sisi itu eksekusi cukup rapi, karena manajemen menyatakan pergantian nama tidak berdampak pada tenaga kerja dan jumlah karyawan hampir tidak berubah ([[okezone_nasib]]; [[stockanalysis]]).`);
p(`Sementara itu, kerangka 4DX menuntut sasaran terpenting, ukuran pendahulu, papan skor, dan irama pertanggungjawaban ([[mcchesney]]). Perusahaan rutin mengumumkan SSSG bulanan, tetapi dari empat panduan 2025 hanya target pembukaan toko yang tercapai: penjualan ditargetkan naik sedikitnya 5% dan SSSG sedikitnya 1%, sedangkan hasilnya 0,7% dan sekitar −4,2% ([[investing_q1]]; [[idx_fy25]]). Ukuran kesehatan merek tidak pernah diumumkan dalam angka, padahal manajemen menyatakan penerimaan masyarakat sangat baik ([[idx_tanggap]]). Dengan demikian, papan skor perusahaan mengukur toko, tetapi tidak mengukur hal yang baru saja diganti, yaitu merek.`);
h2('4.2 Rencana Implementasi Perbaikan');
p(`Karena itu, Tabel 8 menerjemahkan lima perbaikan menjadi rencana yang memuat penanggung jawab, waktu, sumber daya, ukuran keberhasilan, dan mitigasi risiko. Urutannya mengikuti [[pauwels_n]], yang menemukan bahwa persepsi kualitas harus berpindah lebih dulu, baru kepercayaan, lalu loyalitas.`);
table({
  caption: 'Tabel 8. Rencana Implementasi Lima Perbaikan',
  widths: [1800, 1300, 1150, 1400, 1795, 1400], keepRows: 4,
  head: ['Tindakan', 'Penanggung jawab', 'Waktu', 'Sumber daya', 'KPI', 'Mitigasi risiko'],
  rows: [
    ['Papan skor kesehatan merek: kesadaran, pertimbangan, dan kepercayaan', 'Direktur pemasaran', 'Mulai kuartal I 2027, tiap semester', 'Survei oleh lembaga independen', 'Kesadaran merek AZKO menyamai Ace pada pelanggan lama', 'Hasil diumumkan dalam paparan publik'],
    ['Pertahanan wilayah tumpang tindih dengan Ace', 'Direktur operasi', '2027', 'Sebagian belanja modal Rp400–450 miliar', 'SSSG Jakarta tetap di atas rata-rata nasional', 'Pembaruan toko didahulukan di sekitar toko Ace'],
    ['Perluasan NEKA dengan gerbang kelayakan per toko', 'Kepala format NEKA', '2027–2028', 'Tim ekspansi dan data pelanggan', 'Masa balik modal toko di bawah batas yang ditetapkan direksi', 'Laju pembukaan diturunkan bila gerbang tidak terpenuhi'],
    ['Perlindungan margin dari pelemahan rupiah', 'Direktur keuangan', 'Mulai 2027', 'Lindung nilai dan pemasok alternatif', 'Margin kotor tidak di bawah 48%', 'Penyesuaian harga bertahap, bukan sekaligus'],
    ['Disiplin biaya dan pelaporan laba inti', 'Direktur keuangan', 'Tiap kuartal', 'Sistem pelaporan yang ada', 'Rasio beban usaha turun; laba tanpa selisih kurs dilaporkan', 'Dibahas dalam rapat direksi bulanan'],
  ],
  source: 'Sumber: Rancangan penulis. Patokan belanja modal dari [[fortune_capex]]; patokan margin dari Tabel 1.',
});

// ================= V =================
h1('V. STRATEGIC IMPACT EVALUATION');
h2('5.1 *Impact Report*: Metrik Sebelum dan Sesudah');
p(`Dampak keputusan disusun dalam empat perspektif *balanced scorecard* ditambah pasar modal ([[kaplan]]). Tabel 9 membandingkan tahun terakhir memakai merek Ace, tahun pertama AZKO, dan sembilan bulan 2026.`);
table({
  caption: 'Tabel 9. Impact Report: Sebelum dan Sesudah Pergantian Merek',
  widths: [1450, 2095, 1650, 1850, 1800], keepRows: 4,
  head: ['Perspektif', 'Ukuran', '2024 (Ace)', '2025 (AZKO)', 'Sembilan bulan 2026'],
  rows: [
    ['Keuangan', 'Penjualan bersih', 'Rp8,58 triliun', 'Rp8,64 triliun (+0,7%)', 'Rp6,86 triliun (+8,3%)'],
    ['Keuangan', 'Laba bersih', 'Rp892,0 miliar', 'Rp668,7 miliar (−25%)', 'Rp604,7 miliar (+25,7%)'],
    ['Keuangan', 'Royalti', 'Rp45,38 miliar', 'Nol', 'Nol'],
    ['Pelanggan', 'SSSG', '+8,8%', 'Sekitar −4,2%', '+2,4%'],
    ['Pelanggan', 'Ekuitas merek', 'Tidak diukur', 'AZKO di bawah Ace, loyalitas tidak berubah (203 responden)', 'Pengaruh positif (151 responden)'],
    ['Proses internal', 'Jumlah toko AZKO', '245', '265 dan 10 NEKA', '282 dan 31 NEKA'],
    ['Proses internal', 'Iklan dan promosi terhadap penjualan', '1,1%', '4,7% pada kuartal I', 'Dibatasi 1,5%'],
    ['Pembelajaran dan pertumbuhan', 'Jumlah karyawan', '14.597', '14.508', 't.a.'],
    ['Pasar modal', 'Kapitalisasi pasar akhir periode', 'Rp13,53 triliun', 'Rp7,02 triliun', 'Rp5,99 triliun (8 Desember 2026)'],
  ],
  source: 'Sumber: [[emiten_2024]]; [[idx_fy25]]; [[fortune_9m26]]; [[pintarsaham]]; [[brids_jan26]]; [[kabar_okt26]]; [[rizkiana]]; [[haeril]]; [[brids_aug25]]; [[brids_jun26]]; [[investing_q1]]; [[kat_mapi_sep]]; [[quartr_q3]]; [[stockanalysis]], diolah penulis.',
});
p(`Angka-angka itu perlu dibaca dengan memisahkan pengaruh merek dari pengaruh ekonomi, dan empat pengamatan membantu pemisahan tersebut. Pertama, penjualan tidak turun, sehingga pelanggan tidak pergi secara massal. Kedua, pada 2024 toko Ace tumbuh 8,8% ketika indeks kategorinya turun pada tiga dari empat triwulan, sedangkan pada 2025 SSSG AZKO sebesar −4,2% hampir sama dengan rata-rata penurunan indeks kategori sebesar 4,0% menurut hitungan penulis ([[bi_spe]]). Jadi, yang hilang setelah berganti merek adalah keunggulan di atas pasar, bukan pasarnya. Ketiga, penurunan laba terutama berasal dari biaya: beban usaha sembilan bulan 2025 naik 9,85% menjadi Rp2,59 triliun ([[swa_9m25]]), dan manajemen sendiri menyebut promosi AZKO sebagai salah satu penyebab penurunan laba kuartal I 2025 ([[emiten_q1]]). Keempat, pemulihan 2026 belum sepenuhnya operasional, karena laba selisih kurs sembilan bulan mencapai Rp151,6 miliar berbanding Rp33,4 miliar setahun sebelumnya dan laba usaha inti hanya naik 13,2% ([[quartr_q3]]; [[stockbit]]).`);
p(`Pola turun lalu pulih itu sesuai dengan temuan [[hanson_n]] pada 95 hotel yang berganti merek, dan dengan temuan [[roy_n]] bahwa ekuitas merek yang sudah mapan turun setelah kabar *rebranding*. Bukti tentang AZKO sendiri masih terbelah. Survei terhadap 203 responden menemukan skor Ace lebih tinggi daripada AZKO pada semua dimensi ekuitas merek dengan loyalitas yang tidak berubah, sedangkan survei terhadap 151 responden menemukan pengaruh positif ([[rizkiana]]; [[haeril]]). [[collange_n]] menjelaskan mengapa loyalitas bertahan: keterikatan pelanggan pada tempat layanan meredam dampak pergantian nama, dan lokasi toko AZKO memang tidak berpindah.`);
h2('5.2 Dampak bagi Pemangku Kepentingan dan Masyarakat');
p(`Dengan lensa *triple bottom line*, dampak keputusan ini tidak merata ([[thompson]]). Karyawan paling terlindungi, karena jumlahnya hanya berubah dari 14.597 menjadi 14.508 orang ([[stockanalysis]]). Pemegang saham menanggung beban terbesar: kapitalisasi pasar turun dari Rp13,53 triliun pada akhir 2024 menjadi Rp5,99 triliun pada 8 Desember 2026, atau sekitar 56% menurut hitungan penulis, meskipun rasio pembagian dividen dinaikkan menjadi 82% ([[kat_div26]]). Analis pun terbelah, karena sebagian menautkan pemburukan indikator dengan perpisahan dari Ace setelah SSSG April 2025 jatuh 14,1%, sedangkan sebagian lain menunjuk daya beli dan biaya ekspansi ([[technoz_cerai]]; [[bareksa_fy25]]).`);
p(`Bagi masyarakat, akibatnya lebih positif. Konsumen kini memiliki pilihan yang lebih banyak, yaitu AZKO, NEKA untuk kawasan pinggir kota, dan Ace yang kembali. Program sosial perusahaan tetap berjalan dengan nama baru, antara lain donasi lebih dari 26.000 lampu LED kepada lebih dari 47.000 penerima pada 2026 ([[detik_rups26]]). Selain itu, [[muzellec_n]] menemukan bahwa perilaku karyawan lebih menentukan ekuitas merek daripada tampilan baru, sehingga terjaganya tenaga kerja toko adalah modal sosial sekaligus modal merek.`);
h2('5.3 Analisis *Trade-off* dan Evaluasi Kritis');
p(`Pertukaran utama keputusan ini adalah kendali melawan ekuitas merek. Evaluasi kritis menemukan empat hal yang mungkin keliru. Pertama, waktunya tidak menguntungkan, karena peluncuran dilakukan ketika kategori menyusut dan upah minimum naik 6,5%. Kedua, aset yang ditinggalkan tidak dinetralkan. Merek Ace kembali dalam sembilan belas bulan di kota yang sama, dan Indonesia memiliki preseden ketika 13 gerai ToniJack's, bekas penerima waralaba McDonald's, tutup dan 599 karyawannya menuntut pesangon setelah McDonald's kembali ([[detik_tj09]]; [[detik_tj11]]). AHI jauh lebih kuat karena memiliki toko, pasokan, dan produknya sendiri, dan manajemen menyatakan sudah terbiasa dengan persaingan ([[emiten_sep26]]). Namun, risikonya sejenis. Ketiga, manfaat finansial langsungnya kecil: royalti yang dihemat hanya sekitar seperlima dari penurunan laba 2025 sebesar Rp223 miliar menurut hitungan penulis. Keempat, kebebasan yang dibeli terlambat dipakai, karena NEKA baru dibuka pada kuartal III 2025 dan penyesuaian harga baru dilakukan pada April 2026.`);
p(`Dua pertukaran lain patut dicatat. Pertama, kecepatan melawan kehalusan: peralihan serentak menghindari dua merek berjalan bersamaan, tetapi memusatkan biaya promosi dan risiko kebingungan pelanggan pada satu kuartal. Kedua, imbal hasil bagi pemegang saham melawan investasi: dividen tahun buku 2025 mencapai Rp548 miliar dengan rasio 82%, sedangkan belanja modal sembilan bulan 2026 baru Rp144,8 miliar, padahal pembaruan 245 toko dijadwalkan selesai dalam tiga tahun ([[detik_rups26]]; [[kat_div26]]; [[fortune_9m26]]). Susunan itu menenangkan investor dalam jangka pendek, tetapi memperlambat pembangunan merek yang menjadi alasan keputusan ini.`);
p(`Meskipun demikian, keputusan ini tidak dapat disebut salah. [[ailawadi_n]] menunjukkan bahwa merek toko memberi margin persentase lebih tinggi, dan sekitar 75% bisnis AHI memang bertumpu pada merek sendiri pada awal 2025. Yang harus diperbaiki, dengan demikian, adalah pengikatan manfaat: kebebasan dari lisensi harus terlihat pada format baru, harga, dan ukuran merek yang terbuka bagi publik.`);
h2('5.4 Peta Risiko dan Mitigasi');
p(`Tabel 10 memetakan lima risiko utama beserta ukuran pemantau dan mitigasinya. Dua risiko dengan dampak tertinggi sama-sama menyangkut pelanggan, yaitu perpindahan ke Ace dan perpindahan ke format murah.`);
table({
  caption: 'Tabel 10. Peta Risiko dan Mitigasi',
  widths: [2300, 1500, 1000, 1800, 2245], centerCols: [1, 2], keepRows: 5,
  head: ['Risiko', 'Kemungkinan', 'Dampak', 'Ukuran pemantau', 'Mitigasi'],
  rows: [
    ['Ace merebut pelanggan lama di Jabodetabek', 'Sedang', 'Tinggi', 'SSSG Jakarta; jumlah toko Ace', 'Pembaruan toko dan program anggota di wilayah tumpang tindih'],
    ['Konsumen terus beralih ke format murah', 'Tinggi', 'Tinggi', 'SSSG nasional; penjualan NEKA', 'NEKA dan lini harga masuk di AZKO'],
    ['Rupiah melemah menekan margin', 'Tinggi', 'Sedang', 'Margin kotor per kuartal', 'Lindung nilai dan penyesuaian harga bertahap'],
    ['Ekuitas merek AZKO tidak menyusul Ace', 'Sedang', 'Tinggi', 'Survei merek tiap semester', 'Anggaran merek dijaga dan pengalaman toko diperbarui'],
    ['NEKA berekspansi melampaui kemampuan', 'Sedang', 'Sedang', 'Masa balik modal per toko', 'Gerbang kelayakan sebelum tiap gelombang pembukaan'],
  ],
  source: 'Sumber: Penilaian penulis berdasarkan Bagian II sampai V.',
});
h2('5.5 *Time Horizon* dan Simpulan');
p(`Dampak keputusan ini berbeda pada tiga horizon. Pada jangka pendek, yaitu 2025, perusahaan membayar biaya peralihan berupa laba yang turun 25%. Pada jangka menengah, yaitu 2026 sampai 2027, ujiannya adalah mempertahankan pemulihan ketika Ace menambah toko dan belanja modal 2026 baru terserap Rp144,8 miliar dari rencana Rp400 sampai 450 miliar ([[fortune_9m26]]; [[fortune_capex]]). Pada jangka panjang, setelah 2028, merek yang dimiliki sendiri membuka ruang untuk format baru dan pasar baru yang sebelumnya dibatasi lisensi.`);
p(`Karena hasil akhirnya belum pasti, tiga skenario rancangan penulis layak dipantau sampai 2028. Pada skenario optimistis, SSSG bertahan di atas 4% dan margin kotor kembali ke 48%, sehingga laba melampaui laba 2024 sebesar Rp892 miliar. Pada skenario dasar, SSSG berada pada kisaran panduan manajemen 2 sampai 4% dan laba mendekati tingkat 2024. Pada skenario pesimistis, SSSG kembali negatif karena Ace berekspansi melewati tujuh toko dan rupiah terus melemah, sehingga biaya peralihan tidak pernah terbayar. Tanda yang membedakan ketiganya dapat dibaca tiap kuartal, yaitu SSSG Jakarta, margin kotor, dan jumlah toko Ace.`);
p(`Keputusan AHI melepas lisensi Ace Hardware, dengan demikian, adalah keputusan yang benar arahnya, mahal waktunya, dan belum selesai pembuktiannya. Kerangka yang dibahas di kelas menunjukkan bahwa perusahaan tidak kehilangan pasar, melainkan kehilangan keunggulannya di atas pasar. Keberhasilan keputusan ini bergantung pada apakah AZKO dan NEKA mampu membangun kembali keunggulan itu sebelum merek lama perusahaan tumbuh besar di tangan pesaing.`);

// ================= LAMPIRAN =================
const APP = [];
APP.push({ t: 'h2', text: 'Lampiran A. Catatan Data' });
APP.push({ t: 'ol', items: [
  `Laporan keuangan auditan, laporan tahunan, dan rilis penjualan bulanan perusahaan tidak dapat dibuka saat penelusuran. Angka keuangan dikutip dari media, laporan riset sekuritas, dan penyedia data yang mengutip dokumen tersebut, sehingga perlu dicocokkan dengan dokumen aslinya.`,
  `SSSG 2025 sebesar −4,2% berasal dari laporan BRI Danareksa Sekuritas. Sumber lain yang tidak dapat dibuka menyebut −4,4%. SSSG 2020 dan 2021 serta jumlah toko 2019 sampai 2021 tidak tersedia pada sumber yang terbaca.`,
  `Laba bersih 2021 sebesar Rp691 miliar adalah angka yang disajikan kembali dalam laporan 2022; angka saat pertama dilaporkan tidak terbaca. Laba bersih 2023 sebesar Rp764 miliar adalah angka saat pertama dilaporkan; dalam laporan 2024 angka itu disajikan kembali menjadi Rp770 miliar.`,
  `Royalti 2024 sebesar Rp45,38 miliar berasal dari ulasan pihak ketiga atas laporan keuangan. Syarat lisensi berasal dari ulasan analis, bukan dari perjanjian aslinya.`,
  `Laba selisih kurs dan laba usaha inti sembilan bulan 2026 berasal dari ringkasan paparan kinerja oleh pihak ketiga dan ulasan analis, bukan dari laporan keuangan.`,
  `Dua survei ekuitas merek memakai sampel kecil dan tidak acak, dan hanya abstraknya yang terbaca. Temuan artikel jurnal lain dalam paper ini juga dirujuk dari abstraknya.`,
  `Porsi barang bermerek Ace dalam penjualan sebelum 2025, jumlah anggota program loyalitas, dan total biaya pergantian merek tidak ditemukan pada sumber terbuka.`,
  `Bobot, skor, dan penilaian pada Tabel 3, Tabel 4, Tabel 6, Tabel 8, dan Tabel 10 adalah penilaian penulis.`,
] });
APP.push({ t: 'p', text: 'Data yang dipakai pada Gambar 2 disajikan pada Tabel A1.', noIndent: true });
APP.push({ t: 'table', caption: 'Tabel A1. Pertumbuhan Indeks Penjualan Riil Perlengkapan Rumah Tangga Lainnya (% yoy)',
  widths: [2445, 1600, 1600, 1600, 1600], center: true,
  head: ['Tahun', 'Triwulan I', 'Triwulan II', 'Triwulan III', 'Triwulan IV'],
  rows: [['2023', '−9,1', '−6,1', '−5,1', '3,1'], ['2024', '3,1', '−3,4', '−6,6', '−6,8'], ['2025', '−6,3', '−7,4', '−0,2', '−2,2'], ['2026', '−0,9', '0,8', '−5,3', 't.a.']],
  source: 'Sumber: [[bi_spe]], diolah penulis.' });

module.exports = { META, EXEC, KEYWORDS, B, APP };
