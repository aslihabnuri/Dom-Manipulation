// Block types: h1, h2, p, table, fig, num. Inline: *italic*, [[key]] citation label.
const B = [];
const h1 = t => B.push({ t: 'h1', text: t });
const h2 = t => B.push({ t: 'h2', text: t });
const p = t => B.push({ t: 'p', text: t });
const table = o => B.push(Object.assign({ t: 'table' }, o));
const fig = o => B.push(Object.assign({ t: 'fig' }, o));
const num = items => B.push({ t: 'num', items });

// ================= 1 =================
h1('1. EXECUTIVE SUMMARY');
p(`PT Unilever Indonesia Tbk (UNVR) sedang mengubah dirinya dari perusahaan barang konsumsi dengan dua segmen menjadi perusahaan *pure-play Home and Personal Care* (HPC). Perubahan itu dijalankan lewat tiga pelepasan beruntun, yaitu es krim senilai Rp7 triliun, teh Sariwangi senilai Rp1,5 triliun, dan bisnis Foods dengan merek Bango serta Royco senilai Rp20,5 triliun yang disepakati pada 27 November 2026 ([[jg]]; [[fortune_teh]]; [[kat_deal]]). Laporan ini meninjau rangkaian tersebut sebagai satu keputusan strategis korporat, dengan pelepasan Foods sebagai sorotan utama.`);
p(`Diagnosis memakai kerangka yang dibahas di kelas, yaitu *SCP paradigm*, *Five Forces*, *VRIN test*, *value chain*, *benchmarking*, *BCG Matrix*, dan *nine-cell matrix*. Hasilnya menunjukkan dua fakta yang berlawanan arah. Di satu sisi, HPC tumbuh 8,2% dengan margin operasi 21,6%, sedangkan Foods tumbuh 4,3% dengan margin 17,7%, dan induk global sudah memutuskan keluar dari Foods ([[inv_bango]]; [[sec]]). Di sisi lain, Foods adalah unit dengan posisi bersaing terkuat, sedangkan pangsa pasar UNVR turun dari 38,5% menjadi 34,9% dalam setahun ([[kat_share]]). Artinya, UNVR menjual unit yang paling kuat untuk bertaruh pada arena yang paling diperebutkan.`);
p(`Penilaian laporan ini adalah bahwa arah keputusan dapat dibenarkan, tetapi pelaksanaannya belum aman. *Nine-cell matrix* menempatkan Foods pada sel yang lazimnya dipertahankan, sehingga pembenaran utama keputusan datang dari *strategic fit* dengan induk, bukan dari kelemahan unit. Laba sekali sebesar Rp14,24 triliun setara dengan kira-kira sembilan tahun laba Foods, tetapi manajemen belum menetapkan penggunaan dana maupun target pertumbuhan HPC ([[kat_deal]]).`);
p(`Karena itu, laporan ini merekomendasikan agar keputusan dilanjutkan dengan lima perbaikan: kebijakan alokasi dana yang diumumkan sebelum RUPSLB 29 Januari 2027, program penghapusan *stranded cost*, perjanjian layanan transisi dengan pembeli, papan skor pertumbuhan HPC yang terukur, serta perlindungan tertulis bagi petani binaan, karyawan, dan pemegang saham minoritas. Dampak keputusan dievaluasi dengan *balanced scorecard* dan *triple bottom line* pada tiga horizon waktu.`);

// ================= 2 =================
h1('2. COMPANY AND INDUSTRY CONTEXT');
h2('2.1 Profil Perusahaan dan Kronologi Portofolio');
p(`UNVR adalah anak usaha Unilever PLC yang memproduksi dan memasarkan produk perawatan rumah, perawatan tubuh, kecantikan, serta makanan di Indonesia. Unilever Indonesia Holding B.V. memegang 84,99% sahamnya, sedangkan publik memegang sekitar 14% ([[it_float]]). Hingga 2024 portofolionya bertumpu pada dua segmen yang berbagi distributor, tenaga penjual, dan fungsi pendukung, dengan segmen makanan dan minuman menyumbang 30,2% dari penjualan Rp42,97 triliun pada 2020 ([[kat_2020]]). Susunan itu menempatkan UNVR sebagai perusahaan dengan *related diversification*, sehingga setiap pelepasan akan menyentuh biaya bersama ([[thompson]]).`);
p(`Sejak akhir 2024 portofolio tersebut dipersempit lewat tiga pelepasan beruntun. Tabel 2.1 memperlihatkan bahwa nilai transaksinya membesar dari Rp7 triliun untuk es krim menjadi Rp20,5 triliun untuk Foods, sehingga total nilai ketiganya mencapai Rp29 triliun dalam tiga tahun. Hal tersebut menunjukkan bahwa pelepasan Foods bukan keputusan yang berdiri sendiri, melainkan puncak dari satu arah strategis yang konsisten.`);
table({
  caption: 'Tabel 2.1 Kronologi Pelepasan Portofolio UNVR 2024–2027',
  widths: [1250, 1750, 1000, 1150, 1500, 1287],
  head: ['Bisnis', 'Pembeli', 'Nilai', 'Perjanjian', 'Persetujuan pemegang saham', 'Penyelesaian'],
  rows: [
    ['Es krim', 'PT The Magnum Ice Cream Indonesia (afiliasi)', 'Rp7 triliun', '22 November 2024', 'RUPSLB dan RUPS Independen, 14 Januari 2025', '8 Desember 2025'],
    ['Teh Sariwangi', 'PT Savoria Kreasi Rasa', 'Rp1,5 triliun', '6 Januari 2026', 'Tidak memerlukan RUPS', '2 Maret 2026'],
    ['Foods (Bango, Royco)', 'PT McCormick Foods Indonesia', 'Rp20,5 triliun', '27 November 2026', 'RUPSLB, 29 Januari 2027', 'Target pertengahan 2027'],
  ],
  source: 'Sumber: [[jg]]; [[detik_rups]]; [[fortune_teh]]; [[kat_telaah]]; [[kat_deal]], diolah penulis.',
});
p(`Pelepasan ketiga adalah yang terbesar dan paling menentukan. Harga Rp20,5 triliun setara dengan 487% ekuitas per 30 September 2026 dan 4,75% di atas nilai pasar wajar Rp19,57 triliun menurut penilai independen ([[kat_deal]]). Transaksi mencakup merek Bango dan Royco, pabrik di Cikarang, hak kekayaan intelektual, dan karyawan terkait, tetapi tidak mencakup Buavita dan Lipton siap minum. Pembelinya, PT McCormick Foods Indonesia, baru didirikan pada 28 Agustus 2026 ([[lip_mcc]]). Dengan kata lain, transaksi lokal ini adalah turunan dari penggabungan Unilever Foods dengan McCormick di tingkat global yang diumumkan pada 31 Maret 2026 ([[sec]]; [[uweb]]).`);
h2('2.2 Kinerja Keuangan 2020–2026');
p(`Arah strategis tersebut lahir dari kinerja yang melemah selama lima tahun. Penjualan turun dari Rp42,97 triliun pada 2020 menjadi Rp35,1 triliun pada 2024, sedangkan laba bersih turun dari Rp7,16 triliun menjadi Rp3,36 triliun ([[kat_2020]]; [[kat_2025]]). Harga saham ikut turun 55,79% dalam lima tahun hingga Agustus 2026 ([[kat_telaah]]). Artinya, perusahaan sudah kehilangan lebih dari separuh labanya sebelum satu pun bisnis dilepas, sehingga pelepasan lebih tepat dibaca sebagai respons atas pelemahan, bukan sebagai penyebabnya. Tabel 2.2 dan Gambar 2.1 merangkum pola tersebut.`);
table({
  caption: 'Tabel 2.2 Kinerja Keuangan UNVR 2020–September 2026 (Rp triliun)',
  widths: [1937, 857, 857, 857, 857, 857, 857, 858],
  head: ['Ukuran', '2020', '2021', '2022', '2023', '2024', '2025', '9M 2026'],
  rows: [
    ['Penjualan bersih', '43,0', '39,5', '41,2', '38,6', '35,1', '31,9 a)', '25,8'],
    ['Laba bersih', '7,2', '5,8', '5,4', '4,8', '3,4', '7,6 b)', '4,2 c)'],
    ['Margin kotor (%)', '52,2', '49,6', '46,2', '49,7', '47,6', '46,9', '45,1'],
  ],
  center: true,
  source: 'Sumber: [[kat_2020]]; [[inv_2022]]; [[kat_2023]]; [[detik_reset]]; [[kat_2025]]; [[emiten]], diolah penulis. a) Operasi yang dilanjutkan, tanpa es krim dan teh. b) Termasuk laba pelepasan es krim Rp3,8 triliun. c) Termasuk laba operasi yang dihentikan. Catatan sumber tiap angka ada pada Lampiran B.',
});
fig({
  caption: 'Gambar 2.1 Penjualan dan Laba Bersih UNVR 2020–2025',
  path: 'fig/fig21.png', w: 5.5, h: 2.9,
  source: 'Sumber: Tabel 2.2, diolah penulis. *) Penjualan 2025 hanya operasi yang dilanjutkan; laba 2025 termasuk laba pelepasan es krim.',
});
p(`Pelemahan itu bersumber dari tiga tekanan yang datang hampir bersamaan. Pertama, seruan boikot terhadap merek multinasional menekan penjualan domestik sebesar 5,07% pada 2023 ([[kat_2023]]). Kedua, pangsa pasar turun dari 38,5% menjadi 34,9% dalam setahun karena pesaing lokal menjual lebih murah dan lebih agresif di *e-commerce* ([[kat_share]]). Ketiga, manajemen memilih membersihkan saluran distribusi pada 2024 dengan memangkas stok distributor sekitar 50% dan menata ulang harga, yang menurunkan harga 3,6% dan volume 5,2% ([[detik_reset]]). Hal tersebut menjelaskan mengapa 2024 menjadi titik terendah.`);
p(`Sementara itu, pemulihan 2025–2026 belum utuh. Laba bersih 2025 mencapai Rp7,64 triliun, tetapi Rp3,8 triliun di antaranya berasal dari pelepasan es krim ([[kat_2025]]; [[lip_efek]]). Pada sembilan bulan pertama 2026 penjualan naik 7,15% menjadi Rp25,75 triliun, namun margin kotor turun ke 45,1% dan jumlah karyawan sudah menyusut dari 4.266 menjadi 3.299 orang ([[emiten]]; [[detik_sari]]). Pola itu mengindikasikan bahwa volume mulai pulih, sedangkan profitabilitas inti belum.`);
h2('2.3 Struktur Industri');
p(`*SCP paradigm* menyatakan bahwa struktur pasar membentuk perilaku pelaku, lalu perilaku menentukan kinerja ([[bain]]). Dari sisi struktur, pasar barang konsumsi Indonesia tumbuh lambat dan makin padat: nilai penjualan hanya naik 2% dan volume turun 0,4% pada 2025, dan hanya 44% merek yang masih tumbuh ([[databoks]]; [[jawapos]]). Di kecantikan terdapat 1.684 industri kosmetik, dan porsi TikTok Shop dalam *e-commerce* kategori ini naik dari 17% pada 2023 menjadi 47% pada kuartal I 2026 ([[antara]]; [[cube]]). Dari sisi perilaku, pesaing menekan harga, misalnya Nuvo yang dijual sekitar 20% di bawah Lifebuoy ([[reuters]]). Ujungnya terlihat pada kinerja, yaitu margin kotor UNVR yang turun dari 52,2% menjadi 45,1%.`);
p(`Namun, struktur itu tidak seragam di kedua arena. Di bumbu dan kecap, Bango mencatat *Top Brand Index* 52,7% berbanding 29,8% milik ABC, dan Royco 33,75% berbanding 23,58% milik Masako ([[tbi_kecap]]; [[tbi_bumbu]]). Di sisi permintaan, kelas menengah menyusut dari 57,33 juta orang pada 2019 menjadi 47,85 juta pada 2024, sementara konsumsi rumah tangga hanya tumbuh 4,98% pada 2025 ([[kat_kelas]]; [[it_macro]]). Akibatnya, UNVR menghadapi konsumen yang makin peka harga, tepat di arena yang pesaingnya paling banyak.`);

// ================= 3 =================
h1('3. STRATEGIC DIAGNOSIS');
h2('3.1 Lingkungan Eksternal');
p(`Analisis lingkungan makro menunjukkan empat *driving forces* yang paling menentukan ([[thompson]]). Dari sisi ekonomi, daya beli melemah dan rupiah menyentuh Rp18.289 per dolar AS pada November 2026, sehingga bahan baku impor makin mahal ([[kat_rupiah]]). Dari sisi teknologi, hampir 40% rumah tangga kini membeli barang konsumsi secara daring ([[worldpanel]]). Dari sisi sosial, boikot mendorong sebagian konsumen muda memilih produk lokal ([[herani]]). Dari sisi regulasi, kewajiban halal bagi kosmetik diundur ke 17 Oktober 2028 ([[bpjph]]). Gabungan keempatnya membuat hambatan masuk di HPC makin rendah, sedangkan pembeli makin mudah berpindah.`);
p(`Tabel 3.1 menerapkan *Five Forces* pada dua arena tersebut ([[porter]]). Empat dari lima kekuatan lebih menekan di HPC daripada di Foods, terutama persaingan antarpemain dan ancaman pendatang baru. Perbandingan itu menghasilkan temuan yang tidak intuitif: arena yang dipertahankan UNVR justru lebih keras persaingannya daripada arena yang dilepas.`);
table({
  caption: 'Tabel 3.1 Five Forces pada HPC dan Foods',
  widths: [1500, 3218, 3219],
  head: ['Kekuatan', 'HPC', 'Foods (bumbu dan kecap)'],
  rows: [
    ['Persaingan antarpemain', 'Tinggi. Nuvo sekitar 20% lebih murah daripada Lifebuoy; hanya 44% merek tumbuh pada 2025.', 'Sedang. Bango dan Royco memimpin indeks merek dengan selisih lebar atas ABC dan Masako.'],
    ['Ancaman pendatang baru', 'Tinggi. Ada 1.684 industri kosmetik, dan *social commerce* menurunkan biaya masuk.', 'Rendah sampai sedang. Kebiasaan rasa dan jangkauan warung sulit ditiru.'],
    ['Ancaman substitusi', 'Sedang. Konsumen mudah beralih ke merek dan kemasan yang lebih murah.', 'Sedang. Bumbu segar dan racikan sendiri tetap menjadi pilihan.'],
    ['Daya tawar pembeli', 'Tinggi. Hampir 40% rumah tangga berbelanja daring dan mudah membandingkan harga.', 'Tinggi, tetapi kesetiaan pada rasa lebih kuat.'],
    ['Daya tawar pemasok', 'Sedang sampai tinggi. Bahan turunan sawit dan minyak bumi peka kurs; margin kotor kuartal III 2026 hanya 42,3%.', 'Sedang. Kedelai hitam dipasok jaringan petani binaan lokal.'],
    ['Simpulan', 'Lebih diperebutkan, tetapi tumbuh lebih cepat.', 'Lebih terlindung, tetapi tumbuh lambat.'],
  ],
  source: 'Sumber: [[reuters]]; [[jawapos]]; [[antara]]; [[worldpanel]]; [[bri]]; [[cnbc_malika]]; [[tbi_kecap]], diolah penulis.',
});
p(`Dari kedua analisis itu, *key success factors* di HPC bergeser ke tiga hal, yaitu harga yang terjangkau, kecepatan hadir di kanal digital, dan jangkauan ke toko tradisional ([[thompson]]). UNVR unggul pada faktor ketiga, tetapi tertinggal pada dua faktor pertama: harganya di atas pesaing lokal, sedangkan kategori perawatan kulit di TikTok Shop dan Shopee dipimpin Skintific dan Glad2Glow ([[reuters]]; [[cube]]). Dengan demikian, keunggulan lama UNVR tidak lagi menjamin kemenangan di arena yang dipilihnya.`);
h2('3.2 Lingkungan Internal');
p(`Dari sisi internal, pertanyaannya adalah sumber daya apa yang tersisa setelah Foods pergi. Tabel 3.2 menguji lima sumber daya utama dengan *VRIN test* ([[thompson]]). Hasilnya, satu-satunya sumber daya milik UNVR yang lolos keempat uji adalah merek Foods beserta jaringan pasokannya, yaitu sumber daya yang justru dilepas. Temuan ini mengindikasikan bahwa setelah transaksi selesai, keunggulan UNVR akan lebih bergantung pada sumber daya yang dikendalikan induk.`);
table({
  caption: 'Tabel 3.2 VRIN Test atas Sumber Daya Utama UNVR',
  widths: [1900, 700, 1000, 700, 1000, 2637],
  head: ['Sumber daya', 'V', 'R', 'I', 'N', 'Catatan'],
  rows: [
    ['Portofolio merek HPC', 'Ya', 'Sebagian', 'Ya', 'Tidak', 'Lifebuoy memimpin indeks sabun mandi (28,2% berbanding 10,5%), tetapi merek lokal yang lebih murah menjadi pengganti.'],
    ['Jangkauan distribusi ke toko tradisional', 'Ya', 'Ya', 'Ya', 'Sebagian', 'Dibangun puluhan tahun; skalanya selama ini ikut ditopang volume Foods.'],
    ['Akses riset dan teknologi global', 'Ya', 'Ya', 'Ya', 'Ya', 'Dimiliki induk, bukan UNVR.'],
    ['Merek Bango dan Royco beserta jaringan petani', 'Ya', 'Ya', 'Ya', 'Ya', 'Pemimpin kategori; dialihkan kepada McCormick.'],
    ['Kekuatan kas', 'Ya', 'Tidak', 'Tidak', 'Tidak', 'Kas proforma Rp24,04 triliun; mudah disamai pesaing bermodal besar.'],
  ],
  centerCols: [1, 2, 3, 4],
  source: 'Sumber: Diolah penulis berdasarkan [[thompson]]; [[tbi_sabun]]; [[kat_deal]]. V = *valuable*, R = *rare*, I = *inimitable*, N = *nonsubstitutable*.',
});
p(`Analisis *value chain* menunjukkan masalah kedua, yaitu biaya bersama. Foods dan HPC memakai tenaga penjual, distributor, dan fungsi pendukung yang sama, sehingga hilangnya sekitar seperempat penjualan tidak otomatis menghilangkan seperempat biaya. Unilever PLC memperkirakan *stranded cost* sebesar €400–500 juta di tingkat global, sedangkan UNVR belum mengungkapkan angka serupa ([[sec]]; [[kat_telaah]]). Penelitian [[defig_n]] menemukan bahwa biaya penyesuaian semacam itu bersifat sementara, tetapi kehilangan sinergi lebih persisten bila bisnis yang dilepas berkerabat dengan bisnis yang tersisa. Hal tersebut relevan karena kedua segmen UNVR berbagi saluran yang sama.`);
p(`Selain itu, *benchmarking* memberi ukuran seberapa jauh HPC harus memperbaiki diri. Margin kotor UNVR turun menjadi 45,1% pada sembilan bulan 2026, sedangkan Unilever PLC tanpa Foods mencatat margin kotor 48% ([[emiten]]; [[kat_telaah]]). Di pasar, harga pesaing lokal lebih rendah hingga sekitar 20% ([[reuters]]). Dengan demikian, UNVR terjepit dari dua arah: marginnya di bawah patokan induk, sedangkan harganya di atas pesaing.`);
h2('3.3 Analisis Portofolio');
p(`Kerangka portofolio menjelaskan mengapa keputusan ini dapat diperdebatkan. Dalam *BCG Matrix*, bisnis dengan pangsa relatif tinggi di pasar yang tumbuh lambat adalah *cash cow* yang lazimnya dipertahankan untuk membiayai bisnis lain ([[henderson]]). Tabel 3.3 menunjukkan bahwa Foods cocok dengan ciri itu, karena pertumbuhannya hanya 4,3% tetapi indeks merek Bango 1,8 kali dan Royco 1,4 kali pesaing terdekatnya. HPC tumbuh 8,2% dengan margin lebih tinggi, tetapi pangsanya baru mulai pulih, sehingga posisinya berada di antara *star* dan *question mark*. Artinya, UNVR melepas *cash cow* ketika *star*-nya belum pulih.`);
table({
  caption: 'Tabel 3.3 Perbandingan Foods dan HPC serta Klasifikasi BCG Matrix',
  widths: [2937, 2500, 2500],
  head: ['Ukuran', 'Foods', 'HPC'],
  rows: [
    ['Pertumbuhan penjualan', '4,3%', '8,2%'],
    ['Margin operasi', '17,7%', '21,6%'],
    ['Belanja modal terhadap penjualan', '3,7%', '2,6%'],
    ['Posisi merek terhadap pesaing terdekat', 'Bango 1,8 kali ABC; Royco 1,4 kali Masako', 'Lifebuoy 2,7 kali Biore'],
    ['Arah pangsa pasar', 'Pemimpin kategori', 'Turun dari 38,5% ke 34,9%, lalu naik 110 basis poin pada kuartal II 2026'],
    ['Klasifikasi', '*Cash cow*', 'Antara *star* dan *question mark*'],
  ],
  source: 'Sumber: [[inv_bango]]; [[tbi_kecap]]; [[tbi_bumbu]]; [[tbi_sabun]]; [[kat_share]]; [[kat_telaah]], diolah penulis. Posisi merek dihitung dari *Top Brand Index*, yaitu indeks merek dan bukan pangsa pasar.',
});
p(`Meskipun demikian, argumen manajemen memiliki dasar. Foods hanya tumbuh rata-rata 3% per tahun pada 2021–2025, menyumbang sekitar 25% pendapatan, dan menuntut belanja modal 3,7% dari penjualan, lebih tinggi daripada HPC yang 2,6% ([[warta]]; [[inv_bango]]). Dalam logika *resource fit*, unit yang tumbuh lambat tetapi lebih boros modal menyerap dana dan perhatian manajemen yang dibutuhkan unit inti ([[thompson]]). Sudut pandang itu menjelaskan mengapa pelepasan dapat dibaca sebagai langkah proaktif, bukan langkah bertahan.`);
p(`*Nine-cell matrix* memberi hasil yang searah dengan *BCG Matrix* ([[thompson]]). Dengan bobot dan rating pada Lampiran A, HPC memperoleh skor daya tarik industri 6,35 dan kekuatan bersaing 5,95, sedangkan Foods memperoleh 4,75 dan 7,50. Gambar 3.1 menempatkan Foods pada sel berprioritas tinggi dan HPC pada sel berprioritas menengah. Namun, hasil itu berubah bila bobot kecocokan dengan arah induk dinaikkan dari 0,15 menjadi 0,30, karena skor daya tarik HPC naik menjadi 6,82 dan masuk ke sel berprioritas tinggi, sedangkan Foods tetap berada pada selnya dengan skor 4,26. Uji kepekaan itu menegaskan dua hal: prioritas pada HPC bertumpu pada kecocokan dengan induk, dan matriks ini tidak pernah menempatkan Foods sebagai unit yang layak dilepas.`);
p(`Alasan yang tersisa, dengan demikian, adalah *strategic fit* dengan induk. Unilever PLC memilih menjadi perusahaan HPC murni dan menggabungkan Unilever Foods dengan McCormick pada nilai US$44,8 miliar, dengan porsi Unilever dan pemegang sahamnya sebesar 65% di entitas gabungan ([[sec]]). [[schmid_n]] menunjukkan bahwa pelepasan anak usaha asing perlu dibaca dari sudut portofolio induk, dan [[feldman_n]] menunjukkan bahwa keleluasaan induk mengatur unitnya dapat menaikkan kinerja. Namun, [[young_n]] mengingatkan bahwa di negara berkembang konflik tata kelola yang utama terjadi antara pemegang saham pengendali dan minoritas. Hal tersebut menjadikan pertanyaan kuncinya bukan apakah Foods lemah, melainkan apakah kepentingan induk dan kepentingan UNVR sebagai emiten Indonesia benar-benar searah.`);
fig({
  caption: 'Gambar 3.1 Posisi HPC dan Foods pada Nine-Cell Matrix',
  path: 'fig/fig31.png', w: 5.5, h: 3.6,
  source: 'Sumber: Penilaian penulis (Lampiran A). Ukuran lingkaran mengikuti porsi penjualan.',
});
h2('3.4 Ringkasan Diagnosis');
p(`Tabel 3.4 merangkum temuan eksternal dan internal tersebut ke dalam SWOT untuk keadaan setelah pelepasan ([[thompson]]).`);
table({
  caption: 'Tabel 3.4 Ringkasan SWOT Setelah Pelepasan',
  widths: [3968, 3969],
  head: ['Strengths', 'Weaknesses'],
  rows: [
    ['Merek HPC masih memimpin indeks merek; kas proforma Rp24,04 triliun; akses riset induk.', 'Pangsa pasar belum pulih; margin kotor 45,1%; bergantung pada satu segmen; biaya bersama tertinggal.'],
    ['**Opportunities**', '**Threats**'],
    ['Segmen premium sudah 32% pasar; *social commerce* tumbuh cepat; dana segar untuk investasi.', 'Merek lokal lebih murah; daya beli melemah; rupiah dan harga bahan baku; sentimen boikot.'],
  ],
  source: 'Sumber: Diolah penulis dari Bagian 2 dan 3; porsi premium dari [[kat_q3]].',
});
p(`Diagnosis tersebut mengerucut pada satu isu strategis. UNVR menukar laba berulang dari unit terkuatnya dengan dana sekali terima, lalu menggantungkan masa depannya pada arena yang paling diperebutkan. Pertukaran itu baru menciptakan nilai bila dana dan perhatian manajemen benar-benar dipakai untuk memperkuat HPC.`);

// ================= 4 =================
h1('4. HOLISTIC STRATEGIC RECOMMENDATION');
h2('4.1 Keputusan yang Dipilih Perusahaan');
p(`[[thompson_n]] menyebut empat pilihan bagi perusahaan terdiversifikasi, yaitu mempertahankan susunan bisnis, memperluas basis, melepas sebagian bisnis untuk mempersempit basis, atau merestrukturisasi portofolio. UNVR memilih pilihan ketiga dan melakukannya sampai tuntas. Presiden Direktur Benjie Yap menyebut transaksi ini langkah tegas untuk menjadi *pure-play* HPC pada tiga kategori, yaitu *Beauty and Wellbeing*, *Personal Care*, dan *Home Care* ([[cnbc_deal]]). Dalam kerangka *five generic competitive strategies*, arah itu berarti *broad differentiation* yang bertumpu pada segmen premium, yang kini mencakup 32% pasar ([[kat_q3]]). Pilihan itu menempatkan UNVR berhadapan langsung dengan pesaing yang memilih strategi biaya rendah.`);
h2('4.2 Alternatif dan Pembandingannya');
p(`Agar keputusan dapat dinilai, Tabel 4.1 membandingkannya dengan dua alternatif memakai enam kriteria berbobot. Melepas kepada McCormick memperoleh skor tertinggi, yaitu 3,65, karena unggul pada kecocokan dengan induk, nilai yang direalisasikan, dan prospek pertumbuhan. Namun, mempertahankan Foods tetap unggul pada stabilitas laba, risiko eksekusi, dan dampak pemangku kepentingan. Dengan demikian, keputusan perusahaan adalah pilihan terbaik di antara ketiganya, tetapi kemenangannya bergantung pada kriteria kecocokan dengan induk. Tanpa kriteria itu, mempertahankan Foods justru unggul dengan skor 2,70 berbanding 2,40 menurut hitungan penulis.`);
table({
  caption: 'Tabel 4.1 Pembandingan Alternatif dengan Kriteria Berbobot (skala 1–5)',
  widths: [2237, 800, 1600, 1650, 1650],
  head: ['Kriteria', 'Bobot', 'A. Mempertahankan Foods', 'B. Melepas kepada McCormick', 'C. Melepas lewat penawaran terbuka'],
  rows: [
    ['Kecocokan dengan arah induk', '0,25', '1', '5', '2'],
    ['Nilai yang direalisasikan', '0,20', '2', '4', '3'],
    ['Stabilitas laba', '0,20', '5', '2', '2'],
    ['Prospek pertumbuhan', '0,15', '2', '4', '4'],
    ['Risiko eksekusi', '0,10', '5', '3', '2'],
    ['Dampak pemangku kepentingan', '0,10', '5', '3', '4'],
    ['**Skor tertimbang**', '**1,00**', '**2,95**', '**3,65**', '**2,70**'],
  ],
  centerCols: [1, 2, 3, 4],
  source: 'Sumber: Penilaian penulis berdasarkan data Bagian 2 dan 3.',
});
h2('4.3 Rekomendasi Penulis');
p(`Berdasarkan pembandingan tersebut, laporan ini merekomendasikan agar pelepasan dilanjutkan, tetapi dengan syarat. [[lee_n]] menemukan dalam meta-analisis atas 94 studi bahwa pelepasan pada umumnya memperbaiki kinerja, namun hasilnya bergantung pada cara transaksi dijalankan dan pada sumber daya yang dimiliki perusahaan. [[vidal_n]] menambahkan bahwa pelepasan paling bermanfaat bila dilakukan untuk membebaskan sumber daya bagi pertumbuhan. Artinya, nilai keputusan UNVR tidak ditentukan pada hari penandatanganan, melainkan oleh apa yang dilakukan dengan dana dan perhatian yang terbebaskan. Lima syaratnya dirinci pada Bagian 5.3.`);

// ================= 5 =================
h1('5. STRATEGIC IMPLEMENTATION');
h2('5.1 Bagaimana Keputusan Dieksekusi');
p(`Eksekusi mengikuti pola yang sama pada ketiga pelepasan. Setiap transaksi dimulai dengan perjanjian pengalihan usaha, lalu dinilai penilai independen, diumumkan lewat keterbukaan informasi, dan bila melampaui ambang materialitas dibawa ke RUPSLB. Pada ketiganya harga berada di atas nilai wajar, yaitu Rp7 triliun berbanding Rp6,57 triliun untuk es krim, Rp1,5 triliun berbanding Rp1,488 triliun untuk teh, dan Rp20,5 triliun berbanding Rp19,57 triliun untuk Foods ([[jg]]; [[fortune_teh]]; [[kat_deal]]). Pola itu menunjukkan disiplin proses yang konsisten.`);
p(`Sementara itu, sisi manusia ditangani lewat perundingan. Pada pelepasan teh, serikat pekerja dan manajemen mencapai kesepakatan pada 5 Februari 2026 setelah delapan perundingan bipartit, dengan pengakuan masa kerja dan dana apresiasi Rp18 juta per orang bagi karyawan yang pindah ([[spsi]]). Dana hasil pelepasan sebelumnya dikembalikan kepada pemegang saham lewat dividen 2025 sebesar Rp201 per saham atau 100% laba bersih ([[kat_div]]). Hal tersebut memberi preseden bagi pelepasan Foods, meskipun untuk Foods pembagian dividen disebut bergantung pada kinerja keuangan dan belum ditetapkan besarannya ([[kat_deal]]).`);
h2('5.2 Penilaian atas Eksekusi');
p(`Bila diukur dengan tugas-tugas eksekusi strategi dari [[thompson_n]], kekuatan UNVR ada pada kebijakan dan prosedur, sedangkan kelemahannya ada pada pembangunan kapabilitas. Jumlah karyawan turun 23% dalam setahun, dan lebih dari 60% belanja modal 2026 diarahkan ke produktivitas dan kapasitas, bukan ke kemampuan baru di kanal digital ([[detik_sari]]; [[kat_q3]]). [[corley_n]] juga menunjukkan bahwa pemisahan usaha memicu ketidakjelasan identitas di antara anggota organisasi. Risiko itu perlu diwaspadai, karena UNVR memisahkan tiga bisnis dalam tiga tahun.`);
p(`Selain itu, kerangka 4DX menuntut satu sasaran terpenting, ukuran pendahulu, papan skor, dan irama pertanggungjawaban ([[mcchesney]]). UNVR sudah memiliki sasaran terpenting, yaitu menjadi *pure-play* HPC. Namun, perusahaan belum mengumumkan target pertumbuhan, target pangsa pasar, ataupun rencana penggunaan dana ([[kat_deal]]). Artinya, tiga dari empat disiplin belum terlihat oleh pihak luar.`);
h2('5.3 Rencana Implementasi Perbaikan');
p(`Karena itu, Tabel 5.1 menerjemahkan lima syarat rekomendasi menjadi rencana yang dapat dijalankan. Setiap tindakan diberi penanggung jawab, tenggat, sumber daya, ukuran keberhasilan, dan mitigasi risiko. Tujuannya adalah agar disiplin yang sudah tampak pada proses transaksi juga hadir pada tahap setelah transaksi.`);
p(`Salah satu pilihan dalam rancangan itu adalah membatasi masa layanan transisi. [[semadeni_n]] menemukan bahwa sebagian tautan dengan pemilik lama membantu kinerja setelah pemisahan, tetapi tautan yang terlalu banyak justru merugikan. Oleh karena itu, kerja sama distribusi dengan McCormick perlu cukup panjang untuk menjaga layanan ke toko, tetapi cukup pendek agar UNVR segera menyesuaikan skalanya.`);
table({
  caption: 'Tabel 5.1 Rencana Implementasi Lima Perbaikan',
  widths: [1500, 1200, 1150, 1250, 1600, 1237],
  head: ['Tindakan', 'Penanggung jawab', 'Waktu', 'Sumber daya', 'KPI', 'Mitigasi risiko'],
  rows: [
    ['Menetapkan kebijakan alokasi dana: porsi dividen dan porsi investasi HPC', 'Direksi dan Dewan Komisaris', 'Sebelum RUPSLB 29 Januari 2027', 'Dana hasil transaksi Rp20,5 triliun', 'Kebijakan diumumkan; porsi investasi HPC dinyatakan dalam rupiah', 'Dibahas dengan pemegang saham publik sebelum pemungutan suara'],
    ['Program penghapusan *stranded cost*', 'Direktur Keuangan', '12–18 bulan setelah transaksi selesai', 'Tim lintas fungsi keuangan, penjualan, dan logistik', 'Rasio beban usaha terhadap penjualan kembali ke tingkat sebelum transaksi', 'Angka diungkap tiap kuartal'],
    ['Perjanjian layanan transisi dan distribusi dengan McCormick', '*Supply Chain* dan *Customer Development*', 'Sebelum transaksi selesai; berlaku terbatas', 'Tim hukum dan rantai pasok; sistem pesanan bersama', 'Tingkat layanan ke toko tidak turun; jangkauan toko terjaga', 'Masa berlaku perjanjian dibatasi'],
    ['Papan skor HPC: premium dan *social commerce*', 'Presiden Direktur dan kepala kategori', 'Mulai kuartal I 2027, dilaporkan tiap kuartal', 'Anggaran pemasaran digital; data penjualan mingguan', 'Pangsa pasar nilai di atas 30,8%; pertumbuhan volume di atas pasar; margin kotor menuju 48%', 'Ukuran pendahulu ditinjau mingguan'],
    ['Perlindungan pemangku kepentingan: petani, karyawan, pemegang saham minoritas', '*Corporate Affairs* dan SDM', 'Sebelum transaksi selesai', 'Tim hubungan industrial dan tim kemitraan petani', 'Kontrak petani binaan dilanjutkan pembeli; tidak ada PHK sepihak; pendapat kewajaran dipaparkan terbuka', 'Klausul peralihan dalam perjanjian pengalihan'],
  ],
  source: 'Sumber: Rancangan penulis. Patokan 30,8% dan 48% berasal dari [[kat_telaah]].',
});

// ================= 6 =================
h1('6. STRATEGIC IMPACT EVALUATION');
h2('6.1 Dampak bagi Perusahaan');
p(`Dampak bagi perusahaan disusun dalam empat perspektif *balanced scorecard* ([[thompson]]). Tabel 6.1 memisahkan dampak yang sudah terjadi dari dampak proforma, karena pelepasan Foods baru selesai pada pertengahan 2027. Gambaran umumnya adalah neraca yang jauh lebih kuat dengan laba berulang yang lebih kecil. Hal tersebut terlihat dari kas yang naik dari Rp2,03 triliun menjadi Rp24,04 triliun, sementara penjualan sembilan bulan turun dari Rp25,75 triliun menjadi Rp19,51 triliun ([[kat_deal]]; [[warta]]).`);
table({
  caption: 'Tabel 6.1 Impact Report: Dampak Keputusan bagi Perusahaan',
  widths: [1350, 2350, 1500, 1600, 1137],
  head: ['Perspektif', 'Ukuran', 'Sebelum', 'Sesudah', 'Sifat'],
  rows: [
    ['Keuangan', 'Penjualan sembilan bulan 2026', 'Rp25,75 triliun', 'Rp19,51 triliun', 'Proforma'],
    ['Keuangan', 'Laba berulang Foods', 'Rp1,19 triliun', 'Hilang', 'Proforma'],
    ['Keuangan', 'Laba sekali dari transaksi', '–', 'Rp14,24 triliun', 'Proforma'],
    ['Keuangan', 'Kas', 'Rp2,03 triliun', 'Rp24,04 triliun', 'Proforma'],
    ['Keuangan', 'Ekuitas', 'Rp4,21 triliun', 'Rp19,49 triliun', 'Proforma'],
    ['Keuangan', 'Laba bersih tahunan', 'Rp3,36 triliun (2024)', 'Rp7,64 triliun (2025), termasuk Rp3,8 triliun dari es krim', 'Realisasi'],
    ['Pelanggan dan pasar', 'Pangsa pasar nilai, saluran luring', '–', '30,8%, naik 110 basis poin (kuartal II 2026)', 'Realisasi'],
    ['Proses internal', 'Margin operasi bauran', 'Foods 17,7%', 'HPC 21,6%', 'Proforma'],
    ['Proses internal', 'Belanja modal terhadap penjualan', 'Foods 3,7%', 'HPC 2,6%', 'Proforma'],
    ['Pembelajaran dan pertumbuhan', 'Jumlah karyawan', '4.266 (2024)', '3.299 (2025)', 'Realisasi'],
    ['Pasar modal', 'Harga saham saat pengumuman', '–', 'Turun 0,52% ketika IHSG naik 1,84%', 'Realisasi'],
  ],
  source: 'Sumber: [[kat_deal]]; [[warta]]; [[kat_2025]]; [[kat_telaah]]; [[inv_bango]]; [[detik_sari]]; [[detik_saham]], diolah penulis.',
});
p(`Namun, angka-angka itu menyimpan satu pertukaran yang mendasar. Laba Foods yang hilang sebesar Rp1,19 triliun untuk sembilan bulan setara dengan kira-kira Rp1,6 triliun setahun, sehingga laba sekali Rp14,24 triliun sebanding dengan sekitar sembilan tahun laba Foods menurut hitungan penulis. Ekuitas yang naik menjadi lebih dari empat kali lipat juga menurunkan imbal hasil atas ekuitas selama dana belum dibagikan atau diinvestasikan. Pertukaran itu menjelaskan mengapa pasar tidak menyambut pengumuman itu dan mengapa sebagian analis menyebut pelepasan sebagai *necessary condition*, bukan *sufficient condition* ([[detik_saham]]; [[kat_telaah]]).`);
h2('6.2 Dampak bagi Masyarakat');
p(`Dengan lensa *triple bottom line*, dampak terbesar di luar perusahaan jatuh pada tiga kelompok. Kelompok pertama adalah petani. Kemitraan kedelai hitam Mallika berawal dari kerja sama dengan Universitas Gadjah Mada, melibatkan sekitar 7.000 petani pada 2012 dan lebih dari 10.500 petani di lebih dari 20 kabupaten pada 2015–2016, dan ketergantungan pada satu pembeli disebut sebagai risikonya ([[ugm]]; [[cnbc_malika]]). Sampai laporan ini ditulis, penulis belum menemukan komitmen tertulis pembeli atas kelanjutan kemitraan tersebut. Keadaan itu menjadikan petani pihak yang paling terpapar tanpa suara dalam transaksi.`);
p(`Kelompok kedua adalah pemegang saham publik, yang memegang sekitar 14% saham. Pelepasan es krim diperlakukan sebagai transaksi afiliasi dan diputuskan lewat RUPS Independen, sedangkan pelepasan Foods dinyatakan bukan transaksi afiliasi, padahal Unilever dan pemegang sahamnya akan memegang 65% entitas induk pembeli ([[jg]]; [[kat_deal]]; [[sec]]). Kelompok ketiga adalah karyawan dan lingkungan. Kesepakatan pada pelepasan teh memberi preseden yang baik, dan program pengelolaan lebih dari 80.000 ton sampah plastik pada 2025 tetap berada di UNVR ([[spsi]]; [[idx]]). Hal tersebut penting karena [[friede_n]] menemukan bahwa sekitar 90% studi melaporkan hubungan yang tidak negatif antara kinerja ESG dan kinerja keuangan.`);
h2('6.3 Trade-off, Risiko, dan Horizon Waktu');
p(`Pertukaran utama keputusan ini adalah stabilitas melawan fokus. Tabel 6.2 memetakan lima risiko menurut kemungkinan, dampak, dan horizonnya. Risiko terbesar berada pada jangka menengah, yaitu bila pangsa HPC tidak pulih setelah bantalan laba Foods hilang. Peta risiko itu sejalan dengan temuan [[defig_n]] bahwa kehilangan sinergi setelah *refocusing* cenderung bertahan lebih lama daripada biaya penyesuaiannya.`);
table({
  caption: 'Tabel 6.2 Matriks Risiko dan Horizon Waktu',
  widths: [2300, 1400, 900, 1500, 1837],
  head: ['Risiko', 'Kemungkinan', 'Dampak', 'Horizon', 'Ukuran pemantau'],
  rows: [
    ['Pangsa HPC tidak pulih di tengah perang harga', 'Tinggi', 'Tinggi', 'Menengah (2027–2029)', 'Pangsa pasar nilai dan volume'],
    ['Dana habis sebagai dividen tanpa investasi HPC', 'Sedang', 'Tinggi', 'Pendek (sampai 2027)', 'Porsi dana untuk investasi'],
    ['*Stranded cost* menggerus margin', 'Sedang', 'Sedang', 'Pendek sampai menengah', 'Rasio beban usaha terhadap penjualan'],
    ['Gangguan layanan ke toko saat peralihan', 'Sedang', 'Sedang', 'Pendek', 'Tingkat layanan dan jangkauan toko'],
    ['Kemitraan petani tidak dilanjutkan pembeli', 'Sedang', 'Tinggi bagi petani', 'Panjang (setelah 2029)', 'Jumlah petani yang masih terikat kontrak'],
  ],
  source: 'Sumber: Penilaian penulis berdasarkan Bagian 3 sampai 6.',
});
p(`Karena dampak pelepasan Foods masih bersifat proforma, logika skenario lebih tepat daripada satu angka ramalan. Tabel 6.3 menyusun tiga skenario untuk tiga tahun setelah penyelesaian, masing-masing dengan syarat dan tanda yang dapat dipantau dari laporan kuartalan. Pembeda utama ketiganya adalah dua hal yang masih berada di tangan manajemen, yaitu penggunaan dana dan pemulihan pangsa pasar HPC.`);
table({
  caption: 'Tabel 6.3 Skenario Dampak Tiga Tahun Setelah Penyelesaian',
  widths: [1150, 2300, 2300, 2187],
  head: ['Skenario', 'Syarat', 'Tanda yang dipantau', 'Akibat bagi nilai keputusan'],
  rows: [
    ['Optimistis', 'Sebagian dana diinvestasikan ke HPC; pangsa pasar naik berkelanjutan.', 'Pangsa nilai di atas 30,8%; margin kotor mendekati 48%.', 'Fokus terbukti menciptakan nilai; laba HPC menutup laba Foods yang hilang.'],
    ['Dasar', 'Pangsa pasar bertahan; sebagian besar dana dibagikan.', 'Pangsa nilai di sekitar 30,8%; margin kotor di sekitar 45%.', 'Perusahaan lebih sederhana, tetapi laba berulangnya lebih rendah.'],
    ['Pesimistis', 'Perang harga berlanjut; *stranded cost* tidak terhapus.', 'Pangsa nilai di bawah 30,8%; rasio beban usaha naik.', 'Laba sekali habis, sedangkan bantalan laba Foods sudah tidak ada.'],
  ],
  source: 'Sumber: Rancangan penulis; patokan dari [[kat_telaah]] dan [[emiten]].',
});
h2('6.4 Evaluasi Kritis');
p(`Evaluasi kritis atas keputusan ini menemukan empat hal yang mungkin salah. Pertama, urutannya terbalik menurut logika portofolio, karena *cash cow* dilepas sebelum *star* terbukti pulih. Kedua, logika induk mendahului logika anak usaha, sebab *nine-cell matrix* baru memihak HPC ketika kecocokan dengan induk diberi bobot ganda. Ketiga, harga yang diperoleh wajar tetapi tidak istimewa, yaitu 13–16 kali laba Foods, sebanding dengan kelipatan saham UNVR sendiri yang 14,4 kali, untuk merek yang memimpin kategorinya ([[fortune_analis]]; [[it_div]]). Keempat, manfaatnya belum diikat, karena belum ada komitmen penggunaan dana maupun target pertumbuhan. Singkatnya, keputusan ini benar arahnya, tetapi terlalu banyak bergantung pada janji yang belum tertulis.`);
p(`Karena itu, hal yang harus diperbaiki adalah pengikatan manfaat, bukan pembatalan transaksi. Lima perbaikan pada Tabel 5.1 menjawab keempat kelemahan tersebut: kebijakan alokasi dana dan papan skor HPC menjawab soal urutan dan manfaat, program *stranded cost* dan layanan transisi menjawab soal biaya bersama, dan perlindungan pemangku kepentingan menjawab soal keselarasan induk dengan publik. [[tawse_n]] mengingatkan bahwa *balanced scorecard* hanya berguna bila dijalankan dengan sungguh-sungguh. Peringatan itu juga berlaku bagi papan skor yang diusulkan di sini.`);
h2('6.5 Simpulan');
p(`Keputusan UNVR menjadi *pure-play* HPC adalah keputusan portofolio yang digerakkan oleh induk, dijalankan dengan proses yang rapi, dan dibayar dengan harga yang wajar. Kerangka yang dibahas di kelas menunjukkan bahwa keputusan itu tidak lahir dari kelemahan Foods, melainkan dari kecocokan arah dengan induk dan dari pertumbuhan HPC yang lebih cepat. Keberhasilannya, dengan demikian, bergantung pada tiga tahun ke depan: apakah dana Rp20,5 triliun membangun kembali daya saing HPC, atau sekadar berpindah tangan sebagai dividen.`);

// ================= 7 =================
const A1 = {
  caption: 'Tabel A.1 Daya Tarik Industri',
  widths: [3137, 900, 1050, 900, 1050, 900],
  head: ['Faktor', 'Bobot', 'Rating HPC', 'Skor HPC', 'Rating Foods', 'Skor Foods'],
  rows: [
    ['Ukuran dan pertumbuhan pasar', '0,20', '7', '1,40', '4', '0,80'],
    ['Intensitas persaingan (tinggi = lebih longgar)', '0,20', '3', '0,60', '6', '1,20'],
    ['Profitabilitas industri', '0,20', '7', '1,40', '6', '1,20'],
    ['Peluang dan ancaman yang muncul', '0,15', '6', '0,90', '5', '0,75'],
    ['Kecocokan dengan arah induk', '0,15', '9', '1,35', '2', '0,30'],
    ['Kebutuhan sumber daya', '0,10', '7', '0,70', '5', '0,50'],
    ['**Jumlah**', '**1,00**', '', '**6,35**', '', '**4,75**'],
  ],
  centerCols: [1, 2, 3, 4, 5],
  source: 'Sumber: Penilaian penulis; skala rating 1–10.',
};
const A2 = {
  caption: 'Tabel A.2 Kekuatan Bersaing',
  widths: [3137, 900, 1050, 900, 1050, 900],
  head: ['Faktor', 'Bobot', 'Rating HPC', 'Skor HPC', 'Rating Foods', 'Skor Foods'],
  rows: [
    ['Posisi relatif terhadap pesaing terdekat', '0,25', '7', '1,75', '9', '2,25'],
    ['Citra merek', '0,20', '7', '1,40', '9', '1,80'],
    ['Posisi harga dan biaya', '0,15', '4', '0,60', '5', '0,75'],
    ['Profitabilitas', '0,15', '7', '1,05', '7', '1,05'],
    ['Kemampuan menandingi tawaran pesaing', '0,15', '5', '0,75', '7', '1,05'],
    ['Arah pangsa pasar', '0,10', '4', '0,40', '6', '0,60'],
    ['**Jumlah**', '**1,00**', '', '**5,95**', '', '**7,50**'],
  ],
  centerCols: [1, 2, 3, 4, 5],
  source: 'Sumber: Penilaian penulis; skala rating 1–10.',
};
const APP = {
  A: [
    { t: 'p', text: `Bobot dan rating berikut adalah penilaian penulis atas data pada Bagian 2 dan 3, mengikuti tata cara *nine-cell matrix* dari [[thompson_n]]. Uji kepekaan: bila bobot kecocokan dengan arah induk dinaikkan menjadi 0,30 dan lima bobot lain diturunkan secara proporsional, skor daya tarik HPC menjadi 6,82 dan Foods menjadi 4,26.` },
    Object.assign({ t: 'table' }, A1),
    Object.assign({ t: 'table' }, A2),
  ],
  B: [
    'Dokumen primer perusahaan (keterbukaan informasi, laporan tahunan, dan laporan keuangan) tidak dapat diakses langsung saat penelusuran. Angka transaksi dan angka keuangan dikutip dari media yang mengutip dokumen tersebut, dan perlu dicocokkan dengan dokumen aslinya.',
    'Tabel 2.2 memakai satu desimal. Laba bersih 2021 dilaporkan Rp5,75 triliun oleh Investor.id; laba bersih 2024 dilaporkan Rp3,36 triliun oleh Katadata dan dibulatkan Rp3,4 triliun oleh sumber lain. Margin kotor 2020–2022 dan sembilan bulan 2026 dihitung penulis dari laba kotor dan penjualan; margin kotor 2023 berasal dari paparan kinerja perusahaan sebagaimana dikutip media.',
    'Media berbeda dalam menyebut apakah harga Rp20,5 triliun sudah termasuk PPN. Laporan ini mengikuti mayoritas sumber, yaitu belum termasuk PPN.',
    'Pangsa pasar 38,5% dan 34,9% serta 30,8% berasal dari dua seri yang berbeda dan tidak dapat dibandingkan langsung.',
    'Top Brand Index adalah indeks merek berbasis survei, bukan pangsa pasar. Pangsa pasar per kategori tidak tersedia pada sumber terbuka.',
    'Angka proforma menggambarkan keadaan seolah-olah transaksi sudah selesai pada 30 September 2026. Penyetahunan laba Foods menjadi sekitar Rp1,6 triliun adalah hitungan penulis.',
  ],
};
module.exports = { B, APP };
