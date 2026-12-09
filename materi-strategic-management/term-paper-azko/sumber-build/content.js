// Isi paper AZKO v6. Markup: *miring*, **tebal**, ***tebal miring***, [[kunci]] = "Penulis, tahun", [[kunci_n]] = "Penulis (tahun)".
// p()  = paragraf biasa; ph() = paragraf argumen yang diberi stabilo kuning pada versi tanda revisi.
const B = [];
const h1 = t => B.push({ t: 'h1', text: t });
const h2 = t => B.push({ t: 'h2', text: t });
const p = t => B.push({ t: 'p', text: t });
const ph = t => B.push({ t: 'p', text: t, hl: true });
const ol = (items, hl) => B.push({ t: 'ol', items, hl });
const table = o => B.push(Object.assign({ t: 'table' }, o));
const fig = o => B.push(Object.assign({ t: 'fig' }, o));

const META = {
  title: ['Analisis Keputusan Strategis PT Aspirasi Hidup Indonesia Tbk', 'Mengakhiri Lisensi Ace Hardware dan Beralih ke Merek AZKO'],
  name: 'Aulia Sisca Rahmadiyanti', nim: '25/574305/PEK/31789', kelas: 'SEMBA 51A',
  docTitle: 'Term Paper Strategic Management: Keputusan AZKO',
};

const EXEC = [
  `PT Aspirasi Hidup Indonesia Tbk (AHI) tidak memperpanjang lisensi Ace Hardware yang berakhir pada 31 Desember 2024. Mulai 1 Januari 2025, sebanyak 245 toko Ace di 75 kota berganti nama menjadi AZKO ([[puspadini]]; [[fikri]]). Paper ini membahas alasan keputusan tersebut, cara pelaksanaannya, dampaknya bagi perusahaan dan masyarakat, serta bagian yang perlu diperbaiki.`,
  `Royalti yang dihemat hanya sebesar 0,5% dari penjualan. Hal tersebut menunjukkan bahwa keputusan ini lebih tepat dibaca sebagai pergantian *vehicle* strategi dibandingkan penghematan biaya. Lisensi dibutuhkan pada 1996 karena AHI masih belajar menjalankan ritel modern. Setelah 29 tahun, pengetahuan tersebut sudah dimiliki AHI, sedangkan merek Ace tetap milik pihak lain dan dapat berpindah ke pesaing. Hal tersebut terjadi ketika Mitra Adiperkasa membuka toko Ace pertama pada Juli 2026 ([[nabila26]]).`,
  `Penjualan toko yang sama pada 2025 turun sebesar 4,2%, tetapi MR.DIY yang tidak berganti merek juga turun dengan besaran yang hampir sama. Artinya, penurunan tersebut sebagian besar berasal dari kondisi industri. Kelemahan AHI terletak pada eksekusi, yaitu anggaran iklan yang dipangkas saat merek baru belum kuat dan laba 2026 yang terbantu keuntungan kurs. Paper ini merekomendasikan AZKO diposisikan sebagai *best-cost provider* yang bertahan aktif terhadap kembalinya Ace, disertai lima program perbaikan beserta KPI, penanggung jawab dan mitigasi risiko.`,
];
const KEYWORDS = 'AZKO, Ace Hardware, lisensi merek, *vehicle* strategi, siklus hidup industri, transferabilitas sumber daya, *impact report*.';

// =============== I ===============
h1('I. COMPANY AND INDUSTRY CONTEXT');
h2('1.1 Profil Perusahaan');
p(`AHI dengan kode saham ACES adalah peritel perlengkapan rumah dan gaya hidup milik Kawan Lama Group. Toko pertamanya dibuka di Karawaci pada 1996 dengan nama Ace Hardware ([[agustiyanti]]). Pada akhir 2025 AHI mengelola 265 toko AZKO dan 78 toko Toys Kingdom di lebih dari 90 kota ([[ahi25]]).`);
p(`Penjualan AHI terdiri atas perbaikan rumah sebesar 56%, gaya hidup 40% dan mainan 4% ([[ahi25]]). AHI juga memiliki 52 merek sendiri, antara lain Krisbow, KRIS dan STORA ([[ahi24]]). Hal ini berarti bahwa AHI menjalankan satu bisnis utama sehingga dampak keputusan merek langsung terlihat pada laporan keuangannya.`);

h2('1.2 Kondisi Industri Ritel Perlengkapan Rumah');
p(`Permintaan pada kategori perlengkapan rumah melemah sejak 2023. Indeks penjualan riil Bank Indonesia untuk kelompok perlengkapan rumah tangga lainnya turun pada 12 dari 15 triwulan, seperti terlihat pada Gambar 1 ([[bi26]]). Kelas menengah yang menjadi pasar utama AHI juga menyusut dari 57,33 juta orang pada 2019 menjadi 47,85 juta orang pada 2024 ([[siswanto]]).`);
fig({ caption: 'Gambar 1. Pertumbuhan Indeks Penjualan Riil Perlengkapan Rumah Tangga Lainnya per Triwulan (% yoy)', path: 'fig/fig2.png', w: 5.2, h: 2.2, source: 'Sumber: [[bi26]], diolah.' });
p(`Format toko kecil berharga murah justru tumbuh di tengah pasar yang menyusut. MR.DIY menambah toko dari 961 pada akhir 2024 menjadi 1.416 pada September 2026 ([[diy25]]; [[diy26]]). Pendapatan MR.DIY selama sembilan bulan 2026 mencapai Rp7,19 triliun, lebih besar dibandingkan penjualan AHI sebesar Rp6,86 triliun ([[diy26]]; [[awalia]]). Sementara itu, merek Ace kembali ke Indonesia melalui Mitra Adiperkasa (MAP) dengan toko pertama di Sunter Mall pada akhir Juli 2026 ([[nabila26]]).`);

h2('1.3 Keputusan Mengakhiri Lisensi Ace Hardware');
p(`Keputusan untuk berpisah datang dari AHI. Manajemen menyatakan bahwa keputusan ini diambil untuk menjawab tren pasar dan preferensi konsumen, bukan karena kinerja keuangan yang memburuk ([[idris]]; [[agustiyanti]]). MAP juga menyatakan bahwa prinsipal Ace baru menghubungi MAP setelah Kawan Lama Group memutuskan tidak melanjutkan kerja sama ([[nabila26]]).`);
p(`Perjanjian lisensi ditandatangani pada 21 Mei 1996 dengan kewajiban membayar royalti dari pendapatan gerai ([[ace19]]). Perpanjangan pada 19 Januari 2010 sampai 31 Desember 2024 menambahkan kewajiban pembelian barang minimum dalam dolar AS dan pembukaan minimal 2 toko baru per tahun ([[ahi24]]). Berikut adalah beban royalti yang dibayarkan AHI selama 2019–2024.`);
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
p(`Berdasarkan Tabel 1 dapat diketahui bahwa total royalti selama enam tahun sebesar Rp242,8 miliar, atau sekitar 0,5% dari penjualan dan 5% dari laba bersih per tahun. Menurut [[grant_n]], keputusan strategis memiliki tiga ciri, yaitu penting, menuntut komitmen sumber daya yang besar dan sulit dibalik. Keputusan AHI memenuhi ketiga ciri tersebut karena merek Ace kini sudah dipegang pesaing.`);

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
p(`Berdasarkan Tabel 2 dapat diketahui bahwa lisensi dilepas ketika kinerja AHI berada di puncak pemulihan setelah pandemi. Pada 2024 penjualan mencapai Rp8,58 triliun dengan pertumbuhan penjualan toko yang sama (*same store sales growth*, SSSG) sebesar 8,8% ([[ahi24]]). Pada 2025 penjualan hanya naik 0,7%, SSSG turun menjadi −4,2% dan laba bersih turun 25% ([[ahi25]]). Sementara itu, belanja iklan naik dari 1,08% menjadi 1,72% dari penjualan, atau bertambah sekitar Rp56 miliar yang berarti lebih besar dibandingkan royalti yang dihemat.`);
p(`Pada sembilan bulan pertama 2026 penjualan naik 8,3% menjadi Rp6,86 triliun dan laba bersih naik 25,7% menjadi Rp605 miliar ([[awalia]]). Namun, laba tersebut hanya sekitar 5% lebih tinggi dibandingkan laba sembilan bulan 2024 sebesar Rp574,22 miliar ([[respati]]). Pada periode yang sama AHI sudah membuka 27 toko baru pada 2025 dan 19 toko baru hingga September 2026 ([[ahi25]]; [[awalia]]). Laba semester I 2026 juga terbantu keuntungan selisih kurs sebesar Rp138 miliar dari investasi jangka pendek dalam dolar AS ([[susanto26]]).`);

// =============== II ===============
h1('II. STRATEGIC DIAGNOSIS');
h2('2.1 Strategic Problem');
p(`Masalah strategis dirumuskan dengan kerangka ABC, yaitu posisi saat ini, posisi yang ingin dicapai dan cara mencapainya. Saat ini AHI memiliki 265 toko dengan merek sendiri, tetapi kehilangan nama yang dibangun selama 29 tahun dan harus bersaing dengan nama tersebut. Posisi yang ingin dicapai adalah menjadi "brand karya anak bangsa" yang memimpin pasar ([[ahi24]]). Oleh karena itu, masalah strategis AHI adalah memindahkan sumber keunggulan dari merek pinjaman ke aset milik sendiri di pasar yang sedang menyusut.`);
p(`Masalah tersebut dijawab secara bertahap. Analisis PESTEL, *five forces* dan *industry life cycle* digunakan untuk membaca kondisi eksternal. Analisis VRIN digunakan untuk membaca kemampuan internal, sedangkan analisis *make or buy* digunakan untuk menguji alasan keputusan. Seluruh temuan kemudian dirangkum dalam analisis SWOT sebagai dasar rekomendasi pada Bab III.`);

h2('2.2 Analisis PESTEL');
p(`Lingkungan makro memengaruhi perusahaan melalui industrinya. Berikut adalah analisis PESTEL ritel perlengkapan rumah beserta dampaknya terhadap industri.`);
table({
  caption: 'Tabel 3. Analisis PESTEL Ritel Perlengkapan Rumah 2023–2026',
  widths: [1350, 4695, 2800], keepRows: 0,
  head: ['Faktor', 'Bukti', 'Dampak terhadap industri'],
  rows: [
    ['Politik', 'Harga minimum US$100 untuk impor langsung lintas negara dan pemblokiran Temu ([[prayudhia]]; [[hanifa]]). Aturan impor disederhanakan menjadi 9 Permendag klaster ([[ramalan]]).', 'Toko fisik terlindungi dari e-commerce lintas negara, tetapi impor bagi pesaing baru makin mudah.'],
    ['Ekonomi', 'Konsumsi rumah tangga tumbuh lebih lambat dibandingkan PDB sejak 2023 ([[ramli]]; [[liman]]; [[saputra]]; [[silfia]]). Rupiah melemah dari Rp16.132 menjadi Rp18.396 per dolar AS dan melemah 11,78% terhadap yuan pada 2026 ([[setiaji]]; [[perwitasari]]; [[widyatama]]).', 'Permintaan barang tidak pokok menyusut, sementara harga barang impor dari China naik.'],
    ['Sosial', 'Fenomena "rojali" dan pergeseran ke barang berharga satuan murah ([[syaharani]]). Kunjungan mal Jakarta turun sekitar 10% setelah Lebaran 2026 ([[putri]]).', 'Belanja berpindah dari toko di mal ke toko kecil yang dekat rumah.'],
    ['Teknologi', 'Shopee menguasai sekitar 54% dan Tokopedia bersama TikTok Shop sekitar 38% pasar e-commerce ([[subekti]]).', 'Konsumen makin mudah membandingkan harga.'],
    ['Lingkungan', 'AZKO mengaitkan merek barunya dengan prinsip ESG ([[andri]]).', 'Dampak pada permintaan kecil, tetapi menjadi syarat legitimasi emiten.'],
    ['Legal', 'Upah minimum 2025 naik 6,5% dan upah minimum Jakarta 2027 naik 7,1% ([[arief24]]; [[binekasri]]).', 'Biaya tenaga kerja toko naik setiap tahun.'],
  ],
  source: 'Sumber: sumber yang disebut dalam tabel, diolah.',
});
ph(`Berdasarkan Tabel 3 dapat diketahui bahwa faktor ekonomi memiliki dampak paling besar terhadap industri. Faktor tersebut menekan daya beli kelas menengah dan menaikkan harga barang impor dari China pada saat yang sama. Hal ini berarti bahwa peritel berbasis impor dengan harga menengah-atas seperti AZKO tertekan dari sisi penjualan dan margin sekaligus.`);

h2('2.3 Analisis Five Forces');
p(`Analisis *five forces* digunakan untuk menilai kekuatan persaingan yang menentukan profitabilitas industri ([[thompson]]). Berikut adalah hasil analisis *five forces* beserta implikasinya bagi AZKO.`);
table({
  caption: 'Tabel 4. Analisis Five Forces Ritel Perlengkapan Rumah dan Gaya Hidup',
  widths: [1700, 3445, 1100, 2600], centerCols: [2], keepRows: 0,
  head: ['Kekuatan', 'Bukti', 'Intensitas', 'Implikasi bagi AZKO'],
  rows: [
    ['Persaingan antarpesaing', 'MR.DIY menambah 455 toko dalam 21 bulan dan pendapatannya melampaui AHI ([[diy25]]; [[diy26]]; [[awalia]]).', 'Tinggi', 'Harga dan kedekatan toko menjadi medan persaingan utama.'],
    ['Ancaman pendatang baru', 'Ace masuk melalui MAP setelah lisensi dilepas; KKV dan MINISO terus menambah toko ([[nabila26]]; [[kkgroup]]; [[miniso]]).', 'Tinggi', 'Keputusan AHI sendiri membuka jalan masuk bagi merek lamanya.'],
    ['Ancaman produk pengganti', 'Dua grup e-commerce menguasai sekitar 92% pasar ([[subekti]]).', 'Sedang', 'AZKO perlu memperkuat kanal daring.'],
    ['Daya tawar pembeli', 'Biaya beralih rendah dan konsumen makin sensitif terhadap harga ([[syaharani]]).', 'Tinggi', 'Pelanggan tidak lagi terikat pada nama Ace.'],
    ['Daya tawar pemasok', 'Banyak produsen di China; kewajiban membeli produk Ace dalam dolar AS berakhir bersama lisensi ([[ahi24]]).', 'Rendah', 'AHI bebas memilih pemasok dan memakai yuan.'],
  ],
  source: 'Sumber: sumber yang disebut dalam tabel, diolah.',
});
ph(`Berdasarkan Tabel 4 dapat diketahui bahwa tiga kekuatan berada pada tingkat tinggi, yaitu persaingan, pendatang baru dan daya tawar pembeli. Keputusan AHI menurunkan daya tawar pemasok karena pemberi lisensi tidak lagi dapat mengubah syarat secara sepihak. Namun, keputusan yang sama membuka jalan masuk bagi MAP dan melepaskan ikatan pelanggan pada nama Ace. Artinya, AHI menukar ketergantungan pada pemberi lisensi dengan persaingan yang lebih ketat.`);

h2('2.4 Analisis Industry Life Cycle');
p(`Menurut [[grant_n]], industri ritel terus memperbarui diri melalui format baru, mulai dari toko berantai, toko diskon, *category killer*, *warehouse club* hingga ritel daring. Format toko besar di mal yang dibawa Ace Hardware sudah memasuki tahap matang karena permintaan riil turun dan kunjungan mal berkurang ([[bi26]]; [[putri]]). Format baru datang dari toko kecil berharga murah seperti MR.DIY yang tumbuh di pinggiran kota besar dan kota lapis kedua ([[nurdiana26]]).`);
ph(`Hal ini berarti bahwa mengganti nama saja tidak mengubah tahap siklus yang dihadapi format lama AZKO. Jika AZKO hanya menjadi Ace dengan nama baru, AHI cenderung memiliki merek baru di format yang sedang melambat. Oleh karena itu, kebebasan mengubah format setelah lisensi berakhir lebih bernilai dibandingkan royalti yang dihemat. AHI berencana memanfaatkan kebebasan tersebut melalui format AZKO yang lebih kecil, yaitu 1.500–2.000 m², untuk kota lapis kedua dan ketiga ([[bri24]]).`);

h2('2.5 Analisis VRIN');
p(`Analisis VRIN menguji apakah sumber daya bernilai (*valuable*), langka (*rare*), sulit ditiru (*inimitable*) dan sulit digantikan (*non-substitutable*) ([[barney]]). Setiap sumber daya dipasangkan dengan kapabilitas yang menggerakkannya, lalu dibandingkan pesaing. Pada kasus ini ditambahkan uji transferabilitas untuk melihat keunggulan yang ikut berpindah ketika nama Ace dilepas.`);
table({
  caption: 'Tabel 5. Uji VRIN dan Transferabilitas Sumber Daya AHI',
  widths: [2445, 2500, 1600, 2300], keepRows: 0,
  head: ['Sumber daya dan kapabilitas', 'Pembanding', 'Hasil VRIN', 'Ikut pindah ke AZKO?'],
  rows: [
    ['Merek Ace Hardware dan kesadaran merek selama 29 tahun', 'Merek global yang masih dinilai kuat oleh analis ([[usman26]])', 'Lolos keempatnya', 'Tidak; dibawa pemiliknya ke MAP.'],
    ['Pengetahuan ritel lokal: pemilihan lokasi, ragam produk dan layanan', 'MAP menyebut segmen ini masih memerlukan proses pembelajaran ([[setiawanmap]])', 'Lolos keempatnya', 'Ya; melekat pada orang dan sistem AHI.'],
    ['Jaringan 265 toko di lebih dari 90 kota', 'Ace di bawah MAP baru 2 toko; MR.DIY 1.416 toko ([[nabila26]]; [[diy26]])', 'Lolos sebagian (masih dapat ditiru)', 'Ya; lokasi dan sewa tetap milik AHI.'],
    ['Sebanyak 52 merek sendiri dan pengadaan dari China', 'Margin kotor 47,6% dibandingkan MR.DIY 55,1% ([[ahi25]]; [[dwiantika]])', 'Lolos sebagian', 'Ya; tidak bergantung pada lisensi.'],
    ['Omnichannel: aplikasi, *Scan & Shop* dan penjualan daring 12%', 'IKEA sekitar 4% ([[arief25]])', 'Bernilai, mudah ditiru', 'Ya.'],
  ],
  source: 'Sumber: [[ahi24]]; [[ahi25]]; sumber yang disebut dalam tabel, diolah.',
});
ph(`Berdasarkan Tabel 5 dapat diketahui bahwa sumber daya yang paling kuat, yaitu merek Ace, menjadi satu-satunya sumber daya yang tidak ikut berpindah. Sementara itu, sumber daya yang ikut berpindah belum semuanya sulit ditiru. Menurut [[peteraf_n]], keunggulan berkelanjutan membutuhkan sumber daya yang tidak mudah berpindah tangan, dan merek berlisensi tidak memenuhi syarat tersebut.`);
ph(`Merek saja juga tidak cukup untuk menjaga keunggulan. Pada contoh Coca-Cola yang dibahas di kelas, keunggulan bertahan karena skala, ketersediaan produk dan kerumitan yang sulit ditiru. Hal tersebut juga berlaku pada AZKO karena keunggulannya bertumpu pada pengetahuan lokal dan jaringan toko, sedangkan nama di papan hanya menjadi pintu masuk.`);

h2('2.6 Analisis Make or Buy');
p(`Keputusan AHI dapat dibaca sebagai keputusan *make or buy* atas merek. Lisensi Ace Hardware merupakan pilihan *buy*, yaitu menyewa merek dan sistem milik pihak lain. Sementara itu, AZKO merupakan pilihan *make*, yaitu membangun merek sendiri. Berikut adalah perbandingan kedua pilihan tersebut.`);
table({
  caption: 'Tabel 6. Analisis Make or Buy Merek Ritel AHI',
  widths: [1500, 3545, 3800], keepRows: 0,
  head: ['Kriteria', '*Buy*: lisensi Ace Hardware', '*Make*: merek AZKO'],
  rows: [
    ['Biaya', 'Royalti sekitar Rp45 miliar per tahun ([[ahi24]]).', 'Biaya tahun pertama sekitar Rp86 miliar, yaitu iklan sekitar Rp56 miliar dan papan nama minimal Rp30 miliar ([[ahi25]]; [[nurdiana24]]).'],
    ['Kendali', 'Pemilik merek mengajukan "sejumlah persyaratan baru" menjelang perpanjangan ([[safitri]]).', 'Bebas menentukan format, pemasok dan harga.'],
    ['Kapabilitas', 'Dibutuhkan pada 1996 karena AHI belum memiliki pengetahuan ritel modern.', 'AHI sudah memiliki armada logistik, tenaga penjualan dan produk sendiri ([[ahi24]]).'],
    ['Risiko', 'Kewajiban pembelian dalam dolar AS saat dolar AS menguat sekitar 14% ([[setiaji]]; [[perwitasari]]).', 'Ekuitas merek dimulai dari nol dan pelanggan dapat berpindah ke Ace.'],
  ],
  source: 'Sumber: sumber yang disebut dalam tabel, diolah.',
});
ph(`Berdasarkan Tabel 6 dapat diketahui bahwa dari sisi biaya saja, pilihan *make* baru menguntungkan setelah sekitar 2 tahun dengan syarat penjualan tidak turun. Oleh karena itu, penghematan royalti tidak cukup menjelaskan keputusan ini. *Economic logic* yang lebih kuat berasal dari kendali, yaitu kebebasan format, kebebasan memilih pemasok dan hilangnya kewajiban pembelian dalam dolar AS. Hal tersebut sesuai dengan teori ketergantungan sumber daya yang menyatakan bahwa perusahaan cenderung mengurangi ketergantungan pada pihak yang dapat mengubah syarat secara sepihak ([[hillman]]; [[dant]]).`);
ph(`Pada 1996 pilihan *buy* tepat karena AHI belum memiliki pengetahuan ritel modern. Logika tersebut sama dengan contoh McDonald's di kelas, yaitu perusahaan tidak harus memakai kendaraan sendiri untuk mencapai visinya. Namun, nilai kendaraan pinjaman cenderung menurun ketika pengetahuannya sudah berpindah ke pemegang lisensi. Hal ini sejalan dengan [[khoirunnisa_n]] yang menyatakan bahwa pemegang waralaba di Indonesia yang leluasa menyesuaikan produk dapat membangun pengetahuan lokal yang bernilai.`);
ph(`Pilihan *make* tetap mengandung risiko. Menurut [[march_n]], eksplorasi memberi hasil yang lebih lambat dan tidak pasti dibandingkan eksploitasi. Hal tersebut terlihat pada kasus Toni Jack's, yaitu gerai McDonald's di Sarinah yang berganti nama pada 2009, kemudian bangkrut pada awal 2011 sebelum McDonald's kembali ke lokasi yang sama ([[saepudin]]; [[husaini]]). Berbeda dengan kasus tersebut, AHI sudah memiliki kapabilitas inti sebelum berpisah. Oleh karena itu, keputusan *make* dapat dibenarkan dengan syarat merek baru dibangun secara serius.`);

h2('2.7 Analisis SWOT');
p(`Analisis SWOT digunakan untuk merangkum temuan analisis eksternal dan internal sebelumnya. Kekuatan dan kelemahan diambil dari analisis VRIN dan *make or buy*, sedangkan peluang dan ancaman diambil dari analisis PESTEL, *five forces* dan *industry life cycle*. Berikut adalah hasil analisis SWOT AZKO.`);
table({
  caption: 'Tabel 7. Analisis SWOT AZKO',
  widths: [4422, 4423], keepRows: 0, headRows: [1],
  head: ['Kekuatan (*Strengths*)', 'Kelemahan (*Weaknesses*)'],
  rows: [
    ['S1. Jaringan 265 toko di lebih dari 90 kota\nS2. Pengetahuan ritel lokal yang melekat pada organisasi\nS3. Sebanyak 52 merek sendiri dan pengadaan dari China\nS4. Penjualan daring sekitar 12%', 'W1. Ekuitas merek AZKO masih baru\nW2. Format toko besar di mal yang sedang melambat\nW3. Margin kotor 47,6%, di bawah MR.DIY 55,1%\nW4. Laba bersih 2025 turun 25%'],
    ['Peluang (*Opportunities*)', 'Ancaman (*Threats*)'],
    ['O1. Bebas memilih format, pemasok dan mata uang pembelian\nO2. Pertumbuhan toko kecil di kota lapis kedua dan ketiga\nO3. Pembatasan impor langsung lintas negara melindungi toko fisik', 'T1. Ace kembali melalui MAP\nT2. Ekspansi MR.DIY, KKV dan MINISO\nT3. Daya beli melemah dan rupiah melemah\nT4. Persaingan harga dari e-commerce'],
  ],
  source: 'Sumber: Tabel 2 sampai Tabel 6, diolah.',
});
ph(`Berdasarkan Tabel 7 dapat diketahui bahwa kekuatan AHI terletak pada aset yang ikut berpindah ke AZKO, yaitu jaringan toko, pengetahuan lokal dan merek produk sendiri. Sementara itu, kelemahan utamanya berasal dari aset yang hilang, yaitu ekuitas merek, serta format yang sedang melambat. Hal ini berarti bahwa rekomendasi strategi perlu menggunakan aset yang ikut berpindah untuk menutup kehilangan merek.`);

// =============== III ===============
h1('III. HOLISTIC STRATEGIC RECOMMENDATION');
h2('3.1 Matriks TOWS');
p(`Matriks TOWS digunakan untuk menurunkan strategi dari hasil analisis SWOT dengan memasangkan faktor internal dan eksternal ([[weihrich]]). Setiap strategi juga dinilai dari *economic logic*-nya, yaitu menaikkan pendapatan atau menurunkan biaya. Berikut adalah hasil matriks TOWS AZKO.`);
table({
  caption: 'Tabel 8. Matriks TOWS AZKO',
  widths: [1900, 4045, 2900], keepRows: 0,
  head: ['Strategi', 'Isi', '*Economic logic*'],
  rows: [
    ['SO (S1, S2, O1, O2)', 'Membuka format AZKO yang lebih kecil di kota lapis kedua dan ketiga.', 'Pendapatan naik dari pasar baru.'],
    ['WO (W1, W3, O1)', 'Membangun ekuitas merek AZKO dan memindahkan pembelian ke yuan.', 'Margin naik tanpa royalti.'],
    ['ST (S1, S2, T1)', 'Mempertahankan wilayah tempat Ace di bawah MAP membuka toko.', 'Pendapatan dari pelanggan lama terjaga.'],
    ['WT (W3, W4, T2, T3)', 'Tidak bersaing harga dengan MR.DIY dan menjaga disiplin biaya.', 'Margin tidak tergerus.'],
  ],
  source: 'Sumber: Tabel 7, diolah.',
});
ph(`Berdasarkan Tabel 8 dapat diketahui bahwa keempat strategi mengarah pada satu posisi, yaitu AZKO sebagai *best-cost provider* dengan format lebih kecil dan pertahanan aktif terhadap Ace. Kembali ke lisensi Ace tidak lagi menjadi pilihan karena lisensi sudah dipegang MAP. Strategi tersebut tetap memiliki *trade-off*, yaitu biaya membangun merek dan membuka format baru yang menahan pemulihan laba. Biaya tersebut layak dibayar karena bersaing harga atau bertahan di format lama sama-sama membuat AZKO bertahan di posisi yang melemah.`);

h2('3.2 Generic Strategy: Best-Cost Provider');
ph(`AZKO sebaiknya diposisikan sebagai *best-cost provider*, yaitu menawarkan kualitas dan ragam produk setara merek global dengan harga yang lebih rendah ([[thompson]]). Risiko *stuck in the middle* pada AZKO masih terbatas. Rata-rata belanja di AZKO sebesar Rp400–600 ribu, sedangkan di MR.DIY di bawah Rp100 ribu, yang berarti keduanya melayani kebutuhan berbeda ([[soenarso24b]]). SSSG AZKO juga selalu sekitar 3 poin di atas MR.DIY selama 2024–2026, seperti terlihat pada Tabel 11.`);
ph(`Namun, batas posisi *best-cost* perlu dijaga. Kenaikan harga pada sekitar 10.000 SKU pada 2026 memang dapat diterima konsumen tanpa penurunan volume yang berarti ([[awalia]]). Kenaikan harga yang terus berlanjut cenderung mendorong AZKO menjauh dari posisi *best-cost* dan mendekati posisi merek global yang kini diisi Ace melalui MAP.`);

h2('3.3 Defensive Strategy terhadap Kembalinya Ace');
ph(`Kembalinya Ace mempertemukan pemain lama yang memiliki jaringan luas dan pendatang baru yang membawa merek lama. Pada pembahasan *first mover* dan *late mover* di kelas, pendatang belakangan dapat belajar dari pemain pertama, tetapi harus membangun jaringan dari awal. Ace di bawah MAP baru menargetkan 5–7 toko dan tidak akan berekspansi secara agresif ([[nabila26]]). Oleh karena itu, ancaman Ace bersifat lokal di sekitar toko-tokonya.`);
ph(`AZKO harus bertahan secara aktif di wilayah yang bersinggungan dengan toko Ace. Menurut [[ailawadi10_n]], petahana yang merespons masuknya pesaing besar secara terarah dapat menahan kehilangan penjualan. Pelanggan juga cenderung bertahan karena keterikatan pada lokasi toko ketika nama layanan berganti ([[collange]]). Selain itu, merek lokal dapat bersaing dengan merek global apabila dipandang sebagai ikon lokal yang berkualitas ([[ozsomer]]).`);

h2('3.4 Strategy Diamond');
p(`Berikut adalah ringkasan strategi yang direkomendasikan dalam lima elemen *Strategy Diamond* ([[hambrick]]).`);
table({
  caption: 'Tabel 9. Strategy Diamond AZKO 2027–2029',
  widths: [1900, 6945], keepRows: 5,
  head: ['Elemen', 'Pilihan strategis'],
  rows: [
    ['*Arenas*', 'Kelas menengah-atas di kota tier 1 dan perluasan ke kota lapis kedua dan ketiga, dengan target porsi toko luar Jawa sebesar 50% ([[ahi25]]).'],
    ['*Vehicles*', 'Pertumbuhan internal melalui toko baru dan merek sendiri, tanpa lisensi.'],
    ['*Differentiators*', 'Lebih dari 50.000 produk, layanan di toko, merek sendiri yang berkualitas dan kanal daring.'],
    ['*Staging*', 'Pada 2027 menjaga margin dan wilayah yang bersinggungan dengan Ace, pada 2028 memperluas format kecil dan pada 2029 menerapkan konsep toko baru di seluruh jaringan.'],
    ['*Economic logic*', 'Margin merek sendiri tanpa royalti dan biaya toko yang lebih rendah pada format kecil.'],
  ],
  source: 'Sumber: analisis berdasarkan [[hambrick]] dan Bab II.',
});

// =============== IV ===============
h1('IV. STRATEGIC IMPLEMENTATION');
h2('4.1 Pelaksanaan Keputusan 2024–2026');
p(`Pelaksanaan keputusan AZKO berlangsung dalam tiga tahap. Kronologi lengkap pelaksanaan keputusan disajikan pada Lampiran B.`);
ol([
  `**Persiapan (Juni–Desember 2024).** Nama perseroan diganti menjadi PT Aspirasi Hidup Indonesia dan keputusan melepas lisensi diumumkan pada 3 September 2024 ([[ahi24]]; [[puspadini]]). Selama 2024 AHI membentuk tim kerja khusus, merevitalisasi 11 gerai dan mengalihkan mata uang impor ke yuan ([[ahi24]]).`,
  `**Peluncuran dan transisi (2025).** AZKO diluncurkan pada 1 Januari 2025 dan toko percontohan dibuka di Alam Sutera dan Kelapa Gading pada 9 Januari 2025 ([[fikri]]; [[ahi24]]). Papan nama ditargetkan berganti seluruhnya pada kuartal I 2025, sedangkan konsep toko baru diterapkan bertahap selama sekitar 3 tahun ([[wandira25]]). Ketika penjualan melemah, manajemen memangkas anggaran iklan dari 2,5% menjadi 1,5% dari penjualan dan membekukan rekrutmen ([[nabila25]]).`,
  `**Konsolidasi (2026).** AHI menaikkan harga pada sekitar 10.000 SKU untuk mengimbangi pelemahan rupiah dan menaikkan target toko AZKO baru menjadi 40–45 toko ([[awalia]]).`,
]);
ph(`Pelaksanaan operasional berjalan cepat dan rapi. AHI menjaga rasa akrab pelanggan karena toko, produk dan tenaga penjual tetap sama, dan manajemen menyebut tenaga penjual AZKO "bukanlah orang asing" bagi keluarga Indonesia ([[ahi24]]). Hal tersebut penting karena penilaian legitimasi pragmatis terhadap pemain baru dipengaruhi oleh keakraban konsumen dengan perusahaan ([[kusuma]]).`);
ph(`Namun, terdapat dua kelemahan dalam pelaksanaan. Anggaran iklan dipangkas ketika merek baru belum kuat, sementara *rebranding* akibat perubahan struktural membutuhkan dukungan karyawan dan kepemimpinan yang konsisten ([[muzellec]]; [[miller]]). Alasan sebenarnya dari keputusan, yaitu royalti dan persyaratan baru pemilik merek, juga baru dijelaskan secara terbuka pada Oktober 2026 ([[safitri]]).`);

h2('4.2 Rencana Perbaikan 2027–2029');
p(`Kelemahan pelaksanaan dan isu pada Bab II dijawab dengan lima program perbaikan. Berikut adalah rencana perbaikan implementasi beserta KPI, waktu, penanggung jawab, sumber daya dan mitigasi risikonya.`);
table({
  caption: 'Tabel 10. Rencana Perbaikan Implementasi 2027–2029',
  widths: [1850, 2650, 1000, 1545, 1800], keepRows: 0,
  head: ['Program', 'KPI dan target', 'Waktu', 'Penanggung jawab dan sumber daya', 'Risiko dan mitigasi'],
  rows: [
    ['1. Bangun ekuitas merek AZKO', 'Survei independen tiap kuartal; kesadaran dan preferensi AZKO di atas Ace di wilayah yang bersinggungan', 'Mulai triwulan I 2027', 'Direktur pemasaran; iklan minimal 1,5% dari penjualan', 'Laba tertekan; iklan dipusatkan ke wilayah prioritas'],
    ['2. Pertahanan wilayah Ace', 'SSSG toko AZKO dalam radius 5 km dari toko Ace maksimal 1 poin di bawah rata-rata nasional', '2027', 'Direktur operasional; program loyalitas dan jaminan harga 500 SKU', 'Perang harga; jaminan dibatasi pada SKU pembanding'],
    ['3. Format AZKO lebih kecil', 'Toko 1.500–2.000 m² di kota lapis kedua; balik modal per toko maksimal 3 tahun', 'Uji coba 2027; ekspansi 2028', 'Direktur ekspansi; belanja modal per toko lebih rendah', 'Penjualan per m² rendah; ekspansi berhenti bila target tidak tercapai'],
    ['4. Lindungi margin dari kurs', 'Margin kotor minimal 47,5%; lindung nilai yuan untuk 6–9 bulan impor', 'Mulai 2027', 'Direktur keuangan dan pengadaan', 'Biaya lindung nilai; pemasok didiversifikasi'],
    ['5. Disiplin biaya dan laba inti', 'Beban usaha maksimal 39% dari penjualan; penjualan per karyawan minimal Rp650 juta; laba inti tanpa kurs dilaporkan tiap kuartal', '2027–2028', 'Direktur keuangan', 'Layanan menurun; jadwal kerja mengikuti jam ramai'],
  ],
  source: 'Sumber: rancangan berdasarkan Bab II–III; target memakai pembanding pada Tabel 2 dan 11.',
});
p(`Kelima program dapat dibiayai dari kas sebesar Rp2,31 triliun dan rencana belanja modal 2026 sebesar Rp400–450 miliar ([[ahi25]]; [[nurmutia]]).`);

// =============== V ===============
h1('V. STRATEGIC IMPACT EVALUATION');
h2('5.1 Impact Report bagi Perusahaan');
p(`Dampak bagi perusahaan diukur dengan dua jenis tujuan. Tujuan keuangan bersifat *lagging* karena hanya mencatat hasil, sedangkan tujuan strategis seperti posisi pelanggan dan kapabilitas bersifat *leading* ([[kaplan]]). Berikut adalah metrik dampak keputusan, dengan MR.DIY dan indeks penjualan kategori sebagai pembanding.`);
table({
  caption: 'Tabel 11. Metrik Dampak Keputusan terhadap Perusahaan',
  widths: [1300, 2445, 1150, 1250, 1500, 1200], keepRows: 0,
  head: ['Jenis tujuan', 'Ukuran', '2024 (Ace)', '2025 (AZKO)', '2026 terbaru', 'Arah'],
  rows: [
    ['Keuangan', 'Pertumbuhan penjualan', '12,6%', '0,7%', '8,3% (9 bulan)', 'Pulih'],
    ['Keuangan', 'Laba bersih (Rp miliar)', '892,0', '668,7', '605 (9 bulan)', 'Pulih sebagian'],
    ['Strategis', 'SSSG AZKO', '8,8%', '−4,2%', '2,4% (9 bulan)', 'Pulih'],
    ['Pembanding', 'SSSG MR.DIY', '5,1%', '−7,6%', '−0,2% (9 bulan)', 'Melemah'],
    ['Pembanding', 'Indeks penjualan riil kategori (rata-rata triwulan)', '−3,4%', '−4,0%', '−1,8% (3 triwulan)', 'Menyusut'],
    ['Strategis', 'Toko AZKO baru', '20', '27', '19 (hingga September)', 'Naik'],
    ['Strategis', 'Penjualan per karyawan (Rp juta)', '588', '615', 'Rekrutmen dibekukan', 'Naik'],
  ],
  source: 'Sumber: [[ahi24]]; [[ahi25]]; [[awalia]]; [[diy26]]; [[bi26]], diolah.',
});
ph(`Berdasarkan Tabel 11 dapat diketahui bahwa SSSG AZKO turun 13,0 poin pada 2025, sedangkan SSSG MR.DIY yang tidak berganti merek turun 12,7 poin. Hal ini menunjukkan bahwa penurunan tersebut sebagian besar berasal dari industri, yaitu basis 2024 yang tinggi dan daya beli yang melemah ([[ahi25]]). Sementara itu, SSSG AZKO tetap sekitar 3 poin di atas MR.DIY pada setiap periode.`);
ph(`Dampak khas pergantian merek terlihat pada biaya. Pada kuartal I 2025 beban usaha naik menjadi 42,41% dari penjualan dan margin laba usaha turun menjadi 5,6% dari sebelumnya 11,9% ([[dermawan]]). Harga saham ACES juga turun 44,45% selama 2025 karena beban *rebranding* dinilai berat ([[fadli]]). Hasil ini sejalan dengan [[zhao_n]] yang menyatakan bahwa investor cenderung menghukum perubahan identitas yang belum disertai bukti strategi yang jelas.`);

h2('5.2 Impact Report bagi Pemangku Kepentingan dan Masyarakat');
p(`Bagi konsumen, toko dan layanan tetap berjalan tanpa jeda. Namun, kenaikan harga pada 2026 menambah beban belanja di tengah daya beli yang lemah, dan analis Samuel Sekuritas menilai kenaikan tersebut dapat menekan daya beli pelanggan ([[susanto26]]). Bagi karyawan, pembekuan rekrutmen dan pemindahan karyawan ke toko baru menekan biaya tanpa pemutusan hubungan kerja yang diberitakan ([[nabila25]]). Jumlah karyawan turun dari 14.597 menjadi 14.058 orang ([[ahi25]]).`);
ph(`Pemegang saham tetap menerima dividen sebesar Rp548,02 miliar atas laba 2025, atau sekitar 82% dari laba bersih ([[purwanti]]). Bagi industri, pasar yang semula hanya memiliki satu merek kini memiliki dua merek karena Ace hadir kembali melalui MAP ([[zhafira]]). Dari sisi etika, narasi "karya anak bangsa" perlu dijaga karena sebagian besar produk AHI diimpor dari China ([[ahi24]]). Klaim yang tidak sepenuhnya akurat dapat merusak kepercayaan apabila diketahui publik ([[thompson]]; [[norman]]).`);

h2('5.3 Winning Strategy Test dan Evaluasi Kritis');
ph(`Hasil tiga *winning strategy tests* belum seluruhnya terpenuhi. Uji kesesuaian terpenuhi sebagian karena strategi sesuai dengan kapabilitas internal, tetapi format besar di mal berada pada tahap siklus yang melambat. Uji keunggulan bersaing belum terpenuhi karena merek AZKO belum lolos kriteria sulit ditiru, seperti terlihat pada Tabel 4. Uji kinerja juga belum terpenuhi karena laba inti semester I 2026 tanpa kurs sebesar Rp283 miliar hampir sama dengan laba bersih semester I 2025 sekitar Rp293 miliar ([[susanto26]]).`);
ph(`Menurut [[thompson_n]], kegagalan kinerja perlu dipisahkan antara kesalahan strategi dan kesalahan eksekusi. Arah strategi AHI sudah tepat karena bertahan dengan merek pinjaman berarti terus membayar royalti, menerima syarat baru dan tetap menghadapi risiko merek tersebut berpindah. Kesalahannya terletak pada eksekusi, yaitu waktu peluncuran yang bertepatan dengan menyusutnya kategori, pemangkasan anggaran iklan pada masa peluncuran dan alasan keputusan yang terlambat dijelaskan kepada publik ([[safitri]]).`);
ph(`Kasus Aqua yang dibahas di kelas dapat menjadi pembanding. Pada masa pandemi Aqua tetap menjaga indeks harga premiumnya dan tidak mengorbankan merek demi laba jangka pendek. AHI melakukan hal yang berbeda pada 2025 karena laba jangka pendek dijaga dengan memangkas iklan. Oleh karena itu, AHI perlu menjaga investasi merek karena ekuitas merek merupakan syarat agar AZKO lolos kriteria sulit ditiru, seperti pada program 1 di Tabel 10.`);

h2('5.4 Peta Risiko dan Horizon Waktu');
p(`Berikut adalah peta risiko utama dari strategi yang direkomendasikan beserta pemicu dan mitigasinya.`);
table({
  caption: 'Tabel 12. Peta Risiko dan Mitigasi',
  widths: [2000, 1100, 2945, 2800], keepRows: 4, centerCols: [1],
  head: ['Risiko', 'Tingkat', 'Pemicu', 'Mitigasi'],
  rows: [
    ['Pelemahan rupiah terhadap yuan', 'Tinggi', 'Rupiah melemah lebih dari 10% terhadap yuan ([[widyatama]]).', 'Lindung nilai, diversifikasi pemasok dan porsi merek sendiri yang lebih besar.'],
    ['Ekspansi Ace melalui MAP', 'Sedang', 'MAP melampaui rencana 5–7 toko ([[nabila26]]).', 'Program pertahanan wilayah dan loyalitas pelanggan.'],
    ['Daya beli terus melemah', 'Tinggi', 'Indeks keyakinan konsumen turun di bawah 115 ([[rosman]]).', 'Tunda ekspansi format kecil dan pusatkan iklan di wilayah prioritas.'],
    ['Posisi harga bergeser ke atas', 'Sedang', 'Kenaikan harga lanjutan setelah 2026 ([[susanto26]]).', 'Pantau indeks harga pada SKU pembanding terhadap pesaing setiap bulan.'],
  ],
  source: 'Sumber: rancangan berdasarkan Bab II; pemicu memakai data pada sumber yang disebut.',
});
ph(`Pada 2027 fokus utama AHI adalah menjaga margin dan wilayah yang bersinggungan dengan Ace. Pada 2028–2029 format AZKO yang lebih kecil diperluas dan konsep toko baru diterapkan ke seluruh jaringan ([[wandira25]]). Mulai 2030 keberhasilan diukur dari kemampuan AZKO bersaing tanpa bantuan nama global. Identitas dan budaya baru membutuhkan 2–5 tahun untuk terbentuk sehingga penilaian akhir atas keputusan ini baru dapat dilakukan setelah 2028 ([[thompson]]).`);
ph(`Hasil analisis menunjukkan bahwa keputusan melepas lisensi Ace Hardware dapat dibenarkan karena *vehicle* pinjaman sudah kehilangan nilainya dan pemilik merek mengajukan syarat baru. Penurunan kinerja 2025 sebagian besar berasal dari industri, sedangkan biaya khas pergantian merek muncul pada beban usaha. Oleh karena itu, AHI harus menjaga investasi merek secara konsisten, menyesuaikan format toko dan menilai hasil dari ukuran *leading* sebelum ukuran keuangan.`);

// =============== LAMPIRAN ===============
const APP = [];
const ah = t => APP.push({ t: 'h2', text: t });
const ap = t => APP.push({ t: 'p', text: t });
const at = o => APP.push(Object.assign({ t: 'table' }, o));
ah('Lampiran A. Catatan Data');
ap(`Angka keuangan diambil dari laporan tahunan yang memuat laporan keuangan auditan. Berkas laporan keuangan di situs hubungan investor bertanda "Draft" pada catatan kaki, tetapi angkanya sama dengan laporan tahunan. Laba bersih 2021 disajikan kembali menjadi Rp690,8 miliar dan laba bersih 2023 menjadi Rp770,4 miliar pada laporan tahun berikutnya. Tabel 2 memakai angka asli agar konsisten dengan dokumen tahun bersangkutan.`);
ap(`Margin laba usaha dihitung dari laba usaha dibagi penjualan bersih. Data 2025 diambil dari presentasi hasil tahunan auditan ([[ahi25]]). Royalti 2025 bernilai nihil karena lisensi berakhir pada 31 Desember 2024. Indeks penjualan riil Bank Indonesia bersifat riil dan mencakup sekitar 700 pengecer di 10 kota, sedangkan SSSG bersifat nominal. Oleh karena itu, Tabel 11 digunakan untuk membandingkan arah, bukan besaran yang persis sama.`);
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
    ['1 dan 9 Januari 2025', 'AZKO diluncurkan; toko percontohan dibuka di Alam Sutera dan Kelapa Gading ([[fikri]]; [[ahi24]]).'],
    ['Agustus 2025', 'MAP dikabarkan bekerja sama dengan pemilik merek Ace ([[nityakanti]]).'],
    ['Akhir Juli 2026', 'Toko Ace pertama di bawah MAP dibuka di Sunter Mall ([[nabila26]]).'],
    ['Oktober 2026', 'Direktur AHI menyampaikan alasan royalti dan persyaratan baru pemilik merek ([[safitri]]).'],
  ],
  source: 'Sumber: sumber yang disebut dalam tabel.',
});

module.exports = { META, EXEC, KEYWORDS, B, APP };
