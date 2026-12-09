// Isi paper AZKO v5. Markup: *miring*, **tebal**, ***tebal miring***, [[kunci]] = "Penulis, tahun", [[kunci_n]] = "Penulis (tahun)".
const B = [];
const h1 = t => B.push({ t: 'h1', text: t });
const h2 = t => B.push({ t: 'h2', text: t });
const p = t => B.push({ t: 'p', text: t });
const ol = items => B.push({ t: 'ol', items });
const table = o => B.push(Object.assign({ t: 'table' }, o));
const fig = o => B.push(Object.assign({ t: 'fig' }, o));

const META = {
  title: ['Analisis Keputusan Strategis PT Aspirasi Hidup Indonesia Tbk', 'Mengakhiri Lisensi Ace Hardware dan Beralih ke Merek AZKO'],
  name: 'Aulia Sisca Rahmadiyanti', nim: '25/574305/PEK/31789', kelas: 'SEMBA 51A',
  docTitle: 'Term Paper Strategic Management: Keputusan AZKO',
};

const EXEC = [
  `Pada 3 September 2024, PT Aspirasi Hidup Indonesia Tbk (AHI) mengumumkan tidak akan memperpanjang lisensi Ace Hardware yang habis pada akhir tahun itu. Mulai 1 Januari 2025, 245 toko Ace di 75 kota berganti nama menjadi AZKO ([[puspadini]]; [[fikri]]). Paper ini menelaah keputusan tersebut dari empat sisi: alasan di baliknya, cara pelaksanaannya, dampaknya bagi perusahaan dan masyarakat, serta bagian yang keliru dan perlu diperbaiki.`,
  `Royalti yang dihemat ternyata hanya sekitar 0,5% penjualan. Oleh karena itu, keputusan ini lebih tepat dibaca sebagai pergantian kendaraan strategi (*vehicle*) daripada penghematan biaya. Lisensi masuk akal pada 1996, ketika AHI masih belajar menjalankan ritel modern. Setelah 29 tahun, pengetahuan itu sudah dikuasai sendiri, sementara merek Ace tetap milik pihak lain dan bisa berpindah ke pesaing. Kemungkinan itu terbukti ketika Mitra Adiperkasa membuka toko Ace pertamanya pada Juli 2026 ([[nabila26]]).`,
  `Penurunan penjualan toko yang sama pada 2025 sebesar 4,2% sebagian besar berasal dari industri, sebab MR.DIY yang tidak berganti merek turun dengan besaran yang hampir sama. Kesalahan AHI justru ada pada eksekusi. Anggaran iklan dipotong saat merek baru belum mapan, dan laba 2026 ikut terangkat oleh keuntungan kurs. Rekomendasinya, AZKO diposisikan sebagai *best-cost provider*, sedangkan NEKA dijalankan sebagai unit terpisah dengan syarat kelayakan per toko. Lima program perbaikan disusun lengkap dengan KPI, penanggung jawab, dan mitigasi risiko.`,
];
const KEYWORDS = 'AZKO, Ace Hardware, lisensi merek, *vehicle* strategi, siklus hidup industri, transferabilitas sumber daya, *impact report*.';

// =============== I ===============
h1('I. COMPANY AND INDUSTRY CONTEXT');
h2('1.1 Profil Perusahaan');
p(`AHI, dengan kode saham ACES, adalah peritel perlengkapan rumah dan gaya hidup milik Kawan Lama Group. Toko pertamanya dibuka di Karawaci pada 1996 dengan nama Ace Hardware ([[agustiyanti]]). Pada akhir 2025 AHI mengelola 265 toko AZKO, 78 toko Toys Kingdom, dan 10 toko NEKA di lebih dari 90 kota ([[ahi25]]). Penjualannya terdiri atas perbaikan rumah 56%, gaya hidup 40%, dan mainan 4%, dengan 52 merek sendiri seperti Krisbow, KRIS, dan STORA ([[ahi24]]; [[ahi25]]). AHI pada dasarnya menjalankan satu bisnis sehingga setiap keputusan soal merek langsung terlihat di laporan keuangannya.`);

h2('1.2 Kondisi Industri Ritel Perlengkapan Rumah');
p(`Permintaan di kategori ini melemah justru pada saat AHI menyiapkan merek baru. Indeks penjualan riil Bank Indonesia untuk kelompok perlengkapan rumah tangga lainnya turun pada 12 dari 15 triwulan sejak 2023 (Gambar 1). Kelas menengah, yang menjadi pasar utama AHI, menyusut dari 57,33 juta orang pada 2019 menjadi 47,85 juta orang pada 2024 ([[siswanto]]).`);
fig({ caption: 'Gambar 1. Pertumbuhan Indeks Penjualan Riil Perlengkapan Rumah Tangga Lainnya per Triwulan (% yoy)', path: 'fig/fig2.png', w: 5.2, h: 2.2, source: 'Sumber: [[bi26]], diolah.' });
p(`Di tengah pasar yang menyusut, format kecil berharga murah justru berkembang pesat. MR.DIY menambah toko dari 961 pada akhir 2024 menjadi 1.416 pada September 2026. Pendapatannya selama sembilan bulan 2026 mencapai Rp7,19 triliun, lebih besar daripada penjualan AHI pada periode yang sama sebesar Rp6,86 triliun ([[diy25]]; [[diy26]]; [[awalia]]). Pemain bertoko besar seperti Mitra10 tumbuh pelan, dan IKEA masih merugi hingga 2025 ([[alfian]]; [[arief25]]). Merek Ace sendiri kembali ke Indonesia lewat Mitra Adiperkasa (MAP), dengan toko pertama di Sunter Mall pada akhir Juli 2026 ([[nabila26]]).`);

h2('1.3 Keputusan Mengakhiri Lisensi Ace Hardware');
p(`Inisiatif untuk berpisah datang dari AHI. Manajemen menyebut keputusan ini sebagai cara "menjawab tren pasar dan preferensi konsumen yang terus berubah" dan menegaskan bahwa kinerja keuangan tidak menjadi alasannya ([[idris]]; [[agustiyanti]]). MAP kemudian mengonfirmasi urutannya: prinsipal Ace baru menghubungi MAP setelah Kawan Lama Group memutuskan tidak melanjutkan kerja sama ([[nabila26]]).`);
p(`Perjanjian lisensi yang ditandatangani pada 21 Mei 1996 mewajibkan royalti dari pendapatan gerai dan memberi hak eksklusif membeli produk Ace ([[ace19]]). Ketika diperpanjang pada 19 Januari 2010 hingga 31 Desember 2024, perjanjian itu menambahkan dua kewajiban: pembelian barang minimum dalam dolar AS dan pembukaan sedikitnya dua toko baru per tahun ([[ahi24]]). Tabel 1 memperlihatkan besar royalti yang dibayarkan.`);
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
p(`Selama enam tahun, royalti yang dibayarkan berjumlah Rp242,8 miliar, sekitar 0,5% penjualan atau 5% laba bersih per tahun. Keputusan ini memenuhi tiga ciri keputusan strategis menurut Grant: penting, menuntut komitmen sumber daya besar, dan sulit dibalik ([[grant]]). Ciri ketiga paling jelas di sini karena setelah merek Ace dipegang MAP, AHI tidak punya jalan untuk kembali.`);

h2('1.4 Kinerja Sebelum dan Sesudah Keputusan');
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
p(`Lisensi dilepas ketika AHI sedang berada di puncak pemulihan setelah pandemi. Penjualan 2024 mencapai Rp8,58 triliun dengan pertumbuhan penjualan toko yang sama (*same store sales growth*, SSSG) 8,8% ([[ahi24]]). Setahun kemudian, penjualan hanya naik 0,7%, SSSG berbalik menjadi −4,2%, margin laba usaha turun dari 13,6% ke 10,1%, dan laba bersih turun 25% ([[ahi25]]). Belanja iklan naik dari 1,08% menjadi 1,72% penjualan, atau bertambah sekitar Rp56 miliar. Angka itu lebih besar daripada royalti yang dihemat.`);
p(`Sepanjang sembilan bulan pertama 2026, penjualan naik 8,3% menjadi Rp6,86 triliun dan laba bersih naik 25,7% menjadi Rp605 miliar ([[awalia]]). Kenaikan laba itu belum bisa dibaca sebagai pemulihan penuh. Laba tersebut hanya sekitar 5% di atas laba sembilan bulan 2024 sebesar Rp574,22 miliar, padahal AHI sudah membuka 27 toko baru pada 2025 dan 19 toko lagi hingga September 2026 ([[respati]]; [[ahi25]]; [[awalia]]). Laba semester I 2026 juga terbantu keuntungan selisih kurs sebesar Rp138 miliar dari investasi jangka pendek dalam dolar AS ([[susanto26]]).`);

// =============== II ===============
h1('II. STRATEGIC DIAGNOSIS');
h2('2.1 Strategic Problem');
p(`Masalah strategis disusun dengan kerangka ABC, yaitu posisi perusahaan saat ini, posisi yang ingin dicapai, dan cara mencapainya. AHI berada pada posisi peritel dengan 265 toko yang sudah memiliki merek sendiri, tetapi kehilangan nama yang dibangun selama 29 tahun dan kini harus bersaing dengan nama itu. Tujuan yang dinyatakan manajemen adalah menjadi "brand karya anak bangsa" yang memimpin pasar ([[ahi24]]). Pertanyaan pokoknya: bagaimana AHI memindahkan sumber keunggulan dari merek pinjaman ke aset miliknya sendiri, di pasar yang menyusut dan sedang diserbu format murah?`);

h2('2.2 Pengaruh Lingkungan Makro terhadap Industri');
p(`Faktor makro memengaruhi perusahaan melalui industrinya, bukan secara langsung. Tabel 3 karena itu menghubungkan setiap faktor dengan permintaan, biaya, atau aturan main industri.`);
table({
  caption: 'Tabel 3. Pengaruh Lingkungan Makro terhadap Ritel Perlengkapan Rumah 2023–2026',
  widths: [1350, 4695, 2800], keepRows: 0,
  head: ['Faktor', 'Bukti', 'Jalur pengaruh ke industri'],
  rows: [
    ['Politik dan hukum', 'Harga minimum US$100 untuk impor langsung lintas negara, pemblokiran Temu, dan penyederhanaan aturan impor menjadi 9 Permendag klaster ([[prayudhia]]; [[hanifa]]; [[ramalan]]). Upah minimum 2025 naik 6,5% dan upah minimum Jakarta 2027 naik 7,1% ([[arief24]]; [[binekasri]]).', 'Toko fisik terlindungi dari e-commerce lintas negara, tetapi biaya tenaga kerja toko naik setiap tahun.'],
    ['Ekonomi', 'Konsumsi rumah tangga tumbuh lebih lambat daripada PDB sejak 2023 ([[ramli]]; [[liman]]; [[saputra]]; [[silfia]]). Rupiah melemah dari Rp16.132 menjadi Rp18.396 per dolar AS dan melemah 11,78% terhadap yuan pada 2026 ([[setiaji]]; [[perwitasari]]; [[widyatama]]). Penjualan rumah primer kuartal III 2026 turun 8,43% ([[setiawan]]).', 'Permintaan barang tidak pokok dan perbaikan rumah menyusut, sementara harga barang impor dari China naik.'],
    ['Sosial', 'Fenomena "rojali" dan pergeseran ke barang berharga satuan murah ([[syaharani]]). Kunjungan mal Jakarta turun sekitar 10% setelah Lebaran 2026 ([[putri]]).', 'Belanja berpindah dari toko di mal ke toko kecil yang dekat rumah.'],
    ['Teknologi', 'Shopee menguasai sekitar 54% dan Tokopedia bersama TikTok Shop sekitar 38% pasar e-commerce ([[subekti]]).', 'Harga makin mudah dibandingkan sehingga selisih harga cepat diketahui konsumen.'],
  ],
  source: 'Sumber: sumber yang disebut dalam tabel, diolah.',
});
p(`Jalur yang paling berat bagi AHI adalah jalur ekonomi karena menekan dua sisi sekaligus. Pembeli kelas menengah mengurangi belanja, sementara barang yang sebagian besar diimpor dari China menjadi lebih mahal. Pengaruh ini menimpa semua peritel. Perbedaannya, peritel yang berharga murah masih mendapat limpahan pembeli yang turun kelas, sedangkan AZKO tidak.`);

h2('2.3 Struktur Industri dan Faktor Kunci Keberhasilan');
table({
  caption: 'Tabel 4. Analisis Five Forces Ritel Perlengkapan Rumah dan Gaya Hidup',
  widths: [2000, 5345, 1500], centerCols: [2], keepRows: 0,
  head: ['Kekuatan', 'Bukti', 'Intensitas'],
  rows: [
    ['Persaingan antarpesaing', 'MR.DIY menambah 455 toko dalam 21 bulan dan pendapatannya sudah melampaui AHI ([[diy25]]; [[diy26]]; [[awalia]]). IKEA memangkas harga, dan Ace kembali melalui MAP ([[arief25]]; [[nabila26]]).', 'Sangat kuat'],
    ['Ancaman pendatang baru', 'KKV kembali setelah gerainya berganti nama menjadi OH!SOME, MINISO memiliki lebih dari 300 toko, dan MAP masuk dengan lisensi Ace ([[cnn]]; [[kkgroup]]; [[miniso]]).', 'Kuat'],
    ['Ancaman produk pengganti', 'Dua grup e-commerce menguasai sekitar 92% pasar, sebagian diredam pembatasan impor lintas negara ([[subekti]]; [[prayudhia]]).', 'Sedang–kuat'],
    ['Daya tawar pembeli', 'Biaya beralih rendah dan konsumen makin sensitif harga ([[syaharani]]).', 'Kuat'],
    ['Daya tawar pemasok', 'Produsen di China banyak dan AHI memegang 52 merek sendiri. Kewajiban membeli produk Ace dalam dolar AS berakhir bersama lisensi ([[ahi24]]).', 'Lemah'],
  ],
  source: 'Sumber: sumber yang disebut dalam tabel, diolah.',
});
p(`Kekuatan terbesar datang dari persaingan antarpesaing, dan keputusan AZKO ikut memperkuatnya. Selama lisensi berlaku, merek Ace tertutup bagi peritel lain. Setelah dilepas, merek itu menjadi jalan masuk bagi MAP, grup ritel besar yang sebelumnya tidak bermain di kategori ini. Di sisi pemasok, posisi AHI justru membaik karena bebas memilih pemasok dan sudah mengalihkan transaksi impor dari dolar AS ke yuan ([[ahi24]]). Dari peta kekuatan ini, faktor kunci keberhasilan di industri ini adalah harga yang dirasakan wajar, ragam produk, kedekatan toko dengan konsumen, kepercayaan pada merek, dan kemampuan menjual secara daring.`);

h2('2.4 Posisi Industri dalam Siklus Hidupnya');
p(`Grant menggambarkan ritel sebagai industri yang terus memperbarui diri. Toko berantai digantikan toko diskon, lalu *category killer*, *warehouse club*, dan ritel daring ([[grant]]). Pola yang sama terlihat di Indonesia. Format toko besar di mal yang dulu dibawa Ace Hardware sudah memasuki tahap matang, dengan permintaan riil yang turun dan kunjungan mal yang berkurang ([[bi26]]; [[putri]]). Gelombang baru datang dari toko kecil berharga murah. MR.DIY tumbuh di pinggiran kota besar dan kota lapis kedua, MINISO sudah memiliki lebih dari 300 toko, dan OH!SOME mencapai 100 toko dalam waktu singkat ([[nurdiana26]]; [[miniso]]; [[sasongko]]).`);
p(`Mengganti nama tidak mengubah tahap siklus yang sedang dihadapi format lamanya. Jika AZKO hanya menjadi Ace dengan nama baru, perusahaan akan memiliki merek baru di format yang sedang melambat. Oleh karena itu, kebebasan format yang diperoleh setelah lisensi berakhir lebih berharga daripada royalti yang dihemat ([[bri24]]). NEKA, dengan toko kurang dari 700 m² untuk pasar massal, adalah upaya AHI ikut dalam gelombang pembaruan tersebut ([[ahi25]]).`);

h2('2.5 Sumber Daya, Kapabilitas, dan Transferabilitas Keunggulan');
p(`Analisis internal menguji sumber daya AHI dengan kriteria VRIN: bernilai, langka, sulit ditiru, dan sulit digantikan ([[barney]]). Setiap sumber daya dipasangkan dengan kapabilitas yang menggerakkannya dan dibandingkan pesaing. Satu pertanyaan ditambahkan untuk kasus ini: apakah keunggulan tersebut ikut berpindah ketika nama Ace dilepas?`);
table({
  caption: 'Tabel 5. Uji VRIN dan Transferabilitas Sumber Daya AHI',
  widths: [2445, 2500, 1600, 2300], keepRows: 0,
  head: ['Sumber daya dan kapabilitas', 'Pembanding', 'Hasil VRIN', 'Ikut pindah ke AZKO?'],
  rows: [
    ['Merek Ace Hardware dan kesadaran merek selama 29 tahun', 'Merek global yang masih dinilai kuat oleh analis ([[usman26]])', 'Lolos keempatnya', 'Tidak; dibawa pemiliknya ke MAP.'],
    ['Pengetahuan ritel lokal: pemilihan lokasi, ragam produk, layanan', 'MAP menyebut segmen ini masih memerlukan proses pembelajaran ([[setiawanmap]])', 'Lolos keempatnya', 'Ya; melekat pada orang dan sistem AHI.'],
    ['Jaringan 265 toko di lebih dari 90 kota', 'Ace di bawah MAP baru 2 toko; MR.DIY 1.416 toko ([[nabila26]]; [[diy26]])', 'Lolos sebagian (masih bisa ditiru)', 'Ya; lokasi dan sewa tetap milik AHI.'],
    ['Sebanyak 52 merek sendiri dan pengadaan dari China', 'Margin kotor 47,6% vs MR.DIY 55,1% ([[ahi25]]; [[dwiantika]])', 'Lolos sebagian', 'Ya; tidak bergantung pada lisensi.'],
    ['Omnichannel: aplikasi, *Scan & Shop*, penjualan daring 12%', 'IKEA sekitar 4% ([[arief25]])', 'Bernilai, mudah ditiru', 'Ya.'],
  ],
  source: 'Sumber: [[ahi24]]; [[ahi25]]; sumber yang disebut dalam tabel, diolah.',
});
p(`Tabel 5 memperlihatkan hal yang bertolak belakang. Sumber daya yang paling kuat, yaitu merek Ace, justru satu-satunya yang tidak bisa dibawa. Sebaliknya, sumber daya yang ikut pindah belum semuanya sulit ditiru. Peteraf menyebut syarat keunggulan berkelanjutan adalah sumber daya yang tidak mudah berpindah tangan, dan merek berlisensi gagal memenuhi syarat itu ([[peteraf]]). Pertanyaannya, apakah merek saja cukup? Untuk Coca-Cola, jawaban di kelas adalah tidak; skala, ketersediaan produk, dan kerumitan yang sulit ditiru yang membuatnya bertahan. Hal serupa berlaku bagi AZKO. Keunggulannya bertumpu pada pengetahuan lokal dan jaringan toko, sedangkan nama di papan hanya pintu masuknya.`);

h2('2.6 Mengapa Keputusan Itu Diambil');
p(`Diagnosis di atas menjawab pertanyaan "mengapa". Pada 1996, lisensi adalah *vehicle* yang tepat. AHI belum memiliki pengetahuan ritel modern, dan lisensi memberinya merek, sistem, dan akses produk sekaligus. Logikanya sama dengan contoh McDonald's di kelas: untuk mencapai visi, perusahaan tidak harus memakai kendaraan sendiri. Masalahnya, nilai kendaraan pinjaman menurun ketika pengetahuannya sudah berpindah. Pemegang waralaba di Indonesia yang leluasa menyesuaikan produk membangun pengetahuan lokal yang bernilai ([[khoirunnisa]]). Kemitraan antarperusahaan juga cenderung diakhiri ketika strategi salah satu pihak berubah dan keunikan sumber daya kemitraan berkurang ([[cui]]).`);
p(`Bukti bahwa pengetahuan itu sudah berpindah terlihat dari pernyataan manajemen. AHI disebut sudah "memiliki armada logistik dan tenaga penjualan sendiri, dengan produk-produk hasil karya sendiri" ([[ahi24]]). Pada saat yang sama, pemilik merek mengajukan "sejumlah persyaratan baru", dan direktur AHI Teresa Wibowo mempertanyakan "apakah sepadan jika kami terus membayar royalti dan biaya lainnya untuk mempertahankan sebuah nama?" ([[safitri]]). Ketergantungan pada pihak yang bisa mengubah syarat sepihak adalah alasan klasik perusahaan memutus kemitraan ([[hillman]]), terlebih bagi pemegang waralaba dengan banyak unit ([[dant]]).`);
p(`Dalam kerangka eksplorasi dan eksploitasi, AHI selama 29 tahun mengeksploitasi merek dan sistem milik pihak lain. AZKO adalah eksplorasi, yaitu membangun kapabilitas merek sendiri dengan hasil yang lebih lambat dan lebih tidak pasti ([[march]]; [[almahendra]]). Kasus McDonald's dan Toni Jack's menunjukkan risikonya. Pada 2009 pemegang waralaba McDonald's di Sarinah mengganti nama gerainya menjadi Toni Jack's, tetapi gerai itu bangkrut pada awal 2011 dan McDonald's kembali di lokasi yang sama ([[saepudin]]; [[husaini]]). Bedanya, AHI sudah memiliki merek produk, armada logistik, dan tenaga penjual sendiri sebelum berpisah ([[ahi24]]). Keputusan AHI karena itu dapat dibenarkan, asalkan merek baru dibangun dengan serius.`);

// =============== III ===============
h1('III. HOLISTIC STRATEGIC RECOMMENDATION');
h2('3.1 Opsi Strategis dan Trade-off');
p(`Setiap opsi dinilai dari logika ekonominya, yaitu apakah menaikkan pendapatan atau menurunkan biaya, dan dari kemampuannya lolos tiga *winning strategy tests*: kesesuaian, keunggulan bersaing, dan kinerja ([[thompson]]).`);
table({
  caption: 'Tabel 6. Evaluasi Opsi Strategis',
  widths: [2600, 3045, 3200], keepRows: 4,
  head: ['Opsi', 'Logika ekonomi', 'Penilaian'],
  rows: [
    ['A. Kembali ke lisensi Ace', 'Memulihkan ekuitas merek lama.', 'Tertutup; lisensi kini dipegang MAP.'],
    ['B. AZKO saja di segmen menengah-atas', 'Margin tinggi dari merek sendiri.', 'Bertahan di format yang sedang melambat.'],
    ['C. AZKO bersaing harga dengan MR.DIY', 'Volume naik, harga turun.', 'Margin tergerus dan merek kehilangan arah.'],
    ['**D. AZKO** ***best-cost*** **dan NEKA terpisah**', 'Dua segmen dengan struktur biaya berbeda.', '**Dipilih**, dengan syarat kelayakan NEKA per toko.'],
  ],
  source: 'Sumber: analisis berdasarkan Bab II.',
});
p(`Opsi D tidak bebas biaya. Dua format berarti dua sistem harga, dua tim, dan risiko saling memakan penjualan. Biaya itu layak dibayar karena opsi B dan C sama-sama mengikat AHI pada format yang sedang melambat.`);

h2('3.2 Posisi AZKO dan Risiko Terjepit di Tengah');
p(`AZKO sebaiknya diposisikan sebagai *best-cost provider*, yaitu menawarkan kualitas dan ragam produk setara merek global dengan harga lebih rendah ([[thompson]]). Apakah AZKO terjepit di tengah antara MR.DIY dan merek global? Datanya belum mendukung kekhawatiran itu. Harga rata-rata belanja di AZKO sekitar Rp400–600 ribu, sedangkan di MR.DIY di bawah Rp100 ribu sehingga keduanya melayani kebutuhan yang berbeda ([[soenarso24b]]). SSSG AZKO juga selalu sekitar 3 poin di atas MR.DIY sepanjang 2024–2026 (Tabel 9). Risiko terjepit justru lebih besar pada NEKA. Pada tujuh barang pembanding, harga NEKA lebih mahal daripada MR.DIY untuk empat barang ([[bri26]]). Lini berharga murah terbukti gagal melawan peritel diskon jika harganya tidak benar-benar bersaing ([[vroegrijk]]).`);
p(`Batas posisi *best-cost* AZKO juga perlu dijaga. Kenaikan harga pada sekitar 10.000 SKU pada 2026 memang diterima tanpa penurunan volume yang berarti ([[awalia]]). Namun, setiap kenaikan harga mendorong AZKO menjauh dari "*best-cost*" dan mendekati merek global, posisi yang kini diisi Ace melalui MAP.`);

h2('3.3 AZKO dan NEKA: Mengapa Harus Dipisah');
p(`Pertanyaan di kelas tentang Garuda dan Citilink berlaku di sini: mengapa tidak digabung saja? Garuda dan Citilink dipisah karena konfigurasi rantai nilainya berbeda; perbedaan segmen saja tidak cukup menjadi alasan. AZKO dan NEKA mengalami hal yang sama. AZKO mengandalkan toko besar di mal, lebih dari 50.000 produk, dan layanan, sedangkan NEKA mengandalkan toko kurang dari 700 m², sekitar tujuh staf per toko, dan nilai belanja Rp80–100 ribu ([[ahi25]]; [[bri26]]). Tumpang tindih SKU keduanya kurang dari 5% ([[bri26]]). Jika NEKA dikelola dengan logika AZKO, biaya dan cara berpikirnya akan terbawa dan keunggulan biayanya hilang. Pemisahan unit eksploitasi dan unit eksplorasi di bawah satu visi dikenal sebagai *structural ambidexterity* ([[oreilly]]).`);

h2('3.4 Strategy Diamond');
p(`Tabel 7 merangkum strategi yang direkomendasikan ke dalam lima elemen *Strategy Diamond* ([[hambrick]]).`);
table({
  caption: 'Tabel 7. Strategy Diamond AHI 2027–2029',
  widths: [1900, 6945], keepRows: 5,
  head: ['Elemen', 'Pilihan strategis'],
  rows: [
    ['*Arenas*', 'AZKO: kota tier 1–2 dan kelas menengah-atas. NEKA: pinggiran kota dan luar Jawa untuk pasar massal.'],
    ['*Vehicles*', 'Pertumbuhan internal melalui toko baru dan merek sendiri, tanpa lisensi.'],
    ['*Differentiators*', 'AZKO: ragam lebih dari 50.000 produk, layanan, dan merek sendiri berkualitas. NEKA: harga dan kedekatan lokasi.'],
    ['*Staging*', 'Pada 2027 menjaga margin dan wilayah yang bersinggungan dengan Ace; 2028 memperluas NEKA bila syarat kelayakan terpenuhi; 2029 menerapkan konsep toko AZKO baru di seluruh jaringan.'],
    ['*Economic logic*', 'Margin merek sendiri tanpa royalti pada AZKO, ditambah volume berbiaya rendah dari NEKA.'],
  ],
  source: 'Sumber: analisis berdasarkan [[hambrick]] dan Bab II.',
});

// =============== IV ===============
h1('IV. STRATEGIC IMPLEMENTATION');
h2('4.1 Pelaksanaan Keputusan 2024–2026');
p(`Pelaksanaan keputusan AZKO berlangsung dalam tiga tahap. Kronologi lengkapnya ada di Lampiran B.`);
ol([
  `**Persiapan (Juni–Desember 2024).** Nama perseroan diganti menjadi PT Aspirasi Hidup Indonesia, dan keputusan melepas lisensi diumumkan pada 3 September 2024 ([[ahi24]]; [[puspadini]]). Sepanjang tahun itu AHI membentuk tim kerja khusus, merevitalisasi 11 gerai, dan mengalihkan mata uang impor ke yuan ([[ahi24]]).`,
  `**Peluncuran dan transisi (2025).** AZKO diluncurkan pada 1 Januari 2025, dan toko percontohan dibuka di Alam Sutera dan Kelapa Gading pada 9 Januari 2025 ([[fikri]]; [[ahi24]]). Papan nama ditargetkan berganti seluruhnya pada kuartal I 2025, sedangkan konsep toko baru diterapkan bertahap selama sekitar tiga tahun ([[wandira25]]). Ketika penjualan melemah, manajemen memangkas anggaran iklan dari 2,5% menjadi 1,5% penjualan dan membekukan rekrutmen ([[nabila25]]).`,
  `**Konsolidasi dan format baru (akhir 2025–2026).** NEKA mulai dibuka pada kuartal IV 2025 dan mencapai 10 toko pada akhir tahun ([[ahi25]]). Pada 2026 AHI menaikkan harga sekitar 10.000 SKU untuk menutup pelemahan rupiah dan menaikkan target toko AZKO baru menjadi 40–45 ([[awalia]]).`,
]);
p(`Dari sisi operasional, pelaksanaannya cepat dan rapi. AHI juga menjaga hal yang membuat pelanggan merasa akrab: toko, produk, dan tenaga penjual tetap sama, dan manajemen menyebut tenaga penjual AZKO "bukanlah orang asing" bagi keluarga Indonesia ([[ahi24]]). Penilaian legitimasi pragmatis terhadap pemain baru memang dipengaruhi oleh keakraban konsumen dengan perusahaan ([[kusuma]]). Kelemahannya ada pada alokasi sumber daya dan komunikasi. Anggaran iklan dipangkas ketika merek baru belum mapan, padahal *rebranding* akibat perubahan struktural menuntut dukungan karyawan dan kepemimpinan yang konsisten ([[muzellec]]; [[miller]]). Alasan yang sebenarnya, yaitu royalti dan persyaratan baru pemilik merek, baru dijelaskan terbuka pada Oktober 2026 ([[safitri]]).`);

h2('4.2 Rencana Perbaikan 2027–2029');
p(`Kelemahan pelaksanaan dan isu pada Bab II dijawab dengan lima program pada Tabel 8.`);
table({
  caption: 'Tabel 8. Rencana Perbaikan Implementasi 2027–2029',
  widths: [1850, 2650, 1000, 1545, 1800], keepRows: 0,
  head: ['Program', 'KPI dan target', 'Waktu', 'Penanggung jawab dan sumber daya', 'Risiko dan mitigasi'],
  rows: [
    ['1. Bangun ekuitas merek AZKO', 'Survei independen tiap kuartal; kesadaran dan preferensi AZKO di atas Ace di wilayah yang bersinggungan', 'Mulai triwulan I 2027', 'Direktur pemasaran; iklan minimal 1,5% penjualan', 'Laba tertekan; iklan dipusatkan ke wilayah prioritas'],
    ['2. Pertahanan wilayah Ace', 'SSSG toko AZKO dalam radius 5 km dari toko Ace maksimal 1 poin di bawah rata-rata nasional', '2027', 'Direktur operasional; program loyalitas dan jaminan harga 500 SKU', 'Perang harga; jaminan dibatasi pada SKU pembanding'],
    ['3. NEKA sebagai unit terpisah', 'Indeks harga terhadap MR.DIY maksimal 100 pada 200 SKU; margin kotor sekitar 45%; balik modal per toko maksimal 3 tahun', 'Uji kelayakan 2027; ekspansi 2028', 'Manajer umum NEKA; laporan laba rugi sendiri', 'Saling memakan penjualan; tumpang tindih SKU di bawah 5%'],
    ['4. Lindungi margin dari kurs', 'Margin kotor minimal 47,5%; lindung nilai yuan untuk 6–9 bulan impor', 'Mulai 2027', 'Direktur keuangan dan pengadaan', 'Biaya lindung nilai; pemasok didiversifikasi'],
    ['5. Disiplin biaya dan laba inti', 'Beban usaha maksimal 39% penjualan; penjualan per karyawan minimal Rp650 juta; laba inti tanpa kurs dilaporkan tiap kuartal', '2027–2028', 'Direktur keuangan', 'Layanan menurun; jadwal kerja mengikuti jam ramai'],
  ],
  source: 'Sumber: rancangan berdasarkan Bab II–III; target memakai pembanding pada Tabel 2 dan 9.',
});
p(`Program 2 memanfaatkan keterikatan pelanggan pada lokasi toko, yang terbukti menahan pelanggan ketika nama layanan berganti ([[collange]]). Kelima program dapat dibiayai dari kas Rp2,31 triliun dan rencana belanja modal 2026 sebesar Rp400–450 miliar ([[ahi25]]; [[nurmutia]]).`);

// =============== V ===============
h1('V. STRATEGIC IMPACT EVALUATION');
h2('5.1 Impact Report bagi Perusahaan');
p(`Dampak bagi perusahaan diukur dengan dua jenis tujuan. Tujuan keuangan bersifat *lagging* karena hanya mencatat hasil, sedangkan tujuan strategis seperti posisi pelanggan dan kapabilitas bersifat *leading* ([[kaplan]]). Agar dampak pergantian merek tidak tercampur dengan kondisi industri, SSSG AZKO dibandingkan MR.DIY dan dengan indeks penjualan kategori.`);
table({
  caption: 'Tabel 9. Metrik Dampak Keputusan terhadap Perusahaan',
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
p(`SSSG AZKO turun 13,0 poin pada 2025, sementara MR.DIY yang tidak berganti merek turun 12,7 poin. Penurunan sebesar itu sebagian besar berasal dari industri, yaitu basis 2024 yang tinggi dan daya beli yang melemah ([[ahi25]]). AZKO bahkan tetap unggul sekitar 3 poin di atas MR.DIY pada setiap periode. Dampak khas pergantian merek muncul di biaya. Pada kuartal I 2025, beban usaha naik menjadi 42,41% penjualan dan margin laba usaha turun menjadi 5,6% dari 11,9% ([[dermawan]]). Pasar modal bereaksi lebih keras; saham ACES turun 44,45% sepanjang 2025 karena beban *rebranding* dinilai berat ([[fadli]]). Investor cenderung menghukum perubahan identitas yang belum disertai bukti strategi yang jelas ([[zhao]]).`);

h2('5.2 Impact Report bagi Pemangku Kepentingan dan Masyarakat');
p(`Bagi konsumen, toko dan layanan tetap berjalan tanpa jeda. Kenaikan harga pada 2026 menambah beban di tengah daya beli yang lemah, dan analis Samuel Sekuritas menilai langkah itu berpotensi menekan daya beli pelanggan ([[susanto26]]). Bagi karyawan, pembekuan rekrutmen dan pemindahan karyawan ke toko baru menekan biaya tanpa pemutusan hubungan kerja yang diberitakan; jumlah karyawan turun dari 14.597 menjadi 14.058 orang ([[nabila25]]; [[ahi25]]). Pemegang saham tetap menerima dividen Rp548,02 miliar atas laba 2025, sekitar 82% laba bersih ([[purwanti]]).`);
p(`Dampak paling luas terjadi pada industri. Pasar yang semula hanya mengenal satu merek kini memiliki dua karena Ace hadir kembali melalui MAP dan AZKO tetap beroperasi dengan jaringan lama ([[zhafira]]). Dari sisi etika, narasi "karya anak bangsa" perlu dijaga konsistensinya karena sebagian besar produk AHI diimpor dari China ([[ahi24]]). Klaim yang tidak sepenuhnya akurat dapat merusak kepercayaan bila diketahui publik ([[thompson]]). Pelaporan dampak sosial dan lingkungan juga sebaiknya memakai ukuran konkret agar tidak sekadar menjadi pencitraan ([[norman]]).`);

h2('5.3 Evaluasi Kritis');
p(`Hasil tiga *winning strategy tests* masih beragam. Uji kesesuaian terpenuhi sebagian: strategi sesuai dengan kapabilitas internal, tetapi format menengah-atas di mal berada di tahap siklus yang melambat. Uji keunggulan bersaing belum terpenuhi karena merek AZKO belum lolos kriteria sulit ditiru (Tabel 5). Uji kinerja juga belum terpenuhi. Laba inti semester I 2026 tanpa kurs sebesar Rp283 miliar hampir sama dengan laba bersih semester I 2025 sekitar Rp293 miliar, yang dihitung dari pertumbuhan 33,3% ([[susanto26]]).`);
p(`Kegagalan kinerja perlu dipilah antara cacat strategi dan cacat eksekusi ([[thompson]]). Arah strateginya tepat. Bertahan dengan merek pinjaman berarti terus membayar royalti, menerima syarat baru, dan tetap menghadapi risiko merek itu berpindah. Cacatnya ada di eksekusi, dan ada empat hal yang mungkin keliru. Pertama, peluncuran bertepatan dengan menyusutnya kategori sehingga biaya transisi jatuh ketika penjualan tidak tumbuh. Kedua, anggaran iklan dipangkas di tengah masa peluncuran. Ketiga, harga NEKA belum cukup murah untuk melawan MR.DIY ([[bri26]]). Keempat, alasan keputusan terlambat dijelaskan kepada publik ([[safitri]]).`);
p(`Apa yang seharusnya dilakukan AHI? Kasus Aqua yang dibahas di kelas memberi petunjuk. Saat pandemi, Aqua tetap menjaga indeks harga premiumnya dan tidak mengorbankan merek demi laba kuartalan. AHI justru melakukan kebalikannya pada 2025. Laba jangka pendek dijaga dengan memangkas iklan, padahal ekuitas merek adalah satu-satunya jalan agar AZKO lolos uji sulit ditiru. Program 1 pada Tabel 8 dirancang untuk memperbaiki hal itu, dengan konsekuensi pemulihan laba yang lebih lambat.`);

h2('5.4 Risiko dan Horizon Waktu');
table({
  caption: 'Tabel 10. Peta Risiko dan Mitigasi',
  widths: [2000, 1100, 2945, 2800], keepRows: 4, centerCols: [1],
  head: ['Risiko', 'Tingkat', 'Pemicu', 'Mitigasi'],
  rows: [
    ['Pelemahan rupiah terhadap yuan', 'Tinggi', 'Rupiah melemah lebih dari 10% terhadap yuan ([[widyatama]]).', 'Lindung nilai, diversifikasi pemasok, dan porsi merek sendiri yang lebih besar.'],
    ['Ekspansi Ace melalui MAP', 'Sedang', 'MAP melampaui rencana 5–7 toko ([[nabila26]]).', 'Program pertahanan wilayah dan loyalitas pelanggan.'],
    ['Daya beli terus melemah', 'Tinggi', 'Indeks keyakinan konsumen turun di bawah 115 ([[rosman]]).', 'Tunda ekspansi NEKA dan pusatkan iklan di wilayah prioritas.'],
    ['NEKA terjepit di tengah', 'Sedang', 'Indeks harga terhadap MR.DIY di atas 100.', 'Hentikan pembukaan toko sampai syarat kelayakan terpenuhi.'],
  ],
  source: 'Sumber: rancangan berdasarkan Bab II; pemicu memakai data pada sumber yang disebut.',
});
p(`Pada 2027, fokus utama adalah menjaga margin dan wilayah yang bersinggungan dengan Ace. Pada 2028–2029, NEKA diperluas jika lolos syarat kelayakan, dan konsep toko AZKO baru diterapkan ke seluruh jaringan ([[wandira25]]). Ukuran keberhasilan jangka panjang, mulai 2030, adalah kemampuan AZKO bersaing tanpa bantuan nama global. Identitas dan budaya baru membutuhkan dua sampai lima tahun untuk terbentuk sehingga penilaian akhir atas keputusan ini baru wajar dilakukan setelah 2028 ([[thompson]]).`);
p(`Keputusan melepas lisensi Ace Hardware dapat dibenarkan karena kendaraan pinjaman sudah kehilangan nilainya dan pemilik merek mengajukan syarat baru. Penurunan kinerja 2025 sebagian besar berasal dari industri, sedangkan biaya khas pergantian merek muncul di beban usaha. Pekerjaan rumah AHI adalah memisahkan AZKO dan NEKA, menjaga investasi merek secara konsisten, dan menilai hasil dari ukuran *leading* sebelum ukuran keuangan.`);

// =============== LAMPIRAN ===============
const APP = [];
const ah = t => APP.push({ t: 'h2', text: t });
const ap = t => APP.push({ t: 'p', text: t });
const at = o => APP.push(Object.assign({ t: 'table' }, o));
ah('Lampiran A. Catatan Data');
ap(`Angka keuangan diambil dari laporan tahunan yang memuat laporan keuangan auditan. Berkas laporan keuangan di situs hubungan investor bertanda "Draft" di catatan kaki, tetapi angkanya sama dengan laporan tahunan. Laba bersih 2021 disajikan kembali menjadi Rp690,8 miliar dan laba bersih 2023 menjadi Rp770,4 miliar pada laporan tahun berikutnya; Tabel 2 memakai angka asli agar konsisten dengan dokumen tahun bersangkutan. Margin laba usaha dihitung dari laba usaha dibagi penjualan bersih. Data 2025 diambil dari presentasi hasil tahunan auditan ([[ahi25]]). Royalti 2025 nihil karena lisensi berakhir pada 31 Desember 2024.`);
ap(`Indeks penjualan riil Bank Indonesia bersifat riil dan mencakup sekitar 700 pengecer di sepuluh kota, sedangkan SSSG bersifat nominal. Tabel 9 karena itu dipakai untuk membandingkan arah, bukan besaran yang persis sama. Angka sembilan bulan 2026 berasal dari pemberitaan atas laporan keuangan interim yang belum diaudit ([[awalia]]).`);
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
    ['Kuartal IV 2025', 'NEKA mulai dibuka; 10 toko pada akhir 2025 ([[ahi25]]).'],
    ['Akhir Juli 2026', 'Toko Ace pertama di bawah MAP dibuka di Sunter Mall ([[nabila26]]).'],
    ['Oktober 2026', 'Direktur AHI menjelaskan alasan royalti dan persyaratan baru pemilik merek ([[safitri]]).'],
  ],
  source: 'Sumber: sumber yang disebut dalam tabel.',
});

module.exports = { META, EXEC, KEYWORDS, B, APP };
