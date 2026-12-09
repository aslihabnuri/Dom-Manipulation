// Isi paper AZKO v3. Markup: *miring*, **tebal**, ***tebal miring***, [[kunci]] = "Penulis, tahun", [[kunci_n]] = "Penulis (tahun)".
const B = [];
const h1 = t => B.push({ t: 'h1', text: t });
const h2 = t => B.push({ t: 'h2', text: t });
const p = t => B.push({ t: 'p', text: t });
const ol = items => B.push({ t: 'ol', items });
const table = o => B.push(Object.assign({ t: 'table' }, o));
const fig = o => B.push(Object.assign({ t: 'fig' }, o));

const META = {
  title: ['Dari Merek Pinjaman ke Merek Sendiri:', 'Analisis Keputusan Strategis PT Aspirasi Hidup Indonesia Tbk', 'Melepas Lisensi Ace Hardware dan Membangun AZKO'],
  name: 'Aulia Sisca Rahmadiyanti', nim: '25/574305/PEK/31789', kelas: 'SEMBA 51A',
  docTitle: 'Term Paper Strategic Management: Keputusan AZKO',
};

const EXEC = [
  `PT Aspirasi Hidup Indonesia Tbk (AHI) memutuskan tidak memperpanjang lisensi Ace Hardware yang berakhir pada 31 Desember 2024, lalu mengganti nama seluruh tokonya menjadi AZKO mulai 1 Januari 2025 ([[puspadini]]; [[fikri]]). Latar belakang keputusan ini terdiri atas tiga hal. Royalti Rp242,8 miliar selama 2019–2024 dibayar untuk sebuah nama, padahal produk, logistik, dan tenaga penjualan sudah dimiliki sendiri. Pemilik merek juga mengajukan persyaratan baru menjelang perpanjangan ([[safitri]]). Merek pinjaman pun tidak dapat menjadi dasar keunggulan jangka panjang karena pemiliknya bebas memindahkannya ke pesaing ([[peteraf]]).`,
  `Diagnosis memakai PESTEL, *five forces*, VRIN, dan SWOT. Industri ritel perlengkapan rumah sedang menyusut, sementara format kecil berharga murah tumbuh cepat. Pada tahun pertama AZKO, penjualan toko yang sama turun 4,2%, tetapi penurunan serupa juga dialami MR.DIY yang tidak berganti merek. Biaya khas pergantian merek justru muncul pada beban usaha, dan laba 2026 sebagian ditopang keuntungan kurs. Merek Ace kemudian kembali ke Indonesia melalui Mitra Adiperkasa.`,
  `Evaluasi kritis menyimpulkan bahwa arah keputusan sudah tepat, sedangkan kelemahannya ada pada waktu peluncuran, pemangkasan anggaran merek di tengah masa transisi, dan posisi harga yang terjepit. Rekomendasi yang diajukan adalah strategi dua format: AZKO sebagai *best-cost provider* dan NEKA sebagai unit berbiaya rendah yang dikelola terpisah. Strategi itu dijalankan melalui lima program perbaikan dengan KPI, waktu, penanggung jawab, dan mitigasi risiko yang jelas.`,
];
const KEYWORDS = 'AZKO, Ace Hardware, lisensi merek, *rebranding*, PESTEL, *five forces*, VRIN, *impact report*.';

// =============== I ===============
h1('I. COMPANY AND INDUSTRY CONTEXT');
h2('1.1 Profil Perusahaan');
p(`AHI, dengan kode saham ACES, adalah peritel perlengkapan rumah dan gaya hidup di bawah Kawan Lama Group. Perusahaan ini membuka toko pertamanya di Karawaci pada 1996 dengan nama Ace Hardware ([[agustiyanti]]). Pada akhir 2025, AHI mengelola 265 toko AZKO, 78 toko Toys Kingdom, dan 10 toko NEKA di lebih dari 90 kota ([[ahi25]]). Penjualannya terbagi atas perbaikan rumah 56%, gaya hidup 40%, dan mainan 4%, dengan 52 merek sendiri seperti Krisbow, KRIS, dan STORA ([[ahi24]]; [[ahi25]]). Karena AHI hanya menjalankan satu bisnis, dampak keputusan merek langsung terlihat pada kinerja seluruh perusahaan.`);

h2('1.2 Kondisi Industri Ritel Perlengkapan Rumah');
p(`Permintaan di industri ini melemah sejak 2023. Indeks penjualan riil kelompok perlengkapan rumah tangga lainnya turun pada 12 dari 15 triwulan, termasuk sepanjang 2024 ketika AHI menyiapkan merek baru ([[bi26]]). Kelas menengah, pasar utama AHI, menyusut dari 57,33 juta orang pada 2019 menjadi 47,85 juta orang pada 2024 ([[siswanto]]). Gambar 1 memperlihatkan bahwa AZKO lahir di kategori yang sedang menyusut.`);
fig({ caption: 'Gambar 1. Pertumbuhan Indeks Penjualan Riil Perlengkapan Rumah Tangga Lainnya per Triwulan (% yoy)', path: 'fig/fig2.png', w: 5.2, h: 2.2, source: 'Sumber: [[bi26]], diolah.' });
p(`Persaingan bergeser ke format kecil yang murah. MR.DIY menambah toko dari 961 pada akhir 2024 menjadi 1.416 pada September 2026, dan pendapatannya pada sembilan bulan 2026 sebesar Rp7,19 triliun sudah melampaui penjualan AHI sebesar Rp6,86 triliun ([[diy25]]; [[diy26]]; [[awalia]]). Pemain format besar seperti Mitra10 dan IKEA tumbuh lebih lambat, dan IKEA masih merugi hingga 2025 ([[alfian]]; [[arief25]]). Merek Ace sendiri kembali melalui Mitra Adiperkasa (MAP) dengan toko pertama di Sunter Mall pada akhir Juli 2026 ([[nabila26]]).`);

h2('1.3 Latar Belakang Keputusan Melepas Lisensi Ace Hardware');
p(`Keputusan berhenti memakai merek Ace datang dari AHI, bukan dari pemberi lisensi. Pada 3 September 2024, manajemen mengumumkan tidak melanjutkan lisensi dengan ACE Hardware International Holdings, Ltd. ([[puspadini]]). Alasan resmi saat itu adalah "menjawab tren pasar dan preferensi konsumen yang terus berubah", dan manajemen menegaskan keputusan tersebut tidak berkaitan dengan kinerja keuangan ([[idris]]; [[agustiyanti]]). MAP kemudian menyatakan bahwa prinsipal Ace baru menghubunginya setelah Kawan Lama Group memutuskan tidak melanjutkan kerja sama ([[nabila26]]).`);
p(`Perjanjian lisensi sejak 21 Mei 1996 mewajibkan royalti dari pendapatan gerai dan memberi hak eksklusif membeli produk Ace dari Ace Hardware Corporation ([[ace19]]). Perpanjangan pada 19 Januari 2010 sampai 31 Desember 2024 menambahkan kewajiban pembelian barang minimum dalam dolar AS dan pembukaan sedikitnya dua toko baru per tahun ([[ahi24]]). Berikut adalah beban royalti tersebut dibandingkan penjualan dan laba.`);
table({
  caption: 'Tabel 1. Beban Royalti Lisensi Ace Hardware 2019–2024',
  widths: [3005, 973, 973, 973, 973, 973, 975], center: true,
  head: ['Ukuran', '2019', '2020', '2021', '2022', '2023', '2024'],
  rows: [
    ['Royalti kepada pemberi lisensi (Rp miliar)', '44,4', '41,2', '35,1', '36,9', '39,8', '45,4'],
    ['Royalti terhadap penjualan bersih (%)', '0,55', '0,56', '0,54', '0,55', '0,52', '0,53'],
    ['Royalti terhadap laba bersih (%)', '4,3', '5,6', '5,0', '5,6', '5,2', '5,1'],
  ],
  source: 'Sumber: [[ace19]]; [[ace20]]; [[ace21]]; [[ace22]]; [[ace23]]; [[ahi24]], diolah. Total royalti 2019–2024 sebesar Rp242,8 miliar.',
});
p(`Berdasarkan Tabel 1, royalti hanya sekitar 0,5% penjualan, tetapi setara dengan sekitar 5% laba bersih setiap tahun. Penghematan sebesar itu mudah tertutup biaya pergantian merek; analis OCBC memperkirakan penghematan royalti sekitar 0,6% penjualan akan diimbangi biaya *rebranding* sekitar 1% penjualan pada semester I 2025 ([[soenarso24]]). Jadi, alasan keuangan bukan alasan utama.`);
p(`Alasan yang lebih mendasar adalah bergesernya posisi tawar. Manajemen menyatakan perusahaan sudah "memiliki armada logistik dan tenaga penjualan sendiri, dengan produk-produk hasil karya sendiri" ([[ahi24]]). Teresa Wibowo, direktur AHI, belakangan mengakui adanya "sejumlah persyaratan baru dari pihak pemilik waralaba" dan mempertanyakan "apakah sepadan jika kami terus membayar royalti dan biaya lainnya untuk mempertahankan sebuah nama?" ([[safitri]]). Perusahaan cenderung mengurangi ketergantungan pada pihak yang mengendalikan sumber daya penting dan dapat mengubah syaratnya ([[hillman]]). Kecenderungan itu makin kuat pada pemegang waralaba dengan banyak unit ([[dant]]), dan AHI saat itu sudah memiliki 245 toko.`);
p(`Dari sisi sumber daya, merek Ace adalah satu-satunya aset penting yang tidak dimiliki AHI. Keunggulan yang bertahan lama membutuhkan sumber daya yang tidak mudah berpindah, sedangkan merek berlisensi dapat dibawa pemiliknya ke pesaing ([[peteraf]]). Kekhawatiran itu terbukti ketika MAP bekerja sama dengan pemilik merek Ace pada Agustus 2025 ([[nityakanti]]). Selama 29 tahun AHI mengeksploitasi merek dan sistem milik pihak lain; AZKO adalah eksplorasi kapabilitas merek sendiri, dengan risiko hasil yang lebih lambat dan tidak pasti ([[march]]; [[almahendra]]). Keputusan ini memenuhi ciri keputusan strategis menurut Grant, yaitu penting, membutuhkan komitmen sumber daya besar, dan tidak mudah dibalik ([[grant]]). Ciri ketiga terlihat jelas karena merek Ace kini dipegang pesaing.`);

h2('1.4 Kinerja Sebelum dan Sesudah Keputusan');
p(`Berikut adalah ringkasan kinerja keuangan dan operasional AHI selama 2019–2025.`);
table({
  caption: 'Tabel 2. Kinerja Keuangan dan Operasional AHI 2019–2025',
  widths: [2549, 899, 899, 899, 899, 899, 899, 902], center: true, keepRows: 6,
  head: ['Ukuran', '2019', '2020', '2021', '2022', '2023', '2024', '2025'],
  rows: [
    ['Penjualan bersih (Rp miliar)', '8.142,7', '7.412,8', '6.543,4', '6.762,8', '7.611,9', '8.582,5', '8.638,7'],
    ['Margin kotor (%)', '47,7', '49,4', '49,1', '48,3', '48,6', '48,7', '47,6'],
    ['Margin laba usaha (%)', '16,0', '13,3', '14,1', '13,0', '13,1', '13,6', '10,1'],
    ['Laba bersih (Rp miliar)', '1.030,1', '733,2', '704,4', '664,3', '763,5', '892,0', '668,7'],
    ['Iklan dan promosi terhadap penjualan (%)', '0,81', '0,56', '0,59', '0,98', '1,21', '1,08', '1,72'],
    ['Jumlah toko Ace Hardware atau AZKO', '197', '208', '216', '228', '233', '245', '265'],
  ],
  source: 'Sumber: [[ace19]]; [[ace20]]; [[ace21]]; [[ace22]]; [[ace23]]; [[ahi24]]; [[ahi25]], diolah. Angka mengikuti laporan tahun bersangkutan (Lampiran A).',
});
fig({ caption: 'Gambar 2. Penjualan Bersih dan Laba Bersih AHI 2019–2025', path: 'fig/fig1.png', w: 5.2, h: 2.38, source: 'Sumber: Tabel 2, diolah.' });
p(`Tabel 2 dan Gambar 2 menunjukkan bahwa lisensi dilepas ketika kinerja berada di puncak pemulihan setelah pandemi. Penjualan 2024 mencapai Rp8,58 triliun dengan pertumbuhan penjualan toko yang sama (*same store sales growth*, SSSG) sebesar 8,8% ([[ahi24]]). Pada 2025, penjualan hanya naik 0,7%, SSSG turun menjadi −4,2%, margin laba usaha turun dari 13,6% menjadi 10,1%, dan laba bersih turun 25% ([[ahi25]]). Belanja iklan dan promosi naik dari 1,08% menjadi 1,72% penjualan, atau sekitar Rp56 miliar, lebih besar daripada royalti yang dihemat.`);
p(`Pada sembilan bulan pertama 2026, penjualan naik 8,3% menjadi Rp6,86 triliun, SSSG kembali positif sebesar 2,4%, dan laba bersih naik 25,7% menjadi Rp605 miliar ([[awalia]]). Kenaikan laba itu perlu dibaca hati-hati. Laba sembilan bulan 2026 hanya sekitar 5% di atas laba periode yang sama pada 2024 sebesar Rp574,22 miliar, padahal AHI sudah membuka 27 toko baru pada 2025 dan 19 toko baru hingga September 2026 ([[respati]]; [[ahi25]]; [[awalia]]). Laba semester I 2026 juga ditopang keuntungan selisih kurs sebesar Rp138 miliar dari investasi jangka pendek dalam dolar AS ([[susanto26]]).`);

// =============== II ===============
h1('II. STRATEGIC DIAGNOSIS');
h2('2.1 Strategic Problems');
p(`Masalah strategis dirumuskan dengan kerangka ABC yang dibahas di kelas: posisi sekarang, posisi yang dituju, dan cara mencapainya. Posisi sekarang adalah peritel dengan 265 toko AZKO yang sudah memiliki merek sendiri, tetapi kehilangan merek yang dibangun selama 29 tahun dan kini harus bersaing dengannya. Posisi yang dituju adalah merek milik sendiri yang memberi keunggulan jangka panjang, sesuai cita-cita "brand karya anak bangsa" yang mampu memimpin pasar ([[ahi24]]). Masalah strategisnya adalah bagaimana mengubah keunggulan yang dahulu bertumpu pada merek pinjaman menjadi keunggulan milik sendiri, di pasar yang menyusut dan diserbu format berharga murah.`);

h2('2.2 Analisis PESTEL');
p(`Faktor makro memengaruhi perusahaan melalui industri, yaitu lewat permintaan, biaya, dan aturan main ([[thompson]]). Berikut adalah faktor PESTEL yang paling relevan.`);
table({
  caption: 'Tabel 3. Analisis PESTEL Ritel Perlengkapan Rumah 2023–2026',
  widths: [1350, 4695, 2800], keepRows: 0,
  head: ['Faktor', 'Bukti utama', 'Dampak terhadap industri'],
  rows: [
    ['Politik', 'Harga minimum US$100 untuk impor langsung lintas negara dan pemblokiran Temu ([[prayudhia]]; [[hanifa]]); aturan impor disederhanakan menjadi 9 Permendag klaster ([[ramalan]]).', 'Toko fisik terlindungi dari e-commerce lintas negara, tetapi impor bagi pesaing baru makin mudah.'],
    ['Ekonomi', 'Konsumsi rumah tangga tumbuh lebih lambat daripada PDB sejak 2023 ([[ramli]]; [[liman]]; [[saputra]]; [[silfia]]). Rupiah melemah dari Rp16.132 menjadi Rp18.396 per dolar AS dan melemah 11,78% terhadap yuan pada 2026 ([[setiaji]]; [[perwitasari]]; [[widyatama]]). Penjualan rumah primer kuartal III 2026 turun 8,43% ([[setiawan]]).', 'Permintaan barang tidak pokok dan perbaikan rumah menyusut, sementara biaya impor dari China naik. Margin tertekan dari dua sisi.'],
    ['Sosial', 'Fenomena "rojali" dan pergeseran ke barang harga satuan murah ([[syaharani]]); kunjungan mal Jakarta turun sekitar 10% setelah Lebaran 2026 ([[putri]]).', 'Belanja berpindah dari format mal ke toko kecil yang murah dan dekat rumah.'],
    ['Teknologi', 'Shopee menguasai sekitar 54% dan Tokopedia bersama TikTok Shop sekitar 38% pasar e-commerce ([[subekti]]).', 'Harga makin mudah dibandingkan; peritel perlu kanal daring.'],
    ['Lingkungan', 'AZKO mengaitkan merek barunya dengan prinsip ESG ([[andri]]).', 'Dampak pada permintaan kecil, tetapi menjadi syarat legitimasi emiten.'],
    ['Legal', 'Upah minimum 2025 naik 6,5% dan upah minimum Jakarta 2027 naik 7,1% ([[arief24]]; [[binekasri]]).', 'Toko yang padat karyawan makin mahal dijalankan.'],
  ],
  source: 'Sumber: sumber yang disebut dalam tabel, diolah.',
});
p(`Tabel 3 memperlihatkan bahwa faktor ekonomi paling menentukan. Daya beli kelas menengah melemah tepat ketika biaya impor naik sehingga peritel berbasis impor dengan harga menengah-atas seperti AZKO tertekan dari sisi penjualan dan margin sekaligus.`);

h2('2.3 Analisis Five Forces');
p(`*Five forces model* dipakai untuk menilai kekuatan persaingan yang menentukan profitabilitas industri ([[thompson]]). Berikut adalah hasil penilaiannya.`);
table({
  caption: 'Tabel 4. Analisis Five Forces Ritel Perlengkapan Rumah dan Gaya Hidup',
  widths: [2000, 5345, 1500], centerCols: [2], keepRows: 0,
  head: ['Kekuatan', 'Bukti', 'Intensitas'],
  rows: [
    ['Persaingan antarpesaing', 'MR.DIY menambah 455 toko dalam 21 bulan dan pendapatannya sudah melampaui AHI ([[diy25]]; [[diy26]]; [[awalia]]). IKEA memangkas harga, dan Ace kembali melalui MAP ([[arief25]]; [[nabila26]]).', 'Sangat kuat'],
    ['Ancaman pendatang baru', 'KKV kembali setelah gerainya berganti nama menjadi OH!SOME, MINISO memiliki lebih dari 300 toko, dan MAP masuk dengan lisensi Ace ([[cnn]]; [[kkgroup]]; [[miniso]]).', 'Kuat'],
    ['Ancaman produk pengganti', 'Dua grup e-commerce menguasai sekitar 92% pasar, sebagian diredam pembatasan impor lintas negara ([[subekti]]; [[prayudhia]]).', 'Sedang–kuat'],
    ['Daya tawar pembeli', 'Biaya beralih rendah dan konsumen makin sensitif harga ([[syaharani]]).', 'Kuat'],
    ['Daya tawar pemasok', 'Banyak produsen di China dan AHI menjual 52 merek sendiri. Kewajiban membeli produk Ace dalam dolar AS hilang setelah lisensi berakhir ([[ahi24]]).', 'Lemah'],
  ],
  source: 'Sumber: sumber yang disebut dalam tabel, diolah.',
});
p(`Berdasarkan Tabel 4, persaingan antarpesaing adalah kekuatan terkuat. Format kecil tumbuh agresif di pasar yang menyusut sehingga pertumbuhan satu pemain berarti hilangnya pangsa pemain lain. Daya tawar pemasok justru melemah setelah lisensi berakhir karena AHI bebas memilih pemasok dan sudah mengalihkan transaksi impor dari dolar AS ke yuan ([[ahi24]]). Faktor kunci keberhasilan (*key success factors*) di industri ini adalah harga dan nilai yang dirasakan, ragam produk, jangkauan toko, kekuatan merek, dan kemampuan omnichannel.`);

h2('2.4 Analisis VRIN');
p(`Analisis VRIN menguji apakah sumber daya bernilai (*valuable*), langka (*rare*), sulit ditiru (*inimitable*), dan sulit digantikan (*non-substitutable*) ([[barney]]). Setiap sumber daya dipasangkan dengan kapabilitas yang menggerakkannya karena sumber daya tanpa kapabilitas tidak menghasilkan keunggulan.`);
table({
  caption: 'Tabel 5. Analisis VRIN atas Sumber Daya dan Kapabilitas AHI',
  widths: [2795, 500, 950, 950, 950, 2700], centerCols: [1, 2, 3, 4], keepRows: 0,
  head: ['Sumber daya dan kapabilitas', 'V', 'R', 'I', 'N', 'Implikasi'],
  rows: [
    ['Merek Ace Hardware (sebelum 2025) dan kemampuan mengelolanya', 'Ya', 'Ya', 'Ya', 'Ya', 'Keunggulan nyata, tetapi bukan milik sendiri; kini dipegang MAP.'],
    ['Merek AZKO dan 52 merek sendiri, dengan kapabilitas pengadaan dari China', 'Ya', 'Ya', 'Sebagian', 'Sebagian', 'Calon keunggulan jangka panjang bila kualitas dijaga.'],
    ['Jaringan 265 toko di lebih dari 90 kota dengan lokasi mal yang mapan', 'Ya', 'Ya', 'Sebagian', 'Ya', 'Sulit disamai Ace dalam waktu dekat.'],
    ['Pengetahuan pasar lokal selama 29 tahun dan data pelanggan', 'Ya', 'Ya', 'Ya', 'Sebagian', 'Tetap dimiliki AHI setelah lisensi berakhir.'],
    ['Ekosistem omnichannel (aplikasi, *Scan & Shop*, pengembalian di toko mana pun)', 'Ya', 'Sebagian', 'Tidak', 'Tidak', 'Keunggulan sementara; mudah ditiru.'],
    ['Kas Rp2,31 triliun dan kapasitas pendanaan', 'Ya', 'Tidak', 'Tidak', 'Tidak', 'Setara pesaing, tetapi memberi ruang untuk bertahan.'],
  ],
  source: 'Sumber: [[ahi24]]; [[ahi25]]; [[nabila26]], diolah.',
});
p(`Tabel 5 menunjukkan bahwa satu-satunya sumber daya yang lolos keempat kriteria sebelum 2025 adalah merek Ace, padahal merek itu bukan milik AHI. Sumber daya yang tetap dimiliki, yaitu pengetahuan pasar lokal, jaringan toko, dan merek sendiri, baru sebagian sulit ditiru. Pemegang waralaba di Indonesia yang leluasa mengadaptasi produk memang membangun pengetahuan lokal yang bernilai ([[khoirunnisa]]). Namun, pengetahuan itu baru menjadi keunggulan bila diwujudkan dalam merek yang kuat ([[teece]]). Keputusan AZKO pada dasarnya memindahkan sumber keunggulan dari nama pinjaman ke aset milik sendiri.`);

h2('2.5 Analisis SWOT');
p(`SWOT merangkum temuan PESTEL, *five forces*, dan VRIN. Setiap kekuatan dan kelemahan disertai pembanding supaya penilaiannya tidak subjektif.`);
table({
  caption: 'Tabel 6. Analisis SWOT AHI Setelah Peralihan ke AZKO',
  widths: [4422, 4423], keepRows: 2,
  head: ['Kekuatan (*Strengths*)', 'Kelemahan (*Weaknesses*)'],
  rows: [
    ['• SSSG di atas MR.DIY sekitar 3 poin pada 2024–2026 (Tabel 10).\n• 52 merek sendiri dan lebih dari 50.000 produk ([[ahi25]]).\n• Kas Rp2,31 triliun pada akhir 2025 ([[ahi25]]).\n• Porsi penjualan daring 12%, di atas IKEA yang sekitar 4% ([[ahi25]]; [[arief25]]).', '• Margin kotor 2025 sebesar 47,6%, di bawah MR.DIY sebesar 55,1% ([[ahi25]]; [[dwiantika]]).\n• Tambahan 20 toko bersih pada 2025, dibandingkan 265 toko bersih MR.DIY ([[ahi25]]; [[diy25]]; [[nurdiana26]]).\n• Merek AZKO baru berumur dua tahun.\n• Margin laba usaha 2025 turun menjadi 10,1%.'],
    ['**Peluang (*Opportunities*)**', '**Ancaman (*Threats*)**'],
    ['• Sekitar 40% wilayah potensial di lebih dari 150 kota belum digarap ([[ahi25]]).\n• Kebebasan format setelah lisensi berakhir, termasuk NEKA ([[bri24]]).\n• Kenaikan harga pada sekitar 10.000 SKU diterima tanpa penurunan volume yang berarti ([[awalia]]).', '• Ekspansi agresif MR.DIY dan format kecil lain ([[diy26]]).\n• Kembalinya Ace melalui MAP ([[nabila26]]).\n• Rupiah melemah terhadap yuan ([[widyatama]]).\n• Kenaikan upah minimum setiap tahun ([[binekasri]]).'],
  ],
  headRows: [1],
  source: 'Sumber: sumber yang disebut dalam tabel, diolah.',
});
p(`Dari SWOT itu muncul tiga isu strategis. Pertama, ekuitas merek AZKO belum sejajar dengan jaringannya, padahal merek lama kembali melalui pesaing ([[keller]]). Kedua, harga AZKO berada di antara format kecil yang murah dan merek global sehingga berisiko terjepit di tengah. Ketiga, pemulihan laba 2026 sebagian bergantung pada keuntungan kurs, bukan pada operasi inti ([[susanto26]]).`);

// =============== III ===============
h1('III. HOLISTIC STRATEGIC RECOMMENDATION');
h2('3.1 Evaluasi Opsi Strategi');
p(`Setiap opsi harus memiliki logika ekonomi, yaitu menaikkan pendapatan atau menurunkan biaya. Opsi itu juga harus lolos tiga *winning strategy tests*: kesesuaian dengan situasi, keunggulan bersaing, dan kinerja ([[thompson]]). Berikut adalah empat opsi yang dinilai.`);
table({
  caption: 'Tabel 7. Evaluasi Opsi Strategi',
  widths: [2600, 3045, 3200], keepRows: 4,
  head: ['Opsi', 'Logika ekonomi', 'Penilaian'],
  rows: [
    ['A. Kembali ke lisensi Ace', 'Memulihkan ekuitas merek lama.', 'Tidak mungkin; lisensi dipegang MAP.'],
    ['B. AZKO saja, menengah-atas', 'Margin tinggi merek sendiri.', 'Pasar menyusut dan tidak menjawab *downtrading*.'],
    ['C. AZKO perang harga', 'Volume naik, harga turun.', 'Margin turun dan merek kabur.'],
    ['**D. AZKO** ***best-cost*** **dan NEKA terpisah**', 'Dua segmen; NEKA berbiaya rendah.', '**Dipilih**; NEKA berekspansi bila lolos gerbang kelayakan.'],
  ],
  source: 'Sumber: analisis berdasarkan Bab II.',
});
p(`Opsi D paling sesuai dengan arah pasar tanpa mengorbankan aset yang sudah ada. Opsi ini sejalan dengan langkah manajemen meluncurkan NEKA untuk pasar massal di kawasan penyangga kota ([[anam]]).`);

h2('3.2 Strategi yang Direkomendasikan');
p(`AZKO sebaiknya diposisikan sebagai *best-cost provider*, yaitu menawarkan kualitas dan ragam produk setara merek global dengan harga lebih rendah ([[thompson]]). Posisi ini masuk akal karena produk dijual dengan merek sendiri tanpa royalti, dan merek toko yang berkualitas dapat membangun loyalitas tanpa harus menjadi yang termurah ([[corstjens]]). NEKA menjalankan strategi *focused low-cost* dengan toko kurang dari 700 m² serta belanja modal dan sewa yang rendah ([[ahi25]]).`);
p(`Kedua format harus dikelola terpisah, mengikuti logika Garuda dan Citilink yang dibahas di kelas karena rantai nilainya berbeda. NEKA memiliki nilai belanja Rp80–100 ribu dan tumpang tindih SKU dengan AZKO kurang dari 5% ([[bri26]]). Pemisahan unit eksploitasi dan unit eksplorasi di bawah satu visi dikenal sebagai *structural ambidexterity* ([[oreilly]]). NEKA tetap berisiko terjepit di tengah karena harganya lebih mahal daripada MR.DIY pada empat dari tujuh barang pembanding ([[bri26]]). Lini ekonomi terbukti tidak efektif melawan peritel diskon kecuali harganya benar-benar bersaing ([[vroegrijk]]).`);
p(`Terhadap Ace, AZKO perlu bertahan di wilayah yang bersinggungan dengan toko-toko MAP. Petahana yang merespons masuknya pesaing besar secara terarah dapat menahan kehilangan penjualan ([[ailawadi10]]). Merek lokal juga dapat menandingi merek global bila dipandang sebagai ikon lokal yang berkualitas ([[ozsomer]]). Pesan "karya anak bangsa" karena itu harus dibuktikan dengan kualitas produk, bukan hanya dengan kampanye.`);

h2('3.3 Lima Elemen Utama Strategi');
p(`Strategi yang direkomendasikan dirangkum dengan *five major elements of strategy* atau *Strategy Diamond* ([[hambrick]]).`);
table({
  caption: 'Tabel 8. Analisis Five Major Elements of Strategy AHI 2027–2029',
  widths: [1900, 6945], keepRows: 5,
  head: ['Elemen', 'Pilihan strategis'],
  rows: [
    ['*Arenas*', 'AZKO: kota tier 1–2 dan kelas menengah-atas. NEKA: pinggiran kota dan luar Jawa untuk pasar massal.'],
    ['*Vehicles*', 'Pertumbuhan internal melalui toko baru dan merek sendiri, bukan lisensi.'],
    ['*Differentiators*', 'AZKO: lebih dari 50.000 produk, layanan, dan merek sendiri berkualitas. NEKA: harga dan kedekatan lokasi.'],
    ['*Staging*', '2027: menjaga margin dan wilayah yang bersinggungan dengan Ace. 2028: memperluas NEKA bila lolos gerbang kelayakan. 2029: konsep toko AZKO baru di seluruh jaringan.'],
    ['*Economic logic*', 'Margin merek sendiri tanpa royalti pada AZKO, ditambah volume berbiaya rendah dari NEKA.'],
  ],
  source: 'Sumber: analisis berdasarkan [[hambrick]] dan Bab II.',
});

// =============== IV ===============
h1('IV. STRATEGIC IMPLEMENTATION');
h2('4.1 Eksekusi Keputusan 2024–2026');
p(`Keputusan AZKO dijalankan dalam tiga fase. Kronologi lengkapnya disajikan pada Lampiran B.`);
ol([
  `**Fase I, persiapan (Juni–Desember 2024).** Rapat umum pemegang saham mengganti nama perseroan menjadi PT Aspirasi Hidup Indonesia, dan keputusan melepas lisensi diumumkan pada 3 September 2024 ([[ahi24]]; [[puspadini]]). Sepanjang 2024, perusahaan membentuk tim kerja khusus, merevitalisasi 11 gerai, dan mengalihkan mata uang impor ke yuan ([[ahi24]]).`,
  `**Fase II, peluncuran dan transisi (2025).** AZKO diluncurkan pada 1 Januari 2025, dan toko percontohan dibuka di Alam Sutera dan Kelapa Gading pada 9 Januari 2025 ([[fikri]]; [[ahi24]]). Papan nama seluruh toko ditargetkan selesai pada kuartal I 2025, sedangkan konsep toko baru diterapkan bertahap selama sekitar tiga tahun ([[wandira25]]). Ketika penjualan melemah, manajemen memangkas anggaran iklan dari 2,5% menjadi 1,5% penjualan dan membekukan rekrutmen ([[nabila25]]).`,
  `**Fase III, konsolidasi dan format baru (akhir 2025–2026).** NEKA mulai dibuka pada kuartal IV 2025 dan mencapai 10 toko pada akhir tahun ([[ahi25]]). Pada 2026, AHI menaikkan harga pada sekitar 10.000 SKU untuk mengimbangi pelemahan rupiah dan menaikkan target toko AZKO baru menjadi 40–45 ([[awalia]]).`,
]);
p(`Eksekusi tersebut berjalan cepat dan tertib pada sisi operasional. Kelemahannya ada pada alokasi sumber daya: anggaran iklan dipangkas ketika merek baru masih dibangun. *Rebranding* yang dipicu perubahan struktural membutuhkan dukungan perilaku karyawan dan kepemimpinan yang kuat, bukan hanya pergantian logo ([[muzellec]]; [[miller]]). Komunikasi alasan keputusan juga tertinggal karena alasan royalti dan persyaratan baru baru dijelaskan terbuka pada Oktober 2026 ([[safitri]]).`);

h2('4.2 Rencana Perbaikan Implementasi 2027–2029');
p(`Mengingat kelemahan eksekusi dan tiga isu strategis di atas, maka penting untuk menyusun rencana perbaikan dengan ukuran kinerja, waktu, penanggung jawab, sumber daya, dan mitigasi risiko yang jelas.`);
table({
  caption: 'Tabel 9. Rencana Perbaikan Implementasi 2027–2029',
  widths: [1850, 2650, 1000, 1545, 1800], keepRows: 0,
  head: ['Program', 'KPI dan target', 'Waktu', 'Penanggung jawab dan sumber daya', 'Risiko dan mitigasi'],
  rows: [
    ['1. Bangun ekuitas merek AZKO', 'Survei independen tiap kuartal; kesadaran dan preferensi AZKO di atas Ace di wilayah yang bersinggungan', 'Mulai triwulan I 2027', 'Direktur pemasaran; iklan minimal 1,5% penjualan', 'Laba tertekan; iklan dipusatkan ke wilayah prioritas'],
    ['2. Pertahanan wilayah Ace', 'SSSG toko AZKO dalam radius 5 km dari toko Ace maksimal 1 poin di bawah rata-rata nasional', '2027', 'Direktur operasional; program loyalitas dan jaminan harga 500 SKU', 'Perang harga; jaminan dibatasi pada SKU pembanding'],
    ['3. NEKA sebagai unit terpisah', 'Indeks harga terhadap MR.DIY maksimal 100 pada 200 SKU; margin kotor sekitar 45%; balik modal per toko maksimal 3 tahun', 'Gerbang 2027; ekspansi 2028', 'Manajer umum NEKA; laporan laba rugi sendiri', 'Kanibalisasi; tumpang tindih SKU di bawah 5%'],
    ['4. Lindungi margin dari kurs', 'Margin kotor minimal 47,5%; lindung nilai yuan untuk 6–9 bulan impor', 'Mulai 2027', 'Direktur keuangan dan pengadaan', 'Biaya lindung nilai; pemasok didiversifikasi'],
    ['5. Disiplin biaya dan laba inti', 'Beban usaha maksimal 39% penjualan; penjualan per karyawan minimal Rp650 juta; laba inti tanpa kurs dilaporkan tiap kuartal', '2027–2028', 'Direktur keuangan', 'Layanan menurun; jadwal kerja mengikuti jam ramai'],
  ],
  source: 'Sumber: rancangan berdasarkan Bab II–III; target memakai pembanding pada Tabel 2 dan 10.',
});
p(`Program 1 dan 2 menjawab isu ekuitas merek, program 3 menjawab risiko terjepit di tengah, sedangkan program 4 dan 5 menjawab ketergantungan laba pada kurs. Program 2 memanfaatkan keterikatan pelanggan pada lokasi toko, yang terbukti menahan pelanggan saat nama berganti ([[collange]]). Seluruh program dapat dibiayai dari kas Rp2,31 triliun dan rencana belanja modal 2026 sebesar Rp400–450 miliar ([[ahi25]]; [[nurmutia]]).`);

// =============== V ===============
h1('V. STRATEGIC IMPACT EVALUATION');
h2('5.1 Impact Report: Dampak terhadap Perusahaan');
p(`Dampak terhadap perusahaan diukur dengan metrik keuangan yang bersifat *lagging* serta metrik pelanggan, proses, dan organisasi yang bersifat *leading*, sesuai logika *balanced scorecard* ([[kaplan]]). Supaya dampak pergantian merek tidak tercampur dengan kondisi industri, SSSG AZKO dibandingkan MR.DIY dan dengan indeks penjualan kategori.`);
table({
  caption: 'Tabel 10. Metrik Dampak Keputusan terhadap Perusahaan',
  widths: [1300, 2445, 1150, 1250, 1500, 1200], keepRows: 0,
  head: ['Perspektif', 'Ukuran', '2024 (Ace)', '2025 (AZKO)', '2026 terbaru', 'Arah'],
  rows: [
    ['Keuangan', 'Pertumbuhan penjualan', '12,6%', '0,7%', '8,3% (9 bulan)', 'Pulih'],
    ['Keuangan', 'Laba bersih (Rp miliar)', '892,0', '668,7', '605 (9 bulan)', 'Pulih sebagian'],
    ['Pelanggan', 'SSSG AZKO', '8,8%', '−4,2%', '2,4% (9 bulan)', 'Pulih'],
    ['Pelanggan', 'SSSG MR.DIY sebagai pembanding', '5,1%', '−7,6%', '−0,2% (9 bulan)', 'Melemah'],
    ['Pelanggan', 'Indeks penjualan riil kategori (rata-rata triwulan)', '−3,4%', '−4,0%', '−1,8% (3 triwulan)', 'Menyusut'],
    ['Proses internal', 'Toko AZKO baru', '20', '27', '19 (hingga September)', 'Naik'],
    ['Organisasi', 'Penjualan per karyawan (Rp juta)', '588', '615', 'Rekrutmen dibekukan', 'Naik'],
  ],
  source: 'Sumber: [[ahi24]]; [[ahi25]]; [[awalia]]; [[diy26]]; [[bi26]], diolah.',
});
p(`Tabel 10 memperlihatkan bahwa SSSG AZKO turun 13,0 poin pada 2025, sedangkan SSSG MR.DIY yang tidak berganti merek turun 12,7 poin. Penurunan sebesar itu sebagian besar bersifat industri, yaitu efek basis tinggi 2024 dan melemahnya daya beli, sesuai penjelasan manajemen ([[ahi25]]). AZKO bahkan tetap unggul sekitar 3 poin di atas MR.DIY pada setiap periode. Biaya khas pergantian merek muncul di beban usaha: pada kuartal I 2025, beban usaha naik menjadi 42,41% penjualan dan margin laba usaha turun menjadi 5,6% dari 11,9% ([[dermawan]]).`);
p(`Pasar modal menilai dampaknya lebih keras. Saham ACES turun 44,45% sepanjang 2025 karena beban *rebranding* dinilai sangat berat ([[fadli]]). Investor menilai *rebranding* dari kesesuaiannya dengan strategi, dan perubahan identitas tanpa bukti strategi yang jelas cenderung dihukum pasar ([[zhao]]). Sebaliknya, pengakuan atas merek baru datang lebih cepat: AZKO meraih *Brand Transformation of the Year* pada Retail Asia Awards 2026 ([[purwanti]]).`);

h2('5.2 Impact Report: Dampak terhadap Masyarakat dan Pemangku Kepentingan');
p(`Bagi konsumen, toko dan layanan tetap berjalan tanpa jeda, tetapi kenaikan harga pada sekitar 10.000 SKU pada 2026 menambah beban belanja di tengah daya beli yang lemah ([[awalia]]). Analis Samuel Sekuritas menilai kenaikan harga itu berpotensi menekan daya beli konsumen ([[susanto26]]). Bagi karyawan, pembekuan rekrutmen dan pengalihan karyawan ke toko baru menekan biaya tanpa pemutusan hubungan kerja yang diberitakan; jumlah karyawan turun dari 14.597 menjadi 14.058 orang ([[nabila25]]; [[ahi25]]).`);
p(`Pemegang saham tetap menerima dividen Rp548,02 miliar atas laba 2025, atau sekitar 82% laba bersih ([[purwanti]]). Bagi industri, keputusan AZKO menambah persaingan karena merek Ace hadir kembali melalui MAP sehingga konsumen kini memiliki dua pilihan merek yang dahulu satu ([[zhafira]]). Dari sisi etika, narasi "karya anak bangsa" perlu dijaga konsistensinya karena sebagian besar produk AHI diimpor dari China ([[ahi24]]). Klaim yang tidak sepenuhnya akurat dapat merusak kepercayaan bila diketahui publik ([[thompson]]). Pelaporan dampak sosial dan lingkungan juga sebaiknya memakai ukuran konkret agar tidak menjadi tabir ([[norman]]).`);

h2('5.3 Evaluasi Kritis: Apa yang Mungkin Salah dan Perlu Diperbaiki');
p(`Tiga *winning strategy tests* memberi gambaran yang beragam. Uji kesesuaian terpenuhi sebagian: strategi sesuai dengan kapabilitas internal, tetapi posisi menengah-atas tidak sejalan dengan *downtrading*. Uji keunggulan bersaing belum terpenuhi karena merek AZKO belum lolos kriteria sulit ditiru (Tabel 5). Uji kinerja juga belum terpenuhi karena laba inti belum melampaui tingkat 2024. Laba inti semester I 2026 tanpa kurs sebesar Rp283 miliar hampir sama dengan laba bersih semester I 2025 sekitar Rp293 miliar, yang dihitung dari pertumbuhan 33,3% ([[susanto26]]).`);
p(`Kegagalan kinerja perlu dipisahkan antara cacat strategi dan cacat eksekusi ([[thompson]]). Arah strateginya tepat karena bertahan dengan merek pinjaman berarti terus membayar royalti dan menerima syarat baru tanpa jaminan merek itu tidak berpindah. Ada empat hal yang mungkin salah. Waktu peluncuran bertepatan dengan penyusutan kategori sehingga biaya transisi jatuh saat penjualan sedang tidak tumbuh. Anggaran iklan dipangkas di tengah masa peluncuran sehingga laba jangka pendek dijaga dengan mengorbankan ekuitas merek. Harga NEKA belum cukup murah untuk melawan MR.DIY ([[bri26]]). Alasan keputusan juga terlambat dijelaskan kepada publik ([[safitri]]). Keempat hal itu dijawab oleh program pada Tabel 9.`);

h2('5.4 Analisis Trade-off');
p(`Keputusan AZKO menukar laba jangka pendek dengan kendali jangka panjang. AHI kehilangan hampir separuh nilai saham dan seperempat laba pada tahun pertama ([[fadli]]; [[ahi25]]), tetapi memperoleh kebebasan format, pemasok, dan wilayah yang tidak dimiliki selama memakai lisensi ([[bri24]]). Rekomendasi pada Bab III juga mengandung *trade-off*. Menjaga anggaran iklan minimal 1,5% penjualan akan menahan pemulihan laba, dan pemisahan NEKA menambah biaya manajemen. Kedua biaya itu diterima karena ekuitas merek adalah satu-satunya jalan agar AZKO lolos uji sulit ditiru.`);

h2('5.5 Peta Risiko dan Mitigasi');
p(`Berikut adalah risiko utama strategi beserta pemicu dan mitigasinya.`);
table({
  caption: 'Tabel 11. Peta Risiko dan Mitigasi Risiko',
  widths: [2000, 1100, 2945, 2800], keepRows: 4, centerCols: [1],
  head: ['Risiko', 'Tingkat', 'Pemicu', 'Mitigasi'],
  rows: [
    ['Pelemahan rupiah terhadap yuan', 'Tinggi', 'Rupiah melemah lebih dari 10% terhadap yuan ([[widyatama]]).', 'Lindung nilai, diversifikasi pemasok, dan porsi merek sendiri yang lebih besar.'],
    ['Ekspansi Ace melalui MAP', 'Sedang', 'MAP melampaui rencana 5–7 toko ([[nabila26]]).', 'Program pertahanan wilayah dan loyalitas pelanggan.'],
    ['Daya beli terus melemah', 'Tinggi', 'Indeks keyakinan konsumen turun di bawah 115 ([[rosman]]).', 'Tunda ekspansi NEKA dan pusatkan iklan pada wilayah prioritas.'],
    ['NEKA terjepit di tengah', 'Sedang', 'Indeks harga terhadap MR.DIY di atas 100.', 'Hentikan pembukaan toko sampai gerbang kelayakan terpenuhi.'],
  ],
  source: 'Sumber: rancangan berdasarkan Bab II; pemicu memakai data pada sumber yang disebut.',
});

h2('5.6 Time Horizon');
p(`Dalam jangka pendek (2027), fokus utama adalah menjaga margin dan wilayah yang bersinggungan dengan Ace. Dalam jangka menengah (2028–2029), NEKA diperluas bila lolos gerbang kelayakan dan konsep toko AZKO baru diterapkan di seluruh jaringan ([[wandira25]]). Dalam jangka panjang (2030 ke atas), keberhasilan diukur dari ekuitas merek AZKO yang mampu bersaing tanpa nama global. Budaya dan identitas baru membutuhkan dua sampai lima tahun untuk terbentuk sehingga penilaian akhir atas keputusan ini belum dapat dilakukan sebelum 2028 ([[thompson]]).`);
p(`Secara keseluruhan, keputusan melepas lisensi Ace Hardware dapat dibenarkan karena merek pinjaman tidak dapat menjadi dasar keunggulan jangka panjang dan pemiliknya mengajukan persyaratan baru. Penurunan kinerja 2025 sebagian besar bersifat industri, sedangkan biaya khas pergantian merek muncul pada beban usaha. AHI perlu menjalankan strategi dua format yang terpisah, menjaga investasi merek secara konsisten, dan menilai keberhasilan dengan metrik *leading* sebelum menilai hasil keuangan.`);

// =============== LAMPIRAN ===============
const APP = [];
const ah = t => APP.push({ t: 'h2', text: t });
const ap = t => APP.push({ t: 'p', text: t });
const at = o => APP.push(Object.assign({ t: 'table' }, o));
ah('Lampiran A. Catatan Data');
ap(`Angka keuangan diambil dari laporan tahunan yang memuat laporan keuangan auditan. Berkas laporan keuangan di situs hubungan investor memuat tanda "Draft" pada catatan kaki, tetapi angkanya sama dengan laporan tahunan. Laba bersih 2021 disajikan kembali menjadi Rp690,8 miliar dan laba bersih 2023 menjadi Rp770,4 miliar pada laporan tahun berikutnya; Tabel 2 memakai angka asli supaya konsisten dengan dokumen tahun bersangkutan. Margin laba usaha dihitung dari laba usaha dibagi penjualan bersih. Data 2025 diambil dari presentasi hasil tahunan auditan ([[ahi25]]). Royalti 2025 bernilai nihil karena lisensi berakhir pada 31 Desember 2024.`);
ap(`Indeks penjualan riil Bank Indonesia bersifat riil dan mencakup sekitar 700 pengecer di sepuluh kota, sedangkan SSSG bersifat nominal. Tabel 10 karena itu dipakai untuk membandingkan arah, bukan besaran yang persis sama. Angka sembilan bulan 2026 diambil dari pemberitaan atas laporan keuangan interim yang tidak diaudit ([[awalia]]).`);
ah('Lampiran B. Kronologi Keputusan dan Eksekusi');
at({
  caption: 'Tabel B1. Kronologi Keputusan AZKO 1996–2026',
  widths: [2200, 6645], keepRows: 0,
  head: ['Waktu', 'Peristiwa'],
  rows: [
    ['21 Mei 1996', 'Perjanjian lisensi dengan Ace Hardware Corporation ditandatangani ([[ace19]]).'],
    ['19 Januari 2010', 'Lisensi diperpanjang sampai 31 Desember 2024 dengan kewajiban pembelian minimum dan pembukaan toko ([[ahi24]]).'],
    ['7 Juni 2024', 'Rapat umum pemegang saham menyetujui nama baru PT Aspirasi Hidup Indonesia Tbk ([[ahi24]]).'],
    ['3 September 2024', 'Keputusan tidak melanjutkan lisensi diumumkan ([[puspadini]]).'],
    ['1 dan 9 Januari 2025', 'AZKO diluncurkan; toko percontohan dibuka di Alam Sutera dan Kelapa Gading ([[fikri]]; [[ahi24]]).'],
    ['Agustus 2025', 'MAP dikabarkan bekerja sama dengan pemilik merek Ace ([[nityakanti]]).'],
    ['Kuartal IV 2025', 'NEKA mulai dibuka; 10 toko pada akhir 2025 ([[ahi25]]).'],
    ['Akhir Juli 2026', 'Toko Ace pertama di bawah MAP dibuka di Sunter Mall ([[nabila26]]).'],
    ['Oktober 2026', 'Direktur AHI menjelaskan alasan royalti dan persyaratan baru pemilik merek ([[safitri]]).'],
  ],
  source: 'Sumber: sumber yang disebut dalam tabel.',
});

module.exports = { META, EXEC, KEYWORDS, B, APP };
