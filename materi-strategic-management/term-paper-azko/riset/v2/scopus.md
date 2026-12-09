# Cek Scopus dan set literatur final: kasus AZKO

Tanggal cek: 9 Desember 2026.

## 1. Cara cek dan batasannya

- **Status Scopus**: dicocokkan per ISSN dengan *Scopus Source List* resmi Elsevier edisi Oktober 2026 (berkas `ext_list_Oct_2026.xlsx`, ditautkan dari https://www.elsevier.com/products/scopus/content/content-policy-and-selection). Kolom yang dipakai: status *Active/Inactive*, rentang *Coverage*, dan *Sourcerecord ID*. Halaman sumber Scopus untuk tiap jurnal: `https://www.scopus.com/sourceid/<ID>` (dari sesi ini halaman itu menolak dengan 403, jadi ID dicantumkan untuk dicek sendiri).
- **Kuartil SJR**: scimagojr.com menolak (403, Cloudflare). Kuartil diambil dari agregator pihak ketiga yang mengutip data SCImago/Scopus, journalsearches.com, pola URL `https://www.journalsearches.com/journal.php?title=<judul+jurnal>`. Perlakukan sebagai sekunder; cocokkan di scimagojr.com bila bisa dibuka dari kampus.
- **Metadata artikel**: dicek di `https://api.crossref.org/works/<DOI>`. **Temuan**: dari abstrak saja (Crossref, OpenAlex, atau RePEc IDEAS bila disebut). Tidak ada naskah lengkap yang dibaca.
- **Catatan penting soal cakupan tahun.** Jurnal terindeks Scopus belum tentu memuat semua tahun lamanya. Bila tahun terbit artikel berada di luar rentang cakupan, artikel itu kemungkinan tidak muncul saat dicari di Scopus, walaupun jurnalnya terindeks. Kasus seperti ini ditandai **[di luar cakupan]**.

## 2. Status Scopus jurnal dalam daftar lama + IJIM

Semua jurnal di bawah berstatus **Active** di Scopus Source List Oktober 2026.

| Jurnal | Scopus ID | Cakupan Scopus | Kuartil SJR (kategori terbaik) | Catatan untuk artikel di daftar lama |
|---|---|---|---|---|
| International Journal of Innovation Management | 11700154321 | 2008–2026 | Q3 (Strategy & Management; SJR 0,409) | Almahendra & Ambos 2015 tercakup |
| European Journal of Marketing | 22199 | 1967–2026 | Q1 | OK |
| International Journal of Management Reviews | 20037 | 1999–2002; 2004–2026 | Q1 | OK |
| Marketing Science | 23714 | 1996–2026 | Q1 | Horsky & Swyngedouw 1987 **[di luar cakupan]** |
| Journal of the Academy of Marketing Science | 24385 | 1973–2026 | Q1 | OK |
| Cornell Hospitality Quarterly | 11500153401 | 2008–2026 | Q1 | OK (2009) |
| Journal of Marketing | 22951 | 1996–2026 (+ beberapa tahun lama) | Q1 | Keller 1993: daftar Scopus mulai 1996, tetapi SCImago mencatat data 1993–2026; kemungkinan ada, cek sendiri |
| Journal of Brand Management | 17700156769 | 2005; 2008–2026 | Q1 | Stuart & Muzellec 2004 dan Lomax & Mador 2006 **[di luar cakupan]** |
| Journal of Marketing Management | 19700187623 | 1985–1997; 2001; 2006; 2008–2026 | Q1 | Frazer dkk. 2007 **[di luar cakupan]** |
| Journal of International Business Studies | 24392 | 1975–2026 | Q1 | OK |
| Journal of Retailing | 22990 | 1993–2026 | Q1 | OK |
| Journal of Management | 20635 | 1975–2026 | Q1 | OK |
| Journal of Business Research | 20550 | 1973–2027 | Q1 | OK |
| Harvard Business Review | 22336 | 1989–2025 (+ tahun lama) | Q3 | **Terindeks, tetapi majalah praktisi tanpa peer review: tidak diterima** |
| Environmental Quality Management | 5000160301 | 1991–2026 | Q3 | Elkington 1998 adalah **cuplikan buku: tidak diterima** |
| Corporate Communications: An Int. Journal | 144962 | 1996–2026 | Q2 | OK |
| Journal of Retailing and Consumer Services | 22992 | 1994–2027 | Q1 | OK |
| Journal of Product & Brand Management | 144666 | 1992–2026 | Q1 | OK |
| Journal of Marketing Research | 22961 | 1996–2026 | Q1 | OK |
| Asia Pacific Journal of Marketing and Logistics | 21100395911 | 1993–2026 | Q1 | OK |
| International Journal of Research in Marketing | 22833 | 1984–2026 | Q1 | OK |
| Management Science | 21307 | 1969–2026 | Q1 | OK |
| Int. Journal of Retail & Distribution Management | 144921 | 1990–2026 | Q1 | OK |
| Int. Review of Retail, Distribution and Consumer Research | 22844 | 1990–2026 | Q2 | OK |
| California Management Review | 21341 | 1970–2026 | Q1 | Kaplan & Norton 1996 dan Elkington 1994 tercakup |
| Journal of Law and Economics | 16220 | 1978–1989; 1996–2026 | Q1 | Klein dkk. 1978 tercakup |
| Journal of Banking & Finance | 17472 | 1977–2027 | Q1 | OK |
| Strategic Management Journal | 23157 | 1980–2026 | Q1 | OK |
| Management Decision | 144656 | 1967–2026 | Q1 | OK |

Jurnal tambahan untuk artikel baru (semua Active): Organization Science (22324; 1996–2026; Q1), Academy of Management Perspectives (4700152287; 2006–2026; Q1), Journal of International Marketing (22944; 1996–2026; Q1), Journal of Business Venturing (23860; 1985–2027; Q1), Business Ethics Quarterly (22717; 1996–2026; Q1), Academy of Management Journal (20191; Q1), Administrative Science Quarterly (16036; Q1), Academy of Management Review (20206; Q1), Academy of Management Annals (19900191906; Q1), Entrepreneurship Theory and Practice (100147318; 2004–2026; Q1), Business Strategy and the Environment (23406; Q1), Journal of Knowledge Management (144668; Q1).

## 3. Set final yang direkomendasikan: 24 artikel

Semua di jurnal Active di Scopus. Tidak ada dua artikel dengan nama belakang penulis pertama dan tahun yang sama.

### A. Eksplorasi–eksploitasi dan ambidexterity

**1.** March, J. G. (1991). Exploration and exploitation in organizational learning. *Organization Science, 2*(1), 71–87. https://doi.org/10.1287/orsc.2.1.71
- Q1. **[di luar cakupan]**: Scopus Source List mencakup jurnal ini mulai 1996, SCImago mulai 1992.
- Temuan (Crossref): Makalah pemodelan tentang alokasi sumber daya antara eksplorasi kemungkinan baru dan eksploitasi kepastian lama. Proses adaptif menyempurnakan eksploitasi lebih cepat daripada eksplorasi, sehingga efektif dalam jangka pendek tetapi cenderung merusak diri dalam jangka panjang.
- Pemakaian: 29 tahun mengeksploitasi lisensi ACE sebagai contoh jebakan eksploitasi; AZKO adalah eksplorasi yang terpaksa dimulai.

**2.** Raisch, S., & Birkinshaw, J. (2008). Organizational ambidexterity: Antecedents, outcomes, and moderators. *Journal of Management, 34*(3), 375–409. https://doi.org/10.1177/0149206308316058
- Q1.
- Temuan (Crossref): Ambidexterity didefinisikan sebagai kemampuan mengelola tuntutan bisnis hari ini secara selaras dan efisien sekaligus adaptif terhadap perubahan lingkungan. Tinjauan literatur ini menyusun model anteseden, moderator, dan hasil ambidexterity.
- Pemakaian: kerangka untuk menilai apakah perusahaan bisa menjaga operasi 245 toko (eksploitasi) sambil membangun merek AZKO dan NEKA (eksplorasi).

**3.** O'Reilly, C. A., & Tushman, M. L. (2013). Organizational ambidexterity: Past, present, and future. *Academy of Management Perspectives, 27*(4), 324–338. https://doi.org/10.5465/amp.2013.0025
- Q1.
- Temuan (OpenAlex): Ambidexterity adalah kemampuan bersaing di pasar matang yang menuntut efisiensi dan kontrol, sekaligus di pasar baru yang menuntut fleksibilitas, otonomi, dan eksperimen. Artikel meninjau 15 tahun riset dan memetakan yang sudah dan belum diketahui.
- Pemakaian: membedakan logika format besar AZKO (efisiensi) dan NEKA (eksperimen) sebagai ambidexterity struktural.

**4.** Almahendra, R., & Ambos, B. (2015). Exploration and exploitation: A 20-year review of evolution and reconceptualisation. *International Journal of Innovation Management, 19*(1), Article 1550008. https://doi.org/10.1142/S1363919615500085
- Q3; tercakup (2008–2026).
- Temuan (abstrak, lihat lecturer.md): Konsep eksplorasi–eksploitasi telah dipakai jauh melampaui lingkup pembelajaran organisasi March (1991), dengan definisi dan penerapan yang beragam. Studi bibliometrik dan analisis isi 20 tahun ini memetakan artikel basis intelektual dan titik baliknya.
- Pemakaian: dasar untuk menegaskan definisi eksplorasi–eksploitasi yang dipakai di makalah (rujukan dosen).

### B. Ketergantungan pada mitra dan berakhirnya lisensi atau waralaba

**5.** Hillman, A. J., Withers, M. C., & Collins, B. J. (2009). Resource dependence theory: A review. *Journal of Management, 35*(6), 1404–1427. https://doi.org/10.1177/0149206309343469
- Q1.
- Temuan (Crossref): Tinjauan 30 tahun teori ketergantungan sumber daya (RDT), yang menjelaskan cara organisasi mengurangi ketergantungan dan ketidakpastian lingkungan. Disusun menurut lima opsi Pfeffer dan Salancik: merger/integrasi vertikal, joint venture dan hubungan antarorganisasi lain, dewan direksi, aksi politik, dan suksesi eksekutif.
- Pemakaian: mengakhiri lisensi dan memiliki merek sendiri sebagai langkah mengurangi ketergantungan pada pemberi lisensi.

**6.** Cui, A. S., Calantone, R. J., & Griffith, D. A. (2011). Strategic change and termination of interfirm partnerships. *Strategic Management Journal, 32*(4), 402–423. https://doi.org/10.1002/smj.881
- Q1.
- Temuan (OpenAlex): Analisis event history atas 150 joint venture (1990–2001) menunjukkan perubahan strategi penempatan sumber daya dan strategi kemitraan perusahaan mitra memengaruhi kecenderungan kemitraan diakhiri. Imitasi oleh pesaing juga menaikkan kecenderungan terminasi karena mengurangi keunikan sumber daya kemitraan.
- Pemakaian: menjelaskan mengapa nilai lisensi menurun seiring waktu sehingga terminasi menjadi rasional. Catatan: sampelnya joint venture, bukan lisensi merek.

**7.** Dant, R. P., & Gundlach, G. T. (1999). The challenge of autonomy and dependence in franchised channels of distribution. *Journal of Business Venturing, 14*(1), 35–67. https://doi.org/10.1016/S0883-9026(97)00096-7
- Q1.
- Temuan (OpenAlex): Pada data waralaba restoran cepat saji, keempat kombinasi otonomi dan ketergantungan muncul, termasuk tinggi–tinggi dan rendah–rendah, karena hubungan mencakup beberapa domain. Persaingan, keberhasilan bisnis, dan terutama kepemilikan multi-unit memprediksi persepsi ketergantungan dan otonomi.
- Pemakaian: pemegang lisensi dengan 245 gerai adalah kasus multi-unit yang secara teori paling terdorong ke otonomi.

### C. Resource-based view, dynamic capabilities, dan ekuitas merek

**8.** Barney, J. (1991). Firm resources and sustained competitive advantage. *Journal of Management, 17*(1), 99–120. https://doi.org/10.1177/014920639101700108
- Q1.
- Temuan (Crossref): Dengan asumsi sumber daya strategis tersebar heterogen dan stabil antarperusahaan, makalah teoretis ini mengajukan empat indikator potensi keunggulan bersaing berkelanjutan. Keempatnya: bernilai, langka, sulit ditiru, dan tidak tergantikan.
- Pemakaian: uji VRIN atas sumber daya yang tetap dimiliki (lokasi, rantai pasok, basis anggota) versus merek ACE yang hanya dipinjam.

**9.** Peteraf, M. A. (1993). The cornerstones of competitive advantage: A resource-based view. *Strategic Management Journal, 14*(3), 179–191. https://doi.org/10.1002/smj.4250140303
- Q1.
- Temuan (OpenAlex): Model ini menyatakan empat syarat keunggulan bersaing berkelanjutan yang harus terpenuhi semua: sumber daya unggul (heterogenitas), batas ex post terhadap persaingan, mobilitas sumber daya yang tidak sempurna, dan batas ex ante terhadap persaingan. Penerapannya untuk strategi bisnis tunggal dan strategi korporat dibahas.
- Pemakaian: merek berlisensi gagal pada syarat mobilitas tidak sempurna, sebab pemiliknya bisa membawanya ke pesaing (terbukti 19 bulan kemudian).

**10.** Teece, D. J. (2007). Explicating dynamic capabilities: The nature and microfoundations of (sustainable) enterprise performance. *Strategic Management Journal, 28*(13), 1319–1350. https://doi.org/10.1002/smj.640
- Q1.
- Temuan (OpenAlex): Kapabilitas dinamis memungkinkan perusahaan menciptakan, menerapkan, dan melindungi aset tak berwujud untuk kinerja jangka panjang. Mikrofondasinya (keterampilan, proses, struktur, aturan keputusan) menopang kapasitas *sensing*, *seizing*, dan *reconfiguring*, dan sulit dikembangkan.
- Pemakaian: peralihan 245 toko dalam satu langkah dibaca sebagai uji kapasitas rekonfigurasi.

**11.** Keller, K. L. (1993). Conceptualizing, measuring, and managing customer-based brand equity. *Journal of Marketing, 57*(1), 1–22. https://doi.org/10.1177/002224299305700101
- Q1. Cakupan 1993 perlu dicek (lihat tabel).
- Temuan (Crossref): Makalah konseptual yang mendefinisikan ekuitas merek berbasis pelanggan sebagai efek diferensial pengetahuan merek terhadap respons konsumen. Pengetahuan merek terdiri atas awareness dan citra; ekuitas muncul bila asosiasinya menguntungkan, kuat, dan unik.
- Pemakaian: mendefinisikan apa yang hilang bersama nama ACE dan apa yang harus dibangun AZKO.

### D. Corporate rebranding dan pergantian nama

**12.** Muzellec, L., & Lambkin, M. (2006). Corporate rebranding: Destroying, transferring or creating brand equity? *European Journal of Marketing, 40*(7/8), 803–824. https://doi.org/10.1108/03090560610670007
- Q1.
- Temuan (Crossref): Pada 166 perusahaan yang berganti merek plus dua studi kasus, rebranding paling sering dipicu perubahan struktural, terutama merger dan akuisisi. Perubahan estetika pemasaran tampak berpengaruh lebih kecil terhadap ekuitas merek daripada faktor seperti perilaku karyawan.
- Pemakaian: AZKO sebagai rebranding yang dipicu perubahan struktural (lisensi berakhir).

**13.** Miller, D., Merrilees, B., & Yakimova, R. (2014). Corporate rebranding: An integrative review of major enablers and barriers to the rebranding process. *International Journal of Management Reviews, 16*(3), 265–289. https://doi.org/10.1111/ijmr.12020
- Q1.
- Temuan (Crossref): Tinjauan atas 76 kasus dalam 61 artikel menghasilkan model proses rebranding dengan pendorong dan penghambat per fase. Enam pendorong utama diidentifikasi, termasuk kepemimpinan rebranding yang kuat dan koordinasi lintas fungsi serta pemangku kepentingan.
- Pemakaian: daftar periksa eksekusi peralihan nama.

**14.** Zhao, Y., Calantone, R. J., & Voorhees, C. M. (2018). Identity change vs. strategy change: The effects of rebranding announcements on stock returns. *Journal of the Academy of Marketing Science, 46*(5), 795–812. https://doi.org/10.1007/s11747-018-0579-4
- Q1.
- Temuan (Springer): Pada 215 pengumuman rebranding, rata-rata abnormal return saham positif pada jendela (−5, +5). Investor membaca kesesuaian antara perubahan identitas dan strategi merek, posisi kompetitif, dan intensitas persaingan; dalam kondisi tertentu efeknya lemah atau negatif.
- Pemakaian: kerangka membaca reaksi pasar saham terhadap pengumuman AZKO (perusahaan Tbk).

**15.** Collange, V. (2015). Consumer reaction to service rebranding. *Journal of Retailing and Consumer Services, 22*, 178–186. https://doi.org/10.1016/j.jretconser.2014.07.003
- Q1.
- Temuan (RePEc IDEAS): Survei 320 pelanggan atas delapan kasus rebranding jasa. Perubahan sikap dijelaskan oleh kedekatan nama baru dengan jasanya, perbedaan citra nama lama dan baru, dan keterikatan pada tempat layanan.
- Pemakaian: keterikatan pada lokasi toko sebagai penahan pelanggan saat nama berganti.

### E. Merek toko (private label)

**16.** Ailawadi, K. L., & Harlam, B. (2004). An empirical analysis of the determinants of retail margins: The role of store-brand share. *Journal of Marketing, 68*(1), 147–165. https://doi.org/10.1509/jmkg.68.1.147.24027
- Q1.
- Temuan (Crossref): Margin persentase merek toko lebih tinggi daripada merek nasional, dan pangsa merek toko yang tinggi memungkinkan margin persentase lebih tinggi pada merek nasional. Namun margin rupiah per unit bisa lebih kecil, dan pengguna berat merek toko menyumbang laba total lebih kecil daripada pengguna ringan.
- Pemakaian: dasar klaim margin merek sendiri setelah lepas dari pasokan berlisensi.

**17.** Corstjens, M., & Lal, R. (2000). Building store loyalty through store brands. *Journal of Marketing Research, 37*(3), 281–291. https://doi.org/10.1509/jmkr.37.3.281.18781
- Q1.
- Temuan (OpenAlex): Analisis teori permainan dengan dukungan data panel AS dan Kanada menunjukkan merek toko berkualitas menciptakan diferensiasi, loyalitas, dan profitabilitas toko bahkan tanpa keunggulan margin. Private label murahan tidak menghasilkan efek itu.
- Pemakaian: merek sendiri sebagai alat diferensiasi, asalkan berkualitas.

**18.** Ailawadi, K. L., Pauwels, K., & Steenkamp, J.-B. E. M. (2008). Private-label use and store loyalty. *Journal of Marketing, 72*(6), 19–30. https://doi.org/10.1509/jmkg.72.6.019
- Q1.
- Temuan (Crossref): Pada panel rumah tangga Belanda di dua jaringan, pangsa private label dan loyalitas perilaku saling memengaruhi. Pada jaringan berorientasi layanan hubungan itu berbentuk U terbalik, karena pembeli berat private label setia pada penghematan, bukan pada satu jaringan.
- Pemakaian: batas porsi merek sendiri dalam bauran AZKO.

### F. Merek global vs lokal di pasar berkembang

**19.** Steenkamp, J.-B. E. M., Batra, R., & Alden, D. L. (2003). How perceived brand globalness creates brand value. *Journal of International Business Studies, 34*(1), 53–65. https://doi.org/10.1057/palgrave.jibs.8400002
- Q1.
- Temuan (Springer): Pada konsumen AS dan Korea, persepsi keglobalan merek menaikkan persepsi kualitas dan prestise, dan lewat keduanya kemungkinan membeli; jalur kualitas paling kuat. Efeknya lebih lemah pada konsumen yang lebih etnosentris.
- Pemakaian: risiko hilangnya sinyal kualitas saat nama asing diganti nama lokal.

**20.** Özsomer, A. (2012). The interplay between global and local brands: A closer look at perceived brand globalness and local iconness. *Journal of International Marketing, 20*(2), 72–95. https://doi.org/10.1509/jim.11.0105
- Q1.
- Temuan (Crossref): Pada sampel Turki (pasar berkembang), Singapura, dan Denmark, persepsi keglobalan berhubungan positif dengan *local iconness* di pasar berkembang tetapi negatif di pasar maju, dan *local iconness* membangun prestise di ketiganya. Kualitas merek lokal yang dipersepsikan menurunkan kemungkinan membeli merek global di semua pasar dan kategori.
- Pemakaian: dasar untuk strategi AZKO bersaing melawan ACE yang masuk kembali.

### G. Multi-format dan persaingan dengan pemain harga rendah

**21.** Vroegrijk, M., Gijsbrechts, E., & Campo, K. (2016). Battling for the household's category buck: Can economy private labels defend supermarkets against the hard-discounter threat? *Journal of Retailing, 92*(3), 300–318. https://doi.org/10.1016/j.jretai.2016.05.003
- Q1.
- Temuan (RePEc IDEAS): Model belanja individual atas 148 kategori menunjukkan label ekonomi menaikkan penjualan kategori di kalangan pelanggan loyal tetapi menjauhkan pembeli lain. Label ekonomi bukan alat bertahan yang baik melawan hard discounter, dan efeknya makin negatif setelah hard discounter masuk.
- Pemakaian: peringatan untuk NEKA. Catatan: yang diuji lini produk ekonomi di supermarket, bukan format toko terpisah.

**22.** Ailawadi, K. L., Zhang, J., Krishna, A., & Kruger, M. W. (2010). When Wal-Mart enters: How incumbent retailers react and how this affects their sales outcomes. *Journal of Marketing Research, 47*(4), 577–593. https://doi.org/10.1509/jmkr.47.4.577
- Q1.
- Temuan (Crossref): Data mingguan 46 kategori di sekitar tujuh pembukaan Wal-Mart, dengan toko kontrol, menunjukkan petahana rata-rata kehilangan penjualan secara signifikan, dengan variasi besar antarformat, toko, dan kategori. Reaksi bauran pemasaran petahana memengaruhi hasil penjualannya, dan efeknya berbeda per format.
- Pemakaian: menyusun respons AZKO saat merek ACE masuk kembali lewat pesaing.

### H. Eksekusi strategi, balanced scorecard, triple bottom line

**23.** Kaplan, R. S., & Norton, D. P. (1996). Linking the balanced scorecard to strategy. *California Management Review, 39*(1), 53–79. https://doi.org/10.2307/41165876
- Q1; tercakup (CMR 1970–2026). Jangan mengutip artikel HBR atau buku Kaplan & Norton 1996 bersamaan (akan muncul "1996a/b").
- Temuan (OpenAlex): Tujuan dan ukuran scorecard harus diturunkan dari strategi unit bisnis. Scorecard memuat ukuran hasil dan pendorong kinerja yang terhubung dalam rantai sebab-akibat.
- Pemakaian: menilai rebranding di luar laba tahun pertama (pelanggan, proses, pembelajaran).

**24.** Norman, W., & MacDonald, C. (2004). Getting to the bottom of "triple bottom line." *Business Ethics Quarterly, 14*(2), 243–262. https://doi.org/10.5840/beq200414211
- Q1.
- Temuan (OpenAlex): Penulis menyaring klaim-klaim triple bottom line dan berargumen bahwa yang benar darinya tidak baru, sedangkan yang baru tidak benar. TBL dinilai tidak membantu diskusi tanggung jawab sosial dan bisa menjadi tabir bagi pelaporan yang tidak efektif.
- Pemakaian: rujukan kritis Scopus untuk bagian TBL, sebagai pengganti cuplikan buku Elkington.

## 4. Yang harus dibuang dari daftar lama

| Item | Alasan |
|---|---|
| Kotter (1995), HBR | HBR memang ada di Scopus (Q3), tetapi majalah praktisi tanpa peer review; menurut aturan pengguna tidak diterima. |
| Kaplan & Norton (1992), HBR | Sama. Ganti dengan Kaplan & Norton (1996) CMR. |
| Elkington (1998), Environmental Quality Management | Cuplikan buku (abstraknya catatan editor), bukan artikel riset. Ganti dengan Norman & MacDonald (2004) atau Elkington (1994) CMR. |
| Ailawadi & Keller (2004), J. of Retailing | Bentrok penulis-tahun dengan Ailawadi & Harlam (2004); abstraknya juga tidak terbaca. |
| Collange & Bonache (2015), JPBM | Bentrok penulis-tahun dengan Collange (2015) JRCS. |
| Buku (Thompson dkk., Bain, Aaker, Porter, McChesney dkk.) | Bukan artikel jurnal; aturan Scopus tidak berlaku. Pakai hanya bila dosen mengizinkan buku; Thompson dkk. adalah buku teks mata kuliah. |

**Berisiko (jurnal terindeks, tetapi tahun artikel di luar cakupan Scopus)**: Horsky & Swyngedouw (1987, Marketing Science), Frazer, Merrilees & Wright (2007, JMM), Stuart & Muzellec (2004, JBM), Lomax & Mador (2006, JBM). Lebih aman dibuang bila dosen mengecek per artikel di Scopus. March (1991) juga di luar cakupan, tetapi dipertahankan karena diminta secara eksplisit dan jurnalnya Q1.

**Boleh tetap sebagai cadangan** (jurnal Active, tahun tercakup): Merrilees & Miller 2008; Kalaignanam & Bahadir 2013; Hanson dkk. 2009; Roy & Sarkar 2015; Pauwels-Delassus & Mogos Descotes 2013; Joseph dkk. 2021; Gotsi & Andriopoulos 2007; Round & Roper 2012; Tsai dkk. 2015; Plewa dkk. 2011; Leenheer dkk. 2007; Burnham dkk. 2003; Jayachandran dkk. 2013; Robinson dkk. 2015; Alexander & Quinn 2002; Burt dkk. 2003; Elkington 1994; Klein dkk. 1978; Karpoff & Rankine 1994; Michael 2000; Hankinson dkk. 2007; Gotsi dkk. 2008. Yang tanpa abstrak terbaca (bagian D daftar lama) jangan dipakai untuk klaim temuan.

## 5. Cadangan baru (Crossref terverifikasi, jurnal Active)

- Teece, Pisano & Shuen (1997), SMJ 18(7), 509–533, https://doi.org/10.1002/(SICI)1097-0266(199708)18:7<509::AID-SMJ882>3.0.CO;2-Z, Q1. Bisa ditukar dengan Teece (2007).
- Gibson & Birkinshaw (2004), AMJ 47(2), 209–226, https://doi.org/10.2307/20159573, Q1: contextual ambidexterity pada 4.195 individu di 41 unit bisnis.
- Xia (2011), SMJ 32(3), 229–253, https://doi.org/10.1002/smj.873, Q1: ketersubstitusian mitra menurunkan kelangsungan aliansi lintas negara.
- Casciaro & Piskorski (2005), ASQ 50(2), 167–199, https://doi.org/10.2189/asqu.2005.50.2.167, Q1: ketimpangan kekuasaan vs ketergantungan bersama.
- Croonen, Broekhuizen & Brand (2025), Entrepreneurship Theory and Practice 49(1), 129–158, https://doi.org/10.1177/10422587241254724, Q1: niat keluar terwaralaba, kepercayaan, dan kontrol.
- Swoboda, Pennemann & Taube (2012), J. of International Marketing 20(4), 72–95, https://doi.org/10.1509/jim.12.0105, Q1: persepsi global/lokal peritel di Tiongkok (1.188 konsumen, 36 peritel).
- Vroegrijk, Gijsbrechts & Campo (2013), JMR 50(5), 606–626, https://doi.org/10.1509/jmr.11.0312, Q1: dampak 194 pembukaan hard discounter.
- Cleeren dkk. (2010), Marketing Science 29(3), 456–473, https://doi.org/10.1287/mksc.1090.0529, Q1: persaingan intra- dan antarformat.
- Weiser, Jarzabkowski & Laamanen (2020), Academy of Management Annals 14(2), 969–1031, https://doi.org/10.5465/annals.2018.0137, Q1: tinjauan 40 tahun implementasi strategi.
- Mitchell, Agle & Wood (1997), AMR 22(4), 853–?, https://doi.org/10.5465/amr.1997.9711022105, Q1: salience pemangku kepentingan (kekuasaan, legitimasi, urgensi). Crossref hanya mencantumkan halaman awal 853; cek halaman akhir sebelum dikutip.
- Khoirunnisa & Almahendra (2022), J. of Knowledge Management 26(4), 873–894, https://doi.org/10.1108/JKM-06-2020-0406, Q1 menurut lecturer.md: terwaralaba di Indonesia, adaptasi produk, dan reverse knowledge transfer. Rujukan dosen yang relevan untuk topik B.

## 6. Tidak terverifikasi

- **Kuartil langsung dari scimagojr.com**: situs menolak (403). Semua kuartil di atas berasal dari agregator journalsearches.com.
- **Keberadaan per artikel di database Scopus**: halaman Scopus menolak (403). Status di sini berbasis jurnal dan rentang cakupan tahun, bukan pencarian per dokumen.
- **Abstrak Hökelekli dkk. (2017), Deleersnyder dkk. (2007), Tawse & Tabesh (2021)**: tidak tersedia di Crossref/OpenAlex/Semantic Scholar; tidak dimasukkan.
- **Frazer & Winzar (2005), JBR**: metadata cocok di Crossref, abstrak tidak tersedia; tidak dimasukkan.
