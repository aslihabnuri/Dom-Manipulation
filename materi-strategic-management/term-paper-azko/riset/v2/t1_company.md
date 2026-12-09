# ACES / AZKO: kenapa lisensi Ace Hardware tidak diperpanjang, eksekusinya, sisi pesaing, dan pandangan analis (hanya media tier-1)

Disusun 9 Des 2026. Cakupan: keputusan PT Aspirasi Hidup Indonesia Tbk (ACES) untuk tidak memperpanjang lisensi Ace Hardware (berakhir 31 Des 2024) dan mengganti merek menjadi AZKO (1 Jan 2025).

## Cara membaca

- **Status "dibaca":** halaman dibuka langsung dengan curl (lewat proxy, TLS tetap diverifikasi). Byline diambil dari metadata halaman (`content_author`, JSON-LD `author`, atau baris "Reporter:/Pewarta:/Oleh"). Kutipan disalin dari teks halaman.
- **"dibaca (sebagian, paywall)":** halaman terbuka, tetapi hanya paragraf pembuka yang tampil (kompas.id, insight.kontan.co.id).
- **"cuplikan":** halaman menolak akses, sehingga yang terbaca hanya cuplikan hasil pencarian. Dua situs ini menolak curl dan WebFetch (HTTP 403 Cloudflare), dan percobaan sekali lewat URL AMP/mobile juga gagal:
  - tempo.co (termasuk /amp dan koran.tempo.co)
  - bisnis.com (m.bisnis.com/amp tidak tersambung)

  Straits Times: URL daring tidak ditemukan (tebakan URL dialihkan ke beranda), dan teksnya hanya terlihat sebagai cuplikan di Magzter.
- **detikcom tidak dipakai.** Satu artikel CNBC (Binekasri, 14 Jan 2025) sendiri mengutip Gregory "mengutip Detik". Ini ditandai di tabel.
- **Nama penulis untuk APA.** Penulis Indonesia sering tidak punya nama keluarga. Register memakai unsur nama terakhir sebagaimana tercetak, misalnya "Respati" untuk Agustinus Rangga Respati.
  - Jika byline hanya nama organisasi, organisasinya menjadi penulis (CNN Indonesia).
  - Satu byline CNBC tercetak "Khoirul Anamazko". Ini tampaknya galat CMS, tetapi dicatat persis sesuai cetakan (lihat Konflik).
- **Artikel "cadangan (bentrok)":** artikel yang sudah dibaca tetapi tidak dipilih karena penulis pertama dan tahunnya sama dengan artikel yang sudah dipilih. Dicantumkan di akhir bagian terkait supaya penulis bisa menukar pilihan.

---

## 1. MENGAPA lisensi tidak diperpanjang dan mengapa memilih merek sendiri

### 1a. Pernyataan eksekutif bernama (berurutan menurut waktu)

| Fakta | Nilai/kutipan | Penulis (byline) | Media | Judul persis | Tanggal terbit | URL | Status |
|---|---|---|---|---|---|---|---|
| RUPST/RUPSLB 7 Jun 2024: alasan ganti nama perseroan (Presdir) | "Perubahan nama ini diharapkan dapat lebih mencerminkan peran perusahaan yang lebih menyeluruh, lebih dari sekadar menawarkan produk-produk untuk home improvement, namun juga menjadi sumber aspirasi dan inspirasi untuk kehidupan yang lebih baik," ujar Prabowo [Direktur Utama ACES Prabowo Widya Krisnadi]. Juga: dividen FY2023 dibayar bertahap (cum 19 Jun 2024). | Muhammad Heriyanto (Pewarta); editor Budisantoso Budiman | Antara | RUPST ACE Hardware menyetujui bagikan dividen Rp574 miliar | 7 Jun 2024 | https://www.antaranews.com/berita/4142043/rupst-ace-hardware-menyetujui-bagikan-dividen-rp574-miliar | dibaca |
| Pengumuman 3 Sep 2024: siapa yang memutuskan | "Manajemen memutuskan untuk tidak melanjutkan lisensi perseroan dengan ACE Hardware International Holdings, Ltd yang akan berakhir pada 31 Desember 2024." Gregory S. Widjaja (Direktur): "Persiapan matang yang sedang kami upayakan ini mampu mempertahankan posisi Perusahaan sebagai pemimpin pasar, mempertahankan daya saing yang kuat di industri ritel, semakin relevan dengan kebutuhan setiap pelanggan…" (dikutip dari keterbukaan informasi BEI) | Mentari Puspadini | CNBC Indonesia | Hadir 29 Tahun di Indonesia, ACE Hardware Resmi Angkat Kaki dari RI | 3 Sep 2024 | https://www.cnbcindonesia.com/market/20240903090336-17-568629/hadir-29-tahun-di-indonesia-ace-hardware-resmi-angkat-kaki-dari-ri | dibaca |
| Alasan resmi (Gregory, 3 Sep 2024) | Rilis: "Sebagai salah satu langkah strategis bisnis, manajemen perusahaan memutuskan untuk tidak melanjutkan perjanjian lisensi … setelah menjalin kerja sama yang baik selama 29 tahun." Gregory: langkah ini "sejalan dengan fokus dan rencana pengembangan bisnis perusahaan di masa mendatang untuk menjawab tren pasar dan preferensi konsumen yang terus berubah." Kompas menulis pergantian nama "seiring dengan keputusan pengendali saham perusahaan yang memilih tak melanjutkan lisensi." | Muhammad Idris (penulis dan editor) | Kompas.com | ACE Hardware Pamit dari Indonesia, Mau Ganti Pakai Nama Baru | 3 Sep 2024 | https://money.kompas.com/read/2024/09/03/003200726/ace-hardware-pamit-dari-indonesia-mau-ganti-pakai-nama-baru | dibaca |
| Bukan karena masalah keuangan; tahun berdiri | "Keputusan manajemen untuk menyetop lisensi Ace Hardware tak terkait dengan kinerja keuangan perusahaan yang memburuk." Didirikan 1995; gerai pertama 1996 di Karawaci; memegang lisensi "selama 29 tahun terakhir". RUPSLB "memutuskan untuk tidak melanjutkan lisensi". | Agustiyanti | Katadata | Profil Ace Hardware dan Alasan Ganti Nama jadi Aspirasi Hidup Indonesia | 3 Sep 2024 | https://katadata.co.id/berita/industri/66d6934736cfe/profil-ace-hardware-dan-alasan-ganti-nama-jadi-aspirasi-hidup-indonesia | dibaca |
| Pembingkaian: Kawan Lama sebagai pengambil keputusan | "Kawan Lama Group mengganti nama ACE Indonesia menjadi PT Aspirasi Hidup Indonesia Tbk (AHI) (ACES)… sejalan dengan keputusan mereka untuk tidak melanjutkan perjanjian lisensi". Gregory: keputusan "untuk menjawab tren pasar dan preferensi konsumen yang terus berevolusi". | CNN Indonesia (byline organisasi; inisial akhir "(agt)") | CNN Indonesia | Ace Hardware Berganti Nama Aspirasi Hidup Indonesia, Ini Alasannya | 3 Sep 2024 | https://www.cnnindonesia.com/ekonomi/20240903093756-92-1140357/ace-hardware-berganti-nama-aspirasi-hidup-indonesia-ini-alasannya | dibaca |
| Konteks kemandirian ritel berlisensi | Lead: ACES mengganti nama pada Juni 2024 "sebagai persiapan untuk melepas lisensi Ace Hardware International Holdings Ltd asal Amerika Serikat." Deskripsi: "Daya beli masyarakat menengah atas menopang kemampuan peritel barang sekunder untuk mandiri dalam berbisnis." | "Oleh ERIKA KURNIA" (metadata: Tim Harian Kompas) | Kompas.id (Harian Kompas) | Melepas Bayang-bayang Waralaba Global | 8 Sep 2024 | https://www.kompas.id/artikel/ace-hardware-dan-kemandirian-ritel-berlisensi-indonesia | dibaca (sebagian, paywall) |
| Peluncuran 1 Jan 2025 (Presdir) | Prabowo Widya Krisnadi, Presiden Direktur: "Berbekal 30 tahun melayani keluarga Indonesia, AZKO hadir untuk memberikan aspirasi melalui inovasi dan hadirkan solusi yang relevan bagi kehidupan Anda." / "Kini di 2025, AZKO adalah merek yang dapat sepenuhnya kami kembangkan untuk menginspirasi hidup dengan standar world-class excellence." (dikutip dari portal resmi) | Amalia Nur Fitri; editor Yudho Winarto | Kontan | Aspirasi Hidup Indonesia Resmi Rebranding Gerai ACE Hardware Menjadi AZKO | 1 Jan 2025 | https://industri.kontan.co.id/news/aspirasi-hidup-indonesia-resmi-rebranding-gerai-ace-hardware-menjadi-azko | dibaca |
| Peluncuran 2 Jan 2025 (Gregory) | AZKO adalah upaya "memperkuat posisi perseroan di industri ritel agar dapat terus beradaptasi dan relevan dengan kebutuhan pasar Indonesia." "Tidak hanya menyediakan berbagai produk berkualitas, layanan yang inovatif dan unggul, kami juga siap menginspirasi, mewujudkan aspirasi rumah dan kehidupan yang lebih baik untuk keluarga Indonesia." | Uyu Septiyati Liman (Pewarta); editor Kelik Dewanto | Antara | Kawan Lama Group ubah ritel ACE Hardware jadi AZKO | 2 Jan 2025 | https://www.antaranews.com/berita/4561406/kawan-lama-group-ubah-ritel-ace-hardware-jadi-azko | dibaca |
| RUPST 2025: rebrand sebagai bagian dari strategi 2024 (Presdir) | "Ini menjadi momentum penting yang menegaskan keberhasilan strategi fundamental kami sepanjang tahun 2024, mulai dari ekspansi toko, inovasi produk dan layanan, hingga transformasi strategis dengan meluncurkan AZKO sebagai wajah baru Perseroan." / "Perubahan merek menjadi AZKO juga memperkuat komitmen jangka panjang Perseroan terhadap keberlanjutan yang berlandaskan prinsip-prinsip ESG…" (Direktur Utama Prabowo Widyakrisnadi, siaran pers) | Muhammad Alief Andri; editor Ignatia Maria Sri Sayekti | Kontan | AZKO Mantapkan Transformasi, Ekspansi&Dorong Keberlanjutan lewat Strategi Bisnis 2030 | 17 Jun 2025 | https://industri.kontan.co.id/news/azko-mantapkan-transformasi-ekspansidorong-keberlanjutan-lewat-strategi-bisnis-2030 | dibaca |
| **Alasan utama yang paling terbuka sejauh ini: royalti dan persyaratan baru dari pemilik merek** (Teresa Wibowo, CEO ruparupa dan Direktur AHI, diskusi di The Kasablanka Hall, 14 Okt 2026) | "Kami berpikir, apakah sepadan jika kami terus membayar royalti dan biaya lainnya untuk mempertahankan sebuah nama? Apakah mempertahankan nama tersebut masih perlu kami lanjutkan, atau lebih baik membangun merek sendiri." / "Keputusan untuk tidak melanjutkan kerja sama waralaba bukanlah hal yang mudah. Saat itu, perusahaan tengah memasuki masa pertimbangan untuk memperpanjang kerja sama ke periode kedua. Namun, ada sejumlah persyaratan baru dari pihak pemilik waralaba yang mengharuskan perusahaan melakukan berbagai perubahan." / "Setelah melalui pertimbangan tersebut, perusahaan akhirnya memutuskan untuk mengembangkan identitasnya sendiri melalui AZKO." | Kiki Safitri; editor Erlangga Djumena | Kompas.com | Cerita Bos Kawan Lama Pilih AZKO dan Tinggalkan ACE Hardware | 15 Okt 2026 | https://money.kompas.com/read/2026/10/15/090100726/cerita-bos-kawan-lama-pilih-azko-dan-tinggalkan-ace-hardware?page=all | dibaca |
| Teresa Wibowo, liputan kedua dari acara yang sama | Evaluasi dilakukan "terutama ketika memasuki periode pembaruan kontrak dan menghadapi persyaratan baru dari pemilik merek", serta "turut mempertimbangkan biaya royalti dan pengeluaran lain". Kutipan "apakah sepadan…" identik dengan Kompas. | Leni Wandira; editor Tri Sulistiowati | Kontan | Bangun AZKO dan RupaRupa, Ini Strategi Transformasi Bisnis Kawan Lama | 15 Okt 2026 | https://industri.kontan.co.id/news/bangun-azko-dan-ruparupa-ini-strategi-transformasi-bisnis-kawan-lama | dibaca |

Cadangan (bentrok, tidak dipilih):
- Puspadini, CNBC, "Menghitung Hari Ace Hardware Angkat Kaki dari Indonesia", 30 Des 2024: mengulang kutipan Gregory 3 Sep 2024. Bentrok dengan Puspadini (2024).
  https://www.cnbcindonesia.com/market/20241230095203-17-599446/menghitung-hari-ace-hardware-angkat-kaki-dari-indonesia
- CNN Indonesia, "ACE Hardware Pamit dari Indonesia per 1 Januari 2025, Ganti Nama 'AHI'", 30 Des 2024, inisial "(pta/sfr)": "Kawan Lama Group memutuskan tidak melanjutkan perjanjian lisensi". Bentrok dengan CNN Indonesia (2024).
  https://www.cnnindonesia.com/ekonomi/20241230145153-92-1182301/ace-hardware-pamit-dari-indonesia-per-1-januari-2025-ganti-nama-ahi
- Adi Wikanto, Kontan, "Bos ACES Ungkap Alasan Kawan Lama Tinggalkan ACE Hardware dan Pilih AZKO", 16 Okt 2026: salinan ulang artikel Kompas (Safitri) dengan sumber tercantum. Tidak dipilih karena merupakan duplikasi.
  https://investasi.kontan.co.id/news/bos-aces-ungkap-alasan-kawan-lama-tinggalkan-ace-hardware-dan-pilih-azko
- Selfie Miftahul Jannah, Katadata, "Mengintip Kinerja ACES yang Ganti Nama Jadi Aspirasi Hidup Indonesia", 3 Sep 2024: isinya sama dengan Agustiyanti.

Tidak ditemukan di media yang diizinkan:
- Penjelasan Prabowo Widyakrisnadi tentang **mengapa** lisensi diakhiri. Kutipannya hanya membahas makna nama baru dan AZKO.
- Pernyataan pendiri atau pimpinan Kawan Lama Group (misalnya Kuncoro Wibowo).
- Pernyataan dari Ace Hardware Corp./Ace Hardware International Holdings.

### 1b. Syarat lisensi yang diberitakan media tier-1

| Fakta | Nilai/kutipan | Penulis (byline) | Media | Judul persis | Tanggal terbit | URL | Status |
|---|---|---|---|---|---|---|---|
| Besaran royalti dan biaya lisensi (estimasi analis) | Analis OCBC Sekuritas William Siregar: setelah berpisah, ACES "dapat menghilangkan sekitar 0,6% dari penjualan dalam bentuk royalti dan biaya lisensi di tahun-tahun mendatang." Penghematan itu "akan diimbangi dengan biaya investasi sebesar 1% dari penjualan untuk rebranding di semester I-2025". OCBC juga memperkirakan margin kotor lebih rendah karena "pengenalan lebih banyak produk dengan margin yang lebih rendah sebagai bagian dari strategi rebranding". HOLD, TP Rp730. | Sugeng Adji Soenarso; editor Anna Suci Perwitasari | Kontan | Cek Rekomendasi Saham Aspirasi Hidup (ACES) yang Bakal Rebranding di Tahun 2025 | 16 Agu 2024 | https://investasi.kontan.co.id/news/cek-rekomendasi-saham-aspirasi-hidup-aces-yang-bakal-rebranding-di-tahun-2025 | dibaca |
| Royalti dan "persyaratan baru" dari pemilik merek; kontrak "periode kedua" | Lihat Teresa Wibowo di 1a. Tidak ada angka royalti atau rincian persyaratan. | Kiki Safitri | Kompas.com | Cerita Bos Kawan Lama Pilih AZKO dan Tinggalkan ACE Hardware | 15 Okt 2026 | (lihat atas) | dibaca |
| "Second term of its 15-year licence"; klausul non-compete | "…decided to part ways with Ace Hardware when the second term of its 15-year licence agreement expired on Dec 31, 2024." "By shedding the Ace identity, the company is no longer bound by non-compete clauses of its old licence agreement" (bebas bekerja sama dengan merek lain dan berekspansi ke luar negeri, menurut ringkasan cuplikan). Juga: 246 toko, lebih dari 14.000 karyawan (cuplikan). | Arlina Arshad (menurut cuplikan) | The Straits Times | From Ace to Azko: Firm bets big on its rebranding | 18 Feb 2025 | URL straitstimes.com tidak ditemukan. Cuplikan terlihat di https://www.magzter.com/stories/newspaper/The-Straits-Times/FROM-ACE-TO-AZKO-FIRM-BETS-BIG-ON-ITS-REBRANDING (agregator, hanya untuk menemukan) | cuplikan |
| Analis: lepas lisensi bisa menaikkan margin | Cuplikan pencarian: seorang analis menilai penghapusan biaya lisensi dapat menaikkan margin karena produknya sama dan hanya mereknya yang berbeda. Nama analis tidak terlihat. | Emanuel Edi Saputra; editor Maria Susy Berindra | Kompas.id | Momentum Sentimen Positif Merek Lokal, Peluang Memperkenalkan Merek Baru | 6 Jan 2025 | https://www.kompas.id/artikel/momentum-sentimen-positif-merek-lokal-paluang-memperkenalkan-merek-baru-untuk-koko | lead dibaca. Klaim analis: cuplikan (paywall) |
| Phintraco: pengaruh ke arus kas dan royalti | Muhamad Heru Mustofa (Phintraco): rebranding "berpotensi memerlukan investasi awal yang cukup signifikan" dan dalam jangka pendek membebani arus kas. "Dengan adanya pemutusan lisensi tersebut, maka perusahaan dapat mengurangi pembayaran royalti atau biaya terkait lisensi sehingga … berpotensi meningkatkan profitabilitas ACES." | Sugeng Adji Soenarso | Kontan | Menghitung Potensi Keuntungan dari Rebranding Aspirasi Hidup Indonesia (ACES) | 23 Okt 2024 | https://investasi.kontan.co.id/news/menghitung-potensi-keuntungan-dari-rebranding-aspirasi-hidup-indonesia-aces | dibaca. **CADANGAN (bentrok Soenarso 2024)** |

Tidak ditemukan di media yang diizinkan:
- Persentase royalti dari laporan keuangan.
- Kewajiban pembelian minimum dalam dolar AS.
- Kewajiban membuka toko (minimal 2 toko per tahun).
- Pembatasan produk atau format.

Rincian ini hanya ada di Mikirduit (dilarang). Non-compete hanya ada di cuplikan Straits Times.

### 1c. Analis tentang alasan dan risiko keputusan (sebelum dan saat peluncuran)

| Fakta | Nilai/kutipan | Penulis (byline) | Media | Judul persis | Tanggal terbit | URL | Status |
|---|---|---|---|---|---|---|---|
| Maybank: rebrand tidak mengubah lintasan pertumbuhan | Jocelyn Santoso (Maybank Sekuritas, riset 17 Okt 2024): "Rebranding toko ACES pada Januari 2025 tidak akan mengubah lintasan pertumbuhannya yang tinggi." Tambahan capex minimal Rp30 miliar pada 2025–2026 untuk papan nama baru. "Kami yakin rebranding toko ACES yang akan datang membuka peluang untuk menawarkan desain toko crowdpulling dengan implikasi arus kas yang kecil." BUY, TP Rp950. | Avanty Nurdiana (reporter dan editor) | Kontan | Rebranding, Kinerja Aspirasi Hidup Indonesia (ACES) Bakal Melaju Kencang | 21 Okt 2024 | https://investasi.kontan.co.id/news/rebranding-kinerja-aspirasi-hidup-indonesia-aces-bakal-melaju-kencang | dibaca |
| Mirae: risiko Ace bermitra dengan peritel lain; MR.DIY | Abyan H. Yuntoharjo (Mirae): rebrand akan berkontribusi pada ekspansi margin, "meskipun terdapat potensi risiko bahwa ACE Hardware International Holdings, Ltd dapat bermitra dengan peritel perlengkapan rumah tangga lainnya." Rata-rata harga ACES Rp400–600 ribu dibanding MR.DIY di bawah Rp100.000. "Kami tidak mengharapkan kehadiran MR. DIY akan mempengaruhi penjualan ACES secara signifikan." | Sugeng Adji Soenarso | Kontan | Menghitung Potensi Keuntungan dari Rebranding Aspirasi Hidup Indonesia (ACES) | 23 Okt 2024 | (lihat 1b) | dibaca. **CADANGAN (bentrok Soenarso 2024)** |
| Mirae: risiko utama "kegagalan upaya rebranding" | Abyan Yuntoharjo: TP Rp1.250 (P/E 2025 22,5x). Risiko utama adalah "kegagalan upaya rebranding dalam meningkatkan penjualan serta kenaikan biaya pemasaran." | Nur Hana Putri Nabila; editor Selfie Miftahul Jannah | Katadata | Target Terbaru ACES usai Ganti Nama Jadi AZKO | 16 Jan 2025 | https://katadata.co.id/finansial/bursa/6788bdbde2e55/target-terbaru-aces-usai-ganti-nama-jadi-azko | dibaca. **CADANGAN (bentrok Nabila 2025)** |
| Mirae (Nafan Aji): accumulative buy | "Memberikan rekomendasi accumulative buy dengan target harga di Rp 815." Rebranding mencakup "254 toko di 75 kota" dan lisensi "telah berjalan sejak 1996". | Agustinus Rangga Respati | Kompas.com | Setelah Ganti Nama, Begini Rekomendasi Saham ACES dari Mirae Asset Sekuritas | 6 Jan 2025 | https://money.kompas.com/read/2025/01/06/153000226/setelah-ganti-nama-begini-rekomendasi-saham-aces-dari-mirae-asset-sekuritas | dibaca. **CADANGAN (bentrok Respati 2025)** |

### 1d. Sisi pemberi lisensi atau pesaing: siapa yang meninggalkan siapa (MAPI)

| Fakta | Nilai/kutipan | Penulis (byline) | Media | Judul persis | Tanggal terbit | URL | Status |
|---|---|---|---|---|---|---|---|
| Wakil Presdir MAPI: prinsipal mencari mitra baru; MAPI mengonfirmasi ke Kawan Lama | V.P. Sharma (Wakil Presiden Direktur MAPI): peluang muncul "setelah pihak prinsipal Ace Hardware mencari mitra baru di Indonesia". MAPI lebih dulu berdiskusi dengan Kawan Lama Group dan "memperoleh konfirmasi keputusan tersebut merupakan bagian dari strategi bisnis Kawan Lama Group." "Pada akhirnya, kami menilai kerja sama ini merupakan bentuk diversifikasi yang masih relevan dengan bisnis MAP Group. Kami memang selalu mencari peluang untuk masuk ke sektor-sektor baru," (ditemui Kontan, 24 Jun 2026). | Rashif Usman; editor Avanty Nurdiana | Kontan | MAPI Bakal Bawa Balik Ace Hardware ke Indonesia, Buka Perdana Juli-Agustus 2026 | 24 Jun 2026 | https://investasi.kontan.co.id/news/mapi-bakal-bawa-balik-ace-hardware-ke-indonesia-buka-perdana-juli-agustus-2026 | dibaca |
| Manajemen MAP di keterbukaan informasi BEI | "Terkait Ace Hardware, setelah Kawan Lama Group memutuskan untuk tidak melanjutkan kerja samanya dengan Ace Hardware, prinsipal kemudian menghubungi kami untuk menjadi mitra baru mereka. Setelah itu, kami berdiskusi dengan Kawan Lama Group, dan mereka mengonfirmasi bahwa keputusan tersebut merupakan bagian dari strategi bisnis mereka." | Sakina Rakhma Diah Setiawan (penulis dan editor) | Kompas.com | Ace Hardware Kembali ke Indonesia, MAP Buka Gerai Perdana Akhir Juli 2026 | 29 Jun 2026 | https://money.kompas.com/read/2026/06/29/142628526/ace-hardware-kembali-ke-indonesia-map-buka-gerai-perdana-akhir-juli-2026?page=all | dibaca |
| Ringkasan yang sama, dikutip dari laporan public expose MAPI | "Manajemen MAPI sebelumnya mengatakan, setelah Kawan Lama Group memutuskan tidak melanjutkan kerja sama dengan Ace Hardware, prinsipal kemudian menghubungi perseroan untuk menjadi mitra barunya di Indonesia." | Nur Hana Putri Nabila; editor Ahmad Islamy | Katadata | Ace Hardware Hadir Lagi di Indonesia, MAPI Bidik hingga 7 Gerai Baru | 3 Agu 2026 | https://katadata.co.id/finansial/bursa/6a705d0f7c793/ace-hardware-hadir-lagi-di-indonesia-mapi-bidik-hingga-7-gerai-baru | dibaca |
| Tempo: alasan MAP | Cuplikan: "Prinsipal Ace Hardware kemudian menghubungi MAP Group untuk menawarkan menjadi mitra baru mereka." | byline tidak terlihat | Tempo | Alasan Mitra Adiperkasa Memboyong Ace Hardware ke Indonesia | tidak terlihat (Jun 2026?) | https://www.tempo.co/ekonomi/alasan-mitra-adiperkasa-memboyong-ace-hardware-ke-indonesia-2280119 | cuplikan |

Kesimpulan untuk bagian 1:
- Semua sumber tier-1 menempatkan keputusan di **pihak Kawan Lama/ACES**: manajemen, pengendali saham, atau RUPSLB.
- Pihak MAPI dan V.P. Sharma menyatakan prinsipal **kemudian** mencari atau menghubungi mitra baru.
- Alasan resmi 2024–2025 bersifat umum: langkah strategis, tren pasar, preferensi konsumen, bukan alasan keuangan.
- Alasan yang lebih konkret baru muncul pada Okt 2026 dari Teresa Wibowo: royalti, biaya lain, dan "persyaratan baru" dari pemilik waralaba saat memasuki perpanjangan.
- Satu-satunya angka penghematan adalah estimasi analis, sekitar 0,6% dari penjualan (OCBC).

---

## 2. Eksekusi

| Fakta | Nilai/kutipan | Penulis (byline) | Media | Judul persis | Tanggal terbit | URL | Status |
|---|---|---|---|---|---|---|---|
| Peluncuran: tagline, makna A–Z, 245 toko di 75 kota | Slogan "Your Home Life Improvement Partner". Manajemen: "Melalui rangkaian produk yang lengkap, dari A hingga Z, dilengkapi dengan layanan khusus yang komprehensif hingga ide-ide kolaboratif…". "AZKO memiliki 245 toko yang tersebar di 75 kota di Indonesia." | Agustinus Rangga Respati; editor Erlangga Djumena | Kompas.com | Resmi, ACE Hardware Ganti Nama jadi AZKO | 2 Jan 2025 | https://money.kompas.com/read/2025/01/02/140700126/resmi-ace-hardware-ganti-nama-jadi-azko | dibaca |
| Peluncuran: diterapkan bertahap; toko Next-Gen pertama | Perubahan merek diterapkan "ke 245 toko yang tersebar di 75 kota di Indonesia secara bertahap"; toko pertama di AZKO Mal Living World, Alam Sutera. Gregory: pergantian nama juga untuk "memperkuat posisi sebagai pemimpin". | Muhammad Fikri | Bloomberg Technoz | Ace Hardware Resmi Berganti Nama Jadi AZKO | 3 Jan 2025 | https://www.bloombergtechnoz.com/detail-news/59283/ace-hardware-resmi-berganti-nama-jadi-azko | dibaca |
| Makna AZKO, persona merek, logo | Gregory: "Ada pun arti nama AZKO sendiri, adalah koleksi produk yang lengkap dari A hingga Z dam di dukung layanan komprehensif dan ide-ide kolaboratif untuk menginspirasi hidup yang lebih baik" (**CNBC menulis "mengutip Detik"**). Persona: "familiar, proaktif, optimistik, dan dapat diandalkan (dependable)", sebagai "trusted advisor". Ada drone show di Bundaran HI pada 1 Jan 2025 (keterangan foto). | Romys Binekasri | CNBC Indonesia | AZKO Nama Baru ACE Hardware, Ternyata Ini Artinya | 14 Jan 2025 | https://www.cnbcindonesia.com/market/20250114084612-17-602947/azko-nama-baru-ace-hardware-ternyata-ini-artinya | dibaca |
| Signage selesai Q1 2025; konsep 245 toko dalam ±3 tahun | Gregory (konferensi pers AZKO Experience Store pertama, 9 Jan 2025): "Untuk mengubah signage dan nama toko, kami lakukan dengan cepat. Kami targetkan, sekitar 245 toko … sudah selesai dengan pergantian nama menjadi AZKO pada kuartal pertama tahun 2025." / "Perubahan konsep untuk 245 gerai kami menjadi konsep AZKO memerlukan waktu sekitar tiga tahun." (Kontan menyebut Gregory "Direktur Utama"; lihat Konflik) | Leni Wandira; editor Anna Suci Perwitasari | Kontan | Aspirasi Hidup (ACES) Targetkan Pergantian Nama Seluruh Toko Kelar di Kuartal 1-2025 | 9 Jan 2025 | https://industri.kontan.co.id/news/aspirasi-hidup-aces-targetkan-pergantian-nama-seluruh-toko-kelar-di-kuartal-1-2025 | dibaca |
| Biaya renovasi per m2 (Alam Sutera) | "Rp 14 miliar untuk renovasi dan pengembangan gerai seluas 7.000 meter persegi … sekitar Rp 1,5 juta hingga Rp 2 juta per meter persegi". Lebih dari 50.000 produk. | Leni Wandira; editor Putri Werdiningsih | Kontan | Rogoh Rp 14 Miliar untuk Renovasi Toko Pertama Azko, Ini Bedanya dengan Ace Hardware | 9 Jan 2025 | https://industri.kontan.co.id/news/rogoh-rp-14-miliar-untuk-renovasi-toko-pertama-azko-ini-bedanya-dengan-ace-hardware | dibaca. **CADANGAN (bentrok Wandira 2025)**. Angka yang sama ada di Tempo, "Aspirasi Hidup Indonesia Gelontorkan Rp 14 Miliar untuk Renovasi Toko Pertama AZKO di Alam Sutera" (cuplikan, byline tidak terlihat): https://www.tempo.co/ekonomi/aspirasi-hidup-indonesia-gelontorkan-rp-14-miliar-untuk-renovasi-toko-pertama-azko-di-alam-sutera-1192132 |
| Q1 2025: laba turun karena THR dan A&P rebranding (pernyataan perusahaan) | Gregory: "Penurunan yang terjadi telah diperkirakan sebelumnya seiring dengan peningkatan biaya operasional yang disebabkan oleh pergeseran waktu pembayaran Tunjangan Hari Raya (THR) Idulfitri … serta kenaikan pada biaya iklan dan promosi untuk kegiatan rebranding AZKO." Di luar THR, laba operasi tumbuh sekitar 4%. | Vina Elvira; editor Ignatia Maria Sri Sayekti | Kontan | Aspirasi Hidup Indonesia (ACES) Bukukan Kenaikan Penjualan 7,2% pada Kuartal I-2025 | 2 Mei 2025 | https://industri.kontan.co.id/news/aspirasi-hidup-indonesia-aces-bukukan-kenaikan-penjualan-72-pada-kuartal-i-2025 | dibaca |
| Belanja pemasaran Q1 2025 | Opex naik 23,4% yoy menjadi 42,41% dari penjualan, didorong THR dan "peningkatan belanja promosi dalam rangka inisiatif rebranding AZKO". Gaji 21,4% dari penjualan (sebelumnya 16,6%). "Anggaran promosi atau A&P run-rate naik menjadi 2,0%, dibandingkan 1,0% tahun lalu." EBIT margin 5,6% (sebelumnya 11,9%). | Recha Tiara Dermawan | Bloomberg Technoz | Cerai dengan Ace Hardware, Indikator Kinerja AZKO (ACES) Memburuk (halaman 2) | 26 Jun 2025 | https://www.bloombergtechnoz.com/detail-news/75309/cerai-dengan-ace-hardware-indikator-kinerja-azko-aces-memburuk/2 | dibaca |
| Pemangkasan biaya 2025 | BRI Danareksa: inisiatif efisiensi manajemen terdiri dari "Pemangkasan anggaran A&P menjadi 1,5% dari penjualan, turun dari sebelumnya 2,5%" dan "Pembekuan perekrutan karyawan baru, serta pengalihan karyawan existing ke toko baru guna menekan biaya operasional." Manajemen menyebut kesadaran merek AZKO "telah naik signifikan dan setara dengan pendahulunya" (versi BRI Danareksa). | Nur Hana Putri Nabila; editor Ira Guslina Sufa | Katadata | Menilik Kembalinya Ace Hardware Lewat Mitra Adiperkasa (MAPI) dan Prospek ACES | 2 Sep 2025 | https://katadata.co.id/finansial/bursa/68b6900ea843b/menilik-kembalinya-ace-hardware-lewat-mitra-adiperkasa-mapi-dan-prospek-aces | dibaca |
| Kecepatan ekspansi setelah rebrand; toko PIM 1 | Gregory (peresmian toko AZKO PIM 1, 30 Okt 2025): "Sejak berubah menjadi AZKO, kecepatan pembukaan toko memang meningkat dan akan kami lanjutkan tahun depan." 16 toko baru hingga September; target 25–30 toko; capex 2025 Rp200–300 miliar. (Kontan menyebut Gregory "Direktur Utama") | Shintia Rahma Islamiati; editor Khomarul Hidayat | Kontan | Usai Rebranding, AZKO (ACES) Targetkan Bangun 30 Toko Baru hingga Akhir 2025 | 30 Okt 2025 | https://industri.kontan.co.id/news/usai-rebranding-azko-aces-targetkan-bangun-30-toko-baru-hingga-akhir-2025 | dibaca |
| Peluncuran NEKA | NEKA Media Launch, 29 Jan 2026. Gregory: "…NEKA menjadi wujud konsep ritel yang lebih inklusif dan mudah diakses oleh lebih banyak keluarga Indonesia, khususnya di kawasan penyangga kota…". 10 toko NEKA hingga akhir 2025 (daftar lokasi tersedia). GM Sales Operations NEKA: Amir Situmorang. | Khoirul Anam | CNBC Indonesia | Hadirkan NEKA, Aspirasi Hidup Indonesia Perluas Portofolio Bisnis | 2 Feb 2026 | https://www.cnbcindonesia.com/news/20260202135534-4-707379/hadirkan-neka-aspirasi-hidup-indonesia-perluas-portofolio-bisnis | dibaca |
| Hasil 2025 dan target 2026 | 2025: 27 toko AZKO baru, 15 wilayah baru; akhir 2025 ada 265 toko AZKO di 90 kota (177 di Jawa, 88 di luar Jawa); 10 toko NEKA. Target 2026: 25–30 AZKO dan 40–50 NEKA; capex Rp400–450 miliar; pertumbuhan penjualan "mid-to-high single digit". | Elga Nurmutia | CNBC Indonesia | Perkuat Bisnis, Begini Strategi AZKO Sepanjang Tahun 2025 | 10 Apr 2026 | https://www.cnbcindonesia.com/market/20260410122339-17-725669/perkuat-bisnis-begini-strategi-azko-sepanjang-tahun-2025 | dibaca (nada mendekati siaran pers) |
| Kenaikan harga 2026 | BRI Danareksa: ACES "telah menaikkan harga jual rata-rata (average selling price/ASP) pada sekitar 10.000 SKU hingga akhir kuartal II-2026", diterima konsumen "tanpa memberikan dampak signifikan terhadap volume penjualan"; margin kotor Q3-2026 sebesar 48,7%; tidak ada rencana kenaikan tambahan hingga akhir 2026. Target toko AZKO 2026 dinaikkan menjadi 40–45 (dari 30); 19 toko baru hingga Sep 2026. BRI Danareksa: BUY, TP Rp520. | Yasmine Awalia; editor Tri Sulistiowati | Kontan | Ekspansi AZKO Makin Agresif, Cek Prospek Kinerja ACES hingga 2027 | 18 Nov 2026 | https://investasi.kontan.co.id/news/ekspansi-azko-makin-agresif-cek-prospek-kinerja-aces-hingga-2027 | dibaca |
| Kenaikan harga 2026: analis | Jonathan Guyadi (Samuel): manajemen menaikkan ASP untuk mengimbangi apresiasi CNY 16,2% dan USD 4,7% yoy; ini "kemungkinan akan menekan daya beli konsumen". Jennifer Henry (Maybank): "kami yakin kenaikan harga ACES telah diserap dengan baik oleh konsumen targetnya." | Vendy Yhulia Susanto; editor Herlina Kartika Dewi | Kontan | Aspirasi Hidup (ACES) Hadapi Potensi Gangguan Logistik, Begini Proyeksi Kinerjanya | 11 Agu 2026 | https://investasi.kontan.co.id/news/aspirasi-hidup-aces-hadapi-potensi-gangguan-logistik-begini-proyeksi-kinerjanya | dibaca |
| Kenaikan harga sekitar 10% untuk 5.000 SKU mulai Apr 2026 | Hanya muncul di cuplikan Bisnis.com ("Bedah Jurus Emiten Ritel MDIY-ACES Hadapi Pelemahan Rupiah", 2 Jun 2026) dan lead Kontan Insight (Soenarso, 25 Mei 2026, paywall; lead hanya menyebut margin kotor Q1-2026 turun 170 bps) | Bisnis: byline tidak terlihat | Bisnis.com | Bedah Jurus Emiten Ritel MDIY-ACES Hadapi Pelemahan Rupiah | 2 Jun 2026 | https://market.bisnis.com/read/20260602/189/1977792/bedah-jurus-emiten-ritel-mdiy-aces-hadapi-pelemahan-rupiah | cuplikan |

Cadangan (bentrok): Kontan, Rashif Usman, "Azko dan Neka Jadi Kunci Pertumbuhan ACES di Tengah Tantangan Daya Beli", 23 Feb 2026. Memuat kutipan NEKA dari Gregory. Bentrok dengan Usman (2026).
https://investasi.kontan.co.id/news/azko-dan-neka-jadi-kunci-pertumbuhan-aces-di-tengah-tantangan-daya-beli

Tidak ditemukan di media yang diizinkan:
- Total biaya rebranding dalam rupiah.
- Konfirmasi bahwa penggantian signage benar-benar selesai di Q1 2025.
- Belanja A&P dalam rupiah.
- Paparan publik 2025.

---

## 3. Kembalinya Ace Hardware lewat MAPI

| Fakta | Nilai/kutipan | Penulis (byline) | Media | Judul persis | Tanggal terbit | URL | Status |
|---|---|---|---|---|---|---|---|
| Pengungkapan pertama (Agu 2025) | "MAPI dikabarkan telah menandatangani kontrak dengan Ace Hardware US untuk membawa kembali brand itu ke Indonesia." Toko kemungkinan tidak dibuka tahun ini. "KONTAN sudah menghubungi pihak MAPI, namun belum ada tanggapan apa pun dari manajemen." Saham MAPI naik 5,60% ke Rp1.320 (penutupan 14 Agu 2025). | Pulina Nityakanti; editor Herlina Kartika Dewi | Kontan | Mitra Adiperkasa (MAPI) akan Bawa Lagi Ace Hardware, Sahamnya Naik 5,60% Kamis (14/8) | 14 Agu 2025 | https://investasi.kontan.co.id/news/mitra-adiperkasa-mapi-akan-bawa-lagi-ace-hardware-sahamnya-naik-560-kamis-148 | dibaca |
| Riset RHB | "Analis RHB Sekuritas Vanessa Karmajaya dalam risetnya mengatakan MAPI telah menandatangani perjanjian dengan Ace Hardware untuk menjajaki peluang di segmen perlengkapan rumah." | Artha Adventy | Bloomberg Technoz | Grup MAP Dikabarkan Bawa Kembali Ace Hardware ke Indonesia | 25 Agu 2025 | https://www.bloombergtechnoz.com/detail-news/81693/grup-map-dikabarkan-bawa-kembali-ace-hardware-ke-indonesia | dibaca |
| Aprindo | Ketua Umum Aprindo Solihin: "Kemarin saya baru selesai berdiskusi dengan mitra baru Ace Hardware, PT Mitra Adiperkasa Tbk (MAP), dan sepertinya MAP mitra yang cocok bagi Ace Hardware…" / "Ace Hardware dan AZKO akan berlomba dari sisi kepuasan konsumen dan kesiapan barang yang dijual." | Andi M. Arief; editor Ferrika Lukmana Sari | Katadata | Ace Hardware Kembali ke Indonesia, Aprindo Yakin Industri Ritel Masih Prospektif | 14 Nov 2025 | https://katadata.co.id/berita/industri/6916862b5027d/ace-hardware-kembali-ke-indonesia-aprindo-yakin-industri-ritel-masih-prospektif | dibaca |
| Target 5–7 toko; konsep AS; tidak agresif | Manajemen MAP: "Tujuan kami adalah menghadirkan Ace Hardware di Indonesia sesuai dengan konsep yang diterapkan di Amerika Serikat…" / "Untuk saat ini, fokus utama kami adalah membuka 5–7 toko pertama dan mengevaluasi kinerja keuangan serta profitabilitasnya." / "…ini merupakan segmen baru bagi kami dan masih memerlukan proses pembelajaran. Oleh karena itu, kami tidak akan melakukan ekspansi secara agresif." Toko pertama di Sunter Mall "pada akhir Juli atau awal Agustus 2026", toko kedua di Serpong. | Sakina Rakhma Diah Setiawan | Kompas.com | Ace Hardware Kembali ke Indonesia, MAP Buka Gerai Perdana Akhir Juli 2026 | 29 Jun 2026 | (lihat 1d) | dibaca |
| Analis tentang langkah MAPI | Abdul Azis Setyo Wibowo (Kiwoom): "Namun, keberhasilannya akan bergantung pada strategi produk, harga yang kompetitif, dan kemampuan mengintegrasikan kanal offline dan digital." Nafan Aji Gusta (Mirae): lewat PT MAP Griya Adiperkasa Ritel; "…MAPI menghadapi tantangan yang tidak mudah dari sang mantan pemegang lisensi." | Rashif Usman | Kontan | MAPI Bakal Bawa Balik Ace Hardware ke Indonesia, Buka Perdana Juli-Agustus 2026 | 24 Jun 2026 | (lihat 1d) | dibaca |
| Toko pertama: Sunter Mall (akhir Juli 2026); toko kedua: AEON BSD | "Pada akhir Juli lalu, MAPI telah membuka gerai perdana Ace Hardware di Sunter Mall, Jakarta Utara. Selanjutnya, perusahaan akan melanjutkan ekspansi dengan membuka gerai kedua di AEON BSD, Serpong…" | Nur Hana Putri Nabila | Katadata | Ace Hardware Hadir Lagi di Indonesia, MAPI Bidik hingga 7 Gerai Baru | 3 Agu 2026 | (lihat 1d) | dibaca |
| Versi lain: dua toko dibuka awal Agustus 2026 | "MAPI resmi membuka dua gerai perdana Ace Hardware di Indonesia pada awal Agustus 2026", di Sunter Mall dan AEON BSD. Ekky Topan (Infovesta): "…dalam jangka pendek, kehadiran ACE Hardware lebih menjadi tambahan kompetisi di sejumlah lokasi, belum langsung mengubah posisi pasar AZKO secara nasional." Elandry Pratama (Panin): "Potensi ancaman terhadap ACES kami nilai lebih bersifat terbatas dibandingkan struktural." | Rashif Usman; editor Tri Sulistiowati | Kontan | Kembalinya Ace Hardware lewat MAPI Buat Persaingan Sektor Ritel Makin Ketat | 4 Agu 2026 | https://investasi.kontan.co.id/news/kembalinya-ace-hardware-lewat-mapi-buat-persaingan-sektor-ritel-makin-ketat | dibaca. **CADANGAN (bentrok Usman 2026)** |
| Tanggapan ACES (public expose 10 Sep 2026) | Gregory: "Tentunya dengan kembalinya brand yang sebelum ini ada, (merek) yang sebelumnya merupakan brand kami, itu akan menjadi suatu pilihan buat masyarakat." / "Kami fokus sebagai perseroan untuk tetap menghadirkan barang-barang kebutuhan, rumah dan gaya hidup yang diperlukan dan dicintai oleh masyarakat Indonesia." Perusahaan, yang sudah 31 tahun berdiri, "sudah sangat terbiasa dengan adanya persaingan usaha". | Arnidhya Nur Zhafira (Pewarta); editor Agus Salim | Antara | PT AHI fokus pacu daya saing AZKO seiring kembalinya ACE Hardware | 10 Sep 2026 | https://www.antaranews.com/berita/5735143/pt-ahi-fokus-pacu-daya-saing-azko-seiring-kembalinya-ace-hardware | dibaca |
| Analis BRI Danareksa tentang Ace via MAPI (2025) | Risiko kompetitif jangka menengah sampai panjang: "tumpang tindih produk, kedekatan lokasi toko, serta kekuatan merek dan loyalitas pelanggan Ace Hardware". "Namun, dalam jangka pendek, kami percaya dampaknya akan terbatas karena AZKO dapat memanfaatkan jangkauan produk yang lebih luas dan jaringan toko yang lebih luas." (Christy Halim dan Sabela Nur Amalina) | Nur Hana Putri Nabila | Katadata | Menilik Kembalinya Ace Hardware Lewat Mitra Adiperkasa (MAPI) dan Prospek ACES | 2 Sep 2025 | (lihat bagian 2) | dibaca |

Cadangan (bentrok):
- Katadata, Nabila, "Grup MAP (MAPI) Disebut Bawa Ace Hardware Kembali ke Indonesia Usai Dilepas ACES", 15 Agu 2025. Memuat Stockbit Snips tentang earnings call 13 Agu 2025: MAPI disebut "telah meneken perjanjian kerja sama dengan Ace Hardware Corp."
  https://katadata.co.id/finansial/bursa/689ee4a0d3c52/grup-map-mapi-disebut-bawa-ace-hardware-kembali-ke-indonesia-usai-dilepas-aces

Tidak ditemukan di media yang diizinkan:
- Tanggal pembukaan Sunter yang persis. Tanggal 29 Jul 2026 hanya ada di blog.
- Syarat perjanjian MAPI–Ace.
- Ukuran toko.
- Pernyataan Ace Hardware Corp.
- Tanggapan ACES pada Okt 2025 ("tidak bisa menghalangi…"), yang hanya ada di Bisnis.com/IDX Channel.

---

## 4. Analis: apakah rebrand merugikan kinerja (dua sisi)

| Fakta | Nilai/kutipan | Penulis (byline) | Media | Judul persis | Tanggal terbit | URL | Status |
|---|---|---|---|---|---|---|---|
| Feb 2025, Buana Capital: SSSG Januari lemah karena transisi yang baru selesai | Dennis Tay (Buana Capital): hasil itu "tak lepas dari proses transisi ACES yang baru selesai"; ia tidak menganggap SSSG 3,4% mewakili kinerja 2025. "Perkiraan kami untuk 2025 tetap tidak berubah, dengan perkiraan SSSG 6% yoy…" BRI Danareksa (Natalia Sutanto) dan Buana: BUY, TP Rp1.100. | Sugeng Adji Soenarso; editor Tri Sulistiowati | Kontan | SSSG ACES Lemah di Januari 2025, Begini Rekomendasi Analis | 27 Feb 2025 | https://investasi.kontan.co.id/news/sssg-aces-lemah-di-januari-2025-begini-rekomendasi-analis | dibaca |
| Jun 2025, **REBRAND MERUGIKAN** (Buana Capital) | "Langkah rebranding PT Aspirasi Hidup Indonesia Tbk (ACES) menjadi AZKO … tampaknya belum membuahkan hasil positif. Justru, berbagai indikator kinerja menunjukkan penurunan yang konsisten sejak perusahaan resmi berpisah dari waralaba global Ace Hardware pada 2024." Dennis Tay: "Dalam laporan kinerja kuartal I/2025, ACES membukukan penurunan laba usaha (EBIT) dan laba bersih masing-masing sebesar 28% dan 31% secara tahunan." SSSG April 2025 -14,1%; Jan–Apr 2025 -2,3% (tahun lalu +6,8%). Buana memotong TP dari Rp1.100 ke Rp885 (tetap BUY). Catatan: frasa "belum membuahkan hasil" adalah narasi wartawan; kutipan langsung Tay hanya berisi angka. | Recha Tiara Dermawan | Bloomberg Technoz | Cerai dengan Ace Hardware, Indikator Kinerja AZKO (ACES) Memburuk | 26 Jun 2025 | https://www.bloombergtechnoz.com/detail-news/75309/cerai-dengan-ace-hardware-indikator-kinerja-azko-aces-memburuk | dibaca |
| Jul 2025, OCBC: ketidakpastian penerimaan AZKO menekan saham | Jessica Leonardy (OCBC): "Ketidakpastian terkait sejauh mana rebranding menjadi AZKO dapat diterima oleh konsumen juga turut menjadi faktor penekan harga saham ACES." HOLD, TP Rp530. Hijjah Marhama (MNC): rebranding diharapkan "memperkuat daya saing". Saham -37,72% YTD per 17 Jul 2025. | Rashif Usman; editor Khomarul Hidayat | Kontan | Intip Prospek Saham Aspirasi Hidup (ACES) Usai Tebar Dividen | 17 Jul 2025 | https://investasi.kontan.co.id/news/intip-prospek-saham-aspirasi-hidup-aces-usai-tebar-dividen | dibaca |
| Jul 2025, Indo Premier: SSSG lemah sebagian karena rebranding; Maybank: saham defensif | Andrianto Saputra dan Nicholas Bryan (Indo Premier): "lemahnya pertumbuhan SSSG sepanjang tahun 2025 sebagian disebabkan oleh proses rebranding, terutama di wilayah Jawa". Proyeksi laba 2025 dipangkas menjadi Rp797 miliar; BUY, TP Rp710. Jocelyn Santoso (Maybank): ACES "salah satu pilihan defensif"; BUY, TP Rp750. Laras Nadira (Bahana): HOLD, TP Rp550. | Vendy Yhulia Susanto; editor Yudho Winarto | Kontan | Cek Rekomendasi Saham ACES dari Tiga Analis Berikut Ini | 22 Jul 2025 | https://investasi.kontan.co.id/news/cek-rekomendasi-saham-aces-dari-tiga-analis-berikut-ini | dibaca |
| Sep 2025, BRI Danareksa: **penyebab utama daya beli** | Kelemahan dikaitkan dengan "lesunya kondisi ekonomi sehingga menekan daya beli masyarakat"; SSSG 1H25 -2,9%. HOLD, TP Rp500 (9,9x FY25F). | Nur Hana Putri Nabila | Katadata | Menilik Kembalinya Ace Hardware Lewat Mitra Adiperkasa (MAPI) dan Prospek ACES | 2 Sep 2025 | (lihat atas) | dibaca |
| Sep 2025, Bahana: masih bergantung pada iklan besar; Samuel: valuasi murah | Laras Nadira (Bahana, riset 18 Agu 2025): kinerja kurang memuaskan karena perseroan "masih harus bergantung pada belanja iklan yang signifikan untuk kembali menarik konsumen"; kembalinya Ace lewat MAPI "dapat menambah tekanan jangka menengah". Harry Su (Samuel): SSSG -2,9% per Juli 2025 adalah "faktor pemberat utama"; BUY, TP Rp680. | Chelsea Anastasia; editor Anna Suci Perwitasari | Kontan | Cek Rekomendasi Saham Aspirasi Hidup (ACES) di Tengah Pelemahan Daya Beli Masyarakat | 9 Sep 2025 | https://investasi.kontan.co.id/news/cek-rekomendasi-saham-aspirasi-hidup-aces-di-tengah-pelemahan-daya-beli-masyarakat | dibaca |
| Mar 2025, Bahana: daya beli | "Daya beli masyarakat yang masih lemah menjadi tantangan utama bagi sektor ritel…" (Bahana Sekuritas). Penjualan Feb 2025 Rp599 miliar (-0,3% yoy). Saham -15,1% hingga 20 Mar 2025. | Recha Tiara Dermawan | Bloomberg Technoz | Daya Beli RI Terguncang, Penjualan ACES Mulai Terseret Turun | 21 Mar 2025 | https://www.bloombergtechnoz.com/detail-news/66494/daya-beli-ri-terguncang-penjualan-aces-mulai-terseret-turun | dibaca. **CADANGAN (bentrok Dermawan 2025)** |
| Sep 2025, Mirae dan Kiwoom: daya beli; ekspansi | Abyan Habib Yuntoharjo (Mirae): "Dengan SSSG negatif, ekspansi menjadi penopang utama pertumbuhan pendapatan. Tapi produktivitas toko baru berpotensi lebih lambat akibat daya beli yang lemah." Saham -45,57% YTD per 26 Sep 2025. | Rashif Usman | Kontan | Kinerja Aspirasi Hidup (ACES) Tertekan Daya Beli, Harga Sahamnya Merosot | 28 Sep 2025 | https://investasi.kontan.co.id/news/kinerja-aspirasi-hidup-aces-tertekan-daya-beli-harga-sahamnya-merosot | dibaca. **CADANGAN (bentrok Usman 2025)** |
| Agu 2025, Kiwoom: biaya gaji akibat ekspansi | Abdul Azis Setyo Wibowo: "Kenaikan signifikan pada beban operasional disebabkan oleh meningkatnya biaya gaji karyawan, yang merupakan dampak dari strategi ekspansi gerai." HOLD, TP Rp505. Melinda Pudjo (ACES): SSSG 1H25 -2,9% karena daya beli. | Rashif Usman; editor Handoyo | Kontan | Daya Beli Tekan Kinerja Aspirasi Hidup (ACES), Cek Rekomendasi Sahamnya | 15 Agu 2025 | https://investasi.kontan.co.id/news/daya-beli-tekan-kinerja-aspirasi-hidup-aces-cek-rekomendasi-sahamnya | dibaca. **CADANGAN (bentrok Usman 2025)** |
| Jan 2026, Kiwoom: **rebrand sebagai fondasi** | Abdul Azis Setyo Wibowo menilai "strategi ekspansi dan rebranding yang dijalankan perseroan menjadi fondasi penting bagi pertumbuhan jangka menengah"; "efisiensi yang diperoleh dari proses rebranding dinilai masih mampu menjaga kinerja bottom line perseroan." Nafan Aji Gusta (Mirae): accumulative buy, TP Rp452. | Vatrischa Putri Nur; editor Anna Suci Perwitasari | Kontan | Cek Rekomendasi Saham Aspirasi Hidup (ACES) Didukung Eskpansi & Pemulihan Konsumsi | 8 Jan 2026 | https://investasi.kontan.co.id/news/cek-rekomendasi-saham-aspirasi-hidup-aces-didukung-eskpansi-pemulihan-konsumsi | dibaca |
| Agu 2026, Panin: rebrand sempat menjadi tantangan, tetapi kini independen | "Rebranding menjadi AZKO memang sempat menjadi tantangan, namun di sisi lain perusahaan juga telah membangun identitas baru yang lebih independen dan tidak lagi bergantung pada lisensi Ace Hardware." (narasi bagian Elandry Pratama, Panin) | Rashif Usman | Kontan | Kembalinya Ace Hardware lewat MAPI Buat Persaingan Sektor Ritel Makin Ketat | 4 Agu 2026 | (lihat 3) | dibaca. **CADANGAN (bentrok Usman 2026)** |
| Nov 2026, Kiwoom: laba 2026 sebagian karena kurs | Kevin Yudha Pratama (Kiwoom): kenaikan laba 9M26 "juga cukup banyak ditopang keuntungan kurs sehingga belum sepenuhnya mencerminkan penguatan bisnis inti". | Yasmine Awalia | Kontan | Ekspansi AZKO Makin Agresif, Cek Prospek Kinerja ACES hingga 2027 | 18 Nov 2026 | (lihat 2) | dibaca |

Tidak ditemukan di media yang diizinkan:
- Pemangkasan TP BRI Danareksa ke Rp600 (Apr 2025). Ada di Investortrust.
- Pemangkasan TP Samuel ke Rp680 (Jun 2025). Ada di IDX Channel. Bloomberg Technoz hanya menyebut Samuel BUY dengan 14,4x PE FY25.
- Pandangan Ciptadana tentang FY2025. Ada di Bareksa.

Tidak satu pun analis memisahkan efek rebrand dari efek daya beli secara kuantitatif.

---

## 5. Saham, dividen, karyawan, penghargaan

| Fakta | Nilai/kutipan | Penulis (byline) | Media | Judul persis | Tanggal terbit | URL | Status |
|---|---|---|---|---|---|---|---|
| Saham ACES pada hari perdagangan pertama sebagai AZKO | Cuplikan: harga saham ACES "ditutup melemah 4,43% ke level Rp755 per lembar pada perdagangan perdana tahun ini"; 3 Jan 2025 "anjlok 3,79% ytd menjadi Rp760" | byline tidak terlihat | Bisnis.com | Pakai Jenama Baru Usai Akhiri Lisensi Ace Hardware, Saham ACES Jeblok | 3 Jan 2025 | https://market.bisnis.com/read/20250103/189/1828560/pakai-jenama-baru-usai-akhiri-lisensi-ace-hardware-saham-aces-jeblok | cuplikan |
| Kinerja saham sepanjang 2025 | "Berdasarkan data Bloomberg, Selasa (30/12/2025), saham ACES amblas 44,45% point–to–point." Pemicunya "sentimen atas beban rebranding yang amat berat", opex, dan belanja promosi. | Muhammad Julian Fadli | Bloomberg Technoz | Daftar Saham LQ45 Paling Anjlok 2025, Ada yang Jatuh 44% | 30 Des 2025 | https://www.bloombergtechnoz.com/detail-news/94888/daftar-saham-lq45-paling-anjlok-2025-ada-yang-jatuh-44 | dibaca |
| Dividen FY2023 | Rp574 miliar; disetujui RUPST 7 Jun 2024 | Muhammad Heriyanto | Antara | RUPST ACE Hardware menyetujui bagikan dividen Rp574 miliar | 7 Jun 2024 | (lihat 1a) | dibaca |
| Dividen FY2024 | Rp579,87 miliar, Rp33,87 per saham, 65% dari EPS 2024; yield 6,45% atas Rp525 (16 Jun 2025); dibayar 17 Jul 2025; "terbesar yang dibagikan Perseroan hingga saat ini". Direksi: Direktur Utama Prabowo Widyakrisnadi; Direktur Gregory Sugyono Widjaja. | **"Khoirul Anamazko"** (tercetak demikian; lihat Konflik) | CNBC Indonesia | Gelar RUPST, ACES Sepakat Bagikan Dividen Rp 579,87 Miliar | 18 Jun 2025 | https://www.cnbcindonesia.com/market/20250618113608-17-641926/gelar-rupst-aces-sepakat-bagikan-dividen-rp-57987-miliar | dibaca |
| Dividen FY2025 dan Retail Asia Awards 2026 | Rp548,02 miliar, Rp32,01 per saham; yield 9,7% atas Rp330 (9 Jun 2026); dibayar 10 Jul 2026. "Pada ajang Retail Asia Awards 2026, AZKO berhasil meraih dua penghargaan bergengsi, yaitu Brand Transformation of the Year dan Marketing Initiative of the Year." | Teti Purwanti | CNBC Indonesia | ACES Bagi Dividen Tunai Rp548,2 M, Cek Jadwalnya! | 12 Jun 2026 | https://www.cnbcindonesia.com/market/20260612183616-17-742474/aces-bagi-dividen-tunai-rp5482-m-cek-jadwalnya | dibaca |
| Retail Asia Awards 2025 | "AZKO juga berhasil meraih penghargaan Marketing Initiative of the Year di ajang Retail Asia Awards 2025 di Singapura." | Muhammad Alief Andri | Kontan | AZKO Mantapkan Transformasi, Ekspansi&Dorong Keberlanjutan lewat Strategi Bisnis 2030 | 17 Jun 2025 | (lihat 1a) | dibaca |
| CNBC Indonesia Awards 2025 | Kategori Transformative Retail Excellence Award untuk ACES, karena "berhasil bertransformasi dengan memperbarui identitas merek dari ACE Hardware menjadi AZKO". **Catatan: penghargaan ini diberikan oleh media yang memberitakannya.** | Teti Purwanti | CNBC Indonesia | Sukses Transformasi dan Beri Inspirasi, AZKO Raih Penghargaan Ini! | 11 Des 2025 | https://www.cnbcindonesia.com/news/20251211145217-4-693348/sukses-transformasi-dan-beri-inspirasi-azko-raih-penghargaan-ini | dibaca |
| Karyawan/PHK | Tidak ditemukan di media yang diizinkan. Pernyataan "tidak ada PHK" (Gregory, Sep 2024) hanya ada di Tirto. Satu-satunya data ketenagakerjaan di tier-1: pembekuan rekrutmen dan pengalihan karyawan ke toko baru (Katadata, Nabila 2025). Straits Times (cuplikan) menyebut lebih dari 14.000 karyawan. | — | — | — | — | — | — |

---

## Register byline-tahun (artikel yang DIPILIH)

Setiap entri unik menurut penulis pertama dan tahun. Tidak ada pasangan yang sama, sehingga tidak perlu sufiks a/b.

| # | Penulis (tahun) | Media | Judul singkat |
|---|---|---|---|
| 1 | Heriyanto (2024) | Antara | RUPST ACE Hardware menyetujui bagikan dividen Rp574 miliar |
| 2 | Puspadini (2024) | CNBC Indonesia | Hadir 29 Tahun di Indonesia, ACE Hardware Resmi Angkat Kaki dari RI |
| 3 | Idris (2024) | Kompas.com | ACE Hardware Pamit dari Indonesia, Mau Ganti Pakai Nama Baru |
| 4 | Agustiyanti (2024) | Katadata | Profil Ace Hardware dan Alasan Ganti Nama… |
| 5 | CNN Indonesia (2024) | CNN Indonesia | Ace Hardware Berganti Nama Aspirasi Hidup Indonesia, Ini Alasannya |
| 6 | Kurnia (2024) | Kompas.id | Melepas Bayang-bayang Waralaba Global |
| 7 | Soenarso (2024) | Kontan | Cek Rekomendasi Saham… yang Bakal Rebranding di Tahun 2025 |
| 8 | Nurdiana (2024) | Kontan | Rebranding, Kinerja … Bakal Melaju Kencang |
| 9 | Fitri (2025) | Kontan | … Resmi Rebranding Gerai ACE Hardware Menjadi AZKO |
| 10 | Liman (2025) | Antara | Kawan Lama Group ubah ritel ACE Hardware jadi AZKO |
| 11 | Respati (2025) | Kompas.com | Resmi, ACE Hardware Ganti Nama jadi AZKO |
| 12 | Fikri (2025) | Bloomberg Technoz | Ace Hardware Resmi Berganti Nama Jadi AZKO |
| 13 | Saputra (2025) | Kompas.id | Momentum Sentimen Positif Merek Lokal… |
| 14 | Wandira (2025) | Kontan | … Targetkan Pergantian Nama Seluruh Toko Kelar di Kuartal 1-2025 |
| 15 | Binekasri (2025) | CNBC Indonesia | AZKO Nama Baru ACE Hardware, Ternyata Ini Artinya |
| 16 | Arshad (2025) | The Straits Times | From Ace to Azko: Firm bets big on its rebranding (cuplikan) |
| 17 | Soenarso (2025) | Kontan | SSSG ACES Lemah di Januari 2025… |
| 18 | Elvira (2025) | Kontan | … Bukukan Kenaikan Penjualan 7,2% pada Kuartal I-2025 |
| 19 | Andri (2025) | Kontan | AZKO Mantapkan Transformasi… Strategi Bisnis 2030 |
| 20 | Anamazko (2025) [byline tercetak; kemungkinan "Anam"] | CNBC Indonesia | Gelar RUPST, ACES Sepakat Bagikan Dividen Rp 579,87 Miliar |
| 21 | Dermawan (2025) | Bloomberg Technoz | Cerai dengan Ace Hardware, Indikator Kinerja AZKO (ACES) Memburuk |
| 22 | Usman (2025) | Kontan | Intip Prospek Saham … Usai Tebar Dividen |
| 23 | Susanto (2025) | Kontan | Cek Rekomendasi Saham ACES dari Tiga Analis Berikut Ini |
| 24 | Nityakanti (2025) | Kontan | Mitra Adiperkasa (MAPI) akan Bawa Lagi Ace Hardware… |
| 25 | Adventy (2025) | Bloomberg Technoz | Grup MAP Dikabarkan Bawa Kembali Ace Hardware ke Indonesia |
| 26 | Nabila (2025) | Katadata | Menilik Kembalinya Ace Hardware Lewat MAPI dan Prospek ACES |
| 27 | Anastasia (2025) | Kontan | Cek Rekomendasi Saham … di Tengah Pelemahan Daya Beli Masyarakat |
| 28 | Islamiati (2025) | Kontan | Usai Rebranding, AZKO (ACES) Targetkan Bangun 30 Toko Baru… |
| 29 | Arief (2025) | Katadata | Ace Hardware Kembali ke Indonesia, Aprindo Yakin… |
| 30 | Purwanti (2025) | CNBC Indonesia | Sukses Transformasi dan Beri Inspirasi, AZKO Raih Penghargaan Ini! |
| 31 | Fadli (2025) | Bloomberg Technoz | Daftar Saham LQ45 Paling Anjlok 2025… |
| 32 | Nur (2026) | Kontan | Cek Rekomendasi Saham … Didukung Eskpansi & Pemulihan Konsumsi |
| 33 | Anam (2026) | CNBC Indonesia | Hadirkan NEKA, Aspirasi Hidup Indonesia Perluas Portofolio Bisnis |
| 34 | Nurmutia (2026) | CNBC Indonesia | Perkuat Bisnis, Begini Strategi AZKO Sepanjang Tahun 2025 |
| 35 | Purwanti (2026) | CNBC Indonesia | ACES Bagi Dividen Tunai Rp548,2 M, Cek Jadwalnya! |
| 36 | Usman (2026) | Kontan | MAPI Bakal Bawa Balik Ace Hardware ke Indonesia… |
| 37 | Setiawan (2026) | Kompas.com | Ace Hardware Kembali ke Indonesia, MAP Buka Gerai Perdana Akhir Juli 2026 |
| 38 | Nabila (2026) | Katadata | Ace Hardware Hadir Lagi di Indonesia, MAPI Bidik hingga 7 Gerai Baru |
| 39 | Susanto (2026) | Kontan | Aspirasi Hidup (ACES) Hadapi Potensi Gangguan Logistik… |
| 40 | Zhafira (2026) | Antara | PT AHI fokus pacu daya saing AZKO seiring kembalinya ACE Hardware |
| 41 | Safitri (2026) | Kompas.com | Cerita Bos Kawan Lama Pilih AZKO dan Tinggalkan ACE Hardware |
| 42 | Wandira (2026) | Kontan | Bangun AZKO dan RupaRupa, Ini Strategi Transformasi Bisnis Kawan Lama |
| 43 | Awalia (2026) | Kontan | Ekspansi AZKO Makin Agresif, Cek Prospek Kinerja ACES hingga 2027 |

Pemeriksaan duplikat:
- Nama yang muncul lebih dari sekali selalu jatuh di tahun yang berbeda: Soenarso 2024/2025, Wandira 2025/2026, Usman 2025/2026, Susanto 2025/2026, Nabila 2025/2026, Purwanti 2025/2026.
- Anam 2026 dan "Anamazko" 2025 tetap aman. Kalaupun byline 2025 dinormalkan menjadi "Anam", tahunnya berbeda (2025 dan 2026).
- Nur, Nurdiana, dan Nurmutia adalah tiga nama yang berbeda.

Artikel bisnis.com dan tempo.co yang hanya berupa cuplikan sengaja tidak dimasukkan ke register karena byline-nya tidak terlihat.

Artikel cadangan yang bentrok dan tidak dipilih:
- Soenarso 2024, 23 Okt (Phintraco, Mirae/Abyan tentang risiko Ace bermitra dengan pihak lain)
- Respati 2025, 6 Jan (Mirae/Nafan)
- Nabila 2025, 16 Jan (Mirae/Abyan) dan 15 Agu (Stockbit)
- Wandira 2025, Rp14 miliar per m2
- Dermawan 2025, 21 Mar (Bahana)
- Usman 2025, 15 Agu dan 28 Sep
- Usman 2026, 23 Feb dan 4 Agu (Ekky Topan, Elandry, dua toko awal Agustus)
- Puspadini 2024, 30 Des
- CNN Indonesia 2024, 30 Des
- Zhafira 2026: dua artikel lain dari hari yang sama (Billy Utama: target 25–30 AZKO, 15 toko hingga Agustus, capex Rp91 miliar pada 1H26)
- Teti Purwanti 2026, 5 Jun dan 25 Nov
- Nurmutia 2026, 9 Jun
- Nur 2026, 5 Nov dan 7 Nov
- Wikanto 2026 (salinan ulang)

---

## Konflik dan catatan sumber

1. **"Periode kedua" vs "second term".** Teresa Wibowo (Safitri 2026) mengatakan perusahaan "tengah memasuki masa pertimbangan untuk memperpanjang kerja sama ke periode kedua". Straits Times (cuplikan) menulis lisensi berakhir ketika "second term of its 15-year licence agreement expired". Hubungan 29 tahun lebih cocok dengan versi Straits Times, yaitu kontrak yang sudah diperpanjang sekali. Kontan (Wandira 2026) hanya menulis "periode pembaruan kontrak". Belum terselesaikan; cek laporan tahunan.
2. **Jabatan Gregory S. Widjaja.** Kontan (Wandira 2025; Islamiati 2025) menyebutnya "Direktur Utama". CNBC (Anamazko 2025) mencantumkan susunan direksi: Direktur Utama Prabowo Widyakrisnadi dan Direktur Gregory Sugyono Widjaja. Antara 2024 dan Kontan Jun 2025 juga menyebut Prabowo sebagai Direktur Utama. Kontan kemungkinan keliru.
3. **Ejaan nama Presdir.** "Prabowo Widya Krisnadi" (Antara 2024, Kontan Jan 2025) dan "Prabowo Widyakrisnadi" (CNBC, Kompas, Kontan Jun 2025).
4. **Jumlah toko saat peluncuran.** Rilis perusahaan menyebut 245 toko di 75 kota (Respati, Liman, Fikri, Wandira). Versi lain:
   - 254 toko di 75 kota: Nafan/Mirae via Kompas, 6 Jan 2025.
   - 246 toko: setelah Abepura dibuka pada Jan 2025, menurut Kontan Soenarso 2025; Straits Times juga menyebut 246.
   - 241 toko di 73 kota pada Sep 2024: CNBC Binekasri, 5 Sep 2024, tidak dipilih.
5. **Awal lisensi.** Lisensi disebut "berjalan sejak 1996" (Nafan via Kompas 6 Jan 2025). Katadata: perusahaan berdiri 1995 dan gerai pertama dibuka 1996. Sebutan "29 tahun" cocok dengan 1995/1996 sampai 2024.
6. **Toko Ace kedua.** Katadata (3 Agu 2026): Sunter dibuka akhir Juli dan BSD menyusul. Kontan (Usman, 4 Agu 2026): kedua toko dibuka awal Agustus 2026. Kompas dan Kontan (Jun 2026) masih menyebutnya rencana "akhir Juli atau awal Agustus".
7. **A&P.** Angkanya tidak sebanding:
   - Bloomberg Technoz: run-rate A&P 2,0% pada Q1 2025, dibanding 1,0% setahun sebelumnya.
   - BRI Danareksa via Katadata: anggaran dipangkas menjadi 1,5% dari 2,5%.
   - OCBC (2024): perkiraan biaya rebranding 1% dari penjualan pada 1H25 dan A&P di bawah 2% ke depan.
   - Penelitian sebelumnya (Investing.com, tidak diizinkan) menyebut 4,7% dibanding 1,2%.

   Definisi dan periodenya berbeda.
8. **Judul CNBC Q1 2025.** Judul "Kuartal I-2025, Laba ACES Rp 204,82 Miliar" bertentangan dengan isinya: laba Q1 2025 Rp141,60 miliar, sedangkan Rp204,82 miliar adalah angka Q1 2024. URL artikel ini: https://cnbcindonesia.com/market/20250502085353-17-630342/ganti-nama-jadi-azko-laba-aces-turun-30-di-kuartal-i-2025 (tidak dipilih; Binekasri 2025 bentrok).
9. **Byline CNBC "Khoirul Anamazko"** (18 Jun 2025). Ini tampaknya galat CMS dari "Khoirul Anam". Disarankan memverifikasi halaman sebelum menulis sitasi APA.
10. **Penurunan saham 2025.** Bloomberg Technoz mencatat -44,45% point-to-point per 30 Des 2025. Kontan Insight (Soenarso, 8 Des 2025, paywall, tidak dipilih) mencatat -46,84% YTD per 5 Des 2025. Tanggalnya berbeda.
11. **Saham MAPI 14 Agu 2025.** Kontan: +5,60% ke Rp1.320 (penutupan). Penelitian sebelumnya (RCTI+/IDX Channel) mencatat +6,00% ke Rp1.325 pada 11:09 WIB (intraday).
12. **Pihak lawan perjanjian MAPI.** Disebut sebagai "Ace Hardware US" (Kontan), "Ace Hardware Corp." (Katadata, Stockbit), atau "Ace Hardware" (RHB). Pemberi lisensi ACES sebelumnya adalah "ACE Hardware International Holdings, Ltd." Entitas MAPI disebut "PT MAP Griya Adiperkasa Ritel" (Nafan, Kontan Jun 2026). Bloomberg Technoz hanya menyebut MAPI bersama MAPA.
13. **Target toko AZKO 2026.** Apr–Sep 2026: 25–30 toko (Nurmutia; Zhafira). Kontan (Awalia, 18 Nov 2026): target dinaikkan menjadi 40–45. Ini revisi, bukan kesalahan.
14. **Dennis Tay (Buana).** Pada Feb 2025 ia menilai pelemahan sebagai efek transisi dan mempertahankan proyeksi. Pada Jun 2025 ia mencatat indikator memburuk dan memotong TP. Ini perubahan pandangan, bukan kontradiksi. Frasa "cerai … memburuk" adalah pembingkaian Bloomberg Technoz.
15. **Kutipan bekas.** CNBC (Binekasri, 14 Jan 2025) mengutip Gregory "mengutip Detik". Untuk makna AZKO, Kompas (Respati 2025) yang mengutip rilis perusahaan bisa dipakai sebagai alternatif.
16. **Artikel CNBC 2026.** Purwanti (Nov 2026) dan Nurmutia bernada siaran pers dan memuat kutipan pelanggan. Tidak ada label "advertorial" yang terlihat, tetapi tetap perlu hati-hati.

## Fakta yang tidak ditemukan di media yang diizinkan

- Persentase royalti, kewajiban pembelian minimum (USD), kewajiban membuka toko, atau pembatasan produk/format. Teresa hanya menyebut "royalti dan biaya lainnya" dan "persyaratan baru". OCBC memperkirakan sekitar 0,6% dari penjualan. Non-compete hanya ada di cuplikan Straits Times.
- Penjelasan Prabowo Widyakrisnadi tentang mengapa lisensi tidak diperpanjang. Juga pernyataan pendiri atau pimpinan Kawan Lama selain Teresa Wibowo.
- Pernyataan Ace Hardware Corp./Ace Hardware International.
- Liputan Bloomberg (Inggris), Reuters, Nikkei Asia, atau The Jakarta Post tentang keputusan ini. Pencarian tidak menemukan apa pun, dan reuters.com serta straitstimes.com tidak bisa dicari dengan alat pencarian.
- Reaksi saham 3 Sep 2024. Data 2 Jan 2025 hanya ada sebagai cuplikan Bisnis.com.
- Pernyataan "tidak ada PHK" (hanya ada di Tirto). Jumlah karyawan menurut laporan tahunan juga tidak ditemukan di media.
- Paparan publik 2025 (yang 2026 ditemukan, dari Antara).
- Tanggal pembukaan Ace Sunter yang persis, syarat perjanjian MAPI–Ace, dan ukuran toko.
- Pemangkasan TP BRI Danareksa ke Rp600 (Apr 2025), Samuel ke Rp680 (Jun 2025), dan tinjauan FY2025 Ciptadana. Ketiganya hanya ada di outlet yang dilarang.
- Total biaya rebranding dalam rupiah. Juga konfirmasi bahwa penggantian signage selesai di Q1 2025.
