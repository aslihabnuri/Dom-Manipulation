// Isi paper AZKO v2. Markup: *miring*, **tebal**, [[kunci]] = "Penulis, tahun", [[kunci_n]] = "Penulis (tahun)", [[kunci:hlm]] menambah halaman.
const B = [];
const h1 = t => B.push({ t: 'h1', text: t });
const h2 = t => B.push({ t: 'h2', text: t });
const h3 = t => B.push({ t: 'h3', text: t });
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
  `PT Aspirasi Hidup Indonesia Tbk (AHI) tidak memperpanjang lisensi Ace Hardware yang berakhir pada 31 Desember 2024 dan mengganti nama seluruh tokonya menjadi AZKO mulai 1 Januari 2025 ([[puspadini]]; [[fikri]]). Keputusan ini memiliki tiga alasan utama. Pertama, royalti sebesar Rp242,8 miliar selama 2019–2024 dibayar untuk sebuah nama, sementara produk, logistik, dan tenaga penjualan sudah dimiliki sendiri. Kedua, pemilik merek mengajukan persyaratan baru saat pembahasan perpanjangan ([[safitri]]). Ketiga, merek pinjaman tidak dapat dijadikan dasar keunggulan berkelanjutan karena pemiliknya dapat memindahkannya ke pesaing ([[peteraf]]).`,
  `Diagnosis mengikuti urutan [[thompson_n]]: analisis eksternal (PESTEL, *five forces*, *driving forces*, *strategic group map*, analisis pesaing, dan *key success factors*), lalu analisis internal (kinerja strategi, SWOT, VRIN, *value chain*, dan *competitive strength assessment*). Hasilnya menunjukkan bahwa penurunan penjualan toko yang sama pada 2025 sebagian besar bersifat industri, karena MR.DIY yang tidak berganti merek mengalami penurunan dengan besaran yang hampir sama. Biaya khas pergantian merek justru muncul pada beban usaha. Masalah strategis yang tersisa adalah posisi AZKO yang terjepit antara format kecil berharga murah yang tumbuh cepat dan merek Ace yang kembali melalui Mitra Adiperkasa.`,
  `Rekomendasi yang diajukan adalah strategi dua format yang dikelola secara terpisah: AZKO sebagai *best-cost provider* di kelompok menengah-atas dan NEKA sebagai unit berbiaya rendah dengan gerbang kelayakan per toko. Strategi ini harus didukung lima program implementasi: pengukuran ekuitas merek secara independen, pertahanan wilayah yang bersinggungan dengan Ace, perlindungan margin dari pelemahan rupiah terhadap yuan, disiplin biaya, dan pelaporan laba inti. Dampaknya dievaluasi dengan *balanced scorecard*, skenario risiko, dan tiga *winning strategy tests* pada tiga horizon waktu.`,
];
const KEYWORDS = 'AZKO, Ace Hardware, lisensi merek, *rebranding*, *five forces*, VRIN, *competitive strength assessment*, *ambidexterity*.';

// =============== I ===============
h1('I. COMPANY AND INDUSTRY CONTEXT');
h2('1.1 Profil Perusahaan');
p(`AHI, dengan kode saham ACES, adalah peritel perlengkapan rumah dan gaya hidup di bawah Kawan Lama Group. Perusahaan ini membuka toko pertamanya di Karawaci pada 1996 dengan nama Ace Hardware ([[agustiyanti]]). Pada akhir 2025, AHI mengelola 265 toko AZKO, 78 toko Toys Kingdom, dan 10 toko NEKA di lebih dari 90 kota ([[ahi25]]). Bauran penjualannya terdiri atas perbaikan rumah 56%, gaya hidup 40%, dan mainan 4%, dengan 52 merek sendiri (*home brand*) seperti Krisbow, KRIS, dan STORA ([[ahi24]]; [[ahi25]]). Artinya, AHI menjalankan satu bisnis, sehingga dampak keputusan merek terlihat langsung pada kinerja seluruh perusahaan.`);

h2('1.2 Latar Belakang Keputusan: Mengapa Lisensi Ace Hardware Tidak Diperpanjang');
p(`Keputusan berhenti memakai merek Ace Hardware datang dari pihak AHI, bukan dari pemberi lisensi. Pada 3 September 2024, manajemen mengumumkan tidak melanjutkan lisensi dengan ACE Hardware International Holdings, Ltd. yang berakhir pada 31 Desember 2024 ([[puspadini]]). Alasan resmi saat itu adalah "menjawab tren pasar dan preferensi konsumen yang terus berubah", dan manajemen menegaskan keputusan ini tidak terkait dengan kinerja keuangan ([[idris]]; [[agustiyanti]]). Urutan ini diperkuat oleh Mitra Adiperkasa (MAP), yang menyatakan bahwa prinsipal Ace baru menghubungi MAP setelah Kawan Lama Group memutuskan tidak melanjutkan kerja sama ([[nabila26]]).`);
p(`Perjanjian lisensi yang ditandatangani pada 21 Mei 1996 mewajibkan royalti berdasarkan pendapatan gerai dan memberi hak eksklusif membeli produk Ace dari Ace Hardware Corporation ([[ace19]]). Perpanjangan pada 19 Januari 2010 sampai 31 Desember 2024 menambahkan kewajiban pembelian barang minimum dalam dolar AS dan pembukaan sedikitnya dua toko baru per tahun ([[ahi24]]). Berikut adalah beban royalti tersebut dibandingkan dengan penjualan dan laba perusahaan.`);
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
p(`Berdasarkan Tabel 1 dapat diketahui bahwa royalti hanya sekitar 0,5% penjualan, tetapi setara dengan sekitar 5% laba bersih setiap tahun. Hal ini berarti alasan keuangan saja tidak cukup kuat, karena analis OCBC memperkirakan penghematan royalti sekitar 0,6% penjualan akan diimbangi biaya *rebranding* sekitar 1% penjualan pada semester I 2025 ([[soenarso24]]). Oleh karena itu, alasan yang lebih mendasar terletak pada pergeseran posisi tawar antara AHI dan pemberi lisensi.`);
p(`Posisi tawar tersebut sudah bergeser sebelum 2024. Manajemen menyatakan perusahaan telah "memiliki armada logistik dan tenaga penjualan sendiri, dengan produk-produk hasil karya sendiri" ([[ahi24:35–36]]). Teresa Wibowo, direktur AHI, kemudian mengakui adanya "sejumlah persyaratan baru dari pihak pemilik waralaba" dan mempertanyakan "apakah sepadan jika kami terus membayar royalti dan biaya lainnya untuk mempertahankan sebuah nama?" ([[safitri]]). Menurut teori ketergantungan sumber daya, perusahaan akan mengurangi ketergantungan pada pihak yang mengendalikan sumber daya penting dan dapat mengubah syaratnya ([[hillman]]). [[dant_n]] juga menemukan bahwa pemegang waralaba dengan banyak unit cenderung menuntut otonomi lebih besar, dan AHI dengan 245 toko adalah contoh yang ekstrem.`);
p(`Dari sisi teori sumber daya, merek Ace adalah satu-satunya aset penting yang tidak dimiliki AHI. [[peteraf_n]] menyatakan bahwa keunggulan berkelanjutan membutuhkan sumber daya yang tidak mudah berpindah, sedangkan merek berlisensi dapat dibawa pemiliknya ke pesaing. Hal tersebut terbukti ketika MAP bekerja sama dengan pemilik merek Ace pada Agustus 2025 dan membuka toko pertama di Sunter Mall pada akhir Juli 2026 ([[nityakanti]]; [[nabila26]]). [[thompson_n:178–179]] menyebut ketergantungan pada mitra sebagai "*Achilles' heel*" dan menilai aliansi wajar diakhiri ketika tujuannya sudah tercapai. Lisensi ini sudah memenuhi tujuannya, sehingga nilainya bagi AHI terus menurun ([[cui]]).`);
p(`Keputusan ini juga merupakan peralihan dari eksploitasi ke eksplorasi. [[march_n]] menyatakan bahwa eksploitasi menyempurnakan kepastian lama dan memberi hasil cepat, tetapi dalam jangka panjang dapat melemahkan kemampuan beradaptasi. Selama 29 tahun AHI mengeksploitasi merek dan sistem milik pihak lain, sedangkan AZKO dan NEKA adalah eksplorasi kapabilitas merek sendiri ([[almahendra]]). Menurut [[grant_n]], keputusan strategis bersifat penting, membutuhkan komitmen sumber daya besar, dan tidak mudah dibalik. Keputusan AZKO memenuhi ketiganya, karena merek Ace kini dipegang pesaing.`);

h2('1.3 Kinerja Keuangan dan Operasional 2019–2026');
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
fig({ caption: 'Gambar 1. Penjualan Bersih dan Laba Bersih AHI 2019–2025', path: 'fig/fig1.png', w: 5.2, h: 2.38, source: 'Sumber: Tabel 2, diolah.' });
p(`Berdasarkan Tabel 2 dan Gambar 1 dapat diketahui bahwa lisensi dilepas ketika perusahaan berada di puncak pemulihan setelah pandemi, dengan penjualan 2024 sebesar Rp8,58 triliun dan pertumbuhan penjualan toko yang sama (*same store sales growth*, SSSG) sebesar 8,8% ([[ahi24]]). Pada tahun pertama AZKO, penjualan hanya naik 0,7%, SSSG turun menjadi −4,2%, margin laba usaha turun dari 13,6% menjadi 10,1%, dan laba bersih turun 25% ([[ahi25]]). Belanja iklan dan promosi naik dari 1,08% menjadi 1,72% penjualan, atau sekitar Rp56 miliar, lebih besar daripada royalti yang dihemat.`);
p(`Pada sembilan bulan pertama 2026, penjualan naik 8,3% menjadi Rp6,86 triliun, SSSG kembali positif sebesar 2,4%, dan laba bersih naik 25,7% menjadi Rp605 miliar ([[awalia]]). Namun, laba tersebut hanya sekitar 5% di atas laba sembilan bulan 2024 sebesar Rp574,22 miliar, padahal AHI sudah membuka 27 toko baru pada 2025 dan 19 toko baru pada sembilan bulan 2026 ([[respati]]; [[ahi25]]; [[awalia]]). Selain itu, laba semester I 2026 ditopang laba selisih kurs sebesar Rp138 miliar dari investasi jangka pendek dalam dolar AS ([[susanto26]]). Hal ini menunjukkan bahwa hampir dua tahun setelah berganti merek, laba dari operasi inti baru kembali ke titik awalnya.`);

// =============== II ===============
h1('II. STRATEGIC DIAGNOSIS');
h2('2.1 Rumusan Masalah Strategis');
p(`Masalah strategis dirumuskan dengan kerangka ABC: posisi sekarang, posisi yang dituju, dan cara mencapainya. Posisi sekarang (A) adalah peritel dengan 265 toko AZKO yang sudah memiliki merek sendiri, tetapi kehilangan merek yang dibangun selama 29 tahun dan kini harus bersaing dengannya. Posisi yang dituju (B) adalah merek milik sendiri yang memberi keunggulan berkelanjutan, sesuai cita-cita "brand karya anak bangsa" yang mampu memimpin pasar ([[ahi24:29]]). Oleh karena itu, pertanyaan pokok paper ini adalah bagaimana AHI (C) mengubah keunggulan yang dahulu bertumpu pada merek pinjaman menjadi keunggulan milik sendiri di pasar yang menyusut dan diserbu format berharga murah.`);

h2('2.2 Analisis Lingkungan Eksternal');
h3('2.2.1 PESTEL: Pengaruh Makro Melalui Industri');
p(`Faktor makro memengaruhi perusahaan melalui permintaan, biaya, dan aturan main industri ([[thompson:52–55]]). Berikut adalah faktor PESTEL yang paling relevan bagi ritel perlengkapan rumah.`);
table({
  caption: 'Tabel 3. Analisis PESTEL Ritel Perlengkapan Rumah 2023–2026',
  widths: [1350, 4695, 2800],
  head: ['Faktor', 'Bukti utama', 'Dampak terhadap industri'],
  rows: [
    ['Politik', 'Harga minimum US$100 untuk impor langsung lintas negara dan pemblokiran Temu ([[prayudhia]]; [[hanifa]]); aturan impor disederhanakan menjadi 9 Permendag klaster ([[ramalan]]).', 'Toko fisik terlindungi dari e-commerce lintas negara, tetapi impor bagi pesaing baru makin mudah.'],
    ['Ekonomi', 'Konsumsi rumah tangga tumbuh lebih lambat daripada PDB sejak 2023 ([[ramli]]; [[liman]]; [[saputra]]; [[silfia]]). Kelas menengah turun dari 57,33 juta (2019) menjadi 47,85 juta (2024) ([[siswanto]]). Rupiah melemah dari Rp16.132 menjadi Rp18.396 per dolar AS dan 11,78% terhadap yuan pada 2026 ([[setiaji]]; [[perwitasari]]; [[widyatama]]). Penjualan rumah primer kuartal III 2026 turun 8,43% ([[setiawan]]).', 'Permintaan barang tidak pokok dan perbaikan rumah menyusut, sedangkan biaya impor dari China naik. Margin tertekan dari dua sisi.'],
    ['Sosial', 'Fenomena "rojali" dan pergeseran ke barang harga satuan murah ([[syaharani]]); kunjungan mal Jakarta turun sekitar 10% setelah Lebaran 2026 ([[putri]]).', 'Belanja berpindah dari format mal ke format kecil yang murah dan dekat rumah.'],
    ['Teknologi', 'Shopee menguasai sekitar 54% dan Tokopedia bersama TikTok Shop sekitar 38% pasar e-commerce ([[subekti]]).', 'Harga makin transparan; peritel perlu kanal daring.'],
    ['Lingkungan', 'AZKO mengaitkan merek barunya dengan prinsip ESG ([[andri]]).', 'Dampak pada permintaan kecil, tetapi menjadi syarat legitimasi emiten.'],
    ['Legal', 'Upah minimum 2025 naik 6,5% dan upah minimum Jakarta 2027 naik 7,1% ([[arief24]]; [[binekasri]]).', 'Format yang padat karyawan makin mahal.'],
  ],
  source: 'Sumber: sumber yang disebut dalam tabel, diolah.',
});
p(`Berdasarkan Tabel 3 dapat diketahui bahwa faktor ekonomi memiliki dampak paling besar terhadap industri. Gambar 2 memperlihatkan bahwa indeks penjualan riil kelompok perlengkapan rumah tangga lainnya turun pada 12 dari 15 triwulan sejak 2023 ([[bi26]]). Hal ini berarti AZKO diluncurkan di kategori yang sedang menyusut.`);
fig({ caption: 'Gambar 2. Pertumbuhan Indeks Penjualan Riil Perlengkapan Rumah Tangga Lainnya per Triwulan (% yoy)', path: 'fig/fig2.png', w: 5.2, h: 2.2, source: 'Sumber: [[bi26]], diolah.' });

h3('2.2.2 Five Forces dan Value Net');
p(`Langkah berikutnya adalah menilai kekuatan persaingan dengan *five forces model* dan menentukan kekuatan yang paling menentukan profitabilitas industri ([[thompson:56–72]]). Berikut adalah hasil penilaiannya.`);
table({
  caption: 'Tabel 4. Analisis Five Forces Ritel Perlengkapan Rumah dan Gaya Hidup',
  widths: [2000, 5345, 1500], centerCols: [2],
  head: ['Kekuatan', 'Bukti', 'Intensitas'],
  rows: [
    ['Persaingan antarpesaing', 'MR.DIY menambah toko dari 961 (2024) menjadi 1.416 (September 2026); pendapatan sembilan bulan 2026 sebesar Rp7,19 triliun melampaui penjualan AHI sebesar Rp6,86 triliun ([[diy25]]; [[diy26]]; [[awalia]]). IKEA memangkas harga dan Ace kembali melalui MAP ([[arief25]]; [[nabila26]]).', 'Sangat kuat'],
    ['Ancaman pendatang baru', 'KKV kembali setelah gerainya berganti nama menjadi OH!SOME, MINISO memiliki lebih dari 300 toko, dan MAP masuk dengan lisensi Ace ([[cnn]]; [[kkgroup]]; [[miniso]]).', 'Kuat'],
    ['Ancaman produk pengganti', 'Dua grup e-commerce menguasai sekitar 92% pasar, sebagian diredam pembatasan impor lintas negara ([[subekti]]; [[prayudhia]]).', 'Sedang–kuat'],
    ['Daya tawar pembeli', 'Biaya beralih rendah dan konsumen sensitif harga ([[syaharani]]).', 'Kuat'],
    ['Daya tawar pemasok', 'Banyak produsen di China dan AHI menjual 52 merek sendiri; kewajiban membeli produk Ace dalam dolar AS hilang ([[ahi24]]).', 'Lemah'],
  ],
  source: 'Sumber: sumber yang disebut dalam tabel, diolah.',
});
p(`Berdasarkan Tabel 4 dapat diketahui bahwa persaingan antarpesaing adalah kekuatan terkuat. Hal tersebut karena format kecil tumbuh agresif di pasar yang menyusut, sehingga pertumbuhan satu pemain berarti kehilangan pangsa pemain lain. Daya tawar pemasok justru melemah setelah lisensi berakhir, karena AHI bebas memilih pemasok dan mengalihkan transaksi impor ke yuan ([[ahi24:37]]). Dari sudut *value net*, pengelola mal, platform e-commerce, dan pengembang perumahan adalah pelengkap (*complementors*), bukan kekuatan keenam ([[thompson:72–73]]), dan ketiganya sedang melemah ([[putri]]; [[setiawan]]).`);

h3('2.2.3 Driving Forces');
p(`[[thompson_n:73–77]] menyarankan analisis dibatasi pada tiga atau empat *driving forces* yang paling menentukan arah industri. Empat *driving forces* tersebut adalah sebagai berikut.`);
ol([
  `**Penurunan daya beli kelas menengah.** Konsumen melakukan *downtrading*, yaitu berpindah ke barang murah dan belanja dalam jumlah kecil ([[siswanto]]; [[syaharani]]).`,
  `**Ekspansi format kecil ke pinggiran kota dan kota lapis kedua.** MR.DIY membuka toko kecil di pinggiran kota besar dan kota tier 2–3, sedangkan AHI menargetkan porsi toko di luar Jawa sebesar 50% ([[nurdiana26]]; [[ahi25]]).`,
  `**Pelemahan rupiah terhadap yuan.** Yuan menguat 16,2% terhadap rupiah per Juli 2026, sehingga peritel berbasis impor harus menaikkan harga ([[susanto26]]).`,
  `**Pergeseran ke omnichannel.** Porsi penjualan daring Depo Bangunan sekitar 15%, sedangkan AZKO 12% ([[wandira26]]; [[ahi25]]).`,
]);
p(`Keempat *driving forces* tersebut menguntungkan pemain berbiaya rendah dengan toko dekat konsumen, sedangkan kekuatan lama AHI, yaitu toko besar di mal untuk kelas menengah-atas, berada di arah yang berlawanan.`);

h3('2.2.4 Strategic Group Map dan Analisis Pesaing');
p(`*Strategic group map* memetakan pesaing dengan pendekatan bersaing serupa, sehingga pesaing terdekat dapat dikenali ([[thompson:77–80]]). Gambar 3 memakai dua variabel yang tidak saling berkorelasi, yaitu posisi harga dan format toko.`);
fig({ caption: 'Gambar 3. Strategic Group Map Ritel Perlengkapan Rumah dan Gaya Hidup 2026', path: 'fig/fig3.png', w: 4.72, h: 2.8, source: 'Sumber: [[diy26]]; [[ahi25]]; [[bri24]]; [[miniso]]; [[alfian]]; [[mulyana]]; [[wandira26]]; [[arief25]]; [[nabila26]], diolah. Ukuran lingkaran menunjukkan jumlah toko terbaru.' });
p(`Berdasarkan Gambar 3 dapat diketahui bahwa AZKO berada di kelompok toko menengah di mal dengan harga menengah-atas, yang kini juga dimasuki Ace melalui MAP. Kelompok toko kecil berharga murah tumbuh paling cepat dan sejalan dengan *driving forces*. Melalui NEKA, AHI kini hadir di dua kelompok sekaligus.`);
p(`Analisis pesaing dengan kerangka SOAR, yaitu strategi, tujuan, asumsi, serta sumber daya dan kapabilitas, disajikan pada Lampiran C ([[thompson:80–82]]). MR.DIY adalah ancaman struktural karena mengejar lebih dari 270 toko baru per tahun dengan harga murah, sedangkan Ace melalui MAP adalah ancaman lokal karena hanya menargetkan 5–7 toko dan tidak berekspansi secara agresif ([[diy26]]; [[nabila26]]). Analis menilai dampak Ace terbatas dalam jangka pendek, tetapi dalam jangka menengah muncul risiko tumpang tindih produk, kedekatan lokasi, dan loyalitas pelanggan pada merek lama ([[nabila25]]).`);

h3('2.2.5 Key Success Factors dan Prospek Industri');
p(`[[thompson_n:82–83]] membatasi *key success factors* (KSF) paling banyak lima. KSF industri ini adalah: (1) harga dan nilai yang dirasakan, (2) ragam produk dan kualitas merek sendiri, (3) jangkauan jaringan toko, (4) kekuatan merek dan kepercayaan, serta (5) kemampuan omnichannel. Prospek industri dua tahun ke depan kurang menarik bagi format menengah-atas, karena permintaan riil masih menurun dan biaya impor naik ([[bi26]]; [[perwitasari]]). Namun, segmen perlengkapan rumah tangga tetap bernilai sekitar US$1,4 miliar dengan pertumbuhan 8% per tahun pada 2023–2028 ([[diy24]]).`);

h2('2.3 Analisis Lingkungan Internal');
h3('2.3.1 Seberapa Baik Strategi Berjalan');
p(`Pertanyaan pertama analisis internal adalah seberapa baik strategi saat ini berjalan ([[thompson:90–93]]). Penurunan SSSG 2025 sering dikaitkan dengan pergantian merek, sehingga penyebabnya perlu dipisahkan dari kondisi industri. Berikut adalah perbandingan SSSG AZKO dengan MR.DIY dan dengan indeks penjualan riil kategori yang sama.`);
table({
  caption: 'Tabel 5. Perbandingan SSSG AZKO, SSSG MR.DIY, dan Indeks Penjualan Riil Kategori (%)',
  widths: [4445, 1460, 1460, 1480], center: true,
  head: ['Ukuran', '2024', '2025', 'Sembilan bulan 2026'],
  rows: [
    ['SSSG AZKO (Ace Hardware pada 2024)', '8,8', '−4,2', '2,4'],
    ['SSSG MR.DIY', '5,1', '−7,6', '−0,2'],
    ['Selisih AZKO terhadap MR.DIY (poin)', '3,7', '3,4', '2,6'],
    ['Indeks penjualan riil perlengkapan rumah tangga lainnya (rata-rata triwulan)', '−3,4', '−4,0', '−1,8'],
  ],
  source: 'Sumber: [[ahi24]]; [[ahi25]]; [[awalia]]; [[diy26]]; [[bi26]], diolah.',
});
p(`Berdasarkan Tabel 5 dapat diketahui bahwa SSSG AZKO turun 13,0 poin pada 2025, sedangkan SSSG MR.DIY yang tidak berganti merek turun 12,7 poin. Hal ini menunjukkan bahwa sebagian besar penurunan bersifat industri, yaitu efek basis tinggi 2024 dan melemahnya daya beli, sesuai penjelasan manajemen ([[ahi25]]). AZKO bahkan tetap unggul sekitar 3 poin di atas MR.DIY pada setiap periode, dan penurunannya merata di Jakarta (−4,1%), Jawa di luar Jakarta (−5,2%), serta luar Jawa (−3,1%) ([[ahi25]]).`);
p(`Biaya khas pergantian merek justru terlihat pada beban usaha. Pada kuartal I 2025, beban usaha naik menjadi 42,41% penjualan, beban gaji naik menjadi 21,4% dari 16,6%, dan anggaran iklan naik menjadi 2,0% dari 1,0%, sehingga margin laba usaha turun menjadi 5,6% dari 11,9% ([[dermawan]]). Manajemen menyebut pergeseran waktu tunjangan hari raya dan iklan *rebranding* sebagai penyebabnya, sedangkan Indo Premier menilai SSSG lemah sebagian karena *rebranding* di Jawa ([[elvira25]]; [[susanto25]]). Artinya, pergantian merek tidak banyak menurunkan lalu lintas pelanggan, tetapi menaikkan biaya ketika penjualan sedang tidak tumbuh.`);

h3('2.3.2 SWOT');
p(`SWOT merangkum posisi internal dan eksternal sebelum sumber daya diuji lebih dalam ([[thompson:93–97]]). Setiap kekuatan dan kelemahan dalam Tabel 6 disertai pembanding, karena klaim kekuatan tanpa pembanding cenderung bias.`);
table({
  caption: 'Tabel 6. Analisis SWOT AHI Setelah Peralihan ke AZKO',
  widths: [4422, 4423], keepRows: 2,
  head: ['Kekuatan (*Strengths*)', 'Kelemahan (*Weaknesses*)'],
  rows: [
    ['• SSSG unggul sekitar 3 poin di atas MR.DIY pada 2024–2026 (Tabel 5).\n• 52 merek sendiri dan lebih dari 50.000 produk ([[ahi25]]).\n• Kas Rp2,31 triliun pada akhir 2025 ([[ahi25]]).\n• Porsi penjualan daring 12%, di atas IKEA sekitar 4% ([[ahi25]]; [[arief25]]).', '• Margin kotor 2025 sebesar 47,6%, di bawah MR.DIY sebesar 55,1% ([[ahi25]]; [[dwiantika]]).\n• Tambahan 20 toko bersih pada 2025, dibandingkan 265 toko bersih MR.DIY ([[ahi25]]; [[diy25]]; [[nurdiana26]]).\n• Merek AZKO baru berumur dua tahun.\n• Margin laba usaha 2025 turun menjadi 10,1%.'],
    ['**Peluang (*Opportunities*)**', '**Ancaman (*Threats*)**'],
    ['• Sekitar 40% wilayah potensial di lebih dari 150 kota belum digarap ([[ahi25]]).\n• Kebebasan format setelah lisensi berakhir, termasuk NEKA ([[bri24]]).\n• Kenaikan harga pada sekitar 10.000 SKU diterima tanpa penurunan volume yang berarti ([[awalia]]).', '• Ekspansi agresif MR.DIY dan format kecil lain ([[diy26]]).\n• Kembalinya Ace melalui MAP ([[nabila26]]).\n• Rupiah melemah terhadap yuan ([[widyatama]]).\n• Kenaikan upah minimum setiap tahun ([[binekasri]]).'],
  ],
  headRows: [1],
  source: 'Sumber: sumber yang disebut dalam tabel, diolah.',
});

h3('2.3.3 Sumber Daya, Kapabilitas, dan Uji VRIN');
p(`Sumber daya diuji dengan kriteria VRIN, yaitu bernilai, langka, sulit ditiru, dan tidak tergantikan ([[thompson:98–104]]; [[barney]]). Setiap sumber daya dipasangkan dengan kapabilitas yang menggerakkannya, karena sumber daya tanpa kapabilitas tidak menghasilkan keunggulan.`);
table({
  caption: 'Tabel 7. Uji VRIN atas Sumber Daya dan Kapabilitas AHI',
  widths: [2795, 500, 950, 950, 950, 2700], centerCols: [1, 2, 3, 4],
  head: ['Sumber daya dan kapabilitas', 'V', 'R', 'I', 'N', 'Implikasi'],
  rows: [
    ['Merek Ace Hardware (sebelum 2025) dan kemampuan mengelolanya', 'Ya', 'Ya', 'Ya', 'Ya', 'Keunggulan nyata, tetapi bukan milik sendiri; berpindah ke MAP.'],
    ['Merek AZKO dan 52 merek sendiri, dengan kapabilitas pengadaan dari China', 'Ya', 'Ya', 'Sebagian', 'Sebagian', 'Calon keunggulan berkelanjutan bila kualitas dijaga.'],
    ['Jaringan 265 toko di lebih dari 90 kota dengan lokasi mal yang mapan', 'Ya', 'Ya', 'Sebagian', 'Ya', 'Sulit disamai Ace dalam waktu dekat.'],
    ['Pengetahuan pasar lokal selama 29 tahun dan data pelanggan', 'Ya', 'Ya', 'Ya', 'Sebagian', 'Tetap dimiliki AHI setelah lisensi berakhir.'],
    ['Ekosistem omnichannel (aplikasi, *Scan & Shop*, pengembalian di toko mana pun)', 'Ya', 'Sebagian', 'Tidak', 'Tidak', 'Keunggulan sementara; mudah ditiru.'],
    ['Kas Rp2,31 triliun dan kapasitas pendanaan', 'Ya', 'Tidak', 'Tidak', 'Tidak', 'Paritas, tetapi memberi ruang bertahan.'],
  ],
  source: 'Sumber: [[ahi24]]; [[ahi25]]; [[nabila26]], diolah. V = *valuable*, R = *rare*, I = *inimitable*, N = *non-substitutable*.',
});
p(`Berdasarkan Tabel 7 dapat diketahui bahwa satu-satunya sumber daya yang lolos keempat kriteria sebelum 2025 adalah merek Ace, yang justru bukan milik perusahaan. Sumber daya yang tetap dimiliki AHI baru sebagian lolos uji sulit ditiru. Pemegang waralaba di Indonesia yang leluasa mengadaptasi produk membangun pengetahuan lokal yang bernilai ([[khoirunnisa]]), tetapi pengetahuan itu baru menjadi keunggulan bila dikonfigurasi ulang menjadi merek yang sulit ditiru ([[teece]]).`);

h3('2.3.4 Value Chain dan Benchmarking');
p(`Analisis rantai nilai membandingkan biaya dan nilai setiap aktivitas dengan pesaing ([[thompson:104–115]]). Pada pengadaan, margin kotor AHI 2025 sebesar 47,6%, sedangkan MR.DIY sebesar 55,1% (hitungan dari laba kotor Rp4,36 triliun dan pendapatan Rp7,92 triliun) ([[ahi25]]; [[dwiantika]]). Selisih ini cenderung berasal dari skala pembelian MR.DIY dan ragam produk yang lebih sempit, meskipun margin MR.DIY juga turun menjadi 51,3% pada sembilan bulan 2026 ([[diy26]]). Pada operasi toko, penjualan per karyawan AHI naik dari Rp588 juta menjadi Rp615 juta setelah pembekuan rekrutmen ([[ahi25]]; [[nabila25]]). Pada pemasaran, merek sendiri memberi margin lebih tinggi dan membangun loyalitas toko asalkan kualitasnya baik ([[ailawadi04]]; [[corstjens]]).`);

h3('2.3.5 Competitive Strength Assessment');
p(`*Competitive strength assessment* menilai kekuatan relatif pada setiap KSF dengan bobot berjumlah satu dan skala 1–10 ([[thompson:116]]). Berikut adalah hasil penilaian AZKO terhadap tiga pesaing utama, dengan dasar setiap angka pada Lampiran B.`);
table({
  caption: 'Tabel 8. Competitive Strength Assessment AZKO terhadap Pesaing Utama',
  widths: [2845, 900, 1275, 1275, 1275, 1275], center: true,
  head: ['Key success factor', 'Bobot', 'AZKO', 'MR.DIY', 'Mitra10', 'Ace (MAP)'],
  rows: [
    ['Harga dan nilai yang dirasakan', '0,25', '5 (1,25)', '9 (2,25)', '6 (1,50)', '4 (1,00)'],
    ['Ragam produk dan merek sendiri', '0,20', '8 (1,60)', '6 (1,20)', '8 (1,60)', '6 (1,20)'],
    ['Jangkauan jaringan toko', '0,20', '7 (1,40)', '10 (2,00)', '4 (0,80)', '1 (0,20)'],
    ['Kekuatan merek dan kepercayaan', '0,20', '6 (1,20)', '7 (1,40)', '6 (1,20)', '7 (1,40)'],
    ['Kemampuan omnichannel', '0,15', '8 (1,20)', '5 (0,75)', '6 (0,90)', '4 (0,60)'],
    ['**Skor tertimbang**', '**1,00**', '**6,65**', '**7,60**', '**6,00**', '**4,40**'],
  ],
  source: 'Sumber: penilaian analitis berdasarkan Tabel 4–7 dan Lampiran B. Angka di dalam kurung adalah skor tertimbang.',
});
p(`Berdasarkan Tabel 8 dapat diketahui bahwa AZKO tertinggal 0,95 poin dari MR.DIY, terutama pada harga dan jangkauan jaringan, tetapi unggul pada ragam produk dan omnichannel. Terhadap Ace melalui MAP, AZKO unggul 2,25 poin karena jaringannya jauh lebih luas, sedangkan Ace hanya unggul pada kekuatan merek. Artinya, keunggulan AZKO bertumpu pada jaringan dan ragam produk, bukan pada merek atau harga.`);

h3('2.3.6 Isu Strategis Prioritas');
p(`Langkah terakhir analisis internal adalah menetapkan tiga isu strategis prioritas berikut ([[thompson:118]]).`);
ol([
  `**Ekuitas merek AZKO belum sejajar dengan jaringannya.** Merek baru harus dibangun saat merek lama kembali melalui pesaing ([[keller]]).`,
  `**Posisi AZKO terjepit di tengah.** Harga AZKO lebih tinggi daripada format kecil yang tumbuh cepat, dan kenaikan harga 2026 memperlebar jarak tersebut ([[awalia]]).`,
  `**Laba bergantung pada faktor di luar operasi.** Pemulihan laba 2026 sebagian berasal dari laba selisih kurs ([[susanto26]]; [[awalia]]).`,
]);

// =============== III ===============
h1('III. HOLISTIC STRATEGIC RECOMMENDATION');
h2('3.1 Alternatif Strategi dan Logika Ekonominya');
p(`Setiap alternatif harus memiliki logika ekonomi dan lolos tiga *winning strategy tests*, yaitu kesesuaian, keunggulan bersaing, dan kinerja ([[thompson]]). Berikut adalah empat alternatif yang dinilai.`);
table({
  caption: 'Tabel 9. Evaluasi Alternatif Strategi',
  widths: [2600, 3045, 3200], keepRows: 4,
  head: ['Alternatif', 'Logika ekonomi', 'Penilaian'],
  rows: [
    ['A. Kembali ke lisensi Ace', 'Memulihkan ekuitas merek lama.', 'Tidak mungkin; lisensi dipegang MAP.'],
    ['B. AZKO saja, menengah-atas', 'Margin tinggi merek sendiri.', 'Pasar menyusut; melawan *driving forces*.'],
    ['C. AZKO perang harga', 'Volume naik, harga turun.', 'Margin turun dan merek kabur.'],
    ['**D. AZKO** ***best-cost*** **dan NEKA terpisah**', 'Dua kelompok strategis; NEKA berbiaya rendah.', '**Dipilih**; NEKA berekspansi bila lolos gerbang kelayakan.'],
  ],
  source: 'Sumber: analisis berdasarkan Bab II.',
});
p(`Berdasarkan Tabel 9 dapat diketahui bahwa alternatif D paling sesuai dengan arah *driving forces* tanpa mengorbankan aset yang sudah ada. Alternatif ini juga sejalan dengan langkah manajemen meluncurkan NEKA untuk pasar massal di kawasan penyangga kota ([[anam]]).`);

h2('3.2 Strategi Bersaing yang Dipilih');
p(`Di antara lima strategi generik, AZKO sebaiknya diposisikan sebagai *best-cost provider*, yaitu menawarkan kualitas dan ragam produk setara merek global dengan harga lebih rendah ([[thompson:127–151]]). Merek toko yang berkualitas dapat membangun loyalitas tanpa harus menjadi yang termurah ([[corstjens]]). Sementara itu, NEKA menjalankan strategi *focused low-cost* dengan toko kurang dari 700 m² serta belanja modal dan sewa yang rendah ([[ahi25]]).`);
p(`AZKO dan NEKA harus dikelola terpisah, seperti logika Garuda dan Citilink, karena rantai nilainya berbeda: NEKA memiliki nilai belanja Rp80–100 ribu dan tumpang tindih SKU dengan AZKO kurang dari 5% ([[bri26]]). Susunan ini disebut *structural ambidexterity*, yaitu unit eksploitasi dan eksplorasi dipisahkan tetapi disatukan visi yang sama ([[oreilly]]). Namun, NEKA berisiko terjepit di tengah, karena harganya lebih mahal daripada MR.DIY pada empat dari tujuh barang pembanding ([[bri26]]). [[vroegrijk_n]] menemukan bahwa lini ekonomi tidak efektif melawan *hard discounter* kecuali harganya benar-benar bersaing. Berikut adalah rangkuman strategi terpilih dengan *Strategy Diamond* ([[hambrick]]).`);
table({
  caption: 'Tabel 10. Strategy Diamond AHI 2027–2029',
  widths: [1900, 6945], keepRows: 5,
  head: ['Unsur', 'Pilihan strategis'],
  rows: [
    ['*Arenas*', 'AZKO: kota tier 1–2 dan kelas menengah-atas. NEKA: pinggiran kota dan luar Jawa untuk pasar massal.'],
    ['*Vehicles*', 'Pertumbuhan internal melalui toko baru dan merek sendiri, bukan lisensi.'],
    ['*Differentiators*', 'AZKO: lebih dari 50.000 produk, layanan, dan merek sendiri berkualitas. NEKA: harga dan kedekatan lokasi.'],
    ['*Staging*', '2027: menjaga margin dan wilayah yang bersinggungan dengan Ace. 2028: memperluas NEKA bila lolos gerbang. 2029: konsep toko AZKO baru di seluruh jaringan.'],
    ['*Economic logic*', 'Margin merek sendiri tanpa royalti pada AZKO, ditambah volume berbiaya rendah dari NEKA.'],
  ],
  source: 'Sumber: analisis berdasarkan [[hambrick]] dan Bab II.',
});
p(`Strategi ini juga memuat langkah bertahan terhadap Ace, yaitu memblokir jalan masuk penantang dan memberi sinyal pembalasan ([[thompson:159–161]]). [[ailawadi10_n]] menemukan bahwa respons petahana yang terarah dapat menahan kehilangan penjualan saat pesaing besar masuk. Merek lokal dapat menandingi merek global bila dipandang sebagai ikon lokal yang berkualitas ([[ozsomer]]), sehingga pesan "karya anak bangsa" harus dibuktikan dengan kualitas produk.`);

// =============== IV ===============
h1('IV. STRATEGIC IMPLEMENTATION');
h2('4.1 Penilaian Eksekusi 2024–2026');
p(`Eksekusi dinilai dengan sepuluh tugas pelaksanaan strategi pada Figure 10.1 untuk membedakan cacat strategi dari cacat eksekusi ([[thompson:298]]). Rincian pada Lampiran D menunjukkan bahwa tujuh dari sepuluh tugas dinilai baik atau cukup, antara lain tim kerja khusus, toko percontohan, struktur terpisah untuk NEKA, dan sistem omnichannel ([[ahi24]]; [[ahi25]]; [[anam]]).`);
p(`Kelemahan utama eksekusi ada pada alokasi sumber daya. Anggaran iklan dipangkas dari 2,5% menjadi 1,5% penjualan ketika merek baru masih dibangun ([[nabila25]]). Langkah ini menjaga laba jangka pendek, tetapi melemahkan indikator *leading*, yaitu ekuitas merek. *Rebranding* yang dipicu perubahan struktural membutuhkan dukungan perilaku karyawan dan kepemimpinan yang kuat, bukan hanya perubahan logo ([[muzellec]]; [[miller]]). Oleh karena itu, tugas mengaitkan insentif dengan kinerja dan kepemimpinan internal perlu diperkuat.`);

h2('4.2 Rencana Implementasi 2027–2029');
p(`Mengingat kelemahan eksekusi dan isu strategis di atas, maka penting untuk menyusun rencana implementasi berikut dengan ukuran kinerja, waktu, penanggung jawab, sumber daya, dan mitigasi risiko yang jelas.`);
table({
  caption: 'Tabel 11. Rencana Implementasi Strategi 2027–2029',
  widths: [1850, 2650, 1000, 1545, 1800],
  head: ['Program', 'KPI dan target', 'Waktu', 'Penanggung jawab dan sumber daya', 'Risiko dan mitigasi'],
  rows: [
    ['1. Bangun ekuitas merek AZKO', 'Survei independen tiap kuartal; kesadaran dan preferensi AZKO di atas Ace di wilayah yang bersinggungan', 'Mulai triwulan I 2027', 'Direktur pemasaran; iklan minimal 1,5% penjualan', 'Laba tertekan; iklan dipusatkan ke wilayah prioritas'],
    ['2. Pertahanan wilayah Ace', 'SSSG toko AZKO dalam radius 5 km dari toko Ace maksimal 1 poin di bawah rata-rata nasional', '2027', 'Direktur operasional; program loyalitas dan jaminan harga 500 SKU', 'Perang harga; jaminan dibatasi pada SKU pembanding'],
    ['3. NEKA sebagai unit terpisah', 'Indeks harga terhadap MR.DIY maksimal 100 pada 200 SKU; margin kotor sekitar 45%; balik modal per toko maksimal 3 tahun', 'Gerbang 2027; ekspansi 2028', 'Manajer umum NEKA; laporan laba rugi sendiri', 'Kanibalisasi; tumpang tindih SKU di bawah 5%'],
    ['4. Lindungi margin dari kurs', 'Margin kotor minimal 47,5%; lindung nilai yuan untuk 6–9 bulan impor', 'Mulai 2027', 'Direktur keuangan dan pengadaan', 'Biaya lindung nilai; pemasok didiversifikasi'],
    ['5. Disiplin biaya dan laba inti', 'Beban usaha maksimal 39% penjualan; penjualan per karyawan minimal Rp650 juta; laba inti tanpa kurs dilaporkan tiap kuartal', '2027–2028', 'Direktur keuangan', 'Layanan menurun; jadwal kerja mengikuti jam ramai'],
  ],
  source: 'Sumber: rancangan berdasarkan Bab II–III; target memakai pembanding pada Tabel 2, 5, dan 8.',
});
p(`Berdasarkan Tabel 11 dapat diketahui bahwa program 1 dan 2 menjawab isu ekuitas merek, program 3 menjawab risiko terjepit di tengah, sedangkan program 4 dan 5 menjawab ketergantungan laba pada kurs. Program 2 memanfaatkan keterikatan pelanggan pada lokasi toko, yang terbukti menahan pelanggan saat nama berganti ([[collange]]). Seluruh program dapat dibiayai dari kas Rp2,31 triliun dan rencana belanja modal 2026 sebesar Rp400–450 miliar ([[ahi25]]; [[nurmutia]]).`);

// =============== V ===============
h1('V. STRATEGIC IMPACT EVALUATION');
h2('5.1 Balanced Scorecard: Sebelum dan Sesudah AZKO');
p(`Dampak strategi dievaluasi dengan *balanced scorecard*, karena ukuran keuangan bersifat *lagging*, sedangkan ukuran pelanggan, proses, dan organisasi bersifat *leading* ([[kaplan]]). Berikut adalah perbandingan sebelum dan sesudah pergantian merek beserta target 2028.`);
table({
  caption: 'Tabel 12. Balanced Scorecard AHI Sebelum dan Sesudah AZKO',
  widths: [1400, 2045, 1250, 1500, 1450, 1200], keepRows: 7,
  head: ['Perspektif', 'Ukuran', '2024 (Ace)', '2025 (AZKO)', '2026 terbaru', 'Target 2028'],
  rows: [
    ['Keuangan', 'Pertumbuhan penjualan', '12,6%', '0,7%', '8,3% (9 bulan)', '6–8% per tahun'],
    ['Keuangan', 'Laba bersih (Rp miliar)', '892,0', '668,7', '605 (9 bulan)', 'Di atas 892 tanpa laba kurs'],
    ['Pelanggan', 'SSSG', '8,8%', '−4,2%', '2,4% (9 bulan)', '3–5%'],
    ['Pelanggan', 'Pengakuan merek', 'Merek global', 'Kesadaran setara pendahulu ([[nabila25]])', 'Penghargaan transformasi merek 2026 ([[purwanti]])', 'Unggul atas Ace'],
    ['Proses internal', 'Toko AZKO baru', '20', '27', '19 (hingga September)', '40–45 per tahun'],
    ['Proses internal', 'Porsi penjualan daring', '11%', '12%', 'Studio *live shopping* berjalan', '15%'],
    ['Organisasi', 'Penjualan per karyawan (Rp juta)', '588', '615', 'Rekrutmen dibekukan', 'Minimal 650'],
  ],
  source: 'Sumber: [[ahi24]]; [[ahi25]]; [[awalia]]; [[nabila25]]; [[purwanti]], diolah. Target merupakan usulan.',
});
p(`Berdasarkan Tabel 12 dapat diketahui bahwa ukuran keuangan memburuk pada 2025 dan mulai pulih pada 2026, sedangkan ukuran pelanggan dan proses membaik lebih cepat. AZKO meraih *Brand Transformation of the Year* pada Retail Asia Awards 2026, dan kecepatan pembukaan toko meningkat setelah pergantian merek ([[purwanti]]; [[islamiati]]). Artinya, indikator *leading* bergerak lebih dulu daripada indikator *lagging*.`);

h2('5.2 Trade-off, Laba Inti, dan Winning Strategy Tests');
p(`Keputusan AZKO memiliki *trade-off* antara kendali jangka panjang dan laba jangka pendek. Harga saham ACES turun 44,45% sepanjang 2025 karena pasar menilai beban *rebranding* sangat berat ([[fadli]]). [[zhao_n]] menemukan bahwa investor menilai *rebranding* dari kesesuaiannya dengan strategi, sehingga perubahan identitas tanpa bukti strategi yang jelas cenderung dihukum pasar. Keuntungan kurs juga bukan bukti keberhasilan eksekusi ([[thompson:192–194]]), dan laba inti semester I 2026 tanpa kurs sebesar Rp283 miliar hampir sama dengan laba bersih semester I 2025 sekitar Rp293 miliar (hitungan dari pertumbuhan 33,3%) ([[susanto26]]).`);
p(`Pada tiga *winning strategy tests*, uji kesesuaian terpenuhi sebagian, karena strategi sesuai dengan kapabilitas internal tetapi posisi menengah-atas tidak sejalan dengan *downtrading*. Uji keunggulan bersaing belum terpenuhi, karena skor AZKO masih di bawah MR.DIY (Tabel 8), dan uji kinerja juga belum terpenuhi, karena laba inti belum melampaui tingkat 2024. [[thompson_n:368]] meminta manajer memisahkan cacat strategi dari cacat eksekusi. Berdasarkan analisis ini, arah strateginya tepat, sedangkan cacatnya terletak pada waktu peluncuran saat kategori menyusut dan pada pemangkasan anggaran merek.`);

h2('5.3 Risiko, Skenario, dan Horizon Waktu');
p(`Risiko utama strategi ini berasal dari kurs, persaingan, dan daya beli. Berikut adalah tiga skenario 2027 beserta pemicu dan respons yang disarankan.`);
table({
  caption: 'Tabel 13. Skenario Risiko 2027 dan Respons Strategis',
  widths: [1300, 4045, 3500],
  head: ['Skenario', 'Pemicu', 'Respons'],
  rows: [
    ['Dasar', 'Konsumsi tumbuh sekitar 5%, rupiah stabil di sekitar Rp18.000–18.500, dan Ace hanya membuka 5–7 toko ([[silfia]]; [[nabila26]]).', 'Jalankan kelima program; NEKA memasuki gerbang kelayakan.'],
    ['Buruk', 'Rupiah melemah lebih dari 10% terhadap yuan, IKK turun di bawah 115, dan Ace berekspansi agresif ([[rosman]]).', 'Tunda ekspansi NEKA, perbesar porsi merek sendiri, dan pusatkan iklan di wilayah Ace.'],
    ['Baik', 'Penjualan rumah primer pulih dan indeks penjualan kategori kembali positif ([[setiawan]]; [[bi26]]).', 'Percepat konsep toko AZKO baru dan ekspansi luar Jawa menuju porsi 50%.'],
  ],
  source: 'Sumber: rancangan berdasarkan Bab II; pemicu memakai data pada sumber yang disebut.',
});
p(`Dalam jangka pendek (2027), fokus utama adalah menjaga margin dan wilayah Ace, sedangkan dalam jangka menengah (2028–2029) NEKA diperluas bila lolos gerbang kelayakan ([[wandira25]]). Dalam jangka panjang (2030 ke atas), keberhasilan diukur dari ekuitas merek AZKO tanpa nama global, karena budaya baru membutuhkan dua sampai lima tahun untuk terbentuk ([[thompson:365]]).`);

h2('5.4 Pemangku Kepentingan dan Etika');
p(`Bagi pemegang saham, AHI tetap membagikan dividen Rp548,02 miliar atas laba 2025, atau sekitar 82% laba bersih ([[purwanti]]). Bagi karyawan, pembekuan rekrutmen dan pengalihan karyawan ke toko baru menekan biaya tanpa pemutusan hubungan kerja yang diberitakan ([[nabila25]]). Dari sisi etika, narasi "karya anak bangsa" perlu dijaga konsistensinya, karena sebagian besar produk AHI diimpor dari China ([[ahi24:37]]). Klaim yang tidak sepenuhnya akurat gagal dalam uji etika karena dapat merusak kepercayaan bila diketahui publik ([[thompson:270]]). Pelaporan *triple bottom line* juga sebaiknya memuat ukuran yang konkret agar tidak menjadi tabir ([[norman]]).`);

h2('5.5 Simpulan');
p(`Keputusan melepas lisensi Ace Hardware dapat dibenarkan secara strategis, karena merek pinjaman tidak dapat menjadi dasar keunggulan berkelanjutan dan pemiliknya mengajukan persyaratan baru. Penurunan kinerja 2025 sebagian besar bersifat industri, sedangkan biaya khas pergantian merek muncul pada beban usaha. Masalah yang tersisa adalah posisi AZKO yang terjepit di tengah dan laba yang belum pulih tanpa bantuan kurs. Oleh karena itu, AHI harus menjalankan strategi dua format yang terpisah, membangun ekuitas merek secara konsisten, dan mengukur keberhasilan dengan indikator *leading* sebelum menilai hasil keuangan.`);

// =============== LAMPIRAN ===============
const APP = [];
const ah = t => APP.push({ t: 'h2', text: t });
const ap = t => APP.push({ t: 'p', text: t });
const at = o => APP.push(Object.assign({ t: 'table' }, o));
ah('Lampiran A. Catatan Data');
ap(`Angka keuangan diambil dari laporan tahunan yang memuat laporan keuangan auditan. Berkas laporan keuangan yang diunggah di situs hubungan investor memuat tanda "Draft" pada catatan kaki, tetapi angkanya sama dengan laporan tahunan. Laba bersih 2021 disajikan kembali menjadi Rp690,8 miliar dan laba bersih 2023 menjadi Rp770,4 miliar pada laporan tahun berikutnya. Tabel 2 memakai angka asli supaya konsisten dengan dokumen tahun bersangkutan. Margin laba usaha dihitung dari laba usaha dibagi penjualan bersih. Data 2025 diambil dari presentasi hasil tahunan auditan ([[ahi25]]). Royalti 2025 bernilai nihil karena lisensi berakhir pada 31 Desember 2024.`);
ap(`Indeks penjualan riil Bank Indonesia bersifat riil dan mencakup sekitar 700 pengecer di sepuluh kota, sedangkan SSSG bersifat nominal. Oleh karena itu, Tabel 5 dipakai untuk membandingkan arah, bukan besaran yang persis sama. Angka sembilan bulan 2026 diambil dari pemberitaan atas laporan keuangan interim yang tidak diaudit ([[awalia]]).`);
ah('Lampiran B. Dasar Penilaian Competitive Strength Assessment');
at({
  caption: 'Tabel B1. Dasar Penilaian pada Tabel 8',
  widths: [2400, 6445],
  head: ['Key success factor', 'Dasar penilaian'],
  rows: [
    ['Harga dan nilai', 'MR.DIY memakai strategi harga murah ([[diy25]]), sedangkan AZKO menaikkan harga pada sekitar 10.000 SKU pada 2026 ([[awalia]]). Ace memakai konsep toko Amerika Serikat di mal ([[nabila26]]). Mitra10 dinilai di tengah karena berformat gudang dengan ragam bahan bangunan yang luas ([[mulyana]]).'],
    ['Ragam produk dan merek sendiri', 'AZKO lebih dari 50.000 produk dan 52 merek sendiri; Mitra10 lebih dari 65.000 SKU; MR.DIY lebih dari 18.000 SKU ([[ahi25]]; [[mulyana]]; [[diy25]]).'],
    ['Jangkauan jaringan', 'MR.DIY 1.416 toko (September 2026), AZKO 265 toko (akhir 2025) ditambah 19 toko baru hingga September 2026, Mitra10 62 toko, dan Ace melalui MAP 2 toko ([[diy26]]; [[ahi25]]; [[awalia]]; [[alfian]]; [[nabila26]]).'],
    ['Kekuatan merek', 'Kesadaran merek AZKO disebut setara pendahulunya, sedangkan merek Ace dinilai masih kuat ([[nabila25]]; [[usman26]]).'],
    ['Omnichannel', 'Porsi penjualan daring AZKO 12% dengan fitur aplikasi lengkap ([[ahi25]]). Mitra10 mengembangkan kanal omnichannel, sedangkan Ace di bawah MAP baru membuka dua toko ([[laoli]]; [[nabila26]]).'],
  ],
  source: 'Sumber: sumber yang disebut dalam tabel. Skala 1–10 mengikuti [[thompson_n:116]].',
});

ah('Lampiran C. Analisis SOAR terhadap Pesaing Utama');
at({
  caption: 'Tabel C1. Analisis SOAR terhadap MR.DIY dan Ace Hardware (MAP)',
  widths: [1700, 3570, 3575],
  head: ['Unsur', 'MR.DIY Indonesia', 'Ace Hardware melalui MAP'],
  rows: [
    ['Strategi', 'Harga murah ("*Always Low Prices*"), lebih dari 18.000 SKU, 75% toko di luar mal ([[diy25]]).', 'Konsep toko Ace dari Amerika Serikat di mal ([[nabila26]]).'],
    ['Tujuan', 'Lebih dari 270 toko baru pada 2026 ([[diy26]]).', '5–7 toko pertama lalu evaluasi; tidak agresif ([[nabila26]]).'],
    ['Asumsi', 'Konsumen makin sensitif harga; SSSG 2025 −7,6% dijawab dengan toko baru ([[diy26]]).', 'Merek Ace masih memiliki *brand awareness* kuat ([[usman26]]).'],
    ['Sumber daya', 'Margin kotor 51,3% (sembilan bulan 2026); laba 2025 Rp1,13 triliun ([[diy26]]; [[dwiantika]]).', 'Grup ritel besar dengan akses mal dan pengalaman merek global ([[nabila26]]).'],
  ],
  source: 'Sumber: sumber yang disebut dalam tabel, diolah.',
});
ah('Lampiran D. Penilaian Eksekusi dengan Sepuluh Tugas Pelaksanaan Strategi');
at({
  caption: 'Tabel D1. Penilaian Eksekusi dengan Sepuluh Tugas Pelaksanaan Strategi',
  widths: [2700, 4645, 1500], centerCols: [2],
  head: ['Tugas', 'Bukti', 'Penilaian'],
  rows: [
    ['1. Membangun organisasi yang cakap', 'Tim kerja khusus untuk konsep toko baru dibentuk sepanjang 2024 ([[ahi24]]).', 'Baik'],
    ['2. Mengembangkan kapabilitas', 'Konsep toko Tier-A dikembangkan bersama konsultan profesional ([[ahi25]]).', 'Baik'],
    ['3. Menyusun struktur organisasi', 'NEKA memiliki manajer operasional sendiri ([[anam]]).', 'Baik'],
    ['4. Mengalokasikan sumber daya', 'Iklan 2025 hanya 1,72% penjualan, di bawah panduan 2–2,5%, karena dipangkas di tengah tahun peluncuran ([[ahi25]]; [[nabila25]]).', 'Lemah'],
    ['5. Menetapkan kebijakan', 'Kenaikan harga pada sekitar 10.000 SKU tanpa penurunan volume yang berarti ([[awalia]]).', 'Cukup'],
    ['6. Menerapkan praktik terbaik', 'Toko percontohan dibuka pada 9 Januari 2025, lalu konsepnya diterapkan bertahap ke 245 toko dalam sekitar tiga tahun ([[ahi24:37]]; [[wandira25]]).', 'Baik'],
    ['7. Memasang sistem informasi', '*Scan & Shop*, pelacakan pengiriman, dan studio *live shopping* 12 jam ([[ahi25]]).', 'Baik'],
    ['8. Mengaitkan insentif dengan kinerja', 'Tidak ada informasi publik tentang insentif yang dikaitkan dengan ukuran merek.', 'Belum terlihat'],
    ['9. Membangun budaya perusahaan', 'Nilai *Familiar, Proactive, Optimistic, Dependable* ditetapkan ([[ahi24:50]]).', 'Berjalan'],
    ['10. Kepemimpinan internal', 'Alasan pelepasan lisensi baru dijelaskan secara terbuka pada Oktober 2026 ([[safitri]]).', 'Cukup'],
  ],
  source: 'Sumber: sumber yang disebut dalam tabel, diolah.',
});

module.exports = { META, EXEC, KEYWORDS, B, APP };
