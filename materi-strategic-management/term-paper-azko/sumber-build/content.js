// Isi paper AZKO v9. Markup: *miring*, **tebal**, ***tebal miring***, [[kunci]] = "Penulis, tahun", [[kunci_n]] = "Penulis (tahun)".
const B = [];
const h1 = t => B.push({ t: 'h1', text: t });
const h2 = t => B.push({ t: 'h2', text: t });
const p = t => B.push({ t: 'p', text: t });
const ph = p;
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
  `PT Aspirasi Hidup Indonesia Tbk (AHI) mengakhiri lisensi Ace Hardware pada 31 Desember 2024 dan mengganti nama 245 tokonya menjadi AZKO mulai 1 Januari 2025 ([[ahi24]]). Keputusan tersebut tidak didorong oleh penghematan biaya karena royalti yang dibayarkan hanya sebesar 0,5% dari penjualan. Alasan utamanya adalah kendali, yaitu AHI tidak ingin terus bergantung pada pemilik merek yang dapat mengubah syarat kerja sama secara sepihak. Kendali tersebut layak diambil karena selama 29 tahun AHI sudah membangun pengetahuan ritel, jaringan toko dan merek produk sendiri.`,
  `Namun, kendali tersebut dibayar dengan hilangnya merek yang paling dikenal pelanggan. Merek Ace kemudian kembali ke Indonesia melalui PT Mitra Adiperkasa Tbk (MAP) pada Agustus 2026 sehingga AHI harus bersaing dengan merek lamanya sendiri. Pada tahun pertama AZKO, penjualan toko yang sama turun sebesar 4,2% dan laba bersih turun 25%. Penurunan penjualan tersebut sebagian besar berasal dari industri karena MR.DIY yang tidak berganti merek juga turun dengan besaran yang hampir sama. Artinya, kelemahan AHI terletak pada eksekusi, yaitu anggaran iklan yang dipangkas ketika merek baru belum kuat.`,
  `Berdasarkan temuan tersebut, paper ini merekomendasikan AZKO diposisikan sebagai *best-cost provider* dengan format toko yang lebih kecil dan pertahanan aktif di wilayah Ace. Rekomendasi tersebut dijalankan melalui lima program perbaikan pada 2027–2029, yaitu membangun ekuitas merek, mempertahankan wilayah Ace, membuka format kecil, melindungi margin dari kurs dan menjaga disiplin biaya. Keberhasilan keputusan ini baru dapat dinilai setelah 2028 karena merek baru membutuhkan waktu untuk terbentuk.`,
];
const KEYWORDS = 'AZKO, Ace Hardware, lisensi merek, *make or buy*, VRIN, matriks TOWS, *impact report*.';

// =============== I ===============
h1('I. COMPANY AND INDUSTRY CONTEXT');
h2('1.1 Profil Perusahaan');
p(`PT Aspirasi Hidup Indonesia Tbk (AHI) dengan kode saham ACES adalah peritel perlengkapan rumah dan gaya hidup milik Kawan Lama Group. AHI membuka toko pertamanya di Karawaci pada 1996 dengan nama Ace Hardware berdasarkan lisensi dari Ace Hardware Corporation di Amerika Serikat ([[ace19]]; [[ahi24]]). Pada akhir 2025 AHI mengelola 265 toko AZKO dan 78 toko Toys Kingdom di lebih dari 90 kota ([[ahi25]]). Toko AZKO tersebut menyumbang hampir seluruh penjualan, yaitu kategori perbaikan rumah sebesar 56% dan gaya hidup sebesar 40% ([[ahi25]]).`);
p(`Penjualan AHI juga ditopang oleh 52 merek produk milik sendiri, seperti Krisbow, KRIS dan STORA ([[ahi24]]). Merek produk tersebut sudah dimiliki AHI sebelum lisensi berakhir sehingga tidak ikut hilang bersama nama Ace. Hal ini berarti bahwa keputusan mengganti nama toko hanya mengubah merek toko, sedangkan produk dan cara kerja AHI tetap sama.`);

h2('1.2 Kondisi Industri Ritel Perlengkapan Rumah');
p(`Keputusan AHI diambil ketika permintaan pada kategori perlengkapan rumah sedang melemah. Indeks penjualan riil Bank Indonesia untuk kelompok perlengkapan rumah tangga lainnya turun pada 12 dari 15 triwulan sejak 2023, seperti terlihat pada Gambar 1 ([[bi26]]). Pelemahan tersebut sejalan dengan menyusutnya kelas menengah yang menjadi pasar utama AHI, yaitu dari 57,33 juta orang pada 2019 menjadi 47,85 juta orang pada 2024 ([[rachman24]]).`);
fig(Object.assign({ caption: 'Gambar 1. Pertumbuhan Indeks Penjualan Riil Perlengkapan Rumah Tangga Lainnya per Triwulan (% yoy)', source: 'Sumber: [[bi26]], diolah.' }, { path: 'fig/fig2.png', w: 4.7, h: 1.99 }));
p(`Di tengah pasar yang menyusut, format toko kecil berharga murah justru tumbuh. MR.DIY menambah toko dari 961 pada akhir 2024 menjadi 1.416 pada September 2026 ([[diy25]]; [[diy26]]). Pertumbuhan toko tersebut membuat pendapatan MR.DIY selama sembilan bulan 2026 mencapai Rp7,19 triliun, lebih besar daripada penjualan AHI sebesar Rp6,86 triliun pada periode yang sama ([[diy26]]; [[ahi26p]]). Persaingan tersebut bertambah ketika merek Ace kembali ke Indonesia melalui PT Mitra Adiperkasa Tbk (MAP) dengan toko pertama di Sunter Mall dan AEON BSD pada Agustus 2026 ([[map26a]]).`);

h2('1.3 Keputusan Mengakhiri Lisensi Ace Hardware');
p(`Kembalinya Ace melalui MAP merupakan akibat dari keputusan AHI sendiri. AHI memutuskan untuk tidak memperpanjang lisensi Ace Hardware yang berakhir pada 31 Desember 2024, dan keputusan tersebut diumumkan pada 3 September 2024 ([[puspadini]]). Manajemen menyatakan bahwa keputusan tersebut diambil untuk menjawab tren pasar dan preferensi konsumen yang terus berubah, dan keputusan tersebut diambil ketika kinerja AHI sedang tumbuh ([[ahi24]]). Pernyataan tersebut diperkuat oleh MAP yang menyebut bahwa pemilik merek Ace baru menghubungi MAP setelah Kawan Lama Group memutuskan tidak melanjutkan kerja sama ([[setiawanmap]]).`);
p(`Kerja sama yang diakhiri tersebut sudah berjalan sejak 21 Mei 1996 dengan kewajiban membayar royalti dari pendapatan toko ([[ace19]]). Perpanjangan pada 19 Januari 2010 menambahkan kewajiban membeli barang minimum dalam dolar AS dan membuka minimal 2 toko baru setiap tahun ([[ahi24]]). Royalti yang dibayarkan selama 2019–2024 sebesar Rp242,8 miliar, atau sekitar 0,5% dari penjualan setiap tahun, seperti terlihat pada Tabel 1. Hal ini menunjukkan bahwa penghematan royalti terlalu kecil untuk menjadi alasan utama keputusan. Keputusan tersebut tetap termasuk keputusan strategis karena memenuhi tiga ciri menurut [[grant_n]], yaitu penting, menuntut komitmen sumber daya yang besar dan sulit dibalik.`);

h2('1.4 Kinerja Sebelum dan Sesudah Keputusan');
p(`Berikut adalah kinerja keuangan dan operasional AHI sebelum dan sesudah keputusan.`);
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
p(`Berdasarkan Tabel 1 dapat diketahui bahwa lisensi dilepas ketika kinerja AHI berada di puncak pemulihan setelah pandemi. Pada 2024 penjualan mencapai Rp8,58 triliun dengan pertumbuhan penjualan toko yang sama (*same store sales growth*, SSSG) sebesar 8,8% ([[ahi24]]). Kinerja tersebut melemah pada tahun pertama AZKO, yaitu penjualan hanya naik 0,7%, SSSG turun menjadi −4,2% dan laba bersih turun 25% ([[ahi25]]). Sementara itu, belanja iklan naik dari 1,08% menjadi 1,72% dari penjualan, yang berarti tambahan iklan sekitar Rp56 miliar lebih besar daripada royalti yang dihemat.`);
p(`Kinerja AHI mulai pulih pada 2026. Selama sembilan bulan pertama 2026 penjualan naik 8,3% menjadi Rp6,86 triliun dan laba bersih naik 25,7% menjadi Rp605 miliar ([[ahi26p]]). Namun, pemulihan laba tersebut belum sepenuhnya berasal dari operasi karena laba sembilan bulan 2026 terbantu keuntungan selisih kurs sebesar Rp151,6 miliar ([[ahi26fs]]). Artinya, pemulihan kinerja AZKO masih perlu diuji melalui diagnosis strategis pada Bab II.`);

// =============== II ===============
h1('II. STRATEGIC DIAGNOSIS');
h2('2.1 Strategic Problem');
p(`Diagnosis strategis dimulai dari perumusan masalah dengan kerangka ABC, yaitu posisi saat ini (A), posisi yang dituju (C) dan cara mencapainya (B). Kerangka tersebut digambarkan pada Gambar 2.`);
fig(Object.assign({ caption: 'Gambar 2. Kerangka ABC Masalah Strategis AHI', source: 'Sumber: [[ahi24]]; [[ahi25]], diolah.' }, F('abc', 1.8)));
p(`Berdasarkan Gambar 2 dapat diketahui bahwa AHI saat ini memiliki 265 toko AZKO, tetapi kehilangan merek yang dibangun selama 29 tahun dan harus bersaing dengan merek tersebut. Posisi yang dituju AHI adalah menjadi "brand karya anak bangsa" yang memimpin pasar ([[ahi24]]). Oleh karena itu, masalah strategis AHI adalah memindahkan sumber keunggulan dari merek pinjaman ke aset milik sendiri di pasar yang sedang menyusut. Masalah tersebut dijawab secara berurutan, mulai dari diagnosis eksternal, diagnosis internal, hingga sintesis dalam analisis SWOT dan matriks TOWS.`);

h2('2.2 Analisis PESTEL');
p(`Diagnosis eksternal diawali dengan analisis PESTEL karena lingkungan makro memengaruhi perusahaan melalui industrinya. Hasil analisis PESTEL ritel perlengkapan rumah pada 2023–2026 digambarkan pada Gambar 3.`);
fig(Object.assign({ caption: 'Gambar 3. Analisis PESTEL Ritel Perlengkapan Rumah 2023–2026', source: 'Sumber: [[permendag31]]; [[kominfo24]]; [[kemenkeu24]]; [[kemenkeu25]]; [[kemenkeu26]]; [[bijisdor]]; [[rachman24]]; [[niam26]]; [[ahi24]]; [[ahi25]]; [[permenaker16]]; [[kepgubdki]], diolah.' }, F('pestel', 2.62)));
p(`Berdasarkan Gambar 3 dapat diketahui bahwa lima dari enam faktor menekan industri. Faktor ekonomi memiliki dampak paling besar karena konsumsi rumah tangga tumbuh lebih lambat daripada PDB pada 2023–2025, yaitu sebesar 4,82%, 4,94% dan 4,98% dibandingkan PDB sebesar 5,05%, 5,03% dan 5,11% ([[kemenkeu24]]; [[kemenkeu25]]; [[kemenkeu26]]). Pada saat yang sama, rupiah melemah dari Rp16.157 menjadi Rp18.391 per dolar AS sejak akhir 2024 ([[bijisdor]]). Kedua kondisi tersebut menekan permintaan dan menaikkan harga barang impor pada saat yang sama. Hal ini berarti bahwa peritel berbasis impor dengan harga menengah-atas seperti AZKO tertekan dari sisi penjualan dan margin sekaligus.`);
p(`Satu-satunya faktor yang menguntungkan adalah kebijakan batas minimum US$100 untuk impor langsung lintas negara dan pemblokiran aplikasi Temu yang melindungi toko fisik dari barang impor murah ([[permendag31]]; [[kominfo24]]). Namun, perlindungan tersebut juga dinikmati pesaing sehingga tidak menjadi keunggulan khusus bagi AZKO.`);

h2('2.3 Analisis Five Forces');
p(`Tekanan makro tersebut diteruskan ke industri melalui lima kekuatan persaingan. Analisis *five forces* digunakan untuk menilai kekuatan persaingan yang menentukan profitabilitas industri ([[thompson]]). Hasil analisis *five forces* ritel perlengkapan rumah digambarkan pada Gambar 4.`);
fig(Object.assign({ caption: 'Gambar 4. Analisis Five Forces Ritel Perlengkapan Rumah dan Gaya Hidup', source: 'Sumber: [[diy25]]; [[diy26]]; [[map26a]]; [[miniso]]; [[ahi24]]; [[ahi25]], diolah.' }, F('forces', 2.95)));
p(`Berdasarkan Gambar 4 dapat diketahui bahwa tiga kekuatan berada pada tingkat tinggi, yaitu persaingan antarpesaing, ancaman pendatang baru dan daya tawar pembeli. Persaingan meningkat karena MR.DIY tumbuh dari 961 menjadi 1.416 toko dalam 21 bulan ([[diy25]]; [[diy26]]). Ancaman pendatang baru juga meningkat karena Ace kembali melalui MAP, sementara MINISO terus menambah toko ([[map26a]]; [[miniso]]). Kedua kekuatan tersebut membuat pembeli mudah berpindah karena biaya beralih ke toko lain hampir tidak ada.`);
p(`Keputusan AHI mengubah dua kekuatan dengan arah yang berlawanan. Daya tawar pemasok turun karena kewajiban membeli produk Ace dalam dolar AS berakhir bersama lisensi ([[ahi24]]). Namun, keputusan yang sama membuka jalan masuk bagi MAP dan melepaskan ikatan pelanggan pada nama Ace. Artinya, AHI menukar ketergantungan pada pemberi lisensi dengan persaingan yang lebih ketat.`);

h2('2.4 Analisis Industry Life Cycle');
p(`Persaingan yang ketat tersebut berkaitan dengan tahap siklus hidup industri. Menurut [[grant_n]], industri ritel terus memperbarui diri melalui format baru, mulai dari toko berantai, toko diskon, *category killer* hingga ritel daring. Posisi format AZKO dan pesaingnya dalam siklus tersebut digambarkan pada Gambar 5.`);
fig(Object.assign({ caption: 'Gambar 5. Posisi Format Toko dalam Industry Life Cycle', source: 'Sumber: [[grant]]; [[bi26]]; [[diy26]], diolah.' }, F('ilc', 2.3)));
p(`Berdasarkan Gambar 5 dapat diketahui bahwa format toko besar di mal yang dibawa Ace Hardware sudah melewati puncak kedewasaan karena permintaan riil turun dan konsumen beralih ke produk berharga satuan murah ([[bi26]]; [[niam26]]). Sementara itu, format toko kecil berharga murah seperti MR.DIY masih berada pada tahap pertumbuhan. Hal ini berarti bahwa mengganti nama saja tidak mengubah tahap siklus yang dihadapi AZKO.`);
p(`Oleh karena itu, nilai terbesar dari berakhirnya lisensi bukan royalti yang dihemat, melainkan kebebasan mengubah format. Kebebasan tersebut mulai dimanfaatkan melalui rencana format AZKO yang lebih kecil, yaitu 1.500–2.000 m², untuk kota lapis kedua dan ketiga ([[bri24]]; [[ahi25ar]]). Namun, format kecil perlu diuji terlebih dahulu karena toko format kecil dapat menambah penjualan jaringan sekaligus memakan penjualan toko besar di sekitarnya ([[dekimpe23]]).`);

h2('2.5 Analisis VRIN');
p(`Setelah kondisi eksternal, diagnosis beralih ke kemampuan internal AHI. Analisis VRIN menguji apakah sumber daya bernilai (*valuable*), langka (*rare*), sulit ditiru (*inimitable*) dan sulit digantikan (*non-substitutable*) ([[barney]]). Pada kasus ini, uji VRIN dilengkapi dengan pertanyaan apakah sumber daya tersebut ikut berpindah ke AZKO, seperti digambarkan pada Gambar 6.`);
fig(Object.assign({ caption: 'Gambar 6. Analisis VRIN dan Perpindahan Sumber Daya ke AZKO', source: 'Sumber: [[ahi24]]; [[ahi25]]; [[diy26]]; [[map26b]]; [[setiawanmap]], diolah.' }, F('vrin', 2.72)));
p(`Berdasarkan Gambar 6 dapat diketahui bahwa merek Ace merupakan sumber daya terkuat sekaligus satu-satunya sumber daya yang tidak ikut berpindah. Merek tersebut lolos keempat kriteria VRIN, tetapi tetap milik Ace Hardware Corporation dan kini dipakai oleh MAP ([[map26a]]). Artinya, merek berlisensi bernilai tinggi, tetapi tidak dapat menjadi keunggulan berkelanjutan bagi pemegang lisensinya.`);
p(`Sementara itu, sumber daya yang ikut berpindah ke AZKO masih bernilai, tetapi hanya pengetahuan ritel lokal yang lolos keempat kriteria. Pengetahuan tersebut sulit ditiru karena MAP sendiri menyebut segmen ini masih memerlukan proses pembelajaran ([[setiawanmap]]). Jaringan toko juga tetap bernilai karena toko fisik dapat dipindahgunakan ke merek lain milik perusahaan yang sama ([[sohl21]]), tetapi jaringan tersebut masih dapat ditiru oleh MR.DIY yang memiliki 1.416 toko ([[diy26]]). Hal ini menunjukkan bahwa sebagian ekuitas merek Ace dapat dipertahankan apabila pelanggan melihat toko, produk dan layanan AZKO tetap sama ([[beise22]]).`);

h2('2.6 Analisis Make or Buy');
p(`Hasil analisis VRIN menunjukkan bahwa merek merupakan sumber daya yang menentukan, tetapi merek tersebut bukan milik AHI. Oleh karena itu, keputusan AHI dapat dibaca sebagai keputusan *make or buy* atas merek, yaitu menyewa merek milik pihak lain (*buy*) atau membangun merek sendiri (*make*). Kedua pilihan tersebut diuji dengan tiga pertanyaan yang digambarkan pada Gambar 7.`);
fig(Object.assign({ caption: 'Gambar 7. Pohon Keputusan Make or Buy Merek Ritel AHI', source: 'Sumber: [[thompson]]; [[ahi24]]; [[safitri]], diolah.' }, F('mob', 2.95)));
p(`Berdasarkan Gambar 7 dapat diketahui bahwa jawaban AHI berubah pada pertanyaan kedua. Pada 1996 AHI belum memiliki pengetahuan ritel modern sehingga pilihan *buy* tepat. Logika tersebut sama dengan contoh McDonald's di kelas, yaitu perusahaan tidak harus memakai kendaraan sendiri untuk mencapai tujuannya. Pada 2024 AHI sudah memiliki armada logistik, tenaga penjual dan produk sendiri ([[ahi24]]). Hal ini sejalan dengan [[khoirunnisa_n]] yang menyatakan bahwa pemegang waralaba di Indonesia yang leluasa menyesuaikan produk dapat membangun pengetahuan lokal yang bernilai.`);
p(`Pertanyaan ketiga memperkuat pilihan *make*. Pemilik merek mengajukan "sejumlah persyaratan baru" menjelang perpanjangan, sementara kewajiban pembelian dalam dolar AS makin mahal ketika rupiah melemah ([[safitri]]; [[bijisdor]]). Hal tersebut sejalan dengan [[watson24_n]] yang menyatakan bahwa hubungan waralaba selalu mengandung ketegangan dari dua kebutuhan yang berlawanan, yaitu kebutuhan otonomi pemegang waralaba dan kebutuhan standardisasi pemilik merek. Oleh karena itu, *economic logic* keputusan AHI terletak pada kendali atas format, pemasok dan harga, bukan pada royalti yang dihemat.`);
p(`Namun, pilihan *make* tetap membawa risiko. Tambahan iklan pada tahun pertama sekitar Rp56 miliar sudah melebihi royalti tahunan yang dihemat sebesar Rp45 miliar, belum termasuk biaya papan nama yang tidak diungkapkan perusahaan ([[ahi24]]; [[ahi25]]). Menurut [[nguyen22_n]], hanya sebagian kecil perusahaan yang berhasil melakukan pembaruan strategis sambil tetap menguntungkan, dan pembedanya terletak pada eksekusi. Oleh karena itu, pilihan *make* hanya dapat dibenarkan apabila merek AZKO dibangun dan dieksekusi secara serius.`);

h2('2.7 Analisis SWOT');
p(`Seluruh temuan diagnosis eksternal dan internal kemudian dirangkum dalam analisis SWOT. Menurut [[puyt23_n]], SWOT pada awalnya merupakan proses yang menuntut setiap isu didukung bukti dan diturunkan menjadi tindakan, bukan sekadar daftar empat kotak. Oleh karena itu, kekuatan dan kelemahan diambil dari analisis VRIN dan *make or buy*, sedangkan peluang dan ancaman diambil dari analisis PESTEL, *five forces* dan *industry life cycle*. Hasil analisis SWOT AZKO digambarkan pada Gambar 8.`);
fig(Object.assign({ caption: 'Gambar 8. Analisis SWOT AZKO', source: 'Sumber: Gambar 3 sampai Gambar 7, diolah.' }, F('swot', 2.06)));
p(`Berdasarkan Gambar 8 dapat diketahui bahwa kekuatan AHI terletak pada aset yang ikut berpindah ke AZKO, yaitu jaringan toko, pengetahuan lokal dan merek produk sendiri. Sementara itu, kelemahan utamanya berasal dari aset yang hilang, yaitu ekuitas merek, serta format toko yang sedang melambat. Hal ini berarti bahwa strategi AZKO perlu menggunakan aset yang ikut berpindah untuk menutup kehilangan merek.`);

// =============== III ===============
h1('III. HOLISTIC STRATEGIC RECOMMENDATION');
h2('3.1 Matriks TOWS');
p(`Hasil analisis SWOT tersebut menjadi dasar penyusunan strategi pada matriks TOWS. Matriks TOWS menurunkan strategi dengan memasangkan faktor internal dan faktor eksternal ([[weihrich]]). Setiap strategi juga dinilai dari *economic logic*-nya, yaitu menaikkan pendapatan atau menurunkan biaya. Hasil matriks TOWS AZKO digambarkan pada Gambar 9.`);
fig(Object.assign({ caption: 'Gambar 9. Matriks TOWS AZKO', source: 'Sumber: Gambar 8, diolah.' }, F('tows', 2.15)));
p(`Berdasarkan Gambar 9 dapat diketahui bahwa keempat strategi mengarah pada satu posisi, yaitu AZKO sebagai *best-cost provider* dengan format lebih kecil dan pertahanan aktif terhadap Ace. Strategi SO dan WO menaikkan pendapatan dan margin, sedangkan strategi ST dan WT menjaga pelanggan dan biaya. Kembali ke lisensi Ace tidak lagi menjadi pilihan karena lisensi sudah dipegang MAP.`);
p(`Strategi tersebut tetap memiliki *trade-off*. Biaya membangun merek dan membuka format baru akan menahan pemulihan laba selama 2027–2028. Namun, biaya tersebut layak dibayar karena bersaing harga dengan MR.DIY atau bertahan di format lama sama-sama membuat AZKO tertahan di posisi yang melemah.`);

h2('3.2 Generic Strategy: Best-Cost Provider');
p(`Posisi *best-cost provider* yang dihasilkan matriks TOWS dapat dipetakan pada lima strategi generik. Menurut [[thompson_n]], *best-cost provider* menawarkan kualitas dan ragam produk yang setara dengan merek unggulan pada harga yang lebih rendah. Posisi AZKO dan pesaingnya digambarkan pada Gambar 10.`);
fig(Object.assign({ caption: 'Gambar 10. Posisi AZKO dalam Lima Strategi Generik', source: 'Sumber: [[thompson]], diolah.' }, F('generic', 2.7)));
p(`Berdasarkan Gambar 10 dapat diketahui bahwa AZKO berada di tengah, yaitu di bawah posisi harga Ace dan di atas posisi harga MR.DIY. Posisi tengah tersebut tidak berarti AZKO harus melawan MR.DIY dengan harga murah. Menurut [[keller22_n]], merek privat murah kurang efektif untuk melawan peritel diskon, sedangkan merek privat premium memberi margin dan citra yang lebih baik. Hal ini berarti bahwa 52 merek sendiri AHI lebih tepat dikembangkan pada lapisan standar dan premium.`);
p(`Namun, posisi tersebut perlu dijaga. Pemulihan penjualan 2026 sebagian berasal dari kenaikan harga jual rata-rata ([[ahi26p]]). Kenaikan harga yang terus berlanjut cenderung menggeser AZKO mendekati posisi Ace yang kini dipegang MAP.`);

h2('3.3 Defensive Strategy terhadap Kembalinya Ace');
p(`Pergeseran posisi tersebut penting karena Ace kini kembali sebagai pesaing langsung. Pada pembahasan *first mover* dan *late mover* di kelas, pendatang belakangan dapat belajar dari pemain pertama, tetapi harus membangun jaringan dari awal. MAP menyatakan tidak akan berekspansi secara agresif, dan Ace di bawah MAP baru memiliki 2 toko pada September 2026 ([[setiawanmap]]; [[map26b]]). Oleh karena itu, ancaman Ace bersifat lokal di sekitar toko-tokonya.`);
p(`Ancaman lokal tersebut dijawab dengan strategi bertahan secara aktif di wilayah yang bersinggungan dengan toko Ace. Menurut [[maesen23_n]], toko petahana kehilangan penjualan ketika toko spesialis baru masuk di dekatnya, tetapi kerugian tersebut dapat ditekan dengan memperluas ragam produk dan tampilan promosi, bukan dengan potongan harga yang dalam. Selain itu, merek lokal tidak otomatis kalah dari merek global karena persepsi kelokalan juga dapat membangun keaslian merek dan niat beli ([[safeer22]]). Oleh karena itu, AZKO dapat bertahan dengan menonjolkan ragam produk dan identitas lokalnya di sekitar toko Ace.`);

h2('3.4 Strategy Diamond');
p(`Posisi *best-cost*, format lebih kecil dan strategi bertahan kemudian disatukan dalam *strategy diamond*. Menurut [[hambrick_n]], strategi yang utuh harus menjawab lima elemen, yaitu *arenas*, *vehicles*, *differentiators*, *staging* dan *economic logic*. Kelima elemen strategi AZKO 2027–2029 digambarkan pada Gambar 11.`);
fig(Object.assign({ caption: 'Gambar 11. Strategy Diamond AZKO 2027–2029', source: 'Sumber: [[hambrick]]; Bab II dan Bab III, diolah.' }, F('diamond', 2.5)));
p(`Berdasarkan Gambar 11 dapat diketahui bahwa *economic logic* AZKO bertumpu pada margin merek sendiri tanpa royalti, sedangkan *staging* disusun bertahap agar biaya membangun merek tidak bersamaan dengan biaya membuka format baru.`);

// =============== IV ===============
h1('IV. STRATEGIC IMPLEMENTATION');
h2('4.1 Pelaksanaan Keputusan 2024–2026');
p(`Strategi pada Bab III dibangun di atas pelaksanaan keputusan yang sudah berjalan sejak 2024. Pelaksanaan tersebut terbagi atas tiga tahap sebagai berikut, dengan kronologi lengkap pada Lampiran B.`);
ol([
  `**Persiapan (Juni–Desember 2024).** Nama perseroan diganti, keputusan diumumkan pada 3 September 2024, tim kerja khusus dibentuk dan mata uang impor dialihkan ke yuan ([[ahi24]]; [[puspadini]]).`,
  `**Peluncuran (2025).** AZKO diluncurkan pada 1 Januari 2025, toko percontohan dibuka pada 9 Januari 2025 dan konsep toko baru diterapkan secara bertahap ([[ahi24]]; [[ahi25ar]]).`,
  `**Konsolidasi (2026).** AHI menaikkan harga jual rata-rata dan menaikkan target toko AZKO baru menjadi 40–45 toko ([[ahi26p]]).`,
]);
p(`Ketiga tahap tersebut berjalan cepat dan rapi dari sisi operasional. AHI menjaga rasa akrab pelanggan karena toko, produk dan tenaga penjual tetap sama, dan manajemen menyebut tenaga penjual AZKO "bukanlah orang asing" bagi keluarga Indonesia ([[ahi24]]). Hal tersebut penting karena penilaian legitimasi pragmatis terhadap pemain baru dipengaruhi oleh keakraban konsumen dengan perusahaan ([[kusuma]]). Hal tersebut sejalan dengan [[ramos24_n]] yang menyatakan bahwa tantangan terberat *rebranding* di negara berkembang terletak pada penerimaan pelanggan.`);
p(`Namun, terdapat dua kelemahan dalam pelaksanaan. Belanja iklan 2025 hanya sebesar 1,72% dari penjualan, di bawah panduan perusahaan sebesar 2–2,5%, dan batasnya diturunkan lagi menjadi maksimal 1,5% pada 2026 ketika merek baru belum kuat ([[ahi25]]; [[ahi26p]]). Pemangkasan tersebut melemahkan pelaksanaan strategi, sementara keberhasilan pembaruan strategis lebih ditentukan oleh eksekusi dibandingkan isi strateginya ([[nguyen22]]). Selain itu, alasan sebenarnya dari keputusan, yaitu royalti dan persyaratan baru pemilik merek, baru dijelaskan secara terbuka pada Oktober 2026 ([[safitri]]).`);

h2('4.2 Rencana Perbaikan 2027–2029');
p(`Kedua kelemahan pelaksanaan tersebut dan temuan Bab II dijawab dengan lima program perbaikan. Berikut adalah rencana perbaikan implementasi beserta KPI, waktu, penanggung jawab, sumber daya dan mitigasi risikonya.`);
table({
  caption: 'Tabel 2. Rencana Perbaikan Implementasi 2027–2029',
  widths: [1850, 2650, 1000, 1545, 1800], keepRows: 0,
  head: ['Program', 'KPI dan target', 'Waktu', 'Penanggung jawab dan sumber daya', 'Risiko dan mitigasi'],
  rows: [
    ['1. Bangun ekuitas merek AZKO', 'Preferensi AZKO di atas Ace pada survei kuartalan', '2027', 'Direktur pemasaran; iklan minimal 1,5% dari penjualan', 'Laba tertekan; iklan dipusatkan ke wilayah prioritas'],
    ['2. Pertahanan wilayah Ace', 'SSSG toko AZKO dekat toko Ace maksimal 1 poin di bawah rata-rata', '2027', 'Direktur operasional; program loyalitas', 'Perang harga; promosi dibatasi pada SKU pembanding'],
    ['3. Format AZKO lebih kecil', 'Toko 1.500–2.000 m²; balik modal maksimal 3 tahun', 'Uji 2027; ekspansi 2028', 'Tim ekspansi terpisah', 'Kanibalisasi; ekspansi berhenti bila target tidak tercapai'],
    ['4. Lindungi margin dari kurs', 'Margin kotor minimal 47,5%; lindung nilai yuan 6–9 bulan impor', '2027', 'Direktur keuangan dan pengadaan', 'Biaya lindung nilai; pemasok didiversifikasi'],
    ['5. Disiplin biaya dan laba inti', 'Beban usaha maksimal 39% dari penjualan; laba inti tanpa kurs dilaporkan tiap kuartal', '2027–2028', 'Direktur keuangan', 'Layanan menurun; jadwal kerja mengikuti jam ramai'],
  ],
  source: 'Sumber: rancangan berdasarkan Bab II–III; target memakai pembanding pada Tabel 1 dan Tabel 3.',
});
p(`Berdasarkan Tabel 2 dapat diketahui bahwa program 1 dan 2 menjawab kelemahan merek, sedangkan program 3 sampai 5 menjawab tekanan format, kurs dan biaya. Program 3 sebaiknya dijalankan oleh tim yang terpisah dari operasi harian 265 toko karena peritel petahana membutuhkan pemisahan struktural agar proyek inovasi jangka panjang tetap terlindungi ([[paredes23]]). Kelima program tersebut dapat dibiayai dari kas sebesar Rp2,31 triliun dan rencana belanja modal 2026 sebesar Rp400–450 miliar ([[ahi26p]]).`);

// =============== V ===============
h1('V. STRATEGIC IMPACT EVALUATION');
h2('5.1 Impact Report bagi Perusahaan');
p(`Dampak keputusan bagi perusahaan diukur dengan dua jenis tujuan. Tujuan keuangan bersifat *lagging* karena hanya mencatat hasil, sedangkan tujuan strategis seperti posisi pelanggan dan kapabilitas bersifat *leading* ([[kaplan]]). Berikut adalah metrik dampak keputusan dengan MR.DIY dan indeks penjualan kategori sebagai pembanding.`);
table({
  caption: 'Tabel 3. Metrik Dampak Keputusan terhadap Perusahaan',
  widths: [1300, 2445, 1150, 1250, 1500, 1200], keepRows: 0,
  head: ['Jenis tujuan', 'Ukuran', '2024 (Ace)', '2025 (AZKO)', '2026 terbaru', 'Arah'],
  rows: [
    ['Keuangan', 'Pertumbuhan penjualan', '12,6%', '0,7%', '8,3% (9 bulan)', 'Pulih'],
    ['Keuangan', 'Laba bersih (Rp miliar)', '892,0', '668,7', '605 (9 bulan)', 'Pulih sebagian'],
    ['Strategis', 'SSSG AZKO', '8,8%', '−4,2%', '2,4% (9 bulan)', 'Pulih'],
    ['Pembanding', 'SSSG MR.DIY', '5,1%', '−7,6%', '−0,2% (9 bulan)', 'Melemah'],
    ['Pembanding', 'Indeks penjualan riil kategori (rata-rata triwulan)', '−3,4%', '−4,0%', '−1,8% (3 triwulan)', 'Menyusut'],
    ['Strategis', 'Toko AZKO baru', '20', '27', '19 (hingga September)', 'Naik'],
  ],
  source: 'Sumber: [[ahi24]]; [[ahi25]]; [[ahi26p]]; [[diy26]]; [[bi26]], diolah.',
});
p(`Berdasarkan Tabel 3 dapat diketahui bahwa SSSG AZKO turun 13,0 poin pada 2025, sedangkan SSSG MR.DIY yang tidak berganti merek turun 12,7 poin. Hal ini menunjukkan bahwa penurunan tersebut sebagian besar berasal dari industri, yaitu basis 2024 yang tinggi dan daya beli yang melemah ([[ahi25]]). Sementara itu, SSSG AZKO tetap sekitar 3 poin di atas MR.DIY pada setiap periode.`);
p(`Dampak khas pergantian merek terlihat pada biaya dan nilai saham. Margin laba usaha turun dari 13,6% menjadi 10,1% karena belanja iklan naik ketika penjualan melemah ([[ahi25]]). Harga saham ACES juga turun 48,1% selama 2025, yaitu dari Rp790 menjadi Rp410 ([[ahi25ar]]). Penurunan tersebut berbeda dengan temuan [[kaul22_n]] bahwa pengumuman nama dan logo baru bank di India justru diikuti reaksi saham yang positif. Hal ini menunjukkan bahwa pasar cenderung tidak menghukum pergantian nama, tetapi menghukum kinerja yang turun setelahnya.`);

h2('5.2 Impact Report bagi Pemangku Kepentingan dan Masyarakat');
p(`Dampak keputusan juga dirasakan oleh pemangku kepentingan di luar perusahaan. Bagi konsumen, toko dan layanan tetap berjalan tanpa jeda, tetapi kenaikan harga jual rata-rata pada 2026 menambah beban belanja di tengah daya beli yang lemah ([[ahi26p]]; [[niam26]]). Bagi karyawan, langkah penghematan berupa pembekuan rekrutmen menurunkan jumlah karyawan dari 14.597 menjadi 14.058 orang ([[ahi25]]).`);
p(`Sementara itu, pemegang saham tetap menerima dividen sebesar Rp548,02 miliar atas laba 2025, atau sekitar 82% dari laba bersih ([[ahi26fs]]). Bagi industri, pasar yang semula hanya memiliki satu merek kini memiliki dua merek karena Ace hadir kembali melalui MAP ([[map26a]]). Dari sisi etika, narasi "karya anak bangsa" perlu dijaga karena sebagian besar produk AHI diimpor dari China ([[ahi24]]). Oleh karena itu, klaim tersebut perlu disampaikan secara akurat agar tidak merusak kepercayaan publik.`);

h2('5.3 Winning Strategy Test dan Evaluasi Kritis');
p(`Dampak bagi perusahaan dan pemangku kepentingan tersebut kemudian diuji dengan tiga *winning strategy tests* ([[thompson]]). Uji kesesuaian terpenuhi sebagian karena strategi sesuai dengan kapabilitas internal, tetapi format besar di mal sudah melewati puncak siklusnya. Uji keunggulan bersaing belum terpenuhi karena merek AZKO belum lolos kriteria sulit ditiru pada Gambar 6. Uji kinerja juga belum terpenuhi karena laba sembilan bulan 2026 tanpa keuntungan kurs sekitar Rp487 miliar hampir sama dengan laba sembilan bulan 2025 sebesar Rp481 miliar ([[ahi26fs]], diolah).`);
p(`Hasil uji tersebut perlu dibaca dengan memisahkan kesalahan strategi dan kesalahan eksekusi ([[thompson]]). Arah strategi AHI sudah tepat karena bertahan dengan merek pinjaman berarti terus membayar royalti, menerima syarat baru dan tetap menghadapi risiko merek berpindah. Kesalahannya terletak pada eksekusi, yaitu peluncuran yang bertepatan dengan menyusutnya kategori, pemangkasan iklan pada masa peluncuran dan alasan keputusan yang terlambat dijelaskan kepada publik.`);
p(`Kesalahan eksekusi tersebut terlihat jelas pada pembanding kasus Aqua yang dibahas di kelas. Pada masa pandemi Aqua tetap menjaga indeks harga premiumnya dan tidak mengorbankan merek demi laba jangka pendek. AHI melakukan hal yang berbeda pada 2025 karena laba jangka pendek dijaga dengan memangkas iklan. Oleh karena itu, AHI perlu menjaga investasi merek karena ekuitas merek merupakan syarat agar AZKO lolos kriteria sulit ditiru.`);

h2('5.4 Peta Risiko dan Horizon Waktu');
p(`Investasi merek yang direkomendasikan tersebut tetap menghadapi sejumlah risiko. Peta risiko utama beserta mitigasinya digambarkan pada Gambar 12.`);
fig(Object.assign({ caption: 'Gambar 12. Peta Risiko Strategi AZKO', source: 'Sumber: Bab II, diolah.' }, F('risk', 2.55)));
p(`Berdasarkan Gambar 12 dapat diketahui bahwa pelemahan rupiah terhadap yuan dan pelemahan daya beli merupakan risiko dengan dampak paling tinggi. Sebagian besar produk AHI diimpor dari China, sementara rupiah terus melemah sejak akhir 2024 sehingga margin produk impor tertekan ([[ahi24]]; [[bijisdor]]). Sementara itu, ekspansi Ace dan pergeseran harga AZKO ke atas berada pada tingkat sedang karena Ace di bawah MAP baru memiliki 2 toko ([[map26b]]).`);
p(`Risiko tersebut juga menentukan horizon waktu evaluasi keputusan. Identitas dan budaya baru membutuhkan 2–5 tahun untuk terbentuk sehingga penilaian akhir atas keputusan ini baru dapat dilakukan setelah 2028 ([[thompson]]).`);
p(`Hasil analisis menunjukkan bahwa keputusan melepas lisensi Ace Hardware dapat dibenarkan karena *vehicle* pinjaman sudah kehilangan nilainya dan pemilik merek mengajukan syarat baru. Penurunan kinerja 2025 sebagian besar berasal dari industri, sedangkan biaya khas pergantian merek muncul pada beban usaha. Oleh karena itu, AHI harus menjaga investasi merek secara konsisten, menyesuaikan format toko dan menilai hasil dari ukuran *leading* sebelum ukuran keuangan.`);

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
    ['1 dan 9 Januari 2025', 'AZKO diluncurkan; toko percontohan dibuka di Alam Sutera dan Kelapa Gading ([[ahi24]]; [[ahi25ar]]).'],
    ['2025', 'MAP mulai masuk ke bisnis Ace Hardware ([[map26b]]).'],
    ['Agustus 2026', 'Toko Ace pertama di bawah MAP dibuka di Sunter Mall dan AEON BSD ([[map26a]]).'],
    ['Oktober 2026', 'Direktur AHI menyampaikan alasan royalti dan persyaratan baru pemilik merek ([[safitri]]).'],
  ],
  source: 'Sumber: sumber yang disebut dalam tabel.',
});

module.exports = { META, EXEC, KEYWORDS, B, APP };
