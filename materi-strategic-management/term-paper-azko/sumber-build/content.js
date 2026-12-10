// Isi paper AZKO v11. Markup: *miring*, **tebal**, ***tebal miring***, [[kunci]] = "Penulis, tahun", [[kunci_n]] = "Penulis (tahun)".
const B = [];
const h1 = t => B.push({ t: 'h1', text: t });
const h2 = t => B.push({ t: 'h2', text: t });
const p = t => B.push({ t: 'p', text: t });
const ol = (items, hl) => B.push({ t: 'ol', items, hl });
const table = o => B.push(Object.assign({ t: 'table' }, o));
const fig = o => B.push(Object.assign({ t: 'fig' }, o));
const DIM = require('./figdim.json');
const FW = 5.3;
const F = name => ({ path: `fig/${name}.png`, w: FW, h: +(DIM[name] * FW / 6).toFixed(2) });

const META = {
  title: ['Analisis Keputusan Strategis PT Aspirasi Hidup Indonesia Tbk', 'Mengakhiri Lisensi Ace Hardware dan Beralih ke Merek AZKO'],
  name: 'Aulia Sisca Rahmadiyanti', nim: '25/574305/PEK/31789', kelas: 'SEMBA 51A',
  docTitle: 'Term Paper Strategic Management: Keputusan AZKO',
};

const EXEC = [
  `PT Aspirasi Hidup Indonesia Tbk (AHI) adalah peritel perlengkapan rumah yang mengelola toko Ace Hardware di Indonesia sejak 1996. Toko tersebut memakai merek Ace Hardware berdasarkan lisensi dari pemilik merek di Amerika Serikat. Lisensi tersebut berakhir pada 31 Desember 2024 dan tidak diperpanjang oleh AHI. Sejak 1 Januari 2025 seluruh toko Ace Hardware milik AHI berganti nama menjadi AZKO. Paper ini bertujuan untuk menganalisis alasan keputusan tersebut, pelaksanaannya, dampaknya dan perbaikan yang diperlukan.`,
  `Analisis dilakukan dengan menggunakan PESTEL, *five forces* dan *industry life cycle* untuk kondisi eksternal, VRIN dan *strategy diamond* untuk kondisi internal dan alasan keputusan, kemudian SWOT untuk menyusun alternatif strategi. Hasil analisis menunjukkan bahwa keputusan AHI memiliki sisi yang mendukung dan sisi yang melemahkan. Keputusan tersebut didukung oleh kemampuan AHI karena sekitar 75% penjualannya sudah berasal dari merek produk milik sendiri. Keputusan tersebut juga tidak mahal secara langsung karena tambahan iklan dikurangi royalti yang dihemat hanya sebesar Rp9,5 miliar. Namun, keputusan tersebut dilemahkan oleh hilangnya merek Ace Hardware yang sekarang dipakai oleh pesaing. Royalti yang dihemat juga kecil sehingga keuntungan keputusan ini bukan berasal dari biaya, melainkan dari kendali atas merek dan format toko.`,
  `Kendali tersebut belum sepenuhnya dimanfaatkan. Setelah berganti merek, AHI lebih banyak menambah toko dengan format yang sama dibandingkan membangun merek AZKO. Target toko baru 2026 dinaikkan menjadi 40–45 toko, sedangkan iklan pada kuartal I 2026 turun menjadi 0,9% dari penjualan. Sementara itu, laba 2025 turun terutama karena beban tetap naik ketika penjualan hampir tidak tumbuh.`,
  `Hasil analisis ini menyarankan kepada manajemen AHI untuk mendahulukan pembangunan merek AZKO dan mempertahankan pelanggan di wilayah sekitar toko Ace Hardware. Penambahan toko dan format toko yang lebih kecil disarankan untuk dijalankan lebih lambat dan diuji secara terbatas. Keberhasilan keputusan ini disarankan untuk dinilai setelah 2028 karena merek baru memerlukan waktu untuk dikenal pelanggan.`,
];
const KEYWORDS = 'AZKO, Ace Hardware, lisensi merek, *five forces*, VRIN, *strategy diamond*, *impact report*.';

// =============== I ===============
h1('I. COMPANY AND INDUSTRY CONTEXT');
h2('1.1 Profil Perusahaan');
p(`PT Aspirasi Hidup Indonesia Tbk (AHI) adalah peritel perlengkapan rumah dan gaya hidup dengan kode saham ACES. AHI merupakan bagian dari Kawan Lama Group dan membuka toko pertamanya di Karawaci pada 1996 ([[ahi24]]). Toko tersebut memakai nama Ace Hardware berdasarkan lisensi dari pemilik merek di Amerika Serikat ([[ace19]]). Sejak 1 Januari 2025 toko tersebut memakai nama AZKO ([[ahi24]]).`);
p(`Jumlah toko AZKO mencapai 265 toko pada akhir 2025 dan 282 toko pada September 2026 ([[ahi25]]; [[ahi26p]]). Toko AZKO menjual produk perbaikan rumah dan produk gaya hidup yang masing-masing menyumbang 56% dan 40% dari penjualan ([[ahi25]]). Produk tersebut mencakup 52 merek milik AHI sendiri, seperti Krisbow, KRIS dan STORA ([[ahi24]]). Merek produk milik sendiri tersebut menyumbang sekitar 75% dari penjualan AHI ([[ahi25h1]]).`);

h2('1.2 Kondisi Industri Ritel Perlengkapan Rumah');
p(`Permintaan pada industri ritel perlengkapan rumah melemah sejak 2023. Indeks penjualan riil Bank Indonesia untuk kelompok perlengkapan rumah tangga lainnya turun pada 12 dari 15 triwulan sejak 2023 ([[bi26]]). Penurunan tersebut sejalan dengan jumlah kelas menengah yang turun dari 57,33 juta orang pada 2019 menjadi 47,85 juta orang pada 2024 ([[rachman24]]).`);
p(`Pada saat permintaan melemah, toko kecil berharga murah tetap bertambah. MR.DIY menambah toko dari 961 pada akhir 2024 menjadi 1.416 pada September 2026 ([[diy25]]; [[diy26]]). Pendapatan MR.DIY selama sembilan bulan pertama 2026 mencapai Rp7,19 triliun, sedangkan penjualan AHI pada periode yang sama sebesar Rp6,86 triliun ([[diy26]]; [[ahi26p]]). Hal ini menunjukkan bahwa MR.DIY sudah melampaui AHI dari sisi pendapatan.`);

h2('1.3 Keputusan Mengakhiri Lisensi Ace Hardware');
p(`Lisensi Ace Hardware dipegang AHI sejak perjanjian lisensi ditandatangani pada 21 Mei 1996 ([[ace19]]). Perjanjian tersebut mewajibkan AHI membayar royalti dari pendapatan toko. Perjanjian tersebut diperpanjang pada 19 Januari 2010 sampai dengan 31 Desember 2024 ([[ahi24]]). Perpanjangan tersebut menambahkan dua kewajiban, yaitu membeli barang dalam jumlah minimum dengan dolar AS dan membuka minimal 2 toko baru setiap tahun ([[ahi24]]).`);
p(`AHI memutuskan untuk tidak memperpanjang lisensi yang berakhir pada 31 Desember 2024. Keputusan tersebut diumumkan pada 3 September 2024 ([[puspadini]]). Manajemen menyatakan bahwa keputusan diambil untuk menjawab tren pasar dan preferensi konsumen yang terus berubah ([[ahi24]]). Direktur AHI kemudian menyampaikan bahwa pemilik merek mengajukan sejumlah persyaratan baru untuk perpanjangan lisensi ([[safitri]]).`);
p(`Setelah keputusan AHI, pemilik merek Ace Hardware menghubungi PT Mitra Adiperkasa Tbk (MAP) untuk menjadi mitra baru di Indonesia ([[setiawanmap]]). MAP membuka toko Ace Hardware pertamanya di Sunter Mall dan AEON BSD pada Agustus 2026 ([[map26a]]). Hal ini berarti bahwa merek yang dilepas AHI sekarang menjadi pesaing AZKO. Keputusan AHI karena itu memenuhi tiga ciri keputusan strategis menurut [[grant_n]], yaitu penting, melibatkan komitmen sumber daya yang besar dan sulit dibalik.`);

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
p(`Berdasarkan Tabel 1 dapat diketahui bahwa royalti yang dibayarkan AHI selama 2019–2024 berkisar Rp35,1 miliar sampai dengan Rp45,4 miliar per tahun, atau sekitar 0,5% dari penjualan bersih. Tabel 1 juga menunjukkan bahwa lisensi berakhir ketika kinerja AHI sedang tumbuh. Pada 2024 penjualan bersih mencapai Rp8,58 triliun dan pertumbuhan penjualan toko yang sama (*same store sales growth*, SSSG) sebesar 8,8% ([[ahi24]]). Pada 2025, yaitu tahun pertama AZKO, penjualan bersih hanya naik 0,7%, SSSG turun menjadi −4,2% dan laba bersih turun 25% ([[ahi25]]).`);
p(`Kinerja AHI membaik pada 2026. Selama sembilan bulan pertama 2026 penjualan naik 8,3% menjadi Rp6,86 triliun dan laba bersih naik 25,7% menjadi Rp605 miliar ([[ahi26p]]). Namun, laba tersebut memuat keuntungan selisih kurs sebesar Rp151,6 miliar ([[ahi26fs]]). Keuntungan selisih kurs bukan hasil kegiatan operasi sehingga kenaikan laba tersebut belum sepenuhnya menunjukkan perbaikan kinerja toko.`);

// =============== II ===============
h1('II. STRATEGIC DIAGNOSIS');
h2('2.1 Strategic Problem');
p(`Masalah strategis AHI dirumuskan dengan kerangka ABC. Kerangka ABC terdiri atas posisi saat ini (A), posisi yang dituju (B) dan cara mencapai posisi tersebut (C). Kerangka ABC untuk masalah strategis AHI digambarkan pada Gambar 1.`);
fig(Object.assign({ caption: 'Gambar 1. Kerangka ABC Masalah Strategis AHI', source: 'Sumber: [[ahi24]]; [[ahi25]]; [[ahi26p]], diolah.' }, F('abc')));
p(`Berdasarkan Gambar 1 dapat diketahui bahwa AHI saat ini mengelola 282 toko AZKO tanpa merek Ace Hardware yang dipakai selama 29 tahun. Posisi yang dituju AHI adalah menjadi "brand karya anak bangsa" yang memimpin pasar ([[ahi24]]). Posisi tersebut harus dicapai ketika permintaan melemah dan merek Ace Hardware menjadi pesaing. Oleh karena itu, masalah strategis AHI adalah membangun keunggulan bersaing dari aset milik sendiri untuk menggantikan keunggulan dari merek berlisensi. Setiap analisis pada bab ini menyajikan temuan yang mendukung dan temuan yang melemahkan keputusan AHI.`);

h2('2.2 Analisis PESTEL');
p(`Analisis PESTEL digunakan untuk menilai faktor politik, ekonomi, sosial, teknologi, lingkungan dan legal ([[thompson]]). Faktor makro tidak memengaruhi perusahaan secara langsung, tetapi melalui industrinya ([[grant]]). Oleh karena itu, setiap faktor pada Gambar 2 dikaitkan dengan kekuatan persaingan yang dipengaruhinya.`);
fig(Object.assign({ caption: 'Gambar 2. Analisis PESTEL dan Dampaknya terhadap Persaingan Industri', source: 'Sumber: [[permendag31]]; [[kominfo24]]; [[kemenkeu24]]; [[kemenkeu25]]; [[kemenkeu26]]; [[bijisdor]]; [[rachman24]]; [[niam26]]; [[ahi24]]; [[ahi25]]; [[permenaker16]]; [[kepgubdki]], diolah.' }, F('pestel')));
p(`Berdasarkan Gambar 2 dapat diketahui bahwa faktor yang paling dominan adalah faktor ekonomi dan faktor sosial. Pada faktor ekonomi, konsumsi rumah tangga selama 2023–2025 tumbuh sebesar 4,82%, 4,94% dan 4,98%, lebih rendah daripada pertumbuhan PDB ([[kemenkeu24]]; [[kemenkeu25]]; [[kemenkeu26]]). Rupiah juga melemah dari Rp16.157 per dolar AS pada akhir 2024 menjadi Rp18.391 per dolar AS pada Desember 2026 ([[bijisdor]]). Pada faktor sosial, konsumen beralih ke produk berharga satuan murah ([[niam26]]). Kedua faktor tersebut menurunkan permintaan dan menaikkan harga barang impor pada saat yang sama.`);
p(`Bagi keputusan AHI, kondisi makro tersebut memiliki dua sisi. Kondisi tersebut melemahkan keputusan karena merek baru diluncurkan ketika daya beli turun. Faktor legal juga menaikkan beban tetap karena upah minimum 2025 naik 6,5% ([[permenaker16]]). Namun, kondisi tersebut juga mendukung keputusan karena berakhirnya kewajiban membeli barang dengan dolar AS mengurangi dampak pelemahan rupiah terhadap AHI ([[ahi24]]).`);

h2('2.3 Analisis Five Forces');
p(`Faktor makro pada Gambar 2 diteruskan kepada AHI melalui lima kekuatan persaingan. Analisis *five forces* digunakan untuk menilai kekuatan persaingan yang menentukan profitabilitas industri ([[thompson]]). Hasil analisis *five forces* industri ritel perlengkapan rumah digambarkan pada Gambar 3.`);
fig(Object.assign({ caption: 'Gambar 3. Analisis Five Forces Ritel Perlengkapan Rumah', source: 'Sumber: [[diy25]]; [[diy26]]; [[map26a]]; [[miniso]]; [[ahi24]]; [[ahi25]]; [[niam26]], diolah.' }, F('forces')));
p(`Berdasarkan Gambar 3 dapat diketahui bahwa tiga kekuatan berada pada tingkat tinggi, yaitu persaingan antarpesaing, ancaman pendatang baru dan daya tawar pembeli. Persaingan antarpesaing merupakan kekuatan yang paling menekan AZKO. MR.DIY memiliki 1.416 toko atau sekitar lima kali jumlah toko AZKO ([[diy26]]). Margin kotor MR.DIY selama sembilan bulan pertama 2026 sebesar 51,3%, lebih tinggi daripada margin kotor AHI sebesar 47,8% ([[diy26]]; [[ahi26p]]). Hal ini menunjukkan bahwa pesaing terkuat AZKO adalah MR.DIY, bukan Ace Hardware yang baru memiliki 2 toko ([[map26b]]).`);
p(`Keputusan AHI mengubah dua dari lima kekuatan tersebut. Perubahan pertama mendukung keputusan AHI, yaitu daya tawar pemasok menjadi rendah karena kewajiban membeli barang dari pemilik merek berakhir bersama lisensi ([[ahi24]]). Namun, manfaat perubahan tersebut belum terlihat pada margin. Margin kotor AHI turun dari 48,7% pada 2024 menjadi 47,6% pada 2025 dan 46,3% pada kuartal I 2026 karena rupiah melemah 7–8% terhadap yuan ([[ahi25]]; [[ahi26q1]]). Hal ini berarti bahwa kebebasan memilih pemasok belum cukup untuk menutup kenaikan harga barang impor.`);
p(`Perubahan kedua melemahkan keputusan AHI, yaitu ancaman pendatang baru menjadi tinggi karena merek Ace Hardware dapat dipakai oleh perusahaan lain. Dampak ancaman tersebut belum terlihat pada penjualan. SSSG AZKO di Jakarta selama sembilan bulan pertama 2026 sebesar 4,8%, tertinggi dibandingkan wilayah lain, meskipun toko Ace Hardware dibuka di wilayah Jakarta dan sekitarnya ([[ahi26p]]). Namun, toko Ace Hardware baru beroperasi dua bulan pada periode tersebut sehingga dampaknya belum dapat disimpulkan.`);

h2('2.4 Analisis Industry Life Cycle');
p(`Analisis *industry life cycle* digunakan untuk menilai tahap perkembangan industri, yaitu perkenalan, pertumbuhan, kedewasaan dan penurunan ([[grant]]). Menurut [[grant_n]], industri ritel memperbarui siklusnya melalui format toko yang baru, seperti toko diskon, *category killer* dan ritel daring. Posisi format toko AZKO dan pesaingnya dalam siklus tersebut digambarkan pada Gambar 4.`);
fig(Object.assign({ caption: 'Gambar 4. Posisi Format Toko dalam Industry Life Cycle', source: 'Sumber: [[grant]]; Tabel 1; [[ahi25]]; [[diy25]]; [[diy26]], diolah.' }, F('ilc')));
p(`Berdasarkan Gambar 4 dapat diketahui bahwa format toko besar di mal yang dipakai AZKO berada pada akhir tahap kedewasaan. Selama 2019–2025 jumlah toko bertambah 35%, yaitu dari 197 menjadi 265 toko, sedangkan penjualan bersih hanya naik 6%. Penjualan per toko karena itu turun 21%, yaitu dari Rp41,3 miliar menjadi Rp32,6 miliar. Hal ini berarti bahwa pertumbuhan AHI berasal dari penambahan toko, bukan dari kenaikan penjualan setiap toko. Pergantian nama dari Ace Hardware menjadi AZKO tidak mengubah kondisi tersebut.`);
p(`Format toko kecil berharga murah berada pada tahap pertumbuhan apabila dilihat dari jumlah toko. Namun, SSSG MR.DIY sebesar −7,6% pada 2025 dan −0,2% pada sembilan bulan pertama 2026 ([[diy26]]). Hal ini menunjukkan bahwa pertumbuhan MR.DIY juga berasal dari penambahan toko, sedangkan penjualan setiap tokonya turun. Temuan tersebut melemahkan anggapan bahwa format toko kecil pasti lebih menguntungkan bagi AZKO.`);
p(`Berakhirnya lisensi membuat AHI dapat menentukan sendiri format tokonya. AHI berencana membuka toko AZKO yang lebih kecil dengan luas 1.500–2.000 m² di kota lapis kedua dan ketiga ([[bri24]]; [[ahi25ar]]). Rencana tersebut didukung oleh wilayah luar Jawa yang menyumbang 39% penjualan dari 33% jumlah toko ([[ahi25]]). Namun, SSSG luar Jawa selama sembilan bulan pertama 2026 hanya sebesar 0,6%, terendah dibandingkan Jakarta sebesar 4,8% dan Jawa di luar Jakarta sebesar 3,3% ([[ahi26p]]). Selain itu, [[dekimpe23_n]] menemukan bahwa pembukaan toko berformat kecil dapat mengurangi penjualan toko besar di sekitarnya. Oleh karena itu, format toko kecil merupakan peluang yang perlu diuji, bukan kepastian.`);

h2('2.5 Analisis VRIN');
p(`Analisis VRIN digunakan untuk menilai apakah sumber daya perusahaan dapat menjadi keunggulan bersaing yang berkelanjutan. Menurut [[barney_n]], sumber daya tersebut harus bernilai (*valuable*), langka (*rare*), sulit ditiru (*inimitable*) dan sulit digantikan (*non-substitutable*). Pada kasus AHI, setiap sumber daya dinilai dengan pembanding dari pesaing dan dengan pertanyaan apakah sumber daya tersebut ikut berpindah ke AZKO, seperti digambarkan pada Gambar 5.`);
fig(Object.assign({ caption: 'Gambar 5. Analisis VRIN dengan Pembanding dan Perpindahan Sumber Daya', source: 'Sumber: [[ahi24]]; [[ahi25h1]]; [[ahi26p]]; [[diy26]]; [[map26a]]; [[map26b]]; [[setiawanmap]], diolah.' }, F('vrin')));
p(`Berdasarkan Gambar 5 dapat diketahui bahwa merek Ace Hardware memenuhi keempat kriteria VRIN, tetapi tidak ikut berpindah ke AZKO. Merek tersebut sekarang dipakai oleh MAP ([[map26a]]). Temuan tersebut melemahkan keputusan AHI karena sumber daya yang paling kuat berpindah ke pesaing.`);
p(`Besarnya nilai merek yang hilang dapat diperkirakan dengan membandingkan AZKO dan MR.DIY. SSSG AZKO turun 13,0 poin pada 2025, yaitu dari 8,8% menjadi −4,2%, sedangkan SSSG MR.DIY yang tidak berganti merek turun 12,7 poin ([[ahi25]]; [[diy26]]). Selisih penurunan keduanya hanya 0,3 poin. Hal ini menunjukkan bahwa pergantian merek tidak membuat penjualan AZKO turun jauh lebih dalam dibandingkan pesaingnya. Survei YouGov yang dikutip perusahaan juga menunjukkan bahwa kesadaran merek AZKO mendekati merek lama dalam enam bulan ([[ahi25h1]]). Temuan tersebut sejalan dengan [[beise22_n]] yang menyatakan bahwa ekuitas merek dapat dipertahankan setelah pergantian nama apabila pelanggan melihat toko, produk dan layanan tetap sama.`);
p(`Namun, perbandingan tersebut memiliki dua keterbatasan. MR.DIY memiliki format dan segmen yang berbeda dengan AZKO. Selain itu, data 2025 belum menguji persaingan langsung karena toko Ace Hardware baru dibuka pada Agustus 2026. Oleh karena itu, nilai merek Ace Hardware baru dapat diukur setelah toko Ace Hardware beroperasi di dekat toko AZKO.`);
p(`Sumber daya yang ikut berpindah ke AZKO adalah pengetahuan ritel lokal, jaringan toko dan merek produk milik sendiri. Pengetahuan ritel lokal memenuhi keempat kriteria karena MAP menyatakan masih memerlukan proses pembelajaran pada segmen ini ([[setiawanmap]]). Jaringan toko hanya memenuhi sebagian kriteria karena MR.DIY memiliki jaringan yang lebih besar ([[diy26]]). Merek produk milik sendiri juga hanya memenuhi sebagian kriteria karena margin kotor AHI masih di bawah MR.DIY. Hal ini berarti bahwa keunggulan AZKO saat ini bersifat sementara dan baru menjadi berkelanjutan apabila merek toko AZKO sudah kuat.`);

h2('2.6 Analisis Strategy Diamond');
p(`*Strategy diamond* digunakan untuk menilai apakah lima elemen strategi, yaitu *arenas*, *vehicles*, *differentiators*, *staging* dan *economic logic*, saling menguatkan ([[hambrick]]). Keputusan AHI mengakhiri lisensi merupakan perubahan pada elemen *vehicles*. Oleh karena itu, strategi AHI sebelum dan sesudah keputusan dibandingkan pada Gambar 6.`);
fig(Object.assign({ caption: 'Gambar 6. Strategy Diamond AHI Sebelum dan Sesudah Keputusan', source: 'Sumber: [[ahi24]]; [[ahi25]]; [[ahi26q1]]; [[ahi26p]], diolah.' }, F('dcompare')));
p(`Berdasarkan Gambar 6 dapat diketahui bahwa keputusan AHI mengubah *vehicles* dari lisensi menjadi merek sendiri. Perubahan tersebut melemahkan *differentiators* karena merek global yang dikenal selama 29 tahun diganti dengan merek baru. Sementara itu, *arenas* tidak berubah dan *staging* tetap mengutamakan penambahan toko. Menurut [[hambrick_n]], kelima elemen strategi harus saling menguatkan. Hal ini berarti bahwa perubahan *vehicles* perlu diikuti oleh *staging* yang mendahulukan pembangunan merek. Pro dan kontra kedua *vehicles* tersebut digambarkan pada Gambar 7.`);
fig(Object.assign({ caption: 'Gambar 7. Pro dan Kontra Vehicles Lisensi dan Merek Sendiri', source: 'Sumber: [[ahi24]]; [[ahi25]]; [[ahi25h1]]; [[safitri]], diolah.' }, F('mob')));
p(`Berdasarkan Gambar 7 dapat diketahui bahwa merek sendiri unggul pada kemampuan dan kendali. Pada 1996 AHI belum memiliki pengetahuan ritel modern sehingga lisensi menjadi *vehicles* yang tepat, seperti kasus waralaba McDonald's yang dibahas dalam perkuliahan. Pada 2024 sekitar 75% penjualan AHI sudah berasal dari merek produk milik sendiri ([[ahi25h1]]). Hal ini berarti bahwa yang diperoleh AHI dari lisensi terutama nama toko, bukan produk. Kondisi tersebut sejalan dengan [[khoirunnisa_n]] yang menyatakan bahwa penyesuaian produk oleh penerima waralaba di Indonesia menghasilkan pengetahuan lokal yang bernilai. Selain itu, pemilik merek mengajukan sejumlah persyaratan baru untuk perpanjangan lisensi ([[safitri]]). Namun, lisensi unggul pada merek yang sudah dikenal dan biaya yang rendah.`);
p(`*Economic logic* perubahan *vehicles* tersebut diuji dengan menguraikan perubahan laba AHI dari 2024 ke 2025 pada Gambar 8.`);
fig(Object.assign({ caption: 'Gambar 8. Perubahan Laba Kotor Dikurangi Beban Usaha AHI 2024–2025 (Rp miliar)', source: 'Sumber: [[ahi24]]; [[ahi25ar]], diolah.' }, F('bridge')));
p(`Berdasarkan Gambar 8 dapat diketahui bahwa laba kotor dikurangi beban usaha turun Rp398,1 miliar pada 2025. Beban iklan dan promosi naik Rp56,0 miliar, sedangkan beban royalti dan lisensi turun Rp46,5 miliar. Biaya bersih pergantian merek yang terlihat pada laporan keuangan karena itu hanya Rp9,5 miliar atau 2,4% dari penurunan laba. Penurunan laba terutama berasal dari gaji dan imbalan kerja yang naik Rp153,0 miliar ketika penjualan hanya tumbuh 0,7%. Hal ini menunjukkan bahwa laba 2025 turun karena beban tetap yang naik, bukan karena biaya pergantian merek. Manajemen juga menyebut penurunan margin tersebut berasal dari beban tetap yang tidak tertutup oleh penjualan ([[ahi25]]).`);
p(`Temuan tersebut memiliki dua sisi. Merek sendiri ternyata tidak mahal secara langsung. Namun, penghematan dari merek sendiri juga hampir tidak ada. Apabila iklan dijaga sebesar 1,5% dari penjualan, tambahan iklan dibandingkan tahun 2024 sekitar Rp36 miliar per tahun, sedangkan royalti yang dihemat sebesar Rp46,5 miliar. Angka tersebut belum termasuk biaya penggantian papan nama yang tidak diungkapkan perusahaan. Selain itu, [[nguyen22_n]] menemukan bahwa hanya sebagian kecil perusahaan yang berhasil melakukan pembaruan strategis sambil tetap menguntungkan. Oleh karena itu, *economic logic* keputusan AHI bukan penghematan biaya, melainkan kendali atas merek dan format toko.`);
p(`Kendali tersebut belum terlihat pada elemen *staging*. Target toko baru AZKO pada 2026 dinaikkan dari 25–30 toko menjadi 40–45 toko dengan belanja modal sebesar Rp400–450 miliar ([[ahi26q1]]; [[ahi26p]]). Sementara itu, iklan turun dari 1,72% dari penjualan pada 2025 menjadi 0,9% pada kuartal I 2026 ([[ahi25]]; [[ahi26q1]]). Angka tersebut lebih rendah daripada iklan pada 2024 sebesar 1,08%, yaitu ketika toko masih memakai merek yang sudah dikenal. Urutan tersebut memiliki sisi yang mendukung karena laba kotor dikurangi beban usaha naik 13,2% selama sembilan bulan pertama 2026 ([[ahi26p]]). Namun, urutan tersebut mengutamakan pemakaian aset yang sudah ada dibandingkan pembangunan merek baru, sedangkan pilihan seperti itu melemahkan kemampuan perusahaan pada jangka panjang ([[march]]; [[almahendra]]). Hal ini berarti bahwa AHI sudah mengganti *vehicles*, tetapi *staging* dan *differentiators* belum mengikuti perubahan tersebut.`);

h2('2.7 Analisis SWOT');
p(`Analisis SWOT digunakan untuk merangkum kekuatan, kelemahan, peluang dan ancaman yang ditemukan pada analisis sebelumnya. Menurut [[puyt23_n]], setiap butir SWOT harus didukung bukti dan diturunkan menjadi tindakan. Oleh karena itu, setiap butir pada Gambar 9 diambil dari temuan subbab 2.2 sampai dengan 2.6.`);
fig(Object.assign({ caption: 'Gambar 9. Analisis SWOT AZKO', source: 'Sumber: Gambar 2 sampai Gambar 8, diolah.' }, F('swot')));
p(`Berdasarkan Gambar 9 dapat diketahui bahwa kekuatan AZKO berasal dari sumber daya yang ikut berpindah, yaitu jaringan toko, pengetahuan ritel lokal dan merek produk milik sendiri. Kelemahan AZKO berasal dari merek toko yang belum kuat, penjualan per toko yang turun dan iklan yang rendah. Sementara itu, peluang terbesar berasal dari kebebasan menentukan format toko, sedangkan ancaman terbesar berasal dari MR.DIY dan kembalinya merek Ace Hardware. Hal ini menunjukkan bahwa kekuatan dan peluang AZKO tidak lebih dominan dibandingkan kelemahan dan ancamannya.`);

// =============== III ===============
h1('III. HOLISTIC STRATEGIC RECOMMENDATION');
h2('3.1 Evaluasi Alternatif Strategi');
p(`Alternatif strategi disusun dari hasil analisis SWOT dengan memasangkan kekuatan dan kelemahan AZKO dengan peluang dan ancamannya. Keempat alternatif yang dihasilkan tidak dapat dijalankan bersamaan dengan sumber daya penuh karena laba AHI dari kegiatan operasi belum pulih. Oleh karena itu, setiap alternatif dinilai pro, kontra dan *trade-off*-nya sebelum dipilih.`);
p(`Berikut adalah pro dan kontra setiap alternatif strategi beserta rekomendasinya.`);
table({
  caption: 'Tabel 2. Pro dan Kontra Alternatif Strategi AZKO',
  widths: [2000, 2450, 2450, 1945], keepRows: 0,
  head: ['Alternatif strategi', 'Pro', 'Kontra', 'Rekomendasi'],
  rows: [
    ['A. Membuka format toko yang lebih kecil di kota lapis kedua dan ketiga (S1, S2 dengan O1, O2)', 'Luar Jawa menyumbang 39% penjualan dan AHI bebas menentukan format.', 'SSSG luar Jawa hanya 0,6%, SSSG MR.DIY negatif dan penjualan toko besar dapat berkurang.', 'Diuji terbatas pada 2028 dan diperluas apabila target tercapai.'],
    ['B. Membangun ekuitas merek AZKO dan memperkuat merek produk sendiri (W1, W4 dengan O1)', 'Menjawab kelemahan utama AZKO dan menjadi syarat keunggulan berkelanjutan.', 'Beban iklan menekan laba jangka pendek dan hasilnya sulit diukur.', 'Prioritas pertama mulai 2027.'],
    ['C. Mempertahankan pelanggan di wilayah sekitar toko Ace Hardware (S1, S2, S3 dengan T1)', 'Toko Ace Hardware baru 2 toko sehingga biaya bertahan terbatas.', 'Dapat memicu persaingan promosi dengan MAP.', 'Prioritas kedua tanpa potongan harga yang dalam.'],
    ['D. Menghindari perang harga dan menjaga disiplin biaya (W2, W3 dengan T2, T3)', 'Margin dan kas tetap terjaga.', 'Pembeli yang peka harga dapat berpindah ke MR.DIY dan penghematan dapat mengurangi iklan.', 'Dijalankan sebagai batas, kecuali pada anggaran iklan.'],
  ],
  source: 'Sumber: Gambar 9; [[ahi26p]]; [[dekimpe23]]; [[diy26]]; [[maesen23]]; [[map26b]], diolah.',
});
p(`Berdasarkan Tabel 2 dapat diketahui bahwa tidak ada alternatif strategi yang bebas dari kelemahan. Alternatif B menjadi prioritas pertama karena merek toko merupakan syarat keunggulan berkelanjutan pada analisis VRIN, sedangkan iklan AZKO turun pada analisis *strategy diamond*. Alternatif C menjadi prioritas kedua karena toko Ace Hardware baru berjumlah 2 toko ([[map26b]]). Menurut [[maesen23_n]], toko petahana dapat menekan kehilangan penjualan akibat pendatang baru dengan memperluas ragam produk dan promosi di dalam toko, bukan dengan potongan harga yang dalam.`);
p(`Alternatif A tidak direkomendasikan untuk dijalankan secara penuh pada 2027. Rekomendasi ini berbeda dengan rencana manajemen yang menargetkan 40–45 toko AZKO baru dalam satu tahun ([[ahi26p]]). Penambahan toko yang cepat memperbesar beban tetap, sedangkan beban tetap merupakan penyebab utama penurunan laba 2025 pada Gambar 8. Ekspansi yang lebih lambat tersebut memiliki *trade-off*, yaitu pertumbuhan penjualan yang lebih rendah pada jangka pendek dan kesempatan bagi MR.DIY untuk lebih dahulu menguasai kota lapis kedua.`);

h2('3.2 Generic Strategy: Best-Cost Provider');
p(`Strategi terpilih menempatkan AZKO pada posisi *best-cost provider*. Menurut [[thompson_n]], *best-cost provider* menawarkan produk dengan kualitas yang setara dengan pesaing unggulan pada harga yang lebih rendah. Posisi tersebut menguntungkan karena AZKO tidak bersaing langsung dengan harga MR.DIY. Menurut [[keller22_n]], merek privat berharga murah kurang efektif untuk menghadapi peritel diskon, sedangkan merek privat premium memberikan margin dan citra yang lebih baik. Selain itu, [[safeer22_n]] menemukan bahwa merek lokal di negara berkembang dapat membangun niat beli melalui persepsi kelokalannya. Namun, posisi tersebut memiliki risiko *stuck in the middle*, yaitu AZKO dinilai lebih mahal daripada MR.DIY dan kurang dikenal dibandingkan Ace Hardware. Risiko tersebut meningkat apabila harga AZKO terus naik, sedangkan kenaikan penjualan pada 2026 sebagian berasal dari kenaikan harga jual rata-rata ([[ahi26p]]).`);

h2('3.3 Strategy Diamond');
p(`Strategi terpilih dirangkum kembali dengan *strategy diamond* agar kelima elemennya saling menguatkan ([[hambrick]]). Kelima elemen strategi AZKO untuk 2027–2029 digambarkan pada Gambar 10.`);
fig(Object.assign({ caption: 'Gambar 10. Strategy Diamond AZKO 2027–2029', source: 'Sumber: [[hambrick]]; Tabel 2, diolah.' }, F('diamond')));
p(`Berdasarkan Gambar 10 dapat diketahui bahwa perbaikan terbesar terdapat pada elemen *staging*. Berbeda dengan kondisi pada Gambar 6, *staging* yang direkomendasikan mendahulukan merek dan wilayah sekitar toko Ace Hardware pada 2027, kemudian uji format toko kecil pada 2028 dan perluasan format tersebut pada 2029. Tahapan tersebut dipilih agar beban membangun merek tidak bersamaan dengan belanja modal untuk format baru. *Economic logic* strategi tersebut adalah margin dari merek sendiri tanpa royalti.`);

// =============== IV ===============
h1('IV. STRATEGIC IMPLEMENTATION');
h2('4.1 Pelaksanaan Keputusan 2024–2026');
p(`Keputusan AHI dilaksanakan dalam tiga tahap selama 2024–2026 sebagai berikut, dengan kronologi lengkap pada Lampiran B.`);
ol([
  `**Persiapan (2024).** AHI mengganti nama perseroan, mengumumkan keputusan dan mengalihkan mata uang pembelian impor ke yuan ([[ahi24]]).`,
  `**Peluncuran (2025).** AZKO diluncurkan pada 1 Januari 2025 dan konsep toko baru diterapkan secara bertahap ([[ahi24]]; [[ahi25ar]]).`,
  `**Penyesuaian (2026).** AHI menaikkan harga jual rata-rata dan menetapkan target 40–45 toko AZKO baru ([[ahi26p]]).`,
]);
p(`Pelaksanaan tersebut memiliki kelebihan pada penerimaan pelanggan. Toko, produk dan tenaga penjual AZKO tetap sama seperti sebelum pergantian nama ([[ahi24]]). Menurut [[kusuma_n]], keakraban konsumen dengan perusahaan memengaruhi penilaian legitimasi terhadap pemain baru. Keakraban tersebut terlihat pada tingkat konversi pengunjung yang naik 5,9% dan nilai belanja yang naik 2,3% pada kuartal I 2026 ([[ahi26q1]]). Hal ini sejalan dengan [[ramos24_n]] yang menyatakan bahwa tantangan terbesar pergantian merek di negara berkembang adalah penerimaan pelanggan.`);
p(`Pelaksanaan tersebut juga memiliki dua kelemahan. Kelemahan pertama adalah iklan yang diturunkan pada masa pengenalan merek, yaitu dari 1,72% dari penjualan pada 2025 menjadi 0,9% pada kuartal I 2026 ([[ahi25]]; [[ahi26q1]]). Kelemahan kedua adalah alasan keputusan yang terlambat dikomunikasikan karena persyaratan baru dari pemilik merek baru disampaikan kepada publik pada Oktober 2026 ([[safitri]]).`);

h2('4.2 Rencana Perbaikan 2027–2029');
p(`Kelemahan pelaksanaan dan hasil evaluasi alternatif strategi dijawab dengan lima program perbaikan untuk 2027–2029 yang disajikan pada Tabel 3.`);
table({
  caption: 'Tabel 3. Rencana Perbaikan Implementasi 2027–2029',
  widths: [1850, 2650, 1000, 1545, 1800], keepRows: 0,
  head: ['Program', 'KPI dan target', 'Waktu', 'Penanggung jawab dan sumber daya', 'Risiko dan mitigasi'],
  rows: [
    ['1. Membangun ekuitas merek AZKO', 'Iklan minimal 1,5% dari penjualan; preferensi merek di atas Ace Hardware', '2027', 'Direktur pemasaran', 'Laba tertekan; iklan dipusatkan pada wilayah prioritas'],
    ['2. Mempertahankan wilayah sekitar toko Ace Hardware', 'SSSG toko di sekitar toko Ace Hardware maksimal 1 poin di bawah rata-rata', '2027', 'Direktur operasional; program loyalitas', 'Persaingan promosi; promosi dibatasi pada produk pembanding'],
    ['3. Menguji format toko yang lebih kecil', 'Toko seluas 1.500–2.000 m² dengan balik modal maksimal 3 tahun', 'Uji 2028; perluasan 2029', 'Tim ekspansi yang terpisah', 'Penjualan toko besar berkurang; perluasan dihentikan bila target tidak tercapai'],
    ['4. Memperlambat penambahan toko', 'Toko baru maksimal 25 per tahun; penjualan per toko tidak turun', '2027–2028', 'Direktur ekspansi', 'Pangsa pasar berkurang; lokasi baru dipilih secara selektif'],
    ['5. Menjaga margin dan disiplin biaya', 'Margin kotor minimal 47,5%; beban usaha maksimal 39% dari penjualan', '2027–2028', 'Direktur keuangan dan pengadaan', 'Rupiah melemah; lindung nilai dan penambahan pemasok'],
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
p(`Berdasarkan Tabel 4 dapat diketahui bahwa penjualan AZKO pulih lebih cepat dibandingkan pembandingnya. SSSG AZKO naik dari −4,2% pada 2025 menjadi 2,4% pada sembilan bulan pertama 2026, sedangkan SSSG MR.DIY masih sebesar −0,2%. Hal ini menunjukkan bahwa pergantian merek tidak merusak penjualan toko AZKO. Namun, dampak pergantian merek terlihat pada harga saham. Harga saham ACES turun 48,1% selama 2025, yaitu dari Rp790 menjadi Rp410 ([[ahi25ar]]). Penurunan tersebut berbeda dengan hasil penelitian [[kaul22_n]] yang menemukan reaksi harga saham yang positif setelah pengumuman nama dan logo baru pada bank di India.`);

h2('5.2 Impact Report bagi Pemangku Kepentingan dan Masyarakat');
p(`Dampak keputusan juga dialami oleh konsumen, karyawan, pemegang saham dan masyarakat. Bagi konsumen, toko dan layanan tetap tersedia, tetapi harga jual rata-rata naik pada 2026 ketika daya beli melemah ([[ahi26p]]; [[niam26]]). Bagi karyawan, penghematan biaya melalui pembekuan rekrutmen menurunkan jumlah karyawan dari 14.597 orang menjadi 14.058 orang ([[ahi25]]). Bagi pemegang saham, dividen atas laba 2025 tetap dibagikan sebesar Rp548,02 miliar atau sekitar 82% dari laba bersih ([[ahi26fs]]). Bagi masyarakat, keputusan AHI menambah pilihan merek karena Ace Hardware kembali melalui MAP ([[map26a]]). Sementara itu, narasi "brand karya anak bangsa" perlu disampaikan secara akurat karena sebagian besar produk AHI diimpor dari China ([[ahi24]]).`);

h2('5.3 Winning Strategy Test dan Evaluasi Kritis');
p(`Keputusan AHI dievaluasi dengan tiga *winning strategy tests*, yaitu uji kesesuaian, uji keunggulan bersaing dan uji kinerja ([[thompson]]). Uji kesesuaian terpenuhi sebagian karena keputusan sesuai dengan kemampuan internal AHI, tetapi dijalankan ketika permintaan melemah. Uji keunggulan bersaing belum terpenuhi karena merek AZKO belum memenuhi kriteria sulit ditiru pada analisis VRIN. Uji kinerja juga belum terpenuhi sepenuhnya. Laba usaha sembilan bulan pertama 2026 sebesar Rp798 miliar sudah melampaui laba usaha periode yang sama pada 2024 sebesar Rp748 miliar ([[ahi26p]]). Namun, tanpa keuntungan selisih kurs sebesar Rp151,6 miliar, laba usaha tersebut sekitar Rp647 miliar dan masih di bawah tahun 2024 ([[ahi26fs]], diolah).`);
p(`Hasil ketiga uji tersebut menunjukkan bahwa keputusan AHI belum dapat dinyatakan berhasil. Keputusan tersebut dilemahkan oleh royalti yang hanya 0,5% dari penjualan untuk merek yang sudah dikenal selama 29 tahun dan oleh berpindahnya merek tersebut ke pesaing. Namun, keputusan tersebut didukung oleh persyaratan baru pemilik merek yang berada di luar kendali AHI dan oleh biaya bersih pergantian merek yang hanya 2,4% dari penurunan laba 2025.`);
p(`Kelemahan AHI lebih banyak terdapat pada pelaksanaan dibandingkan pada arah keputusan. AHI menambah toko ketika penjualan per toko turun dan menurunkan iklan ketika merek baru belum kuat. Pelaksanaan tersebut berbeda dengan kasus Aqua yang dibahas dalam perkuliahan, yaitu Aqua tetap menjaga posisi harga premiumnya pada masa pandemi dan tidak mengurangi investasi merek.`);

h2('5.4 Risiko dan Horizon Waktu');
p(`Strategi yang direkomendasikan memiliki tiga risiko utama. Risiko pertama adalah rupiah dan daya beli yang terus melemah sehingga margin tertekan karena sebagian besar produk AHI diimpor ([[ahi24]]; [[bijisdor]]). Risiko tersebut dikendalikan dengan lindung nilai dan penambahan pemasok. Risiko kedua adalah Ace Hardware menambah toko lebih cepat, yang dikendalikan dengan program loyalitas di wilayah sekitar toko Ace Hardware. Risiko ketiga berasal dari rekomendasi paper ini, yaitu investasi merek yang tidak menaikkan preferensi pelanggan. Risiko tersebut dikendalikan dengan survei merek setiap kuartal sebagai dasar untuk melanjutkan atau mengalihkan anggaran.`);
p(`Berdasarkan seluruh analisis, keputusan AHI mengakhiri lisensi Ace Hardware memiliki dasar yang kuat dari sisi kemampuan dan kendali, tetapi belum terbukti dari sisi keunggulan bersaing dan kinerja. Keberhasilan keputusan tersebut baru dapat dinilai setelah 2028 karena perubahan identitas perusahaan memerlukan waktu 2–5 tahun ([[thompson]]). Oleh karena itu, manajemen AHI disarankan untuk mendahulukan pembangunan merek AZKO, mempertahankan pelanggan di wilayah sekitar toko Ace Hardware dan memperlambat penambahan toko sampai merek AZKO lebih kuat.`);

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
