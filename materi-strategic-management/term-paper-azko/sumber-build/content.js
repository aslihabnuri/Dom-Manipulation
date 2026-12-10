// Isi paper AZKO v10. Markup: *miring*, **tebal**, ***tebal miring***, [[kunci]] = "Penulis, tahun", [[kunci_n]] = "Penulis (tahun)".
const B = [];
const h1 = t => B.push({ t: 'h1', text: t });
const h2 = t => B.push({ t: 'h2', text: t });
const p = t => B.push({ t: 'p', text: t });
const ol = (items, hl) => B.push({ t: 'ol', items, hl });
const table = o => B.push(Object.assign({ t: 'table' }, o));
const fig = o => B.push(Object.assign({ t: 'fig' }, o));
const FW = 5.3;
const F = (name, H) => ({ path: `fig/${name}.png`, w: FW, h: +(H * FW / 6).toFixed(2) });

const META = {
  title: ['Analisis Keputusan Strategis PT Aspirasi Hidup Indonesia Tbk', 'Mengakhiri Lisensi Ace Hardware dan Beralih ke Merek AZKO'],
  name: 'Aulia Sisca Rahmadiyanti', nim: '25/574305/PEK/31789', kelas: 'SEMBA 51A',
  docTitle: 'Term Paper Strategic Management: Keputusan AZKO',
};

const EXEC = [
  `PT Aspirasi Hidup Indonesia Tbk (AHI) adalah peritel perlengkapan rumah yang mengelola toko Ace Hardware di Indonesia sejak 1996. Toko tersebut memakai merek Ace Hardware berdasarkan lisensi dari pemilik merek di Amerika Serikat. Lisensi tersebut berakhir pada 31 Desember 2024 dan tidak diperpanjang oleh AHI. Sejak 1 Januari 2025 seluruh toko Ace Hardware milik AHI berganti nama menjadi AZKO. Paper ini bertujuan untuk menganalisis alasan keputusan tersebut, pelaksanaannya, dampaknya dan perbaikan yang diperlukan.`,
  `Analisis dilakukan dengan menggunakan PESTEL, *five forces* dan *industry life cycle* untuk kondisi eksternal, VRIN dan *make or buy* untuk kondisi internal, serta SWOT dan matriks TOWS untuk menyusun strategi. Hasil analisis menunjukkan bahwa keputusan AHI memiliki sisi yang mendukung dan sisi yang melemahkan. Keputusan tersebut didukung oleh kendali AHI atas format toko, pemasok dan harga, serta oleh pengetahuan ritel dan merek produk yang sudah dimiliki AHI. Keputusan tersebut dilemahkan oleh hilangnya merek Ace Hardware yang sudah dikenal pelanggan selama 29 tahun, sedangkan royalti yang dihemat hanya sekitar 0,5% dari penjualan. Merek Ace Hardware juga kembali ke Indonesia pada Agustus 2026 melalui PT Mitra Adiperkasa Tbk sebagai pesaing AZKO.`,
  `Dampak keputusan terlihat pada kinerja tahun pertama AZKO. Pada 2025 penjualan toko yang sama turun sebesar 4,2% dan laba bersih turun sebesar 25%. Penurunan penjualan tersebut sebagian besar berasal dari kondisi industri karena pesaing yang tidak berganti merek mengalami penurunan yang hampir sama. Penurunan laba berasal dari tambahan beban iklan merek baru yang lebih besar daripada royalti yang dihemat.`,
  `Hasil analisis ini menyarankan kepada manajemen AHI untuk mendahulukan pembangunan merek AZKO dan mempertahankan pelanggan di wilayah sekitar toko Ace Hardware. Format toko yang lebih kecil disarankan untuk diuji secara terbatas sebelum diperluas karena format tersebut dapat mengurangi penjualan toko besar di sekitarnya. Keberhasilan keputusan ini disarankan untuk dinilai setelah 2028 karena merek baru memerlukan waktu untuk dikenal pelanggan.`,
];
const KEYWORDS = 'AZKO, Ace Hardware, lisensi merek, *make or buy*, VRIN, matriks TOWS, *impact report*.';

// =============== I ===============
h1('I. COMPANY AND INDUSTRY CONTEXT');
h2('1.1 Profil Perusahaan');
p(`PT Aspirasi Hidup Indonesia Tbk (AHI) adalah peritel perlengkapan rumah dan gaya hidup dengan kode saham ACES. AHI merupakan bagian dari Kawan Lama Group dan membuka toko pertamanya di Karawaci pada 1996 ([[ahi24]]). Toko tersebut memakai nama Ace Hardware berdasarkan lisensi dari pemilik merek di Amerika Serikat ([[ace19]]). Sejak 1 Januari 2025 toko tersebut memakai nama AZKO ([[ahi24]]).`);
p(`Pada akhir 2025 AHI mengelola 265 toko AZKO dan 78 toko Toys Kingdom di lebih dari 90 kota ([[ahi25]]). Toko AZKO menjual produk perbaikan rumah dan produk gaya hidup yang masing-masing menyumbang 56% dan 40% dari penjualan ([[ahi25]]). Produk tersebut mencakup 52 merek milik AHI sendiri, seperti Krisbow, KRIS dan STORA ([[ahi24]]). Merek produk milik sendiri tersebut tidak terikat pada lisensi Ace Hardware sehingga tetap dijual di toko AZKO.`);

h2('1.2 Kondisi Industri Ritel Perlengkapan Rumah');
p(`Permintaan pada industri ritel perlengkapan rumah melemah sejak 2023. Pelemahan tersebut terlihat pada indeks penjualan riil Bank Indonesia untuk kelompok perlengkapan rumah tangga lainnya ([[bi26]]). Pertumbuhan indeks penjualan riil tersebut per triwulan digambarkan pada Gambar 1.`);
fig({ caption: 'Gambar 1. Pertumbuhan Indeks Penjualan Riil Perlengkapan Rumah Tangga Lainnya per Triwulan (% yoy)', source: 'Sumber: [[bi26]], diolah.', path: 'fig/fig2.png', w: 4.4, h: 1.86 });
p(`Berdasarkan Gambar 1 dapat diketahui bahwa penjualan riil kelompok ini turun pada 12 dari 15 triwulan sejak 2023. Penurunan tersebut sejalan dengan jumlah kelas menengah yang turun dari 57,33 juta orang pada 2019 menjadi 47,85 juta orang pada 2024 ([[rachman24]]). Kelas menengah merupakan pembeli utama perlengkapan rumah sehingga penurunan jumlah kelas menengah menekan penjualan peritel seperti AHI.`);
p(`Pada saat permintaan melemah, toko kecil berharga murah tetap tumbuh. Pertumbuhan tersebut terlihat pada MR.DIY yang menambah toko dari 961 pada akhir 2024 menjadi 1.416 pada September 2026 ([[diy25]]; [[diy26]]). Pendapatan MR.DIY selama sembilan bulan pertama 2026 mencapai Rp7,19 triliun, sedangkan penjualan AHI pada periode yang sama sebesar Rp6,86 triliun ([[diy26]]; [[ahi26p]]). Hal ini menunjukkan bahwa MR.DIY sudah melampaui AHI dari sisi pendapatan.`);

h2('1.3 Keputusan Mengakhiri Lisensi Ace Hardware');
p(`Lisensi Ace Hardware dipegang AHI sejak perjanjian lisensi ditandatangani pada 21 Mei 1996 ([[ace19]]). Perjanjian tersebut mewajibkan AHI membayar royalti dari pendapatan toko. Perjanjian tersebut diperpanjang pada 19 Januari 2010 sampai dengan 31 Desember 2024 ([[ahi24]]). Perpanjangan tersebut menambahkan dua kewajiban, yaitu membeli barang dalam jumlah minimum dengan dolar AS dan membuka minimal 2 toko baru setiap tahun ([[ahi24]]).`);
p(`AHI memutuskan untuk tidak memperpanjang lisensi yang berakhir pada 31 Desember 2024. Keputusan tersebut diumumkan pada 3 September 2024 ([[puspadini]]). Manajemen menyatakan bahwa keputusan diambil untuk menjawab tren pasar dan preferensi konsumen yang terus berubah ([[ahi24]]). Direktur AHI kemudian menyampaikan bahwa pemilik merek mengajukan sejumlah persyaratan baru untuk perpanjangan lisensi ([[safitri]]).`);
p(`Setelah keputusan AHI, pemilik merek Ace Hardware menghubungi PT Mitra Adiperkasa Tbk (MAP) untuk menjadi mitra baru di Indonesia ([[setiawanmap]]). MAP membuka toko Ace Hardware pertamanya di Sunter Mall dan AEON BSD pada Agustus 2026 ([[map26a]]). Hal ini berarti bahwa merek yang dilepas AHI sekarang menjadi pesaing AZKO. Menurut [[grant_n]], keputusan strategis memiliki tiga ciri, yaitu penting, melibatkan komitmen sumber daya yang besar dan sulit dibalik. Keputusan AHI memenuhi ketiga ciri tersebut sehingga layak dianalisis sebagai keputusan strategis.`);

h2('1.4 Kinerja Sebelum dan Sesudah Keputusan');
p(`Berikut adalah kinerja keuangan dan operasional AHI selama 2019–2025.`);
table({
  caption: 'Tabel 1. Kinerja Keuangan dan Operasional AHI 2019–2025',
  widths: [2549, 899, 899, 899, 899, 899, 899, 902], center: true, keepRows: 7,
  head: ['Ukuran', '2019', '2020', '2021', '2022', '2023', '2024', '2025'],
  rows: [
    ['Penjualan bersih (Rp miliar)', '8.142,7', '7.412,8', '6.543,4', '6.762,8', '7.611,9', '8.582,5', '8.638,7'],
    ['Margin kotor (%)', '47,7', '49,4', '49,1', '48,3', '48,6', '48,7', '47,6'],
    ['Margin laba usaha (%)', '16,0', '13,3', '14,1', '13,0', '13,1', '13,6', '10,1'],
    ['Laba bersih (Rp miliar)', '1.030,1', '733,2', '704,4', '664,3', '763,5', '892,0', '668,7'],
    ['Royalti Ace Hardware (Rp miliar)', '44,4', '41,2', '35,1', '36,9', '39,8', '45,4', '–'],
    ['Iklan dan promosi terhadap penjualan (%)', '0,81', '0,56', '0,59', '0,98', '1,21', '1,08', '1,72'],
    ['Jumlah toko Ace Hardware atau AZKO', '197', '208', '216', '228', '233', '245', '265'],
  ],
  source: 'Sumber: [[ace19]]; [[ace20]]; [[ace21]]; [[ace22]]; [[ace23]]; [[ahi24]]; [[ahi25]], diolah (Lampiran A).',
});
p(`Berdasarkan Tabel 1 dapat diketahui bahwa royalti yang dibayarkan AHI selama 2019–2024 berkisar Rp35,1 miliar sampai dengan Rp45,4 miliar per tahun, atau sekitar 0,5% dari penjualan bersih. Hal ini menunjukkan bahwa royalti merupakan beban yang kecil bagi AHI.`);
p(`Tabel 1 juga menunjukkan bahwa lisensi berakhir ketika kinerja AHI sedang tumbuh. Pada 2024 penjualan bersih mencapai Rp8,58 triliun dan pertumbuhan penjualan toko yang sama (*same store sales growth*, SSSG) sebesar 8,8% ([[ahi24]]). Pada 2025, yaitu tahun pertama AZKO, penjualan bersih hanya naik 0,7% dan SSSG turun menjadi −4,2% ([[ahi25]]). Laba bersih pada tahun tersebut turun 25% menjadi Rp668,7 miliar. Penurunan laba tersebut berkaitan dengan beban iklan dan promosi yang naik dari 1,08% menjadi 1,72% dari penjualan, atau bertambah sekitar Rp56 miliar.`);
p(`Kinerja AHI membaik pada 2026. Selama sembilan bulan pertama 2026 penjualan naik 8,3% menjadi Rp6,86 triliun dan laba bersih naik 25,7% menjadi Rp605 miliar ([[ahi26p]]). Namun, laba tersebut memuat keuntungan selisih kurs sebesar Rp151,6 miliar ([[ahi26fs]]). Keuntungan selisih kurs bukan hasil kegiatan operasi sehingga kenaikan laba tersebut belum sepenuhnya menunjukkan perbaikan kinerja toko.`);

// =============== II ===============
h1('II. STRATEGIC DIAGNOSIS');
h2('2.1 Strategic Problem');
p(`Masalah strategis AHI dirumuskan dengan kerangka ABC. Kerangka ABC terdiri atas posisi saat ini (A), posisi yang dituju (C) dan cara mencapai posisi tersebut (B). Kerangka ABC untuk masalah strategis AHI digambarkan pada Gambar 2.`);
fig(Object.assign({ caption: 'Gambar 2. Kerangka ABC Masalah Strategis AHI', source: 'Sumber: [[ahi24]]; [[ahi25]], diolah.' }, F('abc', 1.95)));
p(`Berdasarkan Gambar 2 dapat diketahui bahwa AHI saat ini mengelola 265 toko AZKO tanpa merek Ace Hardware yang dipakai selama 29 tahun. Posisi yang dituju AHI adalah menjadi "brand karya anak bangsa" yang memimpin pasar ([[ahi24]]). Posisi tersebut harus dicapai ketika permintaan melemah dan merek Ace Hardware menjadi pesaing. Oleh karena itu, masalah strategis AHI adalah membangun keunggulan bersaing dari aset milik sendiri untuk menggantikan keunggulan dari merek berlisensi.`);
p(`Masalah strategis tersebut dianalisis melalui diagnosis eksternal, diagnosis internal dan sintesis, sesuai urutan pada Gambar 2. Setiap analisis menyajikan temuan yang mendukung dan temuan yang melemahkan keputusan AHI.`);

h2('2.2 Analisis PESTEL');
p(`Analisis PESTEL digunakan untuk menilai faktor politik, ekonomi, sosial, teknologi, lingkungan dan legal yang memengaruhi industri ([[thompson]]). Hasil analisis PESTEL industri ritel perlengkapan rumah pada 2023–2026 digambarkan pada Gambar 3.`);
fig(Object.assign({ caption: 'Gambar 3. Analisis PESTEL Ritel Perlengkapan Rumah 2023–2026', source: 'Sumber: [[permendag31]]; [[kominfo24]]; [[kemenkeu24]]; [[kemenkeu25]]; [[kemenkeu26]]; [[bijisdor]]; [[rachman24]]; [[niam26]]; [[ahi24]]; [[ahi25]]; [[permenaker16]]; [[kepgubdki]], diolah.' }, F('pestel', 2.48)));
p(`Berdasarkan Gambar 3 dapat diketahui bahwa tiga dari enam faktor berdampak negatif terhadap industri, yaitu faktor ekonomi, sosial dan legal. Faktor ekonomi memiliki dampak paling besar. Konsumsi rumah tangga pada 2023–2025 tumbuh sebesar 4,82%, 4,94% dan 4,98%, lebih rendah daripada pertumbuhan PDB sebesar 5,05%, 5,03% dan 5,11% ([[kemenkeu24]]; [[kemenkeu25]]; [[kemenkeu26]]). Rupiah juga melemah dari Rp16.157 per dolar AS pada akhir 2024 menjadi Rp18.391 per dolar AS pada Desember 2026 ([[bijisdor]]). Pelemahan konsumsi menurunkan permintaan, sedangkan pelemahan rupiah menaikkan harga barang impor.`);
p(`Faktor yang berdampak positif hanya faktor politik. Pemerintah menetapkan harga minimum sebesar US$100 per unit untuk barang impor yang dijual langsung lintas negara dan memblokir aplikasi Temu ([[permendag31]]; [[kominfo24]]). Bagi keputusan AHI, kondisi makro tersebut memiliki dua sisi. Pelemahan permintaan membuat peluncuran merek baru menjadi lebih berat, sedangkan berakhirnya kewajiban membeli barang dengan dolar AS mengurangi dampak pelemahan rupiah terhadap AHI ([[ahi24]]).`);

h2('2.3 Analisis Five Forces');
p(`Analisis *five forces* digunakan untuk menilai lima kekuatan persaingan yang menentukan profitabilitas industri ([[thompson]]). Hasil analisis *five forces* industri ritel perlengkapan rumah digambarkan pada Gambar 4.`);
fig(Object.assign({ caption: 'Gambar 4. Analisis Five Forces Ritel Perlengkapan Rumah', source: 'Sumber: [[diy25]]; [[diy26]]; [[map26a]]; [[miniso]]; [[ahi24]]; [[ahi25]], diolah.' }, F('forces', 2.65)));
p(`Berdasarkan Gambar 4 dapat diketahui bahwa tiga kekuatan berada pada tingkat tinggi, yaitu persaingan antarpesaing, ancaman pendatang baru dan daya tawar pembeli. Persaingan antarpesaing tinggi karena MR.DIY menambah toko dari 961 menjadi 1.416 dalam 21 bulan ([[diy25]]; [[diy26]]). Ancaman pendatang baru tinggi karena Ace Hardware kembali melalui MAP dan MINISO terus menambah toko ([[map26a]]; [[miniso]]). Daya tawar pembeli tinggi karena pembeli dapat berpindah toko tanpa biaya.`);
p(`Keputusan AHI mengubah dua dari lima kekuatan tersebut. Daya tawar pemasok menjadi rendah karena kewajiban membeli produk dari pemilik merek berakhir bersama lisensi ([[ahi24]]). Sementara itu, ancaman pendatang baru menjadi tinggi karena merek Ace Hardware dapat dipakai oleh perusahaan lain. Hal ini menunjukkan bahwa keputusan AHI mengurangi ketergantungan pada pemasok, tetapi menambah pesaing.`);

h2('2.4 Analisis Industry Life Cycle');
p(`Analisis *industry life cycle* digunakan untuk menilai tahap perkembangan industri, yaitu perkenalan, pertumbuhan, kedewasaan dan penurunan ([[grant]]). Menurut [[grant_n]], industri ritel memperbarui siklusnya melalui format toko yang baru, seperti toko diskon, *category killer* dan ritel daring. Posisi format toko AZKO dan pesaingnya dalam siklus tersebut digambarkan pada Gambar 5.`);
fig(Object.assign({ caption: 'Gambar 5. Posisi Format Toko dalam Industry Life Cycle', source: 'Sumber: [[grant]]; [[bi26]]; [[diy26]], diolah.' }, F('ilc', 2.3)));
p(`Berdasarkan Gambar 5 dapat diketahui bahwa format toko besar di mal yang dipakai AZKO berada pada akhir tahap kedewasaan. Posisi tersebut ditunjukkan oleh penjualan riil yang turun dan konsumen yang beralih ke produk berharga satuan murah ([[bi26]]; [[niam26]]). Sementara itu, format toko kecil berharga murah seperti MR.DIY berada pada tahap pertumbuhan. Hal ini berarti bahwa pergantian nama dari Ace Hardware menjadi AZKO tidak mengubah tahap siklus format toko AZKO.`);
p(`Berakhirnya lisensi membuat AHI dapat menentukan sendiri format tokonya. AHI berencana membuka toko AZKO yang lebih kecil dengan luas 1.500–2.000 m² di kota lapis kedua dan ketiga ([[bri24]]; [[ahi25ar]]). Rencana tersebut mengikuti arah pertumbuhan industri, tetapi memiliki kelemahan. Menurut [[dekimpe23_n]], pembukaan toko berformat kecil dapat menambah penjualan jaringan, tetapi juga dapat mengurangi penjualan toko besar di sekitarnya.`);

h2('2.5 Analisis VRIN');
p(`Analisis VRIN digunakan untuk menilai apakah sumber daya perusahaan dapat menjadi keunggulan bersaing yang berkelanjutan. Menurut [[barney_n]], sumber daya tersebut harus bernilai (*valuable*), langka (*rare*), sulit ditiru (*inimitable*) dan sulit digantikan (*non-substitutable*). Pada kasus AHI, analisis VRIN dilengkapi dengan penilaian apakah sumber daya ikut berpindah ke AZKO, seperti digambarkan pada Gambar 6.`);
fig(Object.assign({ caption: 'Gambar 6. Analisis VRIN dan Perpindahan Sumber Daya ke AZKO', source: 'Sumber: [[ahi24]]; [[ahi25]]; [[diy26]]; [[map26a]]; [[setiawanmap]], diolah.' }, F('vrin', 2.35)));
p(`Berdasarkan Gambar 6 dapat diketahui bahwa merek Ace Hardware memenuhi keempat kriteria VRIN, tetapi tidak ikut berpindah ke AZKO. Merek tersebut tetap dimiliki oleh pemilik merek dan sekarang dipakai oleh MAP ([[map26a]]). Temuan tersebut melemahkan keputusan AHI karena sumber daya yang paling kuat berpindah ke pesaing.`);
p(`Sumber daya yang ikut berpindah ke AZKO adalah pengetahuan ritel lokal, jaringan toko, merek produk milik sendiri dan kanal daring. Pengetahuan ritel lokal memenuhi keempat kriteria karena MAP menyatakan masih memerlukan proses pembelajaran pada segmen ini ([[setiawanmap]]). Jaringan toko dan merek produk milik sendiri hanya memenuhi sebagian kriteria karena pesaing seperti MR.DIY dapat membangun jaringan yang lebih besar ([[diy26]]). Temuan tersebut mendukung keputusan AHI. Menurut [[beise22_n]], ekuitas merek dapat dipertahankan setelah pergantian nama apabila pelanggan melihat sumber daya perusahaan tetap berlanjut, seperti toko, produk dan tenaga penjual AZKO yang tetap sama ([[ahi24]]).`);

h2('2.6 Analisis Make or Buy');
p(`Analisis *make or buy* digunakan untuk menilai apakah suatu kegiatan lebih baik dikerjakan sendiri atau diserahkan kepada pihak lain ([[thompson]]). Pada kasus AHI, pilihan *buy* adalah memperpanjang lisensi merek Ace Hardware, sedangkan pilihan *make* adalah membangun merek AZKO. Pro dan kontra kedua pilihan tersebut digambarkan pada Gambar 7.`);
fig(Object.assign({ caption: 'Gambar 7. Pro dan Kontra Pilihan Make or Buy Merek Toko AHI', source: 'Sumber: [[ahi24]]; [[ahi25]]; [[safitri]], diolah.' }, F('mob', 2.3)));
p(`Berdasarkan Gambar 7 dapat diketahui bahwa pilihan *make* unggul pada kendali dan kepemilikan aset. Dengan merek sendiri, AHI tidak bergantung pada pemilik merek yang mengajukan sejumlah persyaratan baru untuk perpanjangan lisensi ([[safitri]]). Hal ini sejalan dengan [[watson24_n]] yang menyatakan bahwa hubungan waralaba mengandung ketegangan karena penerima waralaba membutuhkan otonomi, sedangkan pemilik merek membutuhkan standardisasi.`);
p(`Pilihan *make* juga didukung oleh kemampuan AHI yang sudah berbeda dibandingkan tahun 1996. Pada 1996 AHI belum memiliki pengetahuan ritel modern sehingga lisensi menjadi sarana (*vehicle*) yang tepat, seperti kasus waralaba McDonald's yang dibahas dalam perkuliahan. Pada 2024 AHI sudah memiliki armada logistik, tenaga penjual dan produk sendiri ([[ahi24]]). Hal ini sejalan dengan [[khoirunnisa_n]] yang menyatakan bahwa penyesuaian produk oleh penerima waralaba di Indonesia menghasilkan pengetahuan lokal yang bernilai bagi pemilik merek.`);
p(`Namun, pilihan *buy* unggul pada biaya dan risiko. Royalti yang dibayarkan hanya sekitar Rp45 miliar per tahun, sedangkan tambahan beban iklan pada tahun pertama AZKO sekitar Rp56 miliar, belum termasuk biaya penggantian papan nama yang tidak diungkapkan perusahaan ([[ahi24]]; [[ahi25]]). Pilihan *make* juga membuat merek Ace Hardware berpindah ke pesaing. Selain itu, [[nguyen22_n]] menemukan bahwa hanya sebagian kecil perusahaan yang berhasil melakukan pembaruan strategis sambil tetap menguntungkan.`);
p(`Pertimbangan tersebut menunjukkan bahwa pilihan *make* lebih kuat dari sisi kendali dan kemampuan, tetapi lebih lemah dari sisi biaya dan risiko.`);

h2('2.7 Analisis SWOT');
p(`Analisis SWOT digunakan untuk merangkum kekuatan, kelemahan, peluang dan ancaman yang ditemukan pada analisis sebelumnya. Menurut [[puyt23_n]], setiap butir SWOT harus didukung bukti dan diturunkan menjadi tindakan. Oleh karena itu, kekuatan dan kelemahan pada paper ini diambil dari analisis VRIN dan *make or buy*, sedangkan peluang dan ancaman diambil dari analisis PESTEL, *five forces* dan *industry life cycle*. Hasil analisis SWOT AZKO digambarkan pada Gambar 8.`);
fig(Object.assign({ caption: 'Gambar 8. Analisis SWOT AZKO', source: 'Sumber: Gambar 3 sampai Gambar 7; [[ahi26p]]; [[diy26]], diolah.' }, F('swot', 2.3)));
p(`Berdasarkan Gambar 8 dapat diketahui bahwa kekuatan AZKO berasal dari sumber daya yang ikut berpindah, yaitu jaringan toko, pengetahuan ritel lokal dan merek produk milik sendiri. Kelemahan AZKO berasal dari merek toko yang belum sekuat merek Ace Hardware dan format toko yang sudah melewati puncak siklusnya. Sementara itu, peluang terbesar berasal dari kebebasan menentukan format toko, sedangkan ancaman terbesar berasal dari kembalinya merek Ace Hardware dan ekspansi MR.DIY. Hal ini menunjukkan bahwa kekuatan dan peluang AZKO tidak lebih dominan dibandingkan kelemahan dan ancamannya.`);

// =============== III ===============
h1('III. HOLISTIC STRATEGIC RECOMMENDATION');
h2('3.1 Matriks TOWS');
p(`Matriks TOWS digunakan untuk menyusun alternatif strategi dengan memasangkan faktor internal dan faktor eksternal dari analisis SWOT ([[weihrich]]). Pasangan tersebut menghasilkan empat kelompok strategi, yaitu strategi SO, WO, ST dan WT. Hasil matriks TOWS AZKO digambarkan pada Gambar 9.`);
fig(Object.assign({ caption: 'Gambar 9. Matriks TOWS AZKO', source: 'Sumber: Gambar 8, diolah.' }, F('tows', 2.35)));
p(`Berdasarkan Gambar 9 dapat diketahui bahwa terdapat empat alternatif strategi bagi AZKO. Keempat alternatif tersebut tidak dapat dijalankan bersamaan dengan sumber daya penuh karena laba AHI dari kegiatan operasi belum pulih. Oleh karena itu, setiap alternatif perlu dinilai pro dan kontranya sebelum dipilih.`);

h2('3.2 Evaluasi Pro dan Kontra Alternatif Strategi');
p(`Berikut adalah pro dan kontra setiap alternatif strategi beserta keputusan yang direkomendasikan.`);
table({
  caption: 'Tabel 2. Pro dan Kontra Alternatif Strategi AZKO',
  widths: [1900, 2500, 2500, 1945], keepRows: 0,
  head: ['Alternatif strategi', 'Pro', 'Kontra', 'Rekomendasi'],
  rows: [
    ['SO: format toko yang lebih kecil di kota lapis kedua dan ketiga', 'Format toko kecil masih tumbuh dan AHI bebas menentukan format.', 'Penjualan toko besar dapat berkurang, MR.DIY sudah lebih dahulu hadir dan belanja modal bertambah.', 'Diuji terbatas pada 2028 dan diperluas apabila target tercapai.'],
    ['WO: membangun ekuitas merek AZKO dan memperluas pembelian dengan yuan', 'Menjawab kelemahan utama AZKO dan memperbaiki margin.', 'Beban iklan menekan laba jangka pendek dan hasilnya sulit diukur.', 'Prioritas pertama mulai 2027.'],
    ['ST: mempertahankan pelanggan di wilayah sekitar toko Ace Hardware', 'Toko Ace Hardware masih sedikit sehingga biaya bertahan terbatas.', 'Dapat memicu persaingan promosi dengan MAP.', 'Prioritas kedua tanpa potongan harga yang dalam.'],
    ['WT: menghindari perang harga dan menjaga disiplin biaya', 'Margin dan kas tetap terjaga.', 'Pembeli yang peka harga dapat berpindah ke MR.DIY dan penghematan dapat mengurangi iklan.', 'Dijalankan sebagai batas, kecuali pada anggaran iklan.'],
  ],
  source: 'Sumber: Gambar 9; [[dekimpe23]]; [[diy25]]; [[maesen23]]; [[map26b]], diolah.',
});
p(`Berdasarkan Tabel 2 dapat diketahui bahwa tidak ada alternatif strategi yang bebas dari kelemahan. Strategi WO menjadi prioritas pertama karena merek merupakan kelemahan utama AZKO pada analisis VRIN. Strategi ST menjadi prioritas kedua karena toko Ace Hardware di bawah MAP baru berjumlah 2 toko pada September 2026 ([[map26b]]). Menurut [[maesen23_n]], toko petahana dapat menekan kehilangan penjualan akibat pendatang baru dengan memperluas ragam produk dan promosi di dalam toko, bukan dengan potongan harga yang dalam.`);
p(`Strategi SO tidak direkomendasikan untuk dijalankan secara penuh pada 2027. Strategi tersebut memerlukan belanja modal ketika laba dari kegiatan operasi belum pulih dan berisiko mengurangi penjualan toko besar ([[dekimpe23]]). Rekomendasi ini berbeda dengan rencana manajemen yang menargetkan 40–45 toko AZKO baru dalam satu tahun ([[ahi26p]]). Ekspansi yang lebih lambat tersebut memiliki *trade-off*, yaitu pertumbuhan penjualan yang lebih rendah pada jangka pendek dan kesempatan bagi MR.DIY untuk lebih dahulu menguasai kota lapis kedua.`);

h2('3.3 Generic Strategy: Best-Cost Provider');
p(`Lima strategi generik digunakan untuk menentukan posisi bersaing yang dituju oleh strategi terpilih. Menurut [[thompson_n]], *best-cost provider* menawarkan produk dengan kualitas yang setara dengan pesaing unggulan pada harga yang lebih rendah. Posisi AZKO dan pesaingnya dalam lima strategi generik digambarkan pada Gambar 10.`);
fig(Object.assign({ caption: 'Gambar 10. Posisi AZKO dalam Lima Strategi Generik', source: 'Sumber: [[thompson]], diolah.' }, F('generic', 2.3)));
p(`Berdasarkan Gambar 10 dapat diketahui bahwa AZKO berada pada posisi *best-cost provider*. Posisi tersebut menguntungkan karena AZKO tidak bersaing langsung dengan harga MR.DIY. Menurut [[keller22_n]], merek privat berharga murah kurang efektif untuk menghadapi peritel diskon, sedangkan merek privat premium memberikan margin dan citra yang lebih baik. Selain itu, [[safeer22_n]] menemukan bahwa merek lokal di negara berkembang dapat membangun niat beli melalui persepsi kelokalannya.`);
p(`Namun, posisi *best-cost provider* juga memiliki risiko *stuck in the middle*. Risiko tersebut berarti AZKO dapat dinilai lebih mahal daripada MR.DIY dan kurang dikenal dibandingkan Ace Hardware. Risiko tersebut meningkat apabila harga AZKO terus naik, sedangkan kenaikan penjualan pada 2026 sebagian berasal dari kenaikan harga jual rata-rata ([[ahi26p]]).`);

h2('3.4 Strategy Diamond');
p(`*Strategy diamond* digunakan untuk merangkum strategi terpilih ke dalam lima elemen, yaitu *arenas*, *vehicles*, *differentiators*, *staging* dan *economic logic* ([[hambrick]]). Kelima elemen strategi AZKO untuk 2027–2029 digambarkan pada Gambar 11.`);
fig(Object.assign({ caption: 'Gambar 11. Strategy Diamond AZKO 2027–2029', source: 'Sumber: [[hambrick]]; Tabel 2, diolah.' }, F('diamond', 2.5)));
p(`Berdasarkan Gambar 11 dapat diketahui bahwa *economic logic* strategi AZKO adalah margin dari merek sendiri tanpa royalti. *Economic logic* tersebut dicapai secara bertahap, yaitu merek dan wilayah sekitar toko Ace Hardware pada 2027, uji format toko kecil pada 2028 dan perluasan format tersebut pada 2029. Tahapan tersebut dipilih agar beban membangun merek tidak bersamaan dengan belanja modal untuk format baru.`);

// =============== IV ===============
h1('IV. STRATEGIC IMPLEMENTATION');
h2('4.1 Pelaksanaan Keputusan 2024–2026');
p(`Keputusan AHI dilaksanakan dalam tiga tahap selama 2024–2026 sebagai berikut, dengan kronologi lengkap pada Lampiran B.`);
ol([
  `**Persiapan (2024).** AHI mengganti nama perseroan, mengumumkan keputusan pada 3 September 2024, membentuk tim kerja khusus dan mengalihkan mata uang pembelian impor ke yuan ([[ahi24]]; [[puspadini]]).`,
  `**Peluncuran (2025).** AZKO diluncurkan pada 1 Januari 2025 dan toko percontohan dibuka pada 9 Januari 2025, sedangkan konsep toko baru diterapkan secara bertahap ([[ahi24]]; [[ahi25ar]]).`,
  `**Penyesuaian (2026).** AHI menaikkan harga jual rata-rata dan menetapkan target 40–45 toko AZKO baru ([[ahi26p]]).`,
]);
p(`Pelaksanaan tersebut memiliki kelebihan pada sisi operasional. Toko, produk dan tenaga penjual AZKO tetap sama seperti sebelum pergantian nama ([[ahi24]]). Menurut [[kusuma_n]], keakraban konsumen dengan perusahaan memengaruhi penilaian legitimasi terhadap pemain baru. Hal ini sejalan dengan [[ramos24_n]] yang menyatakan bahwa tantangan terbesar pergantian merek di negara berkembang adalah penerimaan pelanggan.`);
p(`Pelaksanaan tersebut juga memiliki dua kelemahan. Kelemahan pertama adalah belanja iklan yang rendah pada masa peluncuran merek. Belanja iklan 2025 sebesar 1,72% dari penjualan, lebih rendah daripada panduan perusahaan sebesar 2–2,5%, dan batasnya diturunkan menjadi maksimal 1,5% pada 2026 ([[ahi25]]; [[ahi26p]]). Kelemahan kedua adalah alasan keputusan yang terlambat dikomunikasikan. Alasan mengenai persyaratan baru dari pemilik merek baru disampaikan kepada publik pada Oktober 2026 ([[safitri]]).`);

h2('4.2 Rencana Perbaikan 2027–2029');
p(`Kelemahan pelaksanaan dan hasil evaluasi alternatif strategi dijawab dengan lima program perbaikan untuk 2027–2029. Setiap program dilengkapi dengan KPI, waktu, penanggung jawab dan mitigasi risiko, seperti disajikan pada Tabel 3.`);
table({
  caption: 'Tabel 3. Rencana Perbaikan Implementasi 2027–2029',
  widths: [1850, 2650, 1000, 1545, 1800], keepRows: 0,
  head: ['Program', 'KPI dan target', 'Waktu', 'Penanggung jawab dan sumber daya', 'Risiko dan mitigasi'],
  rows: [
    ['1. Membangun ekuitas merek AZKO', 'Preferensi merek AZKO di atas Ace Hardware pada survei kuartalan', '2027', 'Direktur pemasaran; iklan minimal 1,5% dari penjualan', 'Laba tertekan; iklan dipusatkan pada wilayah prioritas'],
    ['2. Mempertahankan wilayah sekitar toko Ace Hardware', 'SSSG toko di sekitar toko Ace Hardware maksimal 1 poin di bawah rata-rata', '2027', 'Direktur operasional; program loyalitas', 'Persaingan promosi; promosi dibatasi pada produk pembanding'],
    ['3. Menguji format toko yang lebih kecil', 'Toko seluas 1.500–2.000 m² dengan balik modal maksimal 3 tahun', 'Uji 2028; perluasan 2029', 'Tim ekspansi yang terpisah', 'Penjualan toko besar berkurang; perluasan dihentikan bila target tidak tercapai'],
    ['4. Melindungi margin dari pelemahan rupiah', 'Margin kotor minimal 47,5% dengan lindung nilai untuk 6–9 bulan impor', '2027', 'Direktur keuangan dan pengadaan', 'Biaya lindung nilai; jumlah pemasok ditambah'],
    ['5. Menjaga disiplin biaya', 'Beban usaha maksimal 39% dari penjualan; laba tanpa selisih kurs dilaporkan', '2027–2028', 'Direktur keuangan', 'Layanan menurun; jadwal kerja disesuaikan dengan jam ramai'],
  ],
  source: 'Sumber: rancangan berdasarkan Tabel 2; target mengacu pada Tabel 1 dan Tabel 4.',
});
p(`Berdasarkan Tabel 3 dapat diketahui bahwa program 1 dan program 2 dijalankan lebih dahulu karena keduanya menjawab kelemahan merek. Program 3 dijalankan sebagai uji coba oleh tim yang terpisah dari operasi toko. Menurut [[paredes23_n]], peritel petahana memerlukan pemisahan struktural agar proyek inovasi tidak terdesak oleh kegiatan operasi harian. Kelima program tersebut dapat dibiayai dari kas AHI sebesar Rp2,31 triliun ([[ahi26p]]).`);

// =============== V ===============
h1('V. STRATEGIC IMPACT EVALUATION');
h2('5.1 Impact Report bagi Perusahaan');
p(`Dampak keputusan bagi perusahaan diukur dengan ukuran keuangan yang mencatat hasil yang sudah terjadi (*lagging*) dan ukuran strategis yang menunjukkan kinerja yang akan datang (*leading*) ([[kaplan]]). Kedua ukuran tersebut disajikan pada Tabel 4 dengan MR.DIY dan indeks penjualan riil sebagai pembanding.`);
table({
  caption: 'Tabel 4. Metrik Dampak Keputusan terhadap Perusahaan',
  widths: [1300, 2745, 1300, 1150, 1350, 1000], keepRows: 0, centerCols: [2, 3, 4, 5],
  head: ['Jenis ukuran', 'Ukuran', '2024 (Ace Hardware)', '2025 (AZKO)', '2026 (9 bulan)', 'Arah'],
  rows: [
    ['Keuangan', 'Pertumbuhan penjualan', '12,6%', '0,7%', '8,3%', 'Pulih'],
    ['Keuangan', 'Laba bersih (Rp miliar)', '892,0', '668,7', '605', 'Naik'],
    ['Strategis', 'SSSG AZKO', '8,8%', '−4,2%', '2,4%', 'Pulih'],
    ['Pembanding', 'SSSG MR.DIY', '5,1%', '−7,6%', '−0,2%', 'Melemah'],
    ['Pembanding', 'Indeks penjualan riil kategori', '−3,4%', '−4,0%', '−1,8%', 'Menurun'],
    ['Strategis', 'Toko AZKO baru', '20', '27', '19', 'Naik'],
  ],
  source: 'Sumber: [[ahi24]]; [[ahi25]]; [[ahi26p]]; [[diy26]]; [[bi26]], diolah.',
});
p(`Berdasarkan Tabel 4 dapat diketahui bahwa SSSG AZKO turun 13,0 poin pada 2025, yaitu dari 8,8% menjadi −4,2%. SSSG MR.DIY yang tidak berganti merek turun 12,7 poin pada periode yang sama. Hal ini menunjukkan bahwa penurunan penjualan AZKO sebagian besar berasal dari kondisi industri.`);
p(`Dampak yang berasal dari pergantian merek terlihat pada laba dan harga saham. Margin laba usaha turun dari 13,6% menjadi 10,1% karena beban iklan naik ketika penjualan melemah ([[ahi25]]). Harga saham ACES turun 48,1% selama 2025, yaitu dari Rp790 menjadi Rp410 ([[ahi25ar]]). Penurunan tersebut berbeda dengan hasil penelitian [[kaul22_n]] yang menemukan reaksi harga saham yang positif setelah pengumuman nama dan logo baru pada bank di India. Hal ini menunjukkan bahwa pergantian merek AHI belum dinilai positif oleh investor.`);

h2('5.2 Impact Report bagi Pemangku Kepentingan dan Masyarakat');
p(`Dampak keputusan juga dialami oleh konsumen, karyawan, pemegang saham dan masyarakat. Bagi konsumen, toko dan layanan tetap tersedia, tetapi harga jual rata-rata naik pada 2026 ketika daya beli melemah ([[ahi26p]]; [[niam26]]). Bagi karyawan, penghematan biaya melalui pembekuan rekrutmen menurunkan jumlah karyawan dari 14.597 orang menjadi 14.058 orang ([[ahi25]]). Bagi pemegang saham, dividen atas laba 2025 tetap dibagikan sebesar Rp548,02 miliar atau sekitar 82% dari laba bersih ([[ahi26fs]]).`);
p(`Bagi masyarakat, keputusan AHI menambah pilihan merek karena Ace Hardware kembali melalui MAP ([[map26a]]). Sementara itu, narasi "brand karya anak bangsa" perlu disampaikan secara akurat karena sebagian besar produk AHI diimpor dari China ([[ahi24]]).`);

h2('5.3 Winning Strategy Test dan Evaluasi Kritis');
p(`Keputusan AHI dievaluasi dengan tiga *winning strategy tests*, yaitu uji kesesuaian, uji keunggulan bersaing dan uji kinerja ([[thompson]]). Uji kesesuaian terpenuhi sebagian karena keputusan sesuai dengan kemampuan internal AHI, tetapi dijalankan ketika permintaan melemah. Uji keunggulan bersaing belum terpenuhi karena merek AZKO belum memenuhi kriteria sulit ditiru pada analisis VRIN. Uji kinerja juga belum terpenuhi karena laba sembilan bulan pertama 2026 tanpa keuntungan selisih kurs sekitar Rp487 miliar hampir sama dengan laba periode yang sama pada 2025 sebesar Rp481 miliar ([[ahi26fs]], diolah).`);
p(`Hasil ketiga uji tersebut menunjukkan bahwa keputusan AHI belum dapat dinyatakan berhasil. Terdapat dua hal yang melemahkan keputusan tersebut. Royalti sebesar 0,5% dari penjualan merupakan biaya yang rendah untuk merek yang sudah dikenal selama 29 tahun, dan berpindahnya merek tersebut ke perusahaan lain dapat diperkirakan sejak awal. Namun, terdapat dua hal yang mendukung keputusan tersebut. Persyaratan baru dari pemilik merek berada di luar kendali AHI, dan penurunan penjualan 2025 juga dialami oleh pesaing yang tidak berganti merek.`);
p(`Kelemahan AHI lebih banyak terdapat pada pelaksanaan dibandingkan pada arah keputusan. Kelemahan tersebut adalah peluncuran yang bertepatan dengan pelemahan permintaan, belanja iklan yang rendah dan komunikasi yang terlambat. Pelaksanaan tersebut berbeda dengan kasus Aqua yang dibahas dalam perkuliahan, yaitu Aqua tetap menjaga posisi harga premiumnya pada masa pandemi dan tidak mengurangi investasi merek. Oleh karena itu, AHI perlu menjaga investasi merek AZKO meskipun laba jangka pendek tertekan.`);

h2('5.4 Peta Risiko dan Horizon Waktu');
p(`Strategi yang direkomendasikan memiliki lima risiko utama. Kelima risiko tersebut dipetakan berdasarkan kemungkinan terjadi dan besarnya dampak, seperti digambarkan pada Gambar 12.`);
fig(Object.assign({ caption: 'Gambar 12. Peta Risiko Strategi AZKO', source: 'Sumber: Tabel 2 dan Tabel 3, diolah.' }, F('risk', 2.4)));
p(`Berdasarkan Gambar 12 dapat diketahui bahwa pelemahan rupiah dan pelemahan daya beli merupakan risiko dengan dampak paling tinggi. Kedua risiko tersebut menekan margin karena sebagian besar produk AHI diimpor ([[ahi24]]; [[bijisdor]]). Risiko yang berasal dari rekomendasi paper ini adalah investasi merek yang tidak menaikkan preferensi pelanggan sehingga survei merek setiap kuartal diperlukan sebagai dasar untuk melanjutkan atau mengalihkan anggaran.`);
p(`Berdasarkan seluruh analisis, keputusan AHI mengakhiri lisensi Ace Hardware memiliki dasar yang kuat dari sisi kendali dan kemampuan, tetapi belum terbukti dari sisi keunggulan bersaing dan kinerja. Keberhasilan keputusan tersebut baru dapat dinilai setelah 2028 karena perubahan identitas perusahaan memerlukan waktu 2–5 tahun ([[thompson]]). Oleh karena itu, manajemen AHI disarankan untuk mendahulukan pembangunan merek AZKO, mempertahankan pelanggan di wilayah sekitar toko Ace Hardware dan menguji format toko kecil secara terbatas sebelum memperluas jaringan toko.`);

const APP = [];
const ah = t => APP.push({ t: 'h2', text: t });
const ap = t => APP.push({ t: 'p', text: t });
const at = o => APP.push(Object.assign({ t: 'table' }, o));
ah('Lampiran A. Catatan Data');
ap(`Angka keuangan diambil dari laporan tahunan yang memuat laporan keuangan auditan. Berkas laporan keuangan di situs hubungan investor bertanda "Draft" pada catatan kaki, tetapi angkanya sama dengan laporan tahunan. Laba bersih 2021 disajikan kembali menjadi Rp690,8 miliar dan laba bersih 2023 menjadi Rp770,4 miliar pada laporan tahun berikutnya. Tabel 1 memakai angka asli agar konsisten dengan dokumen tahun bersangkutan.`);
ap(`Margin laba usaha dihitung dari laba usaha dibagi penjualan bersih. Data 2025 diambil dari presentasi hasil tahunan auditan ([[ahi25]]). Royalti 2025 bernilai nihil karena lisensi berakhir pada 31 Desember 2024. Indeks penjualan riil Bank Indonesia bersifat riil dan mencakup sekitar 700 pengecer di 10 kota, sedangkan SSSG bersifat nominal. Oleh karena itu, Tabel 4 digunakan untuk membandingkan arah, bukan besaran yang persis sama.`);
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
    ['2025', 'MAP mulai masuk ke bisnis Ace Hardware ([[map26b]]).'],
    ['Agustus 2026', 'Toko Ace Hardware pertama di bawah MAP dibuka di Sunter Mall dan AEON BSD ([[map26a]]).'],
    ['Oktober 2026', 'Direktur AHI menyampaikan alasan mengenai royalti dan persyaratan baru dari pemilik merek ([[safitri]]).'],
  ],
  source: 'Sumber: sumber yang disebut dalam tabel.',
});

module.exports = { META, EXEC, KEYWORDS, B, APP };
