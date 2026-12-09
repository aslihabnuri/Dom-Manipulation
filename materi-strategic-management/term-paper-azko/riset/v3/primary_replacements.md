# Pengganti sumber berita dengan sumber primer (paper AZKO v8)

Dokumen yang dicek: `azko_v8/content.js` dan `azko_v8/refs.js`. File itu **tidak diubah**. Unduhan disimpan di `scratchpad/dl_v3/` (folder `mapi/`, `bi/`, `reg/`, `bri/`). Teks dokumen AHI dan MR.DIY diambil dari `azko_v2/txt` dan `azko_v2/t1/mdiy`.

## Aturan yang dipakai

- **Media yang ditolak:** Kontan, Katadata, dan **Antara**. Antara masuk berdasarkan instruksi tambahan mahasiswa.
- **Media yang boleh dipakai bila sumber primer tidak ada:** Kompas, CNBC Indonesia, Bisnis Indonesia, Reuters, Bloomberg/Bloomberg Technoz. Jumlahnya dibuat sesedikit mungkin.
- **"Hal."** berarti nomor halaman PDF (urutan halaman di file), kecuali disebut lain.
- **"Hitungan"** berarti angka yang saya hitung sendiri dari angka di dokumen.
- **Status:**
  - ✅ = dokumen sudah saya buka dan angkanya cocok.
  - ⚠️ = angka di dokumen primer berbeda dengan angka di paper. Angka primer ditulis di tabel.
  - 🔒 = situs memblokir akses otomatis (BPS, IDX, Komdigi, LPEM UI, Bisnis.com mengembalikan HTTP 403). Kebenarannya saya pastikan lewat cuplikan mesin pencari atau dokumen lain. **Mahasiswa perlu membuka sendiri** sebelum mengutip.

## Catatan teknis penting untuk builder

`refs.js` menolak dua entri non-berita dengan penulis dan tahun yang sama (`penulis-tahun ganda`). Penggantian di bawah membuat beberapa penulis punya lebih dari satu dokumen dalam tahun yang sama:

| Penulis | Tahun | Dokumen |
|---|---|---|
| PT Aspirasi Hidup Indonesia Tbk | 2026 | `ahi25` + AR25 + P26Q3 + FS26Q3 |
| PT Aspirasi Hidup Indonesia Tbk | 2025 | `ahi24` + FS25Q1/P25Q2, bila dipakai |
| Bank Indonesia | 2026 | `bi26` + SK Nov 2026 + JISDOR + siaran pers PDB |
| PT Daya Intiguna Yasa Tbk | 2026 | `diy26` + AR2025, bila dipakai |
| PT Mitra Adiperkasa Tbk | 2026 | 2 dokumen |
| Kementerian Keuangan | – | tahun berbeda, aman |

Sesuai APA 7, entri seperti ini diberi akhiran **2026a, 2026b, …**. Builder perlu diubah agar menerima akhiran huruf. Kalau builder tidak diubah, pakai opsi "minimal" di bagian 4, yang menghindari sebagian bentrokan.

---

## 1. Tabel pengganti per kunci

Kode dokumen AHI mengikuti `riset/v2/primary_facts.md`:

- AR24/AR25 = laporan tahunan.
- FS = laporan keuangan.
- P = presentasi "Company Update".

### A. Keputusan, eksekusi, dan kinerja AHI

| Kunci | Kalimat/fakta di content.js | Pengganti primer (lokasi; angka primer) | Status |
|---|---|---|---|
| **puspadini** (CNBC) | EXEC: "245 toko Ace di 75 kota berganti nama menjadi AZKO". 4.1 dan Tabel B1: keputusan melepas lisensi "diumumkan pada 3 September 2024". | **AR24** hal. 29: "mencapai 245 gerai menjangkau 29 propinsi". Hal. 50: lisensi dengan ACE Hardware International Holdings, Ltd. berakhir 31 Des 2024 dan Perseroan akan memakai merek AZKO. Angka **"75 kota" tidak ada di dokumen AHI**. Angka primer: P24Q3 hal. 4 menyebut 69 kota/29 provinsi (per 31 Okt 2024), P24Q4 hal. 5 menyebut "over 60 cities across 29 provinces". Ganti menjadi "245 toko di 29 provinsi". Tanggal 3 Sept 2024 berasal dari keterbukaan informasi BEI (±2 Sept 2024, ditandatangani Gregory S. Widjaja). idx.co.id 🔒, jadi judul dan nomor surat belum bisa diverifikasi. Pilihan: tulis "September 2024", atau pertahankan **CNBC (puspadini)** khusus untuk tanggal. | ✅ AR24; ⚠️ 75 kota; 🔒 IDX |
| **fikri** (Bloomberg Technoz) | AZKO diluncurkan 1 Jan 2025. Toko percontohan dibuka 9 Jan 2025. | **AR25** hal. 16 (Peristiwa Penting 2025): "1 Januari 2025 – Peluncuran AZKO…" dan "9 Januari 2025 – Experience Store pertama AZKO resmi dibuka di Living World Alam Sutera dan Kelapa Gading Timur". Tanggal 9 Jan juga ada di AR24 hal. 37 (`ahi24`). | ✅ |
| **agustiyanti** (Katadata) | Toko pertama di Karawaci 1996. Keputusan "menjawab tren pasar dan preferensi konsumen". | **AR24** hal. 5 (Jejak Langkah 1996: gerai ACE Hardware pertama di Karawaci, Tangerang) dan hal. 50 ("untuk menjawab tren pasar dan preferensi konsumen yang terus berevolusi"). Cukup `ahi24`. | ✅ |
| **idris** (Kompas) | "…bukan karena kinerja keuangan yang memburuk". | Frasa "tren pasar dan preferensi konsumen" ada di **AR24** hal. 50. Frasa "bukan karena kinerja memburuk" tidak ada di dokumen primer. Faktanya didukung AR24 hal. 94: penjualan 2024 +12,6% dan laba tahun berjalan +14,8%. Saran: tulis "keputusan diambil ketika kinerja sedang tumbuh (AR24)". Kompas boleh dipertahankan bila kutipan itu ingin dipakai. | ✅ (parafrase) |
| **respati** (Kompas) | Laba 9M24 Rp574,22 miliar. | **P26Q3** hal. 13: grafik laba bersih 9M24 = 574 (Rp miliar). Angka lengkap 574,2 ada di FS24Q3 hal. 6. P26Q3 cukup, sehingga tidak perlu menambah FS24Q3. | ✅ |
| **awalia** (Kontan) | (a) 9M26 penjualan +8,3% menjadi Rp6,86 T, laba +25,7% menjadi Rp605 M. (b) 19 toko baru hingga Sept 2026. (c) Kenaikan harga ±10.000 SKU. (d) Target 40–45 toko. (e) Tabel 11: SSSG 2,4%. | (a) **P26Q3** hal. 13: penjualan 6.857 (+8,3%) dan laba 605 (+25,7%). Angka penuh di **FS26Q3** hal. 6: 6.857,3 dan 604,7. (b) **P26Q3** hal. 7: "19 New Stores in 9M26". (d) **P26Q3** hal. 15: "AZKO new target to open 40-45 new stores this year". (e) P26Q3 hal. 6: SSSG 2,4%. (c) **Angka 10.000 SKU tidak ada di dokumen AHI.** Dokumen primer hanya menyebut "higher average selling prices" (P26Q2 hal. 13) dan "pricing initiatives" (P26Q3 hal. 13). Asal angka itu adalah riset BRI Danareksa (5.000 SKU April + 5.000 SKU Mei 2026, sekitar 10%) yang dikutip Bisnis/Kontan. Bisnis 🔒, jadi tidak saya buka. Saran: hapus angka SKU dan tulis "menaikkan harga jual rata-rata". | ✅ (a, b, d, e); ⚠️ (c) |
| **susanto26** (Kontan) | (a) Laba 1H26 terbantu laba kurs Rp138 M dari investasi jangka pendek USD. (b) Laba inti 1H26 tanpa kurs Rp283 M vs laba 1H25 sekitar Rp293 M. (c) Analis Samuel Sekuritas: kenaikan harga menekan daya beli. (d) Tabel 12: kenaikan harga lanjutan. | (a) **FS26Q2** hal. 39: laba selisih kurs bersih Rp138.179.161.674. Hal. 24 (Cat. 5): deposito berjangka USD 47,5 juta (Rp848,16 M) di Bank Mandiri. FS tidak menyatakan bahwa seluruh laba kurs berasal dari deposito, jadi tulis "pada saat perseroan menempatkan deposito USD". P26Q1 hal. 14 menyebut penempatan ±Rp1 T ke deposito USD. **Opsi hemat referensi:** pakai 9M26 dari **FS26Q3** hal. 39, yaitu laba kurs Rp151,6 M. (b) Hitungan: 1H26 = 390,3 − 138,2 × (1 − 22%) = **Rp282,5 M** vs 1H25 Rp292,9 M (FS25Q2/FS26Q2 hal. 6). Versi 9M: 604,7 − 151,6 × 0,78 = **Rp486,5 M** vs 9M25 Rp481,1 M. Ini hitungan sendiri, beri label "diolah". P26Q3 hal. 13 sendiri menyatakan "Core Operating Profit still grew by 13.2%". (c) Opini analis tidak punya sumber primer, **hapus**. (d) Cukup P26Q2/P26Q3 hal. 13 (kenaikan harga jual rata-rata). | ✅ |
| **nabila25** (Katadata) | 4.1: iklan dipangkas dari 2,5% menjadi 1,5% dan rekrutmen dibekukan. 5.2: pemindahan karyawan dan tanpa PHK. | **P25Q4 (= `ahi25`)** hal. 17: "cost-saving measures, such as a hiring freeze. A&P … reduced to 1.72% for FY25, below the guidance range of 2–2.5%". **P26Q3** hal. 15: panduan 2026 "A&P Max budget of 1.5% of net sales". Rumusan primer: realisasi 2025 1,72% (panduan 2–2,5%), lalu batas maksimal 1,5% untuk 2026. ⚠️ **AR25** hal. 120 menyebut perseroan tetap merekrut 1.495 karyawan baru sepanjang 2025, jadi kata "membekukan" perlu dilunakkan. Klaim "pemindahan karyawan ke toko baru" tidak ada di dokumen primer, **hapus**. Jumlah karyawan 14.597 → 14.058 sudah dari FS. | ✅ / ⚠️ |
| **dermawan** (Bloomberg Technoz) | 1Q25: beban usaha 42,41% dari penjualan; margin laba usaha 5,6% (sebelumnya 11,9%). | **FS25Q1** hal. 5: penjualan 2.136,08; laba kotor 1.024,65; beban usaha 904,57 (1Q24: 1.992,53 / 966,69 / 729,78). Hitungan: beban usaha/penjualan = **42,35%** (bukan 42,41%). (Laba kotor − beban usaha)/penjualan = 5,62% vs 11,89%, cocok dengan 5,6%/11,9%. Laba usaha yang dicetak (termasuk pendapatan lain) = 8,98% vs 13,33%. **P25Q1** hal. 22 mencetak "Total Opex 42.3%". Hal. 21: "Opex increased by 24% YoY in 1Q25, primarily driven by THR payments and higher A&P due to rebranding". Opsi minimal tanpa referensi baru: P25Q4 (`ahi25`) hal. 17, margin EBIT 14% (2024) → 10% (2025). | ⚠️ 42,35% |
| **fadli** (Bloomberg Technoz) | Saham ACES turun 44,45% selama 2025 karena beban rebranding dinilai berat. | **AR25** hal. 14: harga penutupan Q4 2024 Rp790 dan Q4 2025 Rp410 = **−48,1%** (hitungan). Kapitalisasi pasar Rp13.525 M → Rp7.019 M. Angka primer berbeda dari 44,45%. Alasan "beban rebranding dinilai berat" adalah penilaian media, tidak ada di dokumen primer. Hapus alasan itu, atau pertahankan Bloomberg Technoz (boleh) khusus untuk alasan tersebut. | ⚠️ −48,1% |
| **purwanti** (CNBC) | Dividen Rp548,02 M atas laba 2025 (±82%). | **FS26Q3** hal. 33 (Cat. 26): dividen Rp548.023.674.297 berdasarkan RUPST 10 Juni 2026, dibayar Juli 2026. Hitungan 548,0/668,7 = 82%. | ✅ |
| **nurmutia** (CNBC) | Kas Rp2,31 T dan capex 2026 Rp400–450 M. | **P26Q3** hal. 14: kas dan setara kas FY25 = 2.308. Hal. 15: "CAPEX IDR 400Bn – 450Bn". Kas 2.307,6 juga ada di FS25 hal. 11. | ✅ |
| **wandira25** (Kontan) | Papan nama berganti seluruhnya pada Q1 2025. Konsep toko baru bertahap sekitar 3 tahun. | Papan nama: **P24Q4** hal. 9: "All signage has been updated with the new brand … across all stores in Indonesia". Konsep: **AR24** hal. 37: "Ke depannya, upaya redesigning dari gerai lama ke gerai baru akan dilakukan". Angka **"3 tahun" tidak ada di dokumen primer**. Alternatif yang boleh: Bisnis Indonesia, 9 Jan 2025, "Butuh tiga tahun, Aspirasi Hidup ACES rebranding menjadi AZKO" (🔒, judul terkonfirmasi lewat mesin pencari). Saran: tulis "bertahap" tanpa angka tahun, dan pakai AR24 saja. | ✅ / ⚠️ |
| **nurdiana24** (Kontan) | Biaya papan nama minimal Rp30 M. | **Tidak ada sumber primer.** AR24/AR25/FS tidak mengungkap biaya rebranding (primary_facts §4e). Tidak ditemukan juga di media yang diizinkan. **Hapus.** Sebagai gantinya pakai kenaikan iklan dan promosi Rp92,4 M → Rp148,4 M (+Rp56,1 M; FS25 hal. 79), revitalisasi 11 gerai (AR24 hal. 98), dan capex Rp198,1 M (2024). Tabel 6 baris "Biaya" menjadi: "kenaikan iklan ±Rp56 M; biaya papan nama tidak diungkapkan". Analisis titik impas sekitar 2 tahun perlu dihitung ulang tanpa Rp30 M (Rp56 M/Rp45 M ≈ 1,2 tahun). | ⚠️ dihapus |
| **soenarso24b** (Kontan) | Rata-rata belanja AZKO Rp400–600 ribu vs MR.DIY di bawah Rp100 ribu. | MR.DIY: **AR2024 MR.DIY (`diy25`)** hal. 45: basket size Rp84.500 (2024). AR2025 MR.DIY hal. 53 menyebut Rp87.500 (2025). AZKO: **tidak ada di dokumen AHI**. Bukti primer yang setara: AHI meluncurkan **NEKA** untuk segmen basket Rp80–100 ribu (P26Q3 hal. 10), artinya AZKO melayani nilai belanja yang lebih tinggi. Saran: hapus angka Rp400–600 ribu. | ⚠️ |
| **safitri** (Kompas) | Alasan royalti dan "sejumlah persyaratan baru" dari pemilik merek (Oktober 2026). | **Tidak ada sumber primer.** AR24/AR25 hanya menyebut "kemandirian" dan "identitas sendiri". **Pertahankan Kompas** (diizinkan). Sudah saya buka: kutipan Teresa Wibowo, "Namun, ada sejumlah persyaratan baru dari pihak pemilik waralaba…". **Esensial.** | ✅ (Kompas) |
| **andri** (Kontan) | PESTEL Lingkungan: AZKO mengaitkan merek baru dengan prinsip ESG. | Kata "strategi 2030" tidak ada di AR24/AR25. Ganti dengan **AR24** hal. 190 (`ahi24`): Indonesia Bersih di 11 kota, >9.000 bibit pohon, 1,7 ton sampah elektronik, pemilahan sampah gerai 852 ton. AR24 hal. 5 juga mencatat (2019) "menjadikan keberlanjutan sebagai komitmen". Parafrase: "AHI melaporkan program lingkungan dalam laporan tahunannya". | ✅ (parafrase) |
| **bri24** (riset broker) | Format AZKO lebih kecil 1.500–2.000 m² untuk kota lapis kedua dan ketiga. | Ini **bukan berita**, tetapi riset sekuritas (sumber sekunder yang melaporkan pertemuan dengan manajemen). Sudah saya buka: hal. 1 berbunyi "AHI will also focus on smaller store formats (1,500 to 2,000sqm)" dan "enter additional 100 cities (primarily … second- and third-tier cities)". Ekspansi tier 2–3 sudah primer: **AR25** hal. 37 ("membuka sejumlah gerai baru di kota tier-2 dan tier-3") dan P25Q4 (`ahi25`) hal. 12. **Ukuran 1.500–2.000 m² hanya ada di bri24.** Saran: pakai AR25/`ahi25` untuk tier 2–3. Ukuran m² dipertahankan dengan bri24 (diberi label "menurut riset BRI Danareksa") atau dijadikan usulan penulis sendiri di Tabel 10. | ✅ |
| **usman26** (Kontan) | VRIN: merek Ace "masih dinilai kuat oleh analis". | Ganti dengan data primer AHI: **P25Q2** hal. 19 (YouGov, 26 Jan–1 Jun 2025): "The rebranding of AZKO … quickly catching up to the previous brand with 30 years of history". Grafik memperlihatkan awareness merek lama ±80–85 dan AZKO ±72 (dibaca dari grafik). Opini analis **dihapus**. | ✅ |

### B. Mitra Adiperkasa (MAP) dan kembalinya Ace

| Kunci | Kalimat/fakta di content.js | Pengganti primer | Status |
|---|---|---|---|
| **nabila26** (Katadata) | (a) Toko Ace pertama MAP di Sunter Mall "akhir Juli 2026" (EXEC: "Juli 2026"). (b) Prinsipal Ace menghubungi MAP setelah Kawan Lama memutuskan tidak melanjutkan. (c) Target 5–7 toko, tidak ekspansi agresif. (d) Ace di bawah MAP baru 2 toko. | (a) **MAP, berita perusahaan 6 Agt 2026**: "August marked the return of ACE Hardware, now with MAP. New stores at Sunter Mall and AEON BSD…". ⚠️ Sumber primer menyebut **Agustus 2026**, jadi ganti "Juli 2026" di EXEC dan Tabel B1. (d) **MAP, "Unaudited result 9M/Q3 2026"** hal. 23: "ACE HARDWARE 2 Stores" (segmen department store, per 30 Sep 2026). Hal. 3: linimasa "2025 – Entered ACE Hardware". (b) Pernyataan MAP berasal dari keterbukaan informasi BEI (🔒 idx.co.id). Gunakan **Kompas `setiawanmap`** (sudah ada, diizinkan), yang mengutip langsung: "prinsipal kemudian menghubungi kami…". (c) "Tidak agresif" ada di Kompas `setiawanmap`. Angka **5–7** hanya ada di Kompas 25 Jun 2026 (Arief, T. M. V.). Saran hemat: hapus angka 5–7 dan tulis "tidak akan berekspansi secara agresif; 2 toko per Sept 2026". | ✅ / ⚠️ Juli→Agustus |
| **setiawanmap** (Kompas) | MAP: segmen ini "masih memerlukan proses pembelajaran". | Primer: keterbukaan informasi MAPI di BEI (🔒). **Pertahankan Kompas** (diizinkan; sudah saya buka, kutipan verbatim cocok). Esensial-sedang. | ✅ (Kompas) |
| **nityakanti** (Kontan) | Tabel B1: Agustus 2025 MAP dikabarkan bekerja sama dengan pemilik merek Ace. | **MAP 9M/Q3 2026** hal. 3: "2025 • Entered ACE Hardware". Ganti baris B1 menjadi "2025: MAP masuk ke bisnis Ace Hardware". Bulan Agustus tidak ada di dokumen primer. | ✅ (tanpa bulan) |
| **zhafira** (Antara) | Pasar kini memiliki dua merek karena Ace hadir kembali melalui MAP. | Tidak perlu sitasi berita. Cukup MAP (berita 6 Agt 2026 / deck 9M26 hal. 23) ditambah AR25. **Hapus zhafira.** | ✅ |

### C. Industri, pesaing, dan konsumen

| Kunci | Kalimat/fakta di content.js | Pengganti primer | Status |
|---|---|---|---|
| **dwiantika** (Kontan) | Margin kotor MR.DIY 55,1% (2025). | **PT Daya Intiguna Yasa Tbk, Laporan Tahunan 2025** hal. 6: penjualan Rp7.922 M dan laba bruto Rp4.365 M. Hitungan 55,10%. ✅ Opsi tanpa referensi baru: **`diy26`** (3Q26) mencetak margin kotor 9M25 55,5% dan 9M26 51,3%, dibandingkan AHI 9M26 47,8% (P26Q3 hal. 3). | ✅ |
| **nurdiana26** (Kontan) | MR.DIY tumbuh di pinggiran kota besar dan kota lapis kedua. | **`diy25`** (AR2024 MR.DIY): 961 toko di 37 dari 38 provinsi; 721 toko berdiri sendiri (75%) dan 240 di mal. Bila memakai AR2025 MR.DIY hal. 28: toko ada di 426 dari 514 kabupaten/kota, 79% berdiri sendiri. Rumusan "pinggiran/kota lapis kedua" tidak tertulis persis. Ganti dengan "tersebar luas, mayoritas toko berdiri sendiri di luar mal". | ✅ (parafrase) |
| **arief25** (Katadata) | Penjualan daring IKEA sekitar 4%. | **Tidak ada sumber primer** yang terbuka (pernyataan manajemen HERO dalam paparan publik; tidak ada di laporan keuangan). Tidak ditemukan di media yang diizinkan. **Tidak esensial. Hapus kolom pembanding IKEA.** Cukup tren daring AHI 10% → 11% → 12% (P25Q4 = `ahi25` hal. 13). | ⚠️ dihapus |
| **subekti** (Katadata) | Shopee sekitar 54%, Tokopedia+TikTok Shop sekitar 38% (sekitar 92%). | Data asal: Momentum Works, *Ecommerce in Southeast Asia 2026*, dikutip **LPEM FEB UI** dalam policy brief Juni 2026 (lpem.org 🔒). Judul brief berbeda antar-media. Alternatif yang diizinkan: **Bisnis Indonesia**, 15 Jun 2026, "Pasar e-commerce dan transportasi daring terkonsentrasi, LPEM UI soroti ancaman praktik eksploitatif" (🔒, isi terkonfirmasi lewat mesin pencari). Esensial-rendah. Boleh dihapus dari PESTEL; pertahankan satu sumber di Tabel 4 bila ancaman produk pengganti ingin diberi angka. | 🔒 |
| **syaharani** (Katadata) | Fenomena "rojali" dan pergeseran ke barang berharga satuan murah. | Sumber asal: pernyataan APPBI (asosiasi; tidak ada rilis tertulis yang ditemukan). Pengganti yang diizinkan dan lebih baru: **Kompas**, 8 Jun 2026 (Ni'am, S.), "Tren berubah: Masyarakat tetap ke mal, tetapi beralih ke produk lebih terjangkau". Kutipan Alphonzus Widjaja: konsumen "cenderung membeli barang-barang produk yang harga satuannya unit price-nya itu kan murah". Esensial-sedang. | ✅ (Kompas) |
| **putri** (Antara) | Kunjungan mal Jakarta turun sekitar 10% setelah Lebaran 2026. | Tidak ada sumber primer (APPBI DKI sendiri berkata "belum ada data yang lebih akurat"). Kompas Tren, 16 Jun 2026, memuat angka ini tetapi **mengutip Antara**. Kompas 8 Jun 2026 justru mengutip APPBI pusat bahwa kunjungan "tetap stabil". **Saran: hapus angka 10%.** Pakai Kompas 8 Jun 2026 (satu referensi yang sama dengan syaharani) dan BI (`bi26`) untuk tahap matang di 2.4. | ⚠️ dihapus |
| **siswanto** (Kontan) | Kelas menengah 57,33 juta (2019) → 47,85 juta (2024). | Primer: paparan BPS (Plt. Kepala BPS) di Raker Komisi XI DPR, 28 Agt 2024, berbasis Susenas Maret 2024 (bps.go.id 🔒; berkas.dpr.go.id 🔒). Alternatif yang diizinkan dan **sudah saya buka**: **CNBC Indonesia**, 28 Agt 2024 (Rachman, A.), "10 tahun era Jokowi, 67,69 juta warga kelas menengah RI nyaris miskin". Isinya: "Pada 2019 jumlah kelas menengah … 57,33 juta … pada 2024 … 47,85 juta". Esensial-sedang (bisa dihapus bila BI cukup). | ✅ (CNBC) |

### D. Makro dan nilai tukar

| Kunci | Kalimat/fakta di content.js | Pengganti primer | Status |
|---|---|---|---|
| **ramli** (Kompas), **liman**, **saputra**, **silfia** (Antara) | PESTEL: konsumsi rumah tangga tumbuh lebih lambat dibandingkan PDB sejak 2023. | Rilis BPS (bps.go.id 🔒). Dokumen pemerintah yang sudah saya buka: <br>• 2023: **Kemenkeu SP-6/KLI/2024**, 7 Feb 2024, hal. 1: PDB 5,05%, konsumsi 4,82%. <br>• 2024: **Kemenkeu SP-1/KLI/2025**, 5 Feb 2025, hal. 1: PDB 5,03%, konsumsi 4,94%. <br>• 2025: **Kemenkeu SP-5/KLI/2026**, 5 Feb 2026, hal. 1: PDB 5,11%, konsumsi 4,98%. <br>• Tw III 2026: **BI Siaran Pers No. 28/241/DKom**, 5 Nov 2026: PDB 5,47%, konsumsi 5,04%. <br>Opsi minimal: dua rilis Kemenkeu (2024 dan 2026) ditambah BI Tw III 2026. Dengan begitu 4 berita menjadi 3 dokumen pemerintah. | ✅ |
| **setiaji** (Bloomberg Technoz), **perwitasari** (Kontan) | Rupiah Rp16.132 → Rp18.396 per USD; Tabel 6: "dolar AS menguat sekitar 14%". | **Bank Indonesia, Kurs JISDOR** (tabel data, sudah saya buka): 31 Des 2024 = **Rp16.157**, 9 Des 2026 = **Rp18.391**. USD menguat 13,8%; rupiah melemah 12,1%. Ganti angkanya. | ⚠️ angka JISDOR |
| **widyatama** (CNBC) | Rupiah melemah 11,78% terhadap yuan pada 2026; Tabel 12: pemicu lebih dari 10%. | Sumber primer data: **BI Kurs Transaksi (CNY)**. Halaman BI memakai formulir SharePoint dan permintaan tanggal historis selalu gagal (error server), jadi angka 11,78% **belum terverifikasi**. Kurs CNY 9 Des 2026: jual 2.768,32 / beli 2.740,45. Dokumen primer AHI: **P26Q1** hal. 13: "CNYIDR depreciated by 7-8% Ytd" (Tw I 2026). Pilihan: (i) pakai pernyataan AHI tersebut, atau (ii) pertahankan CNBC (diizinkan), atau (iii) mahasiswa mengunduh kurs CNY 31 Des 2025 dari halaman BI lalu menghitung sendiri. | 🔒/sebagian |
| **rosman** (Katadata) | Tabel 12: pemicu IKK di bawah 115 (level saat ini). | **BI, Survei Konsumen November 2026** hal. 1: IKK **119,7** (Okt 119,9); IKE 109,3; IEK 130,1. | ✅ |

### E. Regulasi dan pemerintah

| Kunci | Kalimat/fakta di content.js | Pengganti primer | Status |
|---|---|---|---|
| **prayudhia** (Antara) | Harga minimum US$100 untuk impor langsung lintas negara. | **Permendag No. 31/2023**, Pasal 19 ayat (2), hal. 12: "Harga Barang minimum … sebesar Freight on Board (FOB) USD 100 … per unit". Ditetapkan 25 Sept 2023, diundangkan 26 Sept 2023 (BN 2023/763). | ✅ |
| **hanifa** (Antara) | Pemblokiran Temu. | **Kominfo, Siaran Pers No. 664/HM/KOMINFO/10/2024** (13 Okt 2024): "Kominfo blokir aplikasi TEMU, Dirjen IKP: Negara harus hadir melindungi UMKM". Isinya: Temu belum terdaftar sebagai PSE dan model bisnisnya tidak sesuai regulasi. Siaran pers 9 Okt 2024 "Menkominfo blokir aplikasi TEMU" juga ada. komdigi.go.id 🔒; isi terkonfirmasi lewat indeks mesin pencari. | 🔒 |
| **ramalan** (Kompas) | Aturan impor disederhanakan menjadi 9 Permendag klaster. | **Kemenko Perekonomian, Siaran Pers HM.02.04/227/SET.M.EKON.3/06/2025** (30 Jun 2025). Isinya: Permendag 36/2023 jo. 8/2024 dicabut, lalu diterbitkan Permendag 16/2025 tentang kebijakan impor umum "dan delapan Permendag lainnya yang mengatur secara khusus untuk setiap klaster komoditas". Halaman dibuka lewat WebFetch. Teks Permendag 16/2025 ada di jdih.kemendag.go.id (belum diunduh). | ✅ |
| **arief24** (Katadata) | Upah minimum 2025 naik 6,5%. | **Permenaker No. 16/2024** tentang Penetapan Upah Minimum Tahun 2025, Pasal 2 ayat (3), hal. 3: UMP +6,5% dari UMP 2024. Pasal 5 ayat (2), hal. 4: UMK +6,5%. Ditetapkan 4 Des 2024. | ✅ |
| **binekasri** (CNBC) | Upah minimum Jakarta 2027 naik 7,1%. | **Kepgub DKI Jakarta No. 1270/2026** tentang UMP Tahun 2027, diktum KESATU (hal. 2): **Rp6.136.941**. Ditetapkan 20 Nov 2026, berlaku 1 Jan 2027 (PDF hasil pindaian, dibaca visual). Persentase 7,1% adalah hitungan terhadap UMP 2026 Rp5.729.876. Kepgub UMP 2026 tidak ketemu di JDIH DKI, jadi tulis nominal UMP 2027 saja atau beri label "hitungan". | ✅ |

### F. Kasus pembanding

| Kunci | Kalimat/fakta di content.js | Pengganti | Status |
|---|---|---|---|
| **saepudin** (Kompas 2009) | McDonald's Sarinah diganti Toni Jack's pada 2009. | Tidak ada sumber primer. **Pertahankan Kompas** (diizinkan). | ✅ (Kompas) |
| **husaini** (Kontan) | Toni Jack's "bangkrut pada awal 2011", lalu McD kembali. | Ganti dengan **Kompas**, 29 Nov 2010, "McDonald's kembali ke Sarinah" (sudah saya buka). Isinya: kontrak PT ToniJack's Indonesia habis Oktober 2010, McD menang seleksi penyewa dan kembali mulai Februari 2011. ⚠️ Kata **"bangkrut" tidak didukung**. Ganti dengan "kontraknya berakhir pada Oktober 2010 dan McDonald's kembali pada Februari 2011". Kasus ini tidak esensial, bisa diringkas. | ⚠️ |

### G. Kunci yang bukan target, tetapi terdampak larangan Antara

- **kkgroup**: siaran pers KK Group yang dimuat di *Antara*. Dengan larangan Antara, ganti dengan rilis di kanal KK Group sendiri atau media yang diizinkan, atau hapus. Faktanya (KKV/OH!SOME menambah toko) tidak esensial.
- **sasongko** (Kompas) dan **cnn** (CNN Indonesia) tidak dipakai di content.js v8.

---

## 2. Daftar referensi primer baru (APA 7, gaya refs.js)

Kunci yang diusulkan ada di depan. URL AHI memakai `${CF}` = `https://d24vnfmq88m0qc.cloudfront.net/file/CAHI/Compro/`.

**PT Aspirasi Hidup Indonesia Tbk**

1. `ahi25ar`: PT Aspirasi Hidup Indonesia Tbk. (2026b). *Laporan tahunan 2025: Transforming for growth, thriving with relevance*. `${CF}1778061457224_17df253e-05c8-4cb9-8876-aec2a98cdf47.pdf`. Dipakai untuk: hal. 14 (harga saham), 16 (1 dan 9 Jan 2025), 37 (tier-2/3), 120 (rekrutmen 1.495).
2. `ahi26p`: PT Aspirasi Hidup Indonesia Tbk. (2026c). *Company update 9M26 ACES.IJ* [Presentasi investor]. `${CF}1793936058093_e647d0a8-b1ba-4a52-9d91-64540f22e0d5.pdf`. Dipakai untuk: hal. 3, 6, 7, 10, 13, 14, 15.
3. `ahi26fs`: PT Aspirasi Hidup Indonesia Tbk. (2026d). *Laporan keuangan konsolidasian interim untuk periode sembilan bulan yang berakhir pada tanggal 30 September 2026 (tidak diaudit)*. `${CF}1793345505262_88913bde-5b0f-4f01-9aa0-3d0e8a8c7679.pdf`. Dipakai untuk: hal. 6 (laba rugi), 33 (dividen), 39 (selisih kurs).
4. *(opsional; hanya bila angka 1Q25 dipertahankan)* `ahi25q1`: PT Aspirasi Hidup Indonesia Tbk. (2025b). *Laporan keuangan konsolidasian interim untuk periode tiga bulan yang berakhir pada tanggal 31 Maret 2025 (tidak diaudit)*. `${CF}f312b2ed-1525-474c-9615-39c40d013836.pdf`.
5. *(opsional; pengganti usman26)* `ahi25h1`: PT Aspirasi Hidup Indonesia Tbk. (2025c). *Company update 1H25 ACES.IJ* [Presentasi investor]. `${CF}6b921bd6-fafd-4745-9f2e-a58473db5f76.pdf`. Hal. 19 (YouGov).
6. *(opsional; hanya bila tetap memakai angka 1H26 Rp138 M)* PT Aspirasi Hidup Indonesia Tbk. (2026e). *Laporan keuangan konsolidasian interim … 30 Juni 2026 (tidak diaudit)*. `${CF}1785484361359_870c408a-d092-47e2-a3cc-2f200cbd6025.pdf`.
7. *(opsional; papan nama)* PT Aspirasi Hidup Indonesia Tbk. (2025d). *Company update FY2024 (audited) ACES.IJ: Annual public expose 2025* [Presentasi investor]. `${CF}d37f3ae0-6bf4-41e7-aa80-05d06a58a433.pdf`. Hal. 7 dan 9.

**PT Mitra Adiperkasa Tbk**

8. `map26a`: PT Mitra Adiperkasa Tbk. (2026a, 6 Agustus). *Latest from MAP – August 2026: Celebrating new chapters across the region* [Berita perusahaan]. https://www.map.co.id/news-en/latest-from-map-august-2026-celebrating-new-chapters-across-the-region/
9. `map26b`: PT Mitra Adiperkasa Tbk. (2026b). *Unaudited result 9M/Q3 2026* [Presentasi investor]. https://www.map.co.id/wp-content/uploads/2026/11/PT-Mitra-Adiperkasa-Tbk-Corp-PPT-9M-2026-Website.pdf. Hal. 3 dan 23.

**PT Daya Intiguna Yasa Tbk (opsional)**

10. `diy25ar`: PT Daya Intiguna Yasa Tbk. (2026a). *Laporan tahunan 2025*. https://corporate-id.mrdiy.com/uploads/informasi-investor/doc/laporan-tahunan-2025-en-1777395224.pdf. Hal. 6, 28, 53. Tidak perlu bila memakai opsi `diy26` (9M margin).

**Bank Indonesia**

11. `bisk`: Bank Indonesia. (2026b). *Survei konsumen November 2026: Keyakinan konsumen tetap terjaga*. https://www.bi.go.id/id/publikasi/laporan/Documents/SK-November-2026.pdf. Nama file mengikuti pola SPE dan sudah ada di cache t1.
12. `bijisdor`: Bank Indonesia. (2026c). *Kurs referensi Jakarta Interbank Spot Dollar Rate (JISDOR)* [Data set]. Diakses 9 Desember 2026, dari https://www.bi.go.id/id/statistik/informasi-kurs/jisdor/default.aspx
13. `bipdb`: Bank Indonesia. (2026d, 5 November). *Ekonomi Indonesia triwulan III 2026 tumbuh 5,47%* (Siaran Pers No. 28/241/DKom). https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2824126.aspx

**Kementerian Keuangan**

14. `kemenkeu24`: Kementerian Keuangan Republik Indonesia. (2024, 7 Februari). *Kinerja perekonomian Indonesia di 2023 tumbuh kuat di tengah perlambatan ekonomi global* (Siaran Pers SP-6/KLI/2024). https://fiskal.kemenkeu.go.id/files/siaran-pers/file/1707287287_sp_-_kinerja_perekonomian_indonesia_di_2023_tumbuh_kuat.pdf
15. `kemenkeu25`: Kementerian Keuangan Republik Indonesia. (2025, 5 Februari). *Perekonomian Indonesia tumbuh kuat dan stabil sepanjang 2024* (Siaran Pers SP-1/KLI/2025). https://fiskal.kemenkeu.go.id/files/siaran-pers/file/1738765512_sp1_-_perekonomian_indonesia_tumbuh_kuat_dan_stabil_sepanjang_2024.pdf
16. `kemenkeu26`: Kementerian Keuangan Republik Indonesia. (2026, 5 Februari). *Ekonomi Indonesia 2025 kuat, didorong tingginya investasi dan ekspor serta akselerasi belanja pemerintah* (Siaran Pers SP-5/KLI/2026). https://fiskal.kemenkeu.go.id/files/siaran-pers/file/1770880690_sp-5-ekonomi-indonesia-2025-kuat%2C-didorong-tingginya-investasi-dan-ekspor-serta-akselerasi-belanja-pemerintah_%281%29.pdf

**Regulasi dan siaran pers pemerintah lain**

17. `permendag31`: Kementerian Perdagangan Republik Indonesia. (2023). *Peraturan Menteri Perdagangan Nomor 31 Tahun 2023 tentang Perizinan Berusaha, Periklanan, Pembinaan, dan Pengawasan Pelaku Usaha dalam Perdagangan melalui Sistem Elektronik* (Berita Negara RI Tahun 2023 Nomor 763). https://jdih.kemendag.go.id/uploads/peraturan/2023/1785664424_e414da07cdd7a314.pdf
18. `kemenko25`: Kementerian Koordinator Bidang Perekonomian Republik Indonesia. (2025, 30 Juni). *Perkuat ekosistem kemudahan berusaha dan tingkatkan daya saing nasional, pemerintah lakukan deregulasi sejumlah kebijakan di sektor perdagangan* (Siaran Pers HM.02.04/227/SET.M.EKON.3/06/2025). https://www.ekon.go.id/publikasi/detail/6450/perkuat-ekosistem-kemudahan-berusaha-dan-tingkatkan-daya-saing-nasional-pemerintah-lakukan-deregulasi-sejumlah-kebijakan-di-sektor-perdagangan
19. `kominfo24`: Kementerian Komunikasi dan Informatika Republik Indonesia. (2024, 13 Oktober). *Kominfo blokir aplikasi TEMU, Dirjen IKP: Negara harus hadir melindungi UMKM* (Siaran Pers No. 664/HM/KOMINFO/10/2024). https://www.komdigi.go.id/berita/siaran-pers/detail/kominfo-blokir-aplikasi-temu-dirjen-ikp-negara-harus-hadir-melindungi-umkm (🔒, cek manual)
20. `permenaker16`: Kementerian Ketenagakerjaan Republik Indonesia. (2024). *Peraturan Menteri Ketenagakerjaan Nomor 16 Tahun 2024 tentang Penetapan Upah Minimum Tahun 2025*. https://jdih.kemnaker.go.id/asset/data_puu/2024pmnaker016.pdf
21. `kepgubdki`: Pemerintah Provinsi Daerah Khusus Ibukota Jakarta. (2026). *Keputusan Gubernur Nomor 1270 Tahun 2026 tentang Upah Minimum Provinsi Tahun 2027*. https://jdih.jakarta.go.id/dokumenPeraturanDirectory/0031/2026KEPGUB00311270.pdf

## 3. Berita yang tetap dipakai (hanya dari media yang diizinkan)

| Kunci (baru/lama) | Entri | Fakta | Esensial? |
|---|---|---|---|
| `safitri` (tetap) | Kompas, 15 Okt 2026, "Cerita bos Kawan Lama pilih AZKO dan tinggalkan ACE Hardware" | Alasan royalti dan persyaratan baru dari pemilik merek | **Ya**, inti argumen *make or buy* dan kritik eksekusi |
| `setiawanmap` (tetap) | Kompas, 29 Jun 2026, "Ace Hardware kembali ke Indonesia, MAP buka gerai perdana akhir Juli 2026" | Prinsipal menghubungi MAP setelah KLG mundur; "proses pembelajaran"; tidak ekspansi agresif | Ya-sedang (menggantikan juga nabila26 b/c) |
| `saepudin` (tetap) | Kompas, 1 Okt 2009, "Tonijack's gantikan McDonald's" | McD Sarinah diganti Toni Jack's | Tidak; kasus ilustratif |
| baru `djumena10` (ganti husaini) | Djumena, E. (2010, 29 November). McDonald's kembali ke Sarinah. *Kompas.com*. https://nasional.kompas.com/read/2010/11/29/07344471/mcdonalds.kembali.ke.sarinah | Kontrak Toni Jack's habis Okt 2010; McD kembali Feb 2011 | Tidak |
| baru `rachman24` (ganti siswanto) | Rachman, A. (2024, 28 Agustus). 10 tahun era Jokowi, 67,69 juta warga kelas menengah RI nyaris miskin. *CNBC Indonesia*. https://www.cnbcindonesia.com/news/20240828145845-4-567135/10-tahun-era-jokowi-6769-juta-warga-kelas-menengah-ri-nyaris-miskin | Kelas menengah 57,33 juta → 47,85 juta (paparan BPS di DPR) | Sedang; bisa dihapus |
| baru `niam26` (ganti syaharani dan putri) | Ni'am, S. (2026, 8 Juni). Tren berubah: Masyarakat tetap ke mal, tetapi beralih ke produk lebih terjangkau. *Kompas.com*. https://money.kompas.com/read/2026/06/08/192953426/tren-berubah-masyarakat-tetap-ke-mal-tetapi-beralih-ke-produk-lebih-terjangkau | Pergeseran ke barang dengan harga satuan murah (APPBI) | Sedang |
| opsional (ganti subekti) | Bisnis Indonesia, 15 Jun 2026, "Pasar e-commerce dan transportasi daring terkonsentrasi, LPEM UI soroti ancaman praktik eksploitatif" | Shopee 54%; Tokopedia+TikTok 38% (Momentum Works) | Rendah; boleh dihapus (🔒, belum dibuka) |
| opsional | CNBC `widyatama` / Bloomberg Technoz `fadli` / CNBC `puspadini` | Rupiah vs yuan 11,78%; alasan penurunan saham; tanggal 3 Sept 2024 | Rendah. Pakai primer bila memungkinkan (lihat tabel) |

**Total berita minimal: 4** (safitri, setiawanmap, saepudin, djumena10). Dua berita boleh ditambah bila mahasiswa ingin mempertahankan data kelas menengah dan rojali (rachman24, niam26). Semua dari Kompas/CNBC. Tidak ada Kontan, Katadata, atau Antara.

## 4. Opsi "minimal referensi" (bila builder tidak diubah)

- **Laba 2026:** pakai satu dokumen AHI 2026 baru saja (**P26Q3**) untuk semua angka 9M26, 9M24, toko, panduan, kas, dan capex. Angka laba kurs 1H26/9M26 dan dividen tetap butuh FS26Q3. Kalau FS26Q3 tidak ditambah, tulis kualitatif saja: "laba ditopang keuntungan selisih kurs" (P26Q3 hal. 13) dan "dividen dibayar Juli 2026" (P26Q3 hal. 14), tanpa nominal.
- **1Q25:** pakai margin EBIT FY dari `ahi25` hal. 17 (14% → 10%) sebagai ganti angka 1Q25.
- **Margin MR.DIY:** pakai `diy26` (9M26: 51,3% vs AHI 47,8%). Kolom pembanding Tabel 5 dan SWOT W3 ikut berubah.
- **Penggunaan AR25:** hanya diperlukan untuk harga saham (−48,1%) dan tanggal 1 Jan 2025. Keduanya bisa diganti: tanggal 1 Jan 2025 tetap didukung AR24 hal. 50 secara implisit, dan kalimat harga saham boleh dihapus.
- **BI:** `bi26` (SPE) tetap. SK Nov 2026, JISDOR, dan siaran pers PDB butuh akhiran 2026b/c/d. Kalau tidak bisa, pakai **Kemenkeu** untuk PDB dan hapus pemicu IKK.

## 5. Koreksi angka (angka primer berbeda dengan paper)

| Lokasi di paper | Paper | Primer |
|---|---|---|
| EXEC | 75 kota | AR24 hal. 29: 245 gerai di 29 provinsi; P24Q3 hal. 4: 69 kota (per 31 Okt 2024) |
| EXEC, 1.2, B1 | Ace MAP buka "Juli 2026"/"akhir Juli 2026" | MAP (6 Agt 2026): kembali pada **Agustus 2026** (Sunter Mall dan AEON BSD) |
| PESTEL, Tabel 6 | Rp16.132 → Rp18.396 | JISDOR **Rp16.157** (31 Des 2024) → **Rp18.391** (9 Des 2026), USD +13,8% |
| 5.1 | Beban usaha 1Q25 42,41% | **42,35%** (FS25Q1) / 42,3% (P25Q1 hal. 22) |
| 5.1 | Saham −44,45% (2025) | **−48,1%** (Rp790 → Rp410; AR25 hal. 14) |
| 4.1 | Iklan dipangkas dari 2,5% menjadi 1,5% | Panduan 2025 2–2,5%, realisasi **1,72%**; panduan 2026 maksimal 1,5% |
| 4.1, 5.2 | Rekrutmen dibekukan | *Hiring freeze* disebut P25Q4 hal. 17, tetapi AR25 hal. 120 mencatat 1.495 karyawan baru pada 2025 |
| 2.6 | Toni Jack's "bangkrut" awal 2011 | Kompas 2010: kontrak berakhir Okt 2010, McD kembali Feb 2011 |
| Tabel 6, 2.6 | Biaya tahun pertama sekitar Rp86 M (papan nama Rp30 M) | Hanya iklan +Rp56,1 M yang primer; papan nama tidak diungkapkan, jadi titik impas perlu dihitung ulang |

## 6. Fakta yang disarankan dihapus (tidak ada sumber primer dan bukan inti argumen)

- 10.000 SKU (diganti "kenaikan harga jual rata-rata").
- Biaya papan nama Rp30 M.
- Rata-rata belanja AZKO Rp400–600 ribu.
- Penjualan daring IKEA sekitar 4%.
- Kunjungan mal Jakarta turun sekitar 10%.
- Opini analis Samuel Sekuritas (susanto26) dan analis tentang kekuatan merek Ace (usman26).
- "Pemindahan karyawan ke toko baru".
- Kutipan zhafira.
- Tanggal "Agustus 2025" (nityakanti).
- Angka "3 tahun" (wandira25), bila tidak memakai Bisnis.

## 7. Catatan verifikasi

**Sudah dibuka dan dicocokkan:**

- Semua dokumen AHI, lewat teks lokal yang sudah diekstrak.
- MR.DIY AR2024, AR2025, dan 3Q26.
- MAPI: berita Agustus 2026, siaran pers 9M26, deck 9M26, deck public expose Juni 2026 (teks slide Ace berupa logo/gambar), dan ringkasan risalah RUPST.
- BI: halaman JISDOR, siaran pers PDB Tw III 2026, dan SK Nov 2026.
- Tiga rilis Kemenkeu.
- Permendag 31/2023, Permenaker 16/2024, dan Kepgub DKI 1270/2026 (pindaian, dibaca visual).
- Siaran pers Kemenko 30 Jun 2025 (lewat WebFetch).
- Riset BRI Danareksa 18 Okt 2024.
- Kompas: 25 Jun 2026, 29 Jun 2026, 15 Okt 2026, 8 Jun 2026, 16 Jun 2026, 22 Jul 2025, dan 29 Nov 2010.
- CNBC 28 Agt 2024.

**Tidak bisa dibuka (HTTP 403/Cloudflare):**

- bps.go.id, idx.co.id, komdigi.go.id, lpem.org, bisnis.com, dan berkas.dpr.go.id.
- ekon.go.id hanya bisa lewat WebFetch (rantai sertifikat TLS situs tidak lengkap).
- Formulir historis Kurs Transaksi BI (CNY) selalu mengembalikan galat server.
