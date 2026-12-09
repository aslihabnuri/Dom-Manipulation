# Fakta dari dokumen primer: PT Aspirasi Hidup Indonesia Tbk (ACES), dahulu PT Ace Hardware Indonesia Tbk

Sumber: hanya dokumen milik perusahaan (laporan tahunan, laporan keuangan, presentasi investor) yang ada di `azko_v2/txt` dan `azko_v2/pdf`. Daftar dokumen, judul, dan URL ada di bagian 6.

## Cara membaca
- **Kode dokumen:** AR19–AR25 = Laporan Tahunan (annual report) tahun buku 2019–2025. FS19–FS25 = laporan keuangan konsolidasian tahunan (audited). FS24Q1…FS26Q3 = laporan keuangan interim (tidak diaudit). P24Q1…P26Q3 = presentasi investor ("Corporate Presentation" / "Company Update").
- **"p.x"** = nomor halaman PDF (urutan halaman dalam file), bukan nomor cetak.
  - AR24 dan AR25: nomor halaman PDF sama dengan nomor cetak.
  - AR21: tata letak spread, satu halaman PDF berisi dua halaman cetak.
  - FS: nomor catatan ("Cat.") disebut bila relevan.
- **Satuan:** Rp miliar (bn), dibulatkan 0,1, kecuali disebut lain. Angka penuh ada di dokumen pada halaman yang dikutip.
- **"hitungan"** = angka yang saya hitung sendiri, bukan angka cetak. Inputnya selalu disebut.
- **"tidak ada di dokumen"** = sudah dicari dan tidak ditemukan di dokumen mana pun.
- **Penyajian kembali (restatement):** ada tiga kali.

  | Disajikan kembali oleh | Tahun yang diubah | Penyebab |
  |---|---|---|
  | FS20 Cat. 39 p83 | 2019 | Penerapan PSAK 71 dan PSAK 73 (sewa menjadi aset hak guna) |
  | FS22 Cat. 41 p84 | 2021 | Siaran Pers DSAK IAI tentang atribusi imbalan kerja (PSAK 24) |
  | FS24 Cat. 4 p52 | 2023 | Restrukturisasi entitas sepengendali: pembelian 21.468 saham PT Kawan Lama Inovasi (KLV), proforma |

  Di tabel, nilai asli ditulis lebih dulu, lalu nilai "r:" (restated).
- **Sifat file FS:** file FS yang diunduh dari situs IR memuat footer "Draft/…" dan "Paraf". FS20 dan FS21 juga memuat catatan "Data Pending… 8th Draft – May 1, 2021" di halaman 1. Laporan auditor ada dalam bentuk gambar (KAP Amir Abadi Jusuf, Aryanto, Mawar & Rekan – RSM). Jadi angkanya memang angka laporan auditan yang dipublikasikan perusahaan, tetapi file yang diunggah berlabel draft. Hal ini perlu disebut di makalah.
- **AR2019:** `pdftotext -layout` tetap menghasilkan teks kosong (174 halaman, semuanya gambar JPEG 96 ppi tanpa lapisan teks). Halaman yang relevan saya render dan baca secara visual (p16 dan p22). Hasilnya dicantumkan dengan tanda [AR19 p.x, dibaca dari gambar].
- **P24Q1–P24Q3:** pdftotext ulang tetap hampir kosong karena slide berbentuk gambar (dibuat dengan PowerPoint). Slide penting saya render dan baca visual: peta gerai p4, SSSG bulanan p6, kinerja p7.

---

## 1. Tabel tahunan 2019–2025

### 1a. Laba rugi

| Pos | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 |
|---|---|---|---|---|---|---|---|
| Penjualan bersih | 8.142,7 [FS19 p8] | 7.412,8 [FS20 p8] | 6.543,4 [FS21 p8] | 6.762,8 [FS22 p12] | 7.611,9 [FS23 p12]; r: 7.620,2 [FS24 p13] | 8.582,5 [FS24 p13] | 8.638,7 [FS25 p13] |
| – dari penjualan konsinyasi bersih | 156,2 [FS19 p8] | 136,9 [FS20 p8] | 133,7 [FS21 p8] | 150,1 [FS22 p12] | 149,6 [FS23 p12] | 155,9 [FS24 p13] | 142,0 [FS25 p13] |
| Pertumbuhan penjualan (hitungan) | – | −9,0% | −11,7% | +3,4% | +12,6% (asli); +12,7% (r) | +12,6% vs 2023r | +0,65% |
| Beban pokok penjualan (COGS) | 4.255,6 [FS19 p8] | 3.753,6 [FS20 p8] | 3.330,7 [FS21 p8] | 3.494,9 [FS22 p12] | 3.913,8; r: 3.910,3 [FS24 p13] | 4.399,7 [FS24 p13] | 4.523,5 [FS25 p13] |
| Laba kotor | 3.887,1 [FS19 p8] | 3.659,2 [FS20 p8] | 3.212,6 [FS21 p8] | 3.268,0 [FS22 p12] | 3.698,1; r: 3.709,8 [FS24 p13] | 4.182,8 [FS24 p13] | 4.115,1 [FS25 p13] |
| Marjin kotor (hitungan: laba kotor ÷ penjualan) | 47,7% | 49,4% | 49,1% | 48,3% | 48,6% (r 48,7%) | 48,7% | 47,6% |
| Total beban usaha | 2.724,5 [FS19 p8, Cat.27 p60]; r: 2.668,5 [FS20 p8] | 2.806,1 [FS20 p8, Cat.30 p71] | 2.424,9 [FS21 p8]; r: 2.439,0 [FS22 p12] | 2.521,2 [FS22 p12, Cat.30 p73] | 2.835,0 [FS23 p12]; r: 2.840,6 [FS24 p13] | 3.159,1 [FS24 p13, Cat.31 p83] | 3.489,5 [FS25 p13, Cat.30 p79–80] |
| Beban usaha ÷ penjualan (hitungan) | 33,5% (r 32,8%) | 37,9% | 37,1% (r 37,3%) | 37,3% | 37,2% (r 37,3%) | 36,8% | 40,4% |
| – Beban penjualan (subtotal) | 1.968,1 [FS19 p60]; r: 1.920,4 [FS20 p71] | 1.988,7 [FS20 p71] | 1.801,2 [FS21 p69]; r: 1.882,0 [FS22 p73] | 1.895,2 [FS22 p73] | 2.068,7 [FS23 p73]; r: 2.069,5 [FS24 p83] | 2.326,9 [FS24 p83] | 2.557,1 [FS25 p79] |
| – Beban umum & administrasi (subtotal) | 756,5 [FS19 p60]; r: 748,1 [FS20 p71] | 817,4 [FS20 p71] | 623,7 [FS21 p70]; r: 557,0 [FS22 p73] | 626,0 [FS22 p73] | 766,3 [FS23 p73]; r: 771,1 [FS24 p83] | 832,3 [FS24 p83] | 932,5 [FS25 p80] |
| Gaji, bonus, tunjangan (penjualan + umum) | 1.002,7 + 328,2 [FS19 p60] | 1.113,8 + 328,6 [FS20 p71] | 975,4 + 314,3 [FS21 p69–70] | 878,4 + 345,7 [FS22 p73] | 930,5 + 358,1 [FS23 p73]; r: 931,1 + 360,9 [FS24 p83] | 1.059,4 + 392,4 [FS24 p83] | 1.156,1 + 428,3 [FS25 p79–80] |
| Imbalan pascakerja (G&A) | 101,4 [FS19 p60] | 138,8 [FS20 p71] | −47,9 [FS21 p70]; r: −33,8 [FS22 p73] | −37,5 [FS22 p73] | 52,2 [FS23 p73]; r: 53,2 [FS24 p83] | 46,7 [FS24 p83] | 67,1 [FS25 p80] |
| Iklan & promosi | 66,0 [FS19 p60] | 41,7 [FS20 p71] | 38,9 [FS21 p69] | 66,5 [FS22 p73] | 92,4 [FS23 p73] | 92,4 [FS24 p83] | 148,4 [FS25 p79] |
| Iklan & promosi ÷ penjualan (hitungan) | 0,81% | 0,56% | 0,59% | 0,98% | 1,21% | 1,08% | 1,72% (dikonfirmasi P25Q4 p17: "1.72% for FY25") |
| Sewa (penjualan + kantor) | 345,9 + 55,0 [FS19 p60]; r (sesudah PSAK 73, "Rental"): 37,0 + 20,6 [FS20 p71] | 26,6 + 17,3 [FS20 p71] | 25,5 + 15,4 [FS21 p69–70] | 25,1 + 18,2 [FS22 p73] | 22,0 + 18,1 [FS23 p73] | 25,2 + 18,7 [FS24 p83] | 30,4 + 19,8 [FS25 p79–80] |
| Penyusutan aset hak guna (penjualan + G&A) | – (konsep belum ada); r: 261,3 + 26,0 [FS20 p71] | 281,0 + 28,8 [FS20 p71] | 266,1 + 33,2 [FS21 p69–70] | 277,8 + 35,4 [FS22 p73] | 301,6 + 37,1 [FS23 p73] | 329,9 + 38,9 [FS24 p83] | 373,9 + 50,7 [FS25 p79–80] |
| Penyusutan aset tetap (penjualan + G&A) + properti investasi | Asli: "Penyusutan & Amortisasi" 88,2 + 28,1 [FS19 p60]; r: 88,1 + 9,0 + PI 15,1 [FS20 p71] | 112,0 + 11,1 + PI 15,3 [FS20 p71] | 119,4 + 12,2 + PI 15,3 [FS21 p69–70] | 118,1 + 14,0 + PI 15,3 [FS22 p73] | 114,8 + 13,0 + PI 15,3 [FS23 p73] | 111,0 + 12,6 + PI 15,3 [FS24 p83] | 120,3 + 12,7 + PI 15,3 [FS25 p79–80] |
| **Royalti** (baris beban usaha "Royalti / Royalti dan Lisensi") | 44,4 [FS19 p60] | 41,3 [FS20 p71] | 35,7 [FS21 p69] | 37,5 [FS22 p73] | 40,2 [FS23 p73] | 46,5 [FS24 p83] | 0,016 (Rp15.883.640) [FS25 p79] |
| **Royalti kepada AHC** (catatan perjanjian) | 44,38 [FS19 Cat.34 p72] (2018: 40,09) | 41,23 [FS20 Cat.37 p81] | 35,13 [FS21 Cat.37 p80] | 36,90 [FS22 Cat.37 p82] | 39,83 [FS23 Cat.37 p83] | 45,38 [FS24 Cat.38 p94] | "Rp nihil" [FS25 Cat.37 p90] |
| Royalti AHC ÷ penjualan (hitungan) | 0,545% | 0,556% | 0,537% | 0,546% | 0,523% | 0,529% | 0 |
| Royalti AHC ÷ laba bersih (hitungan) | 4,3% | 5,6% | 5,0% | 5,6% | 5,2% | 5,1% | 0 |
| Laba usaha (cetak "Laba Usaha"; sudah termasuk pendapatan/beban lain-lain) | 1.305,2 [FS19 p8]; r: 1.363,9 [FS20 p8] | 989,5 [FS20 p8] | 925,5 [FS21 p8]; r: 911,4 [FS22 p12] | 876,1 [FS22 p12] | 1.000,3 [FS23 p12]; r: 1.007,2 [FS24 p13] | 1.167,0 [FS24 p13] | 874,7 [FS25 p13] |
| Laba kotor − beban usaha (hitungan, tanpa pendapatan lain) | 1.162,6 (r 1.218,6) | 853,1 | 787,7 (r 773,7) | 746,7 | 863,1 (r 869,2) | 1.023,7 | 625,6 |
| Laba (rugi) selisih kurs bersih | rugi 16,1 [FS19 p61] | rugi 4,3 [FS20 p72] | laba 4,9 [FS21 p70] | laba 15,5 [FS22 p73] | rugi 5,3 [FS23 p74]; r: rugi 5,2 [FS24 p84] | rugi 0,8 [FS24 p84] | laba 24,4 [FS25 p80] |
| Laba sebelum pajak | 1.280,0 [FS19 p8]; r: 1.262,7 [FS20 p8] | 923,3 [FS20 p8] | 858,9 [FS21 p8]; r: 844,9 [FS22 p12] | 820,8 [FS22 p12] | 953,0 [FS23 p12]; r: 960,9 [FS24 p13] | 1.083,4 [FS24 p13] | 800,5 [FS25 p13] |
| Laba bersih yang dapat diatribusikan ke pemilik | 1.030,1 [FS19 p8]; r: 1.017,4 [FS20 p8] | 733,2 [FS20 p8] | 704,4 [FS21 p8]; r: 690,8 [FS22 p12] | 664,3 [FS22 p12] | 763,5 [FS23 p12]; r: 770,4 setelah proforma [FS24 p13] | 892,0 [FS24 p13] | 668,7 [FS25 p13] |
| Marjin laba bersih (hitungan: laba atribusi ÷ penjualan) | 12,7% (r 12,5%) | 9,9% | 10,8% (r 10,6%) | 9,8% | 10,0% (r 10,1%) | 10,4% (dikonfirmasi P24Q4 p4) | 7,7% (P25Q4 p4: 7,7%) |
| Laba per saham dasar (Rp) | 60,33; r: 59,58 [FS20 p8] | 42,86 | 41,18; r: 40,38 [FS22 p12] | 38,83 | 44,63 | 51,97 | 38,96 [FS25 p13] |

### 1b. Neraca, arus kas, dan dividen

| Pos | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 |
|---|---|---|---|---|---|---|---|
| Kas dan setara kas | 1.255,0 [FS19 p7] | 2.219,8 [FS20 p7] | 2.543,8 [FS21 p7] | 2.133,4 [FS22 p11]; r: 2.189,9 [FS24 p11] | 2.312,4 [FS23 p10]; r: 2.319,0 [FS24 p11] | 1.875,1 [FS24 p11] | 2.307,6 [FS25 p11] |
| Persediaan | 2.652,7 [FS19 p7] | 2.453,2 [FS20 p7] | 2.367,9 [FS21 p7] | 2.810,8 [FS22 p11]; r: 2.826,3 [FS24 p11] | 2.664,9 [FS23 p10]; r: 2.670,7 [FS24 p11] | 3.396,3 [FS24 p11] | 3.172,1 [FS25 p11] |
| Hari persediaan, versi perusahaan | tidak ada di dokumen | tidak ada di dokumen | 261 [P24Q4 p22] | 268 [P24Q4 p22] | 253 [P24Q4 p22] | 248 [P24Q4 p22] | 261 [P25Q4 p18] |
| Hari persediaan (hitungan: persediaan akhir ÷ COGS × 365) | 228 | 239 | 259 | 294 | 249 | 282 | 256 |
| Hari persediaan (hitungan: persediaan rata-rata ÷ COGS × 365) | – | 248 | 264 | 270 | 255 | 252 | 265 |
| Total aset | 5.920,2 [FS19 p7]; r: 6.641,8 [FS20 p7] | 7.247,1 [FS20 p7]; r: 7.216,7 [FS22 p11] | 7.189,8 [FS21 p7]; r: 7.171,1 [FS22 p11] | 7.249,3 [FS22 p11]; r: 7.328,7 [FS24 p11] | 7.753,3 [FS23 p10]; r: 7.794,5 [FS24 p11] | 8.191,4 [FS24 p11] | 8.521,6 [FS25 p11] |
| Total ekuitas | 4.742,5 [FS19 p7]; r: 4.676,3 [FS20 p7] | 5.222,2 [FS20 p7]; r: 5.343,6 [FS22 p11] | 5.512,8 [FS21 p7]; r: 5.579,0 [FS22 p11] | 5.934,0 [FS22 p11]; r: 6.016,5 [FS24 p12] | 6.186,4 [FS23 p11]; r: 6.224,4 [FS24 p12] | 6.512,3 [FS24 p12] | 6.597,3 [FS25 p12] |
| Belanja modal (perolehan aset tetap, arus kas) | 172,9 [FS19 p10] | 163,0 [FS20 p10] | 84,4 (termasuk aset takberwujud) [FS21 p10] | 107,5 (termasuk takberwujud) [FS22 p14]; aset tetap saja 104,8 [FS23 p14] | 130,1 [FS23 p14]; r: 130,1 [FS24 p15] | 198,1 [FS24 p15] | 187,2 [FS25 p15]; panduan 2025: Rp250–300 bn [P25Q1 p24] |
| Dividen tunai dibayar dalam tahun itu (arus kas) | 483,6 [FS19 p10] | 309,3 [FS20 p10] | 550,4 [FS21 p10] | 352,5 [FS22 p14] | 531,8 [FS23 p14] | 573,5 [FS24 p15] | 579,9 [FS25 p15]; 2026: 548,0 [FS26Q3 p8] |
| DPS dibayar dalam tahun itu (Rp) | 28,25 (atas laba 2018) [AR23 p116] | 18,10 (laba 2019) [AR23 p116] | 32,15 (laba 2020) [AR23 p116; AR21 p6 mencetak "32.2"] | 20,59 (laba 2021) [AR22 p92] | 31,06 (laba 2022) [AR23 p116] | 33,50 (laba 2023) [AR24 p18] | 33,87 (laba 2024) [AR25 p14, p109] |
| DPS atas laba tahun ini (dibayar tahun berikutnya) | 18,10 | 32,15 | 20,59 | 31,06 | 33,50 | 33,87 | 32,01 (RUPST 10 Juni 2026, dibayar 10 Juli 2026, total Rp548,0 bn) [FS26Q3 Cat.26 p33] |
| Rasio pembayaran dividen (cetak, menurut tahun pembagian) | 50% (pembagian 2019) [AR23 p116] | 30% (2020) | 75% (2021) | 50% (2022) | 80% (2023) | 74% (2024) [AR25 p109] | 65% (2025) [AR25 p109] |
| Rasio pembayaran atas laba tahun ini | 30% | 75% | 50% | 80% | 74% | 65% | hitungan: 548,0 ÷ 668,7 = 82% |
| Harga saham akhir tahun (penutupan kuartal IV, Rp) | 1.495 [AR20 p5] | 1.715 [AR20 p5] | 1.280 [AR21 p6] | 496 [AR22 p11] | 720 [AR23 p15] | 790 [AR24 p18] | 410 [AR25 p14] |
| Kapitalisasi pasar akhir tahun (Rp bn, cetak) | 25.639 [AR20 p5] | 30.527 [AR20 p5] (hitungan 1.715 × 17,15 miliar saham = 29.412; angka cetak tidak konsisten) | 21.952 [AR21 p6] | 8.506 [AR22 p11] | 12.348 [AR23 p15] | 13.525 (17.120.389.700 saham) [AR24 p18] | 7.019 [AR25 p14] |
| Pendapatan kartu member, sebagai proksi program loyalitas | 63,2 [FS19 p61] | 50,2 [FS20 p72] | 41,1 [FS21 p70] | 33,5 [FS22 p73] | 26,8 [FS23 p74] | 9,5 [FS24 p84] | 12,8 [FS25 p80] |

### 1c. Operasional

| Pos | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 |
|---|---|---|---|---|---|---|---|
| Jumlah karyawan, total grup, 31 Des (cetak "tidak diaudit") | 17.872 [FS20 p14; FS19 p14: 2018 = 15.707] | 16.416 [FS20 p14; AR20 p29] | 14.127 [FS21 p14] | 13.023 [FS22 p18] | 13.673 [FS23 p18]; 13.687 menurut FS24 p20 dan AR24 p85 | 14.597 [FS24 p20] | 14.058 [FS25 p20] |
| – karyawan tetap / kontrak | tidak ada di dokumen | tidak ada di dokumen | tidak ada di dokumen | tidak ada di dokumen | tidak ada di dokumen | 3.130 / 11.467 [AR25 p119] | 3.265 / 10.793 [AR25 p119] |
| Gerai ACE/AZKO akhir tahun | 197 [FS19 p11; AR19 p22, dibaca dari gambar] | 208 [FS20 p11; AR20 p13] | 216 [FS21 p11; AR21 p18] | 228 [FS22 p15; AR22 p33] | 233 [FS23 p15; AR23 p37] | 245 [FS24 p17; AR24 p97] | 265 [FS25 p17; AR25 p89] |
| – komposisi format | 10 ACE Xpress [AR19 p22] | 41 Home Center + 157 Hardware + 10 Xpress [AR20 p27, p13] | 43 HC + 160 HW + 13 Xpress [AR21 p24] | 44 HC + 166 HW + 18 Xpress [AR22 p45] | 45 HC + 170 HW + 18 Xpress [AR23 p48] | semua menjadi AZKO | AZKO 265 [AR25 p89] |
| Gerai Toys Kingdom (anak usaha) | 53 [AR19 p16] | 57 [AR20 p13] | 60 [AR21 p24] | 64 [AR22 p33] | 71 [AR23 p37] | 75 [AR24 p97] | 78 [AR25 p89] |
| Gerai ACE/AZKO dibuka | 23 (+14 Toys Kingdom) [AR19 p16] | 14 (+5 TK) [AR20 p11] | 13 (10 ACE + 3 Xpress; hitungan dari daftar peristiwa AR21 p7–8) | 17 (12 ACE + 5 Xpress; daftar AR22 p12–16) | 13 [AR23 p27] | 20 [AR24 p28, p35, p107] | 27 [AR25 p37, p99]; NEKA 10 sejak Q4 2025 [P25Q4 p15] |
| Gerai ACE/AZKO ditutup | tidak ada di dokumen | 3 ("2 di Semarang dan 1 di Jakarta karena relokasi") [AR20 p11] | tidak disebut; hitungan implisit 5 (208 + 13 − 216) | 5 (4 ACE + 1 Xpress; ditambah 3 TK) [AR22 p12–16] | tidak disebut; hitungan implisit 8 (228 + 13 − 233) | tidak disebut; hitungan implisit 8 (233 + 20 − 245) | tidak disebut angkanya ("efisiensi terhadap gerai yang kurang menguntungkan" [AR25 p37]); hitungan implisit 7 (245 + 27 − 265) |
| Jumlah kota / provinsi | 45 / 26 [AR19 p16, p22] | 49 / 27 [AR20 p13] | 51 / 27 [AR21 p24] | 55 / 27 [AR22 p33] | 61 kota [AR23 p37]; provinsi tidak ada di dokumen | AR24 p56 (AZKO + TK): 60 kota / 29 provinsi; P24Q4 p5: "over 60 cities across 29 provinces"; P24Q3 p4: 69 kota / 29 provinsi (per 31 Okt 2024) | 90 kota / 31 provinsi (semua merek) [AR25 p37]; P25Q4 p5: "over 90 cities" |
| Luas gerai (m²) | ACE 474.380; TK 30.105 [AR19 p16, p22] | ACE 506.400; TK 31.400 [AR20 p13] | ACE 517.980; TK 32.959 [AR21 p18] | ACE "538 ribu"; TK "33 ribu" [AR22 p33] | tidak ada di dokumen (dicari di AR23 dan FS23) | ">600k sqm" [P24Q4 p4] | "645k sqm" [P25Q4 p4] |
| SSSG nasional | 5,5% (target 6–7%) [AR19 p16] | tidak ada di dokumen | tidak ada di dokumen | tidak ada di dokumen | 8,1% (target 6,5%) [AR23 p100, p113] | 8,8% (target 8%) [AR24 p107; P24Q4 p15] | −4,2% (target ≥1% [P25Q1 p24; AR24 p107]) [P25Q4 p9] |
| SSSG per wilayah | tidak ada di dokumen | tidak ada di dokumen | tidak ada di dokumen | tidak ada di dokumen | Jakarta 6,3%; Jawa ex-Jakarta 5,8%; luar Jawa 12,7% [P24Q4 p11] | Jakarta 5,0%; Jawa ex-Jakarta 8,6%; luar Jawa 11,1% [P24Q4 p11, p15] | Jakarta −4,1%; Jawa ex-Jakarta −5,2%; luar Jawa −3,1% [P25Q4 p9] |
| Bauran penjualan per wilayah (Jakarta / Jawa ex-Jakarta / luar Jawa) | tidak ada di dokumen | tidak ada di dokumen | 21/46/32% [P24Q4 p15] | 21/47/32% | 20/45/35% | 19/45/36% | 18/43/39% [P25Q4 p9] |
| Penjualan per segmen, kotor ("Penjualan" di catatan segmen, sebelum konsinyasi neto dan eliminasi): Perlengkapan Rumah (HI) / Gaya Hidup / Mainan | 4.587,2 / 3.479,3 / 470,5; total 8.537,0 [FS19 Cat.35 p73] | 4.173,8 / 3.204,6 / 395,0 [FS20 Cat.38 p82] | 3.652,5 / 2.802,4 / 434,7 [FS21 Cat.38 p81] | 3.872,1 / 2.797,1 / 483,8 [FS22 p83] | 4.303,4 / 3.175,2 / 518,1 [FS23 p84]; r: HI 4.484,6 [FS24 p95] | 5.302,2 / 4.245,1 / 536,2; total 10.083,4 [FS24 Cat.39 p95] | 6.846,5 / 4.975,6 / 533,5; total 12.355,6 [FS25 Cat.38 p91] |
| Penjualan neto konsolidasi per segmen (HI / Gaya Hidup / Mainan) | tidak ada di dokumen | tidak ada di dokumen | tidak ada di dokumen | tidak ada di dokumen | tidak ada di dokumen | 4.472,2 / 3.723,4 / 386,9 [FS25 p91] | 4.530,2 / 3.718,4 / 390,1 [FS25 p91]; bauran 56/40/4% [P25Q4 p4] |
| Bauran kategori (presentasi) | tidak ada di dokumen | tidak ada di dokumen | tidak ada di dokumen | tidak ada di dokumen | tidak ada di dokumen | HI 53% / Gaya Hidup 42% / Mainan 5% [P24Q4 p4] | 56% / 40% / 4% [P25Q4 p4] |
| Porsi penjualan merek sendiri (home brand) | tidak ada di dokumen | tidak ada di dokumen | tidak ada di dokumen | tidak ada di dokumen | tidak ada di dokumen | "Home brands account for around 75% of the business" [P24Q4 p10] | idem [P25Q1–Q3 p11] |
| Jumlah home brand | tidak ada di dokumen | tidak ada di dokumen | tidak ada di dokumen | tidak ada di dokumen | tidak ada di dokumen | 52 [AR24 p50] | 52 [P25Q4 p6] |
| Porsi penjualan online | tidak ada di dokumen | tidak ada di dokumen | "below 5%" [P25Q4 p13] | tidak ada di dokumen | 10% [P25Q4 p13] | 11% (ruparupa ±8% dari penjualan) [P24Q4 p13] | 12% [P25Q4 p13] |
| Jumlah anggota ACE Rewards / AZKO Rewards | tidak ada di dokumen (lihat proksi pendapatan kartu member di 1b) | tidak ada di dokumen | tidak ada di dokumen | tidak ada di dokumen | tidak ada di dokumen | tidak ada di dokumen | tidak ada di dokumen |

**Catatan tambahan untuk tabel tahunan**
- **Harga saham 2019:** penutupan Q1 2019 = 1.785, sedangkan Q4 2019 = 1.495 [AR20 p5]. Jangan tertukar.
- **Jumlah gerai seluruh merek 2025:** AR25 p37 menyebut "382, consisting of AZKO (265), Toys Kingdom (78), Ataru (26), Pendopo (3), NEKA (10)". AR25 p59 menyebut 380 dan 343 untuk AZKO + TK. Angkanya tidak konsisten di dalam dokumen yang sama.
- **Gerai di luar Jawa:** "Dari total 265 gerai… baru sebanyak 88 gerai berada di luar Pulau Jawa" [AR25 p111].
- **Sebaran gerai AZKO per wilayah:**
  - 2024 [P24Q4 p5]: Jawa 170, Sumatera 34, Kalimantan 13, Sulawesi 14, Bali/Nusra 12, Maluku 2.
  - 2025 [P25Q4 p5, p10]: Jawa 177, Sumatera 40, Kalimantan 15, Sulawesi 16, Bali/Nusra 13, Maluku 2, Papua 2. Pembagian lain: Jakarta 50, Jawa ex-Jakarta 127, luar Jawa 88.
- **Porsi gerai di luar Jawa:** 29% (2023), 31% (2024), 33% (2025) [P25Q4 p12].
- **Produktivitas karyawan:**
  - Penjualan per karyawan (Rp juta): 463 (2021), 519 (2022), 557 (2023), 588 (2024) [P24Q4 p16]; 615 (2025) [P25Q4 p11].
  - Cakupan luas per karyawan: 39 m² (2021) naik menjadi 46 m² (2025).

---

## 2. Data interim (Q1 = 3 bulan, H1 = 6 bulan, 9M = 9 bulan; Rp bn)

Sumber utama laporan keuangan interim (tidak diaudit):
- Laporan laba rugi: FS24Q1 p6; FS24Q2 p5; FS24Q3 p6; FS25Q1 p5; FS25Q2 p6; FS25Q3 p6; FS26Q1 p6; FS26Q2 p6; FS26Q3 p6.
- Catatan selisih kurs: FS24Q1 p35–36; FS24Q2 p35–36; FS24Q3 p38; FS25Q1 p38; FS25Q2 p38; FS25Q3 p37; FS26Q1 p40; FS26Q2 p39; FS26Q3 p39.

| Pos | 1Q24 | 1H24 | 9M24 | 1Q25 | 1H25 | 9M25 | 1Q26 | 1H26 | 9M26 |
|---|---|---|---|---|---|---|---|---|---|
| Penjualan bersih | 1.992,5 | 4.134,9 | 6.228,1 | 2.136,1 | 4.269,0 | 6.333,9 | 2.352,7 | 4.538,8 | 6.857,3 |
| Pertumbuhan YoY (hitungan) | +17,0% vs 1.702,3 | +13,8% vs 3.635,1 | +13,4% vs 5.493,6 | +7,2% | +3,2% | +1,7% | +10,1% | +6,3% | +8,3% |
| Laba kotor | 966,7 | 2.007,5 | 3.019,8 | 1.024,6 | 2.020,5 | 3.032,0 | 1.088,6 | 2.149,9 | 3.279,3 |
| Marjin kotor (hitungan) | 48,5% | 48,5% | 48,5% | 48,0% | 47,3% | 47,9% | 46,3% | 47,4% | 47,8% |
| Beban usaha | 729,8 | 1.606,3 | 2.358,3 | 904,6 | 1.761,6 | 2.590,7 | 943,5 | 1.873,2 | 2.780,0 |
| Beban usaha ÷ penjualan (hitungan) | 36,6% | 38,8% | 37,9% | 42,3% | 41,3% | 40,9% | 40,1% | 41,3% | 40,5% |
| Laba usaha | 265,7 | 473,9 | 748,1 | 191,7 | 385,4 | 637,5 | 217,8 | 509,8 | 798,2 |
| Laba (rugi) selisih kurs bersih | +3,2 | +10,6 | −10,1 | +16,1 | +11,6 | +19,5 | +16,1 | +138,2 | +151,6 |
| Laba bersih atribusi | 204,8 | 365,8 | 574,2 | 141,6 | 292,9 | 481,1 | 163,5 | 390,3 | 604,7 |
| Pertumbuhan laba bersih YoY (hitungan) | – | – | – | −30,9% | −19,9% | −16,2% | +15,5% | +33,3% | +25,7% |
| SSSG nasional, YTD | 13,2% [P24Q1 p6] | 10,7% [P24Q2 p6] | 9,8% [P24Q3 p6] | 2,2% [P25Q1 p16] | −2,9% [P25Q2 p16] | −3,6% [P25Q3 p16] | 4,3% [P26Q1 p6, p13] | 2,2% [P26Q2 p6] | 2,4% [P26Q3 p6] |
| SSSG Jakarta / Jawa ex-Jakarta / luar Jawa, YTD | tidak dicetak sebagai YTD (hanya bulanan) | 6,9 / 10,8 / 12,8% [P24Q2 p6] | 5,7 / 9,7 / 12,3% [P24Q3 p6] | −0,5 / 1,5 / 4,7% [P25Q1 p16] | −4,5 / −3,8 / −0,9% [P25Q2 p16] | −4,7 / −4,6 / −1,7% [P25Q3 p16] | 7,8 / 5,7 / 1,0% [P26Q1 p6] | 4,4 / 3,0 / 0,3% [P26Q2 p6] | 4,8 / 3,3 / 0,6% [P26Q3 p6] |
| Gerai ACE/AZKO | 236 (18 Xpress, 46 HC, 172 HW; 63 kota, 27 provinsi) [P24Q1 p4] | 239 (18/45/176; 64 kota, 28 provinsi) [P24Q2 p4] | 243 (16/44/183; 69 kota, 29 provinsi; "data per 31 Oktober 2024") [P24Q3 p4] | 249 [P25Q1 p5] | 252 [P25Q2 p5, p17] | 257 [P25Q3 p5, p17] | 267 AZKO + 12 NEKA [P26Q1 p4] | 274 AZKO + 20 NEKA [P26Q2 p4] | 282 AZKO + 31 NEKA [P26Q3 p4] |
| Gerai Toys Kingdom | 73 | 74 | 74 | 76 | 76 | 76 | 78 | 79 | 80 |
| Royalti kepada AHC (catatan interim) | 17,32 [FS24Q1 Cat.37 p42] | 26,05 [FS24Q2 Cat.37 p42] | 35,27 [FS24Q3 Cat.37 p45] | Rp0 [FS25Q1 p45] | – | – | – | – | – |

**Perbedaan antara laporan keuangan dan presentasi**
- P24Q1 p7 mencetak laba bersih "IDR 203Bn". Angka itu laba periode berjalan (203,3), bukan laba atribusi (204,8) [FS24Q1 p6].
- P24Q2 p7: 4,1 tn / 2 tn / 474 bn / 366 bn; GPM 48,6%, Op. margin 11,5%, NPM 8,8%.
- P24Q3 p7: 9M 6,2 tn / 3,0 tn / 748 bn / 574 bn; 3Q 2,1 tn / 1,0 tn / 274 bn / 208 bn.
- Kedua angka presentasi 2024 itu konsisten dengan laporan keuangan.

**SSSG bulanan Jan 2023–Sep 2024 (label data grafik "Breakdown SSSG until September 2024")** [P24Q3 p6, dibaca dari gambar; Jan 2023–Mar 2024 juga ada di P24Q1 p6, Jan 2023–Jun 2024 di P24Q2 p6]

| Bulan | Nasional | Jakarta | Jawa ex-Jakarta | Luar Jawa |
|---|---|---|---|---|
| Jan-23 | 2,0 | 2,7 | −1,8 | 7,0 |
| Feb-23 | 3,1 | 5,0 | −2,0 | 9,9 |
| Mar-23 | 1,2 | −0,5 | −0,8 | 5,2 |
| Apr-23 | 15,0 | 9,8 | 16,7 | 16,0 |
| May-23 | 1,1 | 1,1 | 0,8 | 1,7 |
| Jun-23 | 10,7 | 5,4 | 10,6 | 14,8 |
| Jul-23 | 14,8 | 10,4 | 13,7 | 19,5 |
| Aug-23 | 10,0 | 11,0 | 8,0 | 13,0 |
| Sep-23 | 10,9 | 7,7 | 8,7 | 16,3 |
| Oct-23 | 5,4 | 2,8 | 5,8 | 6,6 |
| Nov-23 | 10,0 | 2,7 | 11,3 | 12,8 |
| Dec-23 | 11,6 | 9,3 | 11,4 | 13,2 |
| Jan-24 | 5,6 | 3,8 | 5,9 | 6,1 |
| Feb-24 | 15,3 | 11,5 | 16,3 | 16,2 |
| Mar-24 | 19,9 | 13,5 | 20,3 | 23,3 |
| Apr-24 | 6,8 | 4,1 | 6,9 | 8,2 |
| May-24 | 10,1 | 6,6 | 11,1 | 10,9 |
| Jun-24 | 8,7 | 3,3 | 7,0 | 14,3 |
| Jul-24 | 4,6 | 0,3 | 3,5 | 8,5 |
| Aug-24 | 11,1 | 5,9 | 10,7 | 14,9 |
| Sep-24 | 8,8 | 5,0 | 9,0 | 10,9 |

Penempatan label ke bulan dibaca dari posisi pada grafik. Kemungkinan salah baca ±1 bulan pada label yang rapat.

Mulai P24Q4 grafik SSSG berbentuk garis kumulatif dan hanya titik terakhir yang diberi label. Nilai bulanan Okt 2024–Sep 2026 karena itu tidak ada di dokumen dalam bentuk angka.

**Panduan (guidance) dan hasil**
- **2024:** target dari AR23 p113: SSSG 7%, penjualan +10%. AR24 p107 kemudian menyebut target SSSG 2024 = 8%. Hasil: SSSG 8,8%, penjualan +12,6%, gerai baru 20 (target 20).
- **2025:** target [P25Q1 p24; AR24 p107]: penjualan ≥+5%, SSSG ≥+1%, 25–30 gerai baru, capex Rp250–300 bn, payout ≥50%. Hasil: penjualan +0,65% (hitungan), SSSG −4,2%, 27 gerai, capex 187,2, payout 82% (hitungan).
  - AR25 p99 hanya menyatakan target gerai "berhasil direalisasikan sepenuhnya". AR25 tidak menyebut realisasi target penjualan dan SSSG.
  - Anggaran iklan & promosi: P25Q1 p22 menyebut kenaikan A&P "remains within the allocated budget limit of 1%". P25Q4 p17 menyebut A&P "1.72% for FY25, below the guidance range of 2–2.5%".
- **2026:** penjualan +6–8%, SSSG 2–4%, capex Rp400–450 bn, A&P maksimal 1,5% dari penjualan, payout ≥50%, AZKO 25–30 gerai, NEKA 40–50 gerai [P26Q1 p16]. Target AZKO dinaikkan menjadi "40-45 new stores this year" [P26Q3 p16]. AR25 p37 dan p99 menyebut "minimal 50 gerai" baru.
  - Realisasi 9M26: penjualan +8,3%, SSSG 2,4%, AZKO +17 bersih (265 → 282; P26Q3 p7 menyebut "19 New Stores in 9M26"), NEKA +21.

---

## 3. Perjanjian lisensi Ace Hardware

**Kutipan verbatim** dari FS24 Cat. 38 "Komitmen dan Perjanjian Penting" p94. Teks yang sama muncul di FS19 Cat.34 p72, FS20–FS23 Cat.37, FS24Q1–Q3 Cat.37, dan FS25 Cat.37 p90.

> "Pada tanggal 21 Mei 1996, Perusahaan menandatangani Perjanjian Lisensi dengan Ace Hardware Corporation (AHC), pihak ketiga. Perjanjian tersebut berlaku selama 15 (lima belas) tahun dan dapat diperpanjang lagi sesuai kesepakatan kedua belah pihak. Dalam perjanjian disebutkan liabilitas Perusahaan untuk membayar royalti kepada AHC berdasarkan pendapatan yang diperoleh dari gerai ritel. Atas pembayaran royalti, Perusahaan berhak menggunakan merek Ace untuk seluruh toko dan secara memiliki hak eklusif untuk membeli produk Ace dari AHC."
>
> "On January 19, 2010, the Company agree to extend the license period until December 31, 2024. Each year during the renewal term, the Company shall purchase a mutually agreed upon minimum volume (in USD) of merchandise. The Company also agrees to open at the rate of at least 2 new stores during each calendar year of the renewal term."
>
> Beban royalti: "Rp45.378.683.210 dan Rp39.832.283.547" (2024 dan 2023).
>
> FS25 p90: "beban royalti yang diakui adalah masing-masing sebesar Rp nihil dan Rp45.378.683.210" (2025 dan 2024).

**Unsur perjanjian**

| Unsur | Isi menurut dokumen |
|---|---|
| Para pihak | Perusahaan dan Ace Hardware Corporation (AHC), "pihak ketiga" [FS]. AR24 p50 menyebut pihak lisensi: "Perjanjian lisensi antara Perseroan dan ACE Hardware International Holdings, Ltd. berakhir pada 31 Desember 2024". Nama pihak berbeda antara FS dan AR24. |
| Penunjukan | 1995: "PT ACE Hardware Indonesia ditunjuk langsung oleh ACE Hardware Corporation untuk memegang hak lisensi tunggal di Indonesia" [AR24 p5]. Gerai pertama dibuka di Karawaci pada 1996 [AR24 p5]. |
| Mulai dan jangka waktu | 21 Mei 1996, 15 tahun, dapat diperpanjang atas kesepakatan kedua pihak. Diperpanjang pada 19 Jan 2010 sampai 31 Des 2024. |
| Dasar royalti | "berdasarkan pendapatan yang diperoleh dari gerai ritel" / "based on retail revenues derived from retail outlets". |
| Tarif royalti | Tidak ada di dokumen. Tarif implisit (hitungan: royalti AHC ÷ penjualan bersih) sekitar 0,52–0,56% per tahun pada 2019–2024. Penyebutnya penjualan bersih konsolidasi, bukan "pendapatan gerai ritel", jadi ini hanya pendekatan. |
| Kewajiban pembelian minimum | Ada: volume minimum dalam USD per tahun yang disepakati. Nilainya tidak ada di dokumen. |
| Kewajiban buka gerai | Minimal 2 gerai baru per tahun kalender selama masa perpanjangan. Realisasi selalu jauh di atasnya, misalnya 13–23 per tahun. |
| Eksklusivitas | Hak eksklusif membeli produk Ace dari AHC. AR24 p5 menyebut "hak lisensi tunggal di Indonesia". AR24 p34 menyebut "lisensi kepemilikan tunggal brand ACE" / "exclusive brand license". |
| Wilayah | Indonesia (AR24 p5). Klausul wilayah tidak dikutip di FS. |
| Larangan bersaing (non-compete), pembatasan produk atau merek, ketentuan pengakhiran | Tidak ada di dokumen. Dicari dengan kata kunci lisensi, license, royalt, AHC, "Ace Hardware International", non-compete, pengakhiran, terminat di FS19–FS25, FS24Q1–Q3, AR20–AR25, dan semua presentasi. |
| Royalti per tahun | Lihat tabel 1a. Kepada AHC (Rp miliar): 2018 40,09; 2019 44,38; 2020 41,23; 2021 35,13; 2022 36,90; 2023 39,83; 2024 45,38; 2025 nihil. Total 2019–2024 = 242,8 (hitungan). Baris beban usaha "Royalti dan Lisensi" sedikit lebih besar karena mencakup lisensi lain; contoh 2024: 46,51 vs 45,38. |
| Akrual royalti | Akrual royalti (Cat. Beban Akrual): 2022 7,40; 2023 8,82 [FS23 Cat.19 p60]; 2024 10,11; 2025 nihil [FS25 p63]. |
| Merek lain yang dilisensikan | Kris dan Krisbow, dari Ijek Widyakrisnadi, berlaku sampai 31 Juli 2021 [FS19 Cat.34d p72]. Lisensi Disney melalui FCI, royalti 2019 nihil [FS19 p71–72]. |

---

## 4. Alasan tidak memperpanjang lisensi dan alasan memilih AZKO, menurut manajemen

### 4a. AR23 (terbit April 2024)
AR23 tidak menyebut berakhirnya lisensi atau rencana merek baru di surat Dewan Komisaris, surat Direksi, MD&A, atau prospek. Satu-satunya penyebutan lisensi ada di catatan laporan keuangan (p278). Pencarian kata kunci lisensi, AZKO, rebrand, "merek baru", dan Aspirasi di p1–130 tidak menemukan apa pun.

Tema AR23 adalah "Transformasi untuk Pertumbuhan Berkelanjutan". Kutipan p5: "Katalis ini mendorong kami untuk mendefinisikan kembali strategi kami, meninjau kembali tujuan kami, dan menerima perubahan sebagai bagian yang tidak terpisahkan dari DNA perusahaan kami."

### 4b. AR24 (ditandatangani Dewan Komisaris "Jakarta, 30 April 2025")

**Surat Presiden Komisaris (Kuncoro Wibowo)**
- p27: "Perubahan nama menjadi bagian penting untuk bertransformasi setelah tidak lagi memperpanjang lisensi ACE Hardware Corporation yang sudah kami gunakan selama hampir 3 (tiga) dekade."
- p29: "Perubahan nama menjadi AHI telah melewati serangkaian proses due diligence dan pertimbangan yang matang. Keputusan ini tidak serta-merta diambil dan kami dapat memastikan … bahwa hal ini sangatlah diperlukan."
- p29: "Setelah membawa nama brand ACE dari ACE Hardware Corporation, seluruh manajemen, termasuk Dewan Komisaris, beranggapan bahwa sekaranglah saatnya Perusahaan membawa identitasnya sendiri. Sebuah identitas yang bisa dibanggakan oleh kita semua bahwa brand karya anak bangsa bisa merajai di negeri sendiri."
- p29: "Berbagai strategi telah dipersiapkan untuk tetap mempertahankan pelanggan setia yang berfokus pada pengenalan identitas baru brand, yaitu AZKO."
- p28: "Perusahaan berhasil menutup perjalanan hampir tiga dekade menggunakan lisensi ACE pada tahun 2024 dengan pencapaian positif… AHI siap untuk memasuki tahun 2025 dengan brand baru dan optimisme baru."

**Surat Presiden Direktur (Prabowo Widyakrisnadi)**
- p33: "Perubahan nama … mencerminkan evolusi bisnis Perusahaan setelah mengarungi lanskap bisnis ritel Indonesia selama hampir 3 (tiga) dekade untuk menjadi lebih mandiri. Kemandirian Perusahaan tercermin dengan keputusan untuk tidak memperpanjang lisensi kepemilikan tunggal brand ACE dari ACE Hardware Corporation. Ini merupakan sebuah keputusan yang telah dipertimbangkan dengan sangat matang dan seksama."
- p35–36: "Hubungan baik dengan licensor selama 3 (tiga) dekade menjadi modal besar bagi Perusahaan yang telah menjadi mandiri: memiliki armada logistik dan tenaga penjualan sendiri, dengan produk-produk hasil karya sendiri. Perusahaan membutuhkan identitas dan brand baru yang lebih sustainable dan menarik di mata pelanggan. Sepanjang tahun 2024, Perusahaan telah membentuk tim kerja khusus untuk mempersiapkan gerai dengan konsep yang baru…"
- p36: "Pencapaian tahun 2024 memperlihatkan bahwa Perusahaan sudah mandiri dan semakin produktif."
- p36 (asal nama): "Nama AZKO dipilih karena merepresentasikan kelengkapan produk dari A hingga ke Z." Semangat "open the door to better living"; "AZKO sangatlah dapat diandalkan, telah terjamin secara kualitas dan inilah yang membedakan AZKO dari para kompetitor lainnya."
- p36 (strategi 2025): "Strategi untuk lebih memperkenalkan AZKO ke para pelanggan akan menjadi strategi utama menghadapi tantangan makro ekonomi dan industri tahun 2025."
- p37 (mata uang): "Dalam menjaga eksposur risiko terhadap USD, Perusahaan telah mengalihkan mata uang transaksi import ke RMB… mengingat sebagian besar produk AHI diimpor dari China."
- p37 (peluncuran): "Peluncuran brand AZKO telah dilakukan dengan konsep toko baru di Living World Alam Sutera dan Kelapa Gading pada tanggal 9 Januari 2025. Ke depannya, upaya redesigning dari gerai lama ke gerai baru akan dilakukan."

**Profil perusahaan dan bagian lain AR24**
- p50: "Perjanjian lisensi antara Perseroan dan ACE Hardware International Holdings, Ltd. berakhir pada 31 Desember 2024. Hal ini sejalan dengan rencana pengembangan bisnis Perseroan di masa mendatang untuk menjawab tren pasar dan preferensi konsumen yang terus berevolusi. Sehubungan dengan berakhirnya perjanjian lisensi tersebut, Perseroan akan menggunakan merek baru, yaitu AZKO."
- p50: AZKO "brand ritel Kawan Lama Group"; "Your Home Life Improvement Partner"; "koleksi produk … dari 52 home brands"; nilai Familiar, Proactive, Optimistic, Dependable.
- p4: "Perubahan nama merupakan bagian dari rencana jangka panjang AHI untuk menjadi pemimpin pasar…"
- p2: "brand baru yang lebih kental dengan nuansa nusantara".
- p6: logo ACE diganti menjadi AHI, menandakan "era baru yang penuh peluang".
- **Kronologi legal:** RUPSLB 7 Juni 2024; SK Kemenkumham AHU-0033898.AH.01.02.TAHUN 2024 tanggal 8 Juni 2024 [AR24 p4, p35]. FS24 p16 menyebut Akta No. 11 tanggal 7 Juni 2024 dan SK AHU-0113093.AH.01.11 Tahun 2024. Logo AHI diperkenalkan 20 Juni 2024 [AR24 p35]. Kode saham tetap ACES [AR24 p4].
- p90 (SDM): identitas brand baru "yang dihasilkan dari hasil karya anak bangsa".
- p91 (TI): kesiapan TI diperlukan "untuk memastikan pelanggan lama tetap mempercayai Perusahaan".
- p98 (revitalisasi gerai): "secara khusus pada tahun 2024, program revitalisasi gerai dilakukan sebagai persiapan untuk memperkenalkan brand baru." Ada 11 gerai yang direvitalisasi, misalnya Megamall Pontianak, Bali Galleria, Festival Link Bandung.
- p111 (prospek): "Mengusung AZKO sebagai brand baru, Perusahaan telah mendorong ekspansi gerai di luar wilayah Jabodetabek dan mencari pangsa pasar baru yang lebih menguntungkan."

### 4c. AR25 (Dewan Komisaris "Jakarta, April 2026")
- p30 (Dekom): "Kami telah memastikan bahwa kemunculan AZKO merupakan sebuah keputusan strategis yang telah dipertimbangkan dengan penuh kehati-hatian… untuk memastikan kemunculan AZKO dapat diterima masyarakat dan meneruskan kinerja positif yang telah terbangun selama 3 (tiga) dekade."
- p29 (Dekom): "terdapat pelemahan dari sisi daya beli yang merupakan faktor eksternal di luar kendali Perseroan."
- p32 (Dekom): "Familiaritas pelanggan terhadap produk-produk Perseroan yang telah terbangun selama 3 (tiga) dekade akan menjaga perjalanan usaha Perseroan tetap positif di 2026."
- p35 (Direksi): AZKO "tampil lebih fresh dan independent sebagai 'Your Home Life Improvement Partner'".
- p36 (Direksi): "Strategi Perseroan pada tahun 2025 … berkaitan erat dengan kemunculan AZKO sebagai merek baru… Kami memastikan proses transisi rebranding berjalan dengan lancar."
- p36 (Direksi): "Sebagai dampak dari tekanan ekonomi yang kurang kondusif sehingga menurunkan daya beli masyarakat, peningkatan penjualan bersih tidaklah maksimal". Laba usaha turun 25,04% dan laba tahun berjalan turun 25,12%.
- p38 (Direksi): "Kami meyakini bahwa Perseroan memiliki kapabilitas internal yang dalam hal sourcing produk dan pengelolaan merek. Kehadiran AZKO dan merek-merek lainnya … telah dikenal masyarakat selama 3 (tiga) dekade."
- p37 (Direksi): "Ekspansi strategis yang diiringi dengan renovasi gerai, serta efisiensi terhadap gerai yang kurang menguntungkan, membawa Perseroan untuk tetap mencatatkan laba".
- p89–90 (MD&A): gerai konsep baru "Experience Store AZKO" di Living World Alam Sutera, Kelapa Gading Timur, Living Plaza Bintaro, dan Pondok Indah Mall 1. Dampaknya: "kenaikan jumlah kunjungan pelanggan".
- p90 (MD&A): ada 20 program promosi, termasuk "AZKO Brand Launching Campaign – Awal Cerita Evolusi".
- p91 (MD&A): home brand utama STORA, SYNC by Krisbow, KLAZ, dan KRIS.
- p195 (manajemen risiko, risiko persaingan): "Selaras dengan transformasi merek, Perseroan mengimplementasikan penguatan re-branding AZKO melalui strategi komunikasi terpadu serta peningkatan kualitas store experience".

### 4d. Presentasi P24Q4–P26Q3
- **Peluncuran** [P24Q4 p7]: "AZKO was launched on Jan 1st, 2025… Inauguration of new experience stores on Jan 9th, 2025 at LW Alam Sutera and Kelapa Gading".
- **Kampanye** [P24Q4 p8]: "A thematic rebranding campaign to introduce the new brand and enhance brand awareness across both offline and online media". Isinya OOH, KOL, dan wrap kendaraan logistik.
- **Papan nama** [P24Q4 p9]: "All signage has been updated with the new brand, ensuring a seamless rebranding … across all stores in Indonesia."
- **Persediaan** [P24Q4 p22]: "Inventories increased by 27% YoY, reaching IDR 3.4 trillion, in preparation for the rebranding, Chinese New Year, and Ramadan 2025."
- **Biaya iklan & promosi:**
  - P25Q1 p21: "Opex increased by 24% YoY in 1Q25, primarily driven by THR payments and higher A&P due to rebranding".
  - P25Q1 p22: "The A&P expenses have increased as planned, due to the rebranding and the initiatives to boost AZKO's brand awareness. However, the increase remains within the allocated budget limit of 1%."
  - P25Q3 p21: "A&P expense was managed efficiently at IDR 34bn in 3Q25, given progress of our rebranding efforts."
- **Reaksi pelanggan** [P25Q1–Q3 p10]: "Brand Awareness Day with Customer – We designated few days to connect with our customers regarding our rebranding, also to collect their opinions…"
- **Kesadaran merek (brand awareness)** [P25Q2 p19, data YouGov]: "The rebranding of AZKO has shown remarkable progress in 6 months, quickly catching up to the previous brand with 30 years of history". Grafik Index, Awareness, Recommend, Ad Awareness, dan WOM membandingkan AZKO dengan merek sebelumnya, 26 Jan–1 Jun 2025.
  - Bacaan visual (perkiraan): Awareness AZKO naik dari sekitar 25 menjadi sekitar 72, sedangkan merek lama sekitar 80–85.
  - Index dan Recommend AZKO menyamai merek lama pada akhir periode.
- **Konteks SSSG 2025:**
  - P25Q2 p16: "Soft purchasing power persisted post-Lebaran".
  - P25Q3 p16: "demonstrations and riots that disrupted store operating hours … end of August and beginning of September 2025".
  - P25Q4 p9: "FY2025, Nationwide SSSG declined by 4.2%, primarily reflecting a high base effect from the strong performance in 2024, alongside softer consumer purchasing power."
  - Tidak ada slide yang mengaitkan penurunan SSSG dengan rebranding.
- **Laba 2025** [P25Q4 p17]: "EBIT margin decreased as fixed cost deleveraging outweighed the impact of implemented cost-saving measures, such as a hiring freeze… Higher financial charges, primarily associated with the majority of lease renewals that took place throughout 2025".
- **Ekspansi** [P25Q4 p12]: "±40% potential greenfield areas across Indonesia over 150s high potential cities". Target bauran gerai Jawa/luar Jawa 50/50 di masa depan.
- **Konsep gerai** [P25Q4 p13]: "Introduce a new, fresh concept for Tier-A stores in partnership with professional consultants". Studio live streaming 12 jam.
- **2026:**
  - P26Q1 p6: SSSG positif kembali, "conversion rates by 5.9% YoY, alongside a 2.3% YoY growth in basket size".
  - P26Q1 p13: GPM turun ke 46,3% karena "IDR depreciation (CNYIDR depreciated by 7-8% Ytd)"; A&P "0.9% of net sales".
  - P26Q1 p14: sekitar Rp1 tn ditempatkan di deposito USD.
  - P26Q2 p13 dan P26Q3 p13: laba naik ditopang laba selisih kurs; "Excluding foreign exchange gains, Core Operating Profit still grew by 7%" (1H26) dan "13.2%" (9M26).
  - P26Q1 p16: "Unlock the targeted potential of private label products in AZKO".

### 4e. Biaya rebranding
- Tidak ada angka biaya rebranding tersendiri di dokumen. Dicari di FS24, FS25, FS25Q1–Q3, AR24, AR25, dan semua presentasi dengan kata kunci rebrand, signage, papan nama, dan identitas.
- Indikator yang tersedia:
  - Iklan & promosi naik dari 92,4 (2024) menjadi 148,4 (2025), naik 56,1 (hitungan), FS25 p79.
  - Belanja modal 198,1 (2024) dan 187,2 (2025).
  - Revitalisasi 11 gerai pada 2024 [AR24 p98].
  - Beban royalti AHC sekitar Rp45,4 bn per tahun hilang mulai 2025 (FS25 p90).

### 4f. NEKA
- **Peluncuran:** 23 September 2025 di Ahmad Yani, Serang [AR25 p16]. Diluncurkan pada Q4 2025 [AR25 p37].
- **Konsep:**
  - Slogan "Belanja hepi gak mikir lagi!" [AR25 p54].
  - Segmen mass market, kota di luar Jakarta, harga mulai Rp5.000 [AR25 p105].
  - Lebih dari 15 kategori, lebih dari 10 ribu SKU, ukuran toko kurang dari 700 m², strategi harga kompetitif untuk segmen bawah, keterlibatan komunitas [P25Q4 p14].
  - Kurang dari 10 karyawan per toko, nilai belanja rata-rata Rp80–100 ribu, fokus pinggiran Jakarta dan luar Jawa [P26Q1 p10].
  - "Less CAPEX and rental cost" [P25Q4 p15].
- **Alasan** [AR25 p30, Dekom]: "Melihat besarnya peluang di segmen pasar yang khusus ini, dan market gap yang belum diutilisasi secara penuh oleh Perseroan, maka NEKA hadir sebagai jawaban Perseroan untuk mengamankan sales channel baru".
- **Jumlah gerai:** 10 (akhir 2025), 12 (1Q26), 20 (1H26), 31 (9M26). Target 2026: 40–50 [P26Q1 p16].

---

## 5. Risiko yang disebut perusahaan sendiri

| Dokumen | Risiko | Kutipan |
|---|---|---|
| AR23 p173 | Ekonomi | Pendapatan kelas menengah-atas sebagai pasar utama. |
| AR23 p173 | Nilai tukar | "Mengingat sebagian besar produk Perusahaan adalah produk impor, nilai tukar Rupiah menjadi faktor risiko yang sangat berpengaruh." |
| AR23 p173 | Regulasi | "peraturan perubahan kebijakan impor dan perdagangan, perpajakan, tarif PPN". |
| AR23 p173 | Persaingan | "dinamika persaingan usaha akan selalu dihadapi setiap saat". |
| AR23 p173 | Lainnya | Persediaan, SDM, keuangan (penipuan kartu kredit). |
| AR24 p171–172 | Ekonomi | Mitigasi lewat omnichannel dan program membership. |
| AR24 p171 | Regulasi | "prinsip kehati-hatian untuk mengakuisisi merek baru, berinvestasi di pusat perbelanjaan baru atau wilayah baru". |
| AR24 p171 | Persaingan | "mempertahankan loyalitas pelanggan dengan selalu berinovasi dalam strategi pemasaran". |
| AR24 p171–172 | Lainnya | Rantai pasok (buffer stock); keuangan (instrumen derivatif); keamanan data. |
| AR24 p37 | Mata uang | Mata uang impor dialihkan dari USD ke RMB. |
| AR24 p287 dan FS | Risiko nilai tukar (catatan keuangan) | "Grup tidak terekspos terhadap pengaruh fluktuasi nilai tukar mata uang asing dikarenakan transaksi pembelian barang dagangan sudah menggunakan uang muka terlebih dahulu dalam mata uang Rupiah." |
| AR25 p195 | Persaingan | Diferensiasi produk dan "penguatan re-branding AZKO". |
| AR25 p195–196 | Lainnya | Ekonomi (membership); rantai pasok (diversifikasi pemasok, jalur distribusi alternatif); keuangan ("mekanisme perlindungan nilai"); SDM; keamanan data. |

Risiko lisensi atau merek: tidak ada di dokumen sebagai butir risiko di AR20–AR25. Risiko terkait merek hanya muncul di AR24 (risiko regulasi, akuisisi merek baru) dan AR25 (risiko persaingan, re-branding).

---

## 6. Butir yang tetap kosong (dicari di semua AR, FS, dan presentasi)
- Tarif royalti, nilai pembelian minimum USD, klausul non-compete, pembatasan produk, dan pengakhiran.
- Biaya rebranding.
- Jumlah anggota ACE Rewards atau AZKO Rewards. Proksi: pendapatan kartu member.
- SSSG 2020–2022 dan SSSG per wilayah sebelum 2023.
- Luas gerai 2023 dan jumlah provinsi 2023.
- Porsi home brand dan jumlah home brand sebelum 2024.
- Porsi online 2019–2020 dan 2022.
- Jumlah karyawan tetap sebelum 2024.
- Jumlah gerai ditutup 2021, 2023, 2024, 2025 (hanya hitungan implisit).
- SSSG bulanan setelah Sep 2024 dalam bentuk angka.
- Hari persediaan versi perusahaan untuk 2019–2020.

---

## 7. Daftar dokumen

**Sumber URL:**
- Laporan tahunan: `html/ahi_investor-relation_annual-report.html` (label "Laporan Tahun 20xx").
- Laporan keuangan: `html/ahi_investor-relation_financial-report.html` dan `scripts/fin_reports.jsonl` (kolom 1Q/1H/9M/FY).
- Presentasi: `scripts/presentations.jsonl`. Halaman IR untuk presentasi tidak ada di folder html, jadi judul presentasi diambil dari sampulnya.
- Domain file: `https://d24vnfmq88m0qc.cloudfront.net`.
- Halaman IR menyebut penerbit "PT Aspirasi Hidup Indonesia Tbk".

**Laporan tahunan**

| Kode | Judul di sampul | Penerbit di dokumen | Tanggal | URL |
|---|---|---|---|---|
| AR19 | "Annual Report 2019 – Getting Closer to Customers / Semakin Dekat Dengan Pelanggan" (PDF gambar) | PT Ace Hardware Indonesia Tbk | tidak dibaca | …/file/CAHI/Compro/9cc0f40b-01c1-4825-87f9-90b4b7546794.pdf |
| AR20 | "Annual Report 2020 – Embracing Challenges, Maintaining Performance" | PT Ace Hardware Indonesia, Tbk. | Jakarta, 5 Mei 2021 | …/file/CAHI/Compro/756ca2f9-f738-4fa2-a33e-503cb159c9a3.pdf |
| AR21 | "Laporan Tahunan / Annual Report 2021 – Standing Up Through the Challenges" | PT Ace Hardware Indonesia Tbk | Jakarta, 25 April 2022 | …/file/CAHI/Compro/e1dee4cf-f06e-42c7-910d-ed64580a799e.pdf |
| AR22 | "Laporan Tahunan / Annual Report 2022 – Accelerating Improvement Towards Stronger Growth" | PT ACE Hardware Indonesia Tbk | Jakarta, 26 April 2023 | …/file/CAHI/Compro/e98b487f-42e6-47e1-9a3a-ec8ccb56ad41.pdf |
| AR23 | "Annual Report 2023 – Transformasi untuk Pertumbuhan Berkelanjutan / Transformation for Sustainable Growth" | PT Ace Hardware Indonesia Tbk | Jakarta, April 2024 | …/file/CAHI/Compro/df22359e-5482-4f06-bf45-5a9ae94909d7.pdf |
| AR24 | "Laporan Tahunan / Annual Report 2024 – Leap Higher, Reach Further" | PT Aspirasi Hidup Indonesia Tbk | Jakarta, 30 April 2025 | …/file/CAHI/Compro/8b906fcb-3f06-47be-aff7-136a99b4420b.pdf |
| AR25 | "Laporan Tahunan 2025 Annual Report – Transforming for Growth, Thriving with Relevance" | PT Aspirasi Hidup Indonesia Tbk | Jakarta, April 2026 | …/file/CAHI/Compro/1778061457224_17df253e-05c8-4cb9-8876-aec2a98cdf47.pdf |

**Laporan keuangan tahunan (audited)**

Judul di sampul untuk semuanya: "Laporan Keuangan Konsolidasian / Consolidated Financial Statements untuk Tahun-tahun yang Berakhir pada Tanggal 31 Desember [t] dan [t−1]". FS20, FS22, dan FS24 menambahkan "serta Laporan Posisi Keuangan Konsolidasian pada Tanggal 1 Januari [t−1]".

Auditor: KAP Amir Abadi Jusuf, Aryanto, Mawar & Rekan (RSM). Bulan diambil dari kode romawi pada nomor laporan auditor, yang dibaca dari gambar.

| Kode | Penerbit di dokumen | Nomor dan bulan laporan auditor | URL |
|---|---|---|---|
| FS19 | PT Ace Hardware Indonesia Tbk dan Entitas Anak | 00412/…/IV/2020, April 2020 | …/file/CAHI/Compro/7351aaa6-8c98-4111-9eac-3ed966dde33d.pdf |
| FS20 | idem | 00548/…/V/2021; surat direksi "5 Mei 2021" | …/file/CAHI/Compro/c28b4369-1ca1-43e7-a6f2-289c6d9c333f.pdf |
| FS21 | idem | 00171/…/III/2022, Maret 2022 | …/file/CAHI/Compro/37e32ece-37fc-47b9-97bb-8a9beb47d738.pdf |
| FS22 | idem | 00256/…/III/2023, Maret 2023 | …/file/CAHI/Compro/8d92b970-907b-4191-a657-025f581799db.pdf |
| FS23 | idem | 00277/…/III/2024, Maret 2024 | …/file/CAHI/Compro/eb43cc98-ce5b-495e-957b-dc9760f1a936.pdf |
| FS24 | PT Aspirasi Hidup Indonesia Tbk (Dahulu PT Ace Hardware Indonesia Tbk) dan Entitas Anak | 00393/…/III/2025, Maret 2025 | …/file/CAHI/Compro/05e84bd3-422d-4684-835a-381496670263.pdf |
| FS25 | PT Aspirasi Hidup Indonesia Tbk dan Entitas Anak | 00366/…/III/2026, Maret 2026 | …/file/CAHI/Compro/1775032089203_32629b04-3c81-497a-8ad4-690aac3cd75e.pdf |

**Laporan keuangan interim (tidak diaudit)**

Judul di sampul: "Laporan Keuangan Konsolidasian Interim untuk Periode Tiga/Enam/Sembilan Bulan yang Berakhir pada Tanggal … (Tidak Diaudit)".

| Kode | Penerbit di dokumen | URL |
|---|---|---|
| FS24Q1 | PT Ace Hardware Indonesia Tbk | …/CAHI/Compro/f4c73105-5798-4f01-8989-3d68e8b49d1b.pdf |
| FS24Q2 | PT Aspirasi Hidup Indonesia Tbk | …/CAHI/Compro/9c3eeeef-dfd6-4dd9-a4aa-879a36c73cb5.pdf |
| FS24Q3 | PT Aspirasi Hidup Indonesia Tbk | …/file/CAHI/Compro/a39f4be7-6b43-4e7e-9130-90f7354c0e54.pdf |
| FS25Q1 | PT Aspirasi Hidup Indonesia Tbk | …/CAHI/Compro/f312b2ed-1525-474c-9615-39c40d013836.pdf |
| FS25Q2 | PT Aspirasi Hidup Indonesia Tbk | …/CAHI/Compro/7277576b-b6a7-4261-97a1-611334ff6be5.pdf |
| FS25Q3 | PT Aspirasi Hidup Indonesia Tbk | …/file/CAHI/Compro/8011892a-277e-4f34-9b4e-52ea424a3604.pdf |
| FS26Q1 | PT Aspirasi Hidup Indonesia Tbk | …/file/CAHI/Compro/1777550238889_44f9b924-b5ea-4814-8739-9675b2b0d373.pdf |
| FS26Q2 | PT Aspirasi Hidup Indonesia Tbk | …/file/CAHI/Compro/1785484361359_870c408a-d092-47e2-a3cc-2f200cbd6025.pdf |
| FS26Q3 | PT Aspirasi Hidup Indonesia Tbk | …/file/CAHI/Compro/1793345505262_88913bde-5b0f-4f01-9aa0-3d0e8a8c7679.pdf |

**Presentasi investor**

| Kode | Judul di sampul | Penerbit di dokumen | URL |
|---|---|---|---|
| P24Q1 | "ACES 1Q2024 Corporate Presentation" | logo ACE "The helpful place."; slide p4 "PT Ace Hardware Indonesia Tbk" | …/file/CAHI/Compro/2657ddf6-5743-4f1b-be2e-e174a3420481.pdf |
| P24Q2 | "ACES 1H2024 Corporate Presentation" | logo "ahi PT Aspirasi Hidup Indonesia Tbk" | …/file/CAHI/Compro/e9c61cd0-b480-4bdd-aa2d-7047b3bf0860.pdf |
| P24Q3 | "ACES 9M2024 Corporate Presentation" | idem | …/file/CAHI/Compro/b1d72148-0e21-4c3e-846a-eb56ceb1f0cc.pdf |
| P24Q4 | "Company Update FY2024 (Au) ACES.IJ – Annual Public Expose 2025" | "© 2025 PT Aspirasi Hidup Indonesia, Tbk." | …/file/CAHI/Compro/d37f3ae0-6bf4-41e7-aa80-05d06a58a433.pdf |
| P25Q1 | "Company Update 1Q25 ACES.IJ" | PT Aspirasi Hidup Indonesia Tbk | …/file/CAHI/Compro/abd29045-6a36-48a9-81ce-e41e5a2c2507.pdf |
| P25Q2 | "Company Update 1H25 ACES.IJ" | PT Aspirasi Hidup Indonesia Tbk | …/file/CAHI/Compro/6b921bd6-fafd-4745-9f2e-a58473db5f76.pdf |
| P25Q3 | "Company Update 9M25 ACES.IJ" | PT Aspirasi Hidup Indonesia Tbk | …/file/CAHI/Compro/b79f5e9e-80a5-450f-a907-a15693b0b812.pdf |
| P25Q4 | "Company Update FY2025 (Au) ACES.IJ – Annual Public Expose 2026" | PT Aspirasi Hidup Indonesia Tbk | …/file/CAHI/Compro/1775032144297_3da60195-a3c3-40f4-ae7c-a06ebc86a42a.pdf |
| P26Q1 | "Company Update 1Q26 ACES.IJ" | PT Aspirasi Hidup Indonesia Tbk | …/file/CAHI/Compro/1778206997123_facfc856-136a-4c8b-b801-c5da9e4ee482.pdf |
| P26Q2 | "Company Update 1H26 ACES.IJ" | PT Aspirasi Hidup Indonesia Tbk | …/file/CAHI/Compro/1793005138328_7e88c3f2-3f28-4277-904a-82076767bb48.pdf |
| P26Q3 | "Company Update 9M26 ACES.IJ" | PT Aspirasi Hidup Indonesia Tbk | …/file/CAHI/Compro/1793936058093_e647d0a8-b1ba-4a52-9d91-64540f22e0d5.pdf |

**File kerja tambahan** (dibuat dengan `pdftotext -layout` dan tetap kosong): `txt/AR2019_layout.txt`, `txt/PRES2024Q1_layout.txt`, `txt/PRES2024Q2_layout.txt`, `txt/PRES2024Q3_layout.txt`.
