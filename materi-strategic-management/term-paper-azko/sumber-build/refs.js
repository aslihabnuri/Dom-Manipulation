// Daftar pustaka. Berita: [kunci, penulis lembaga, tahun, tanggal, judul, url]. Akhiran a/b/c dihitung otomatis.
const WEB = [
  // keputusan dan eksekusi
  ['cnbc_pamit', 'CNBC Indonesia', 2024, '3 September', 'Hadir 29 tahun di Indonesia, ACE Hardware resmi angkat kaki dari RI', 'https://www.cnbcindonesia.com/market/20240903090336-17-568629/hadir-29-tahun-di-indonesia-ace-hardware-resmi-angkat-kaki-dari-ri'],
  ['kat_gantinama', 'Katadata', 2024, '3 September', 'Mengintip kinerja ACES yang ganti nama jadi Aspirasi Hidup Indonesia', 'https://katadata.co.id/finansial/bursa/66d69e91ead75/mengintip-kinerja-aces-yang-ganti-nama-jadi-aspiraindonesia'],
  ['fortune_rups24', 'Fortune Indonesia', 2024, '7 Juni', 'Direstui RUPST, ACE Hardware bakal tebar dividen Rp33,5 per saham', 'https://www.fortuneidn.com/market/direstui-rupst-ace-hardware-bakal-tebar-dividen-rp33-5-per-saham-00-4pj81-xrwm1x'],
  ['okezone_nasib', 'Okezone', 2024, '6 September', 'Bukan lagi Ace Hardware, begini nasib bisnis Aspirasi Hidup Indonesia', 'https://economy.okezone.com/read/2024/09/06/320/3059074/bukan-lagi-ace-hardware-begini-nasib-bisnis-aspirasi-hidup-indonesia?page=all'],
  ['mikirduit', 'Mikirduit', 2024, '11 September', 'Prospek ACES setelah bukan lagi Ace Hardware di 2025', 'https://www.mikirduit.com/prospek-aces-setelah-bukan-lagi-ace-hardware-di-2025/'],
  ['detik_azko', 'detikFinance', 2025, '2 Januari', 'Resmi diluncurkan, AZKO hadirkan solusi home life improvement', 'https://finance.detik.com/berita-ekonomi-bisnis/d-7714672/resmi-diluncurkan-azko-hadirkan-solusi-home-life-improvement'],
  ['detik_rombak', 'detikFinance', 2025, '9 Januari', 'ACE Hardware ganti nama jadi AZKO, 245 toko akan dirombak', 'https://finance.detik.com/berita-ekonomi-bisnis/d-7724830/ace-hardware-ganti-nama-jadi-azko-245-toko-akan-dirombak'],
  ['cnbc_arti', 'CNBC Indonesia', 2025, '14 Januari', 'AZKO nama baru ACE Hardware, ternyata ini artinya', 'https://www.cnbcindonesia.com/market/20250114084612-17-602947/azko-nama-baru-ace-hardware-ternyata-ini-artinya'],
  ['bareksa_jan25', 'Bareksa', 2025, '17 Januari', 'Tahun baru merek baru: Ace Hardware rebranding jadi AZKO, segini target harga saham ACES', 'https://www.bareksa.com/berita/saham/2025-01-17/tahun-baru-merek-baru-ace-hardware-rebranding-jadi-azko-segini-target-harga-saham-aces'],
  ['investing_q1', 'Investing.com', 2025, '30 Mei', 'PT Aspirasi Hidup Indonesia Q1 2025 slides: Sales up 7.2%, profit down 30.9% amid rebranding', 'https://ng.investing.com/news/company-news/pt-aspirasi-hidup-indonesia-q1-2025-slides-sales-up-72-profit-down-309-amid-rebranding-93CH-1945423'],
  ['emiten_q1', 'EmitenNews', 2025, '4 Mei', 'ACES ungkap pemicu laba bersih drop 30,8 persen di kuartal I-2025', 'https://www.emitennews.com/news/aces-ungkap-pemicu-laba-bersih-drop-308-persen-di-kuartal-i-2025'],
  ['technoz_cerai', 'Bloomberg Technoz', 2025, '26 Juni', 'Cerai dengan Ace Hardware, indikator kinerja AZKO (ACES) memburuk', 'https://www.bloombergtechnoz.com/detail-news/75309/cerai-dengan-ace-hardware-indikator-kinerja-azko-aces-memburuk'],
  ['kat_mapi_aug', 'Katadata', 2025, '15 Agustus', 'Grup MAP (MAPI) disebut bawa Ace Hardware kembali ke Indonesia usai dilepas ACES', 'https://katadata.co.id/amp/finansial/bursa/689ee4a0d3c52/grup-map-mapi-disebut-bawa-ace-hardware-kembali-ke-indonesia-usai-dilepas-aces/'],
  ['kat_mapi_sep', 'Katadata', 2025, '2 September', 'Menilik kembalinya Ace Hardware lewat Mitra Adiperkasa (MAPI) dan prospek ACES', 'https://katadata.co.id/finansial/bursa/68b6900ea843b/menilik-kembalinya-ace-hardware-lewat-mitra-adiperkasa-mapi-dan-prospek-aces'],
  ['idx_tanggap', 'IDX Channel', 2025, '31 Oktober', 'Dikabarkan akan boyong kembali Ace Hardware, begini tanggapan Aspirasi Hidup Indonesia (ACES)', 'https://www.idxchannel.com/market-news/dikabarkan-akan-boyong-kembali-ace-hardware-begini-tanggapan-aspirasi-hidup-indonesia-aces/all'],
  ['swa_9m25', 'SWA', 2025, '3 November', 'Laba Azko (ACES) turun ke Rp481,09 miliar, penjualan naik tipis jadi Rp6,33 triliun per 30 September 2025', 'https://swa.co.id/read/465657/laba-azko-aces-turun-ke-rp48109-miliar-penjualan-naik-tipis-jadi-rp633-triliun-per-30-september-2025'],
  ['fortune_neka', 'Fortune Indonesia', 2026, '30 Januari', 'Garap pasar pinggir kota, ACES tambah merek baru NEKA', 'https://www.fortuneidn.com/business/garap-pasar-pinggir-kota-aces-tambah-merek-baru-neka-00-4pj81-fk998m'],
  ['jawapos_neka', 'JawaPos', 2026, '25 Februari', 'Di tengah persaingan ritel yang sengit, ACES andalkan sinergi AZKO dan NEKA', 'https://www.jawapos.com/ekonomi/2602250254/di-tengah-persaingan-ritel-yang-sengit-aces-andalkan-sinergi-azko-dan-neka'],
  ['idx_fy25', 'IDX Channel', 2026, '1 April', 'Laba bersih ACES turun 25 persen pada 2025, penjualan naik tipis jadi Rp8,64 triliun', 'https://www.idxchannel.com/market-news/laba-bersih-aces-turun-25-persen-pada-2025-penjualan-naik-tipis-jadi-rp864-triliun'],
  ['bareksa_fy25', 'Bareksa', 2026, '2 April', 'Laba ACES di 2025 turun tajam, ekspansi jadi beban di tengah daya beli lesu', 'https://www.bareksa.com/berita/saham/2026-04-02/laba-aces-di-2025-turun-tajam-ekspansi-jadi-beban-di-tengah-daya-beli-lesu'],
  ['pintarsaham', 'Pintarsaham', 2026, '8 April', 'Laba bersih terkoreksi, simak ulasan kinerja keuangan ACES tahun buku 2025', 'https://pintarsaham.id/?p=77669'],
  ['industry_mei26', 'Industry.co.id', 2026, '12 Mei', 'ACES pertahankan guidance 2026, ekspansi gerai dipacu di sisa tahun', 'https://www.industry.co.id/read/149888/aces-pertahankan-guidance-2026-ekspansi-gerai-dipacu-di-sisa-tahun'],
  ['cnbc_mei26', 'CNBC Indonesia', 2026, '29 Mei', 'Fundamental bisnis kuat, strategi AZKO hadapi perubahan selera pasar', 'https://cnbcindonesia.com/market/20260529151135-17-738799/fundamental-bisnis-kuat-strategi-azko-hadapi-perubahan-selera-pasar'],
  ['kat_div26', 'Katadata', 2026, '10 Juni', 'ACES bakal bagikan dividen payout tertinggi 82%, tebar Rp 32,01 per saham', 'https://katadata.co.id/finansial/bursa/6a295d0847732/aces-bakal-bagikan-dividen-payout-tertinggi-82-tebar-rp-32-01-per-saham'],
  ['detik_rups26', 'detikFinance', 2026, '11 Juni', 'AHI gelar RUPST, setujui dividen Rp 548 miliar dan perkuat ekspansi', 'https://finance.detik.com/bursa-dan-valas/d-8527943/ahi-gelar-rupst-setujui-dividen-rp-548-miliar-dan-perkuat-ekspansi'],
  ['kat_ace26', 'Katadata', 2026, '3 Agustus', 'Ace Hardware hadir lagi di Indonesia, MAPI bidik hingga 7 gerai baru', 'https://katadata.co.id/finansial/bursa/6a705d0f7c793/ace-hardware-hadir-lagi-di-indonesia-mapi-bidik-hingga-7-gerai-baru'],
  ['stockbit', 'Stockbit', 2026, '26 Agustus', 'Ulasan kinerja ACES kuartal II 2026', 'https://stockbit.com/post/34415400'],
  ['emiten_sep26', 'EmitenNews', 2026, '10 September', 'Ace Hardware kini kompetitor, ACES pede target penjualan 6-8% di 2026', 'https://www.emitennews.com/news/ace-hardware-kini-kompetitor-aces-pede-target-penjualan-6-8-di-2026'],
  ['fortune_capex', 'Fortune Indonesia', 2026, '10 September', 'ACES serap capex Rp91 miliar hingga semester I untuk ekspansi gerai', 'https://www.fortuneidn.com/business/aces-serap-capex-rp19-m-hingga-semester-i-untuk-ekspansi-gerai-00-4pj81-p0d4ft'],
  ['kabar_okt26', 'KabarBursa', 2026, '20 Oktober', 'SSSG ACES tumbuh 2,4 persen, AZKO dan NEKA jadi mesin ekspansi baru', 'https://www.kabarbursa.com/market-hari-ini/sssg-aces-tumbuh-24-persen-azko-dan-neka-jadi-mesin-ekspansi-baru'],
  ['fortune_9m26', 'Fortune Indonesia', 2026, '2 November', 'ACES cetak laba Rp604,7 M di kuartal-III, ini 3 faktor pendorongnya', 'https://www.fortuneidn.com/business/aces-cetak-laba-rp604-7-m-di-kuartal-iii-ini-3-faktor-pendorongnya-00-3dhnm-cl24kz'],
  ['quartr_q3', 'Quartr', 2026, '9 November', 'PT Aspirasi Hidup Indonesia (ACES) Q3 2026 earnings summary', 'https://quartr.com/events/pt-aspirasi-hidup-indonesia-tbk-aces-q3-2026_FYrfiyZY'],
  // seri keuangan historis
  ['industry_2019', 'Industry.co.id', 2020, '22 April', 'Laba Ace Hardware tumbuh 6,8 persen', 'https://www.industry.co.id/read/64970/laba-ace-hardware-tumbuh-68-persen'],
  ['swa_2019', 'SWA', 2020, '5 Agustus', 'Ace Hardware bagikan dividen 30% laba tahun 2019', 'https://swa.co.id/swa/trends/ace-hardware-bagikan-dividen-30-laba-tahun-2019'],
  ['okezone_2020', 'Okezone', 2021, '7 Mei', 'Penjualan lesu, laba Ace Hardware turun 27,9% di 2020', 'https://economy.okezone.com/read/2021/05/07/278/2407044/penjualan-lesu-laba-ace-hardware-turun-27-9-di-2020?page=all'],
  ['okezone_2022', 'Okezone', 2023, '7 April', 'Laba Ace Hardware (ACES) Rp664 miliar, turun 3,85%', 'https://economy.okezone.com/read/2023/04/07/278/2794954/laba-ace-hardware-aces-rp664-miliar-turun-3-85?page=all'],
  ['fortune_2023', 'Fortune Indonesia', 2024, '2 April', 'Ini sebab Ace Hardware kantongi laba bersih Rp763,5 miliar', 'https://www.fortuneidn.com/market/ini-sebab-ace-hardware-kantongi-laba-bersih-rp763-5-miliar-00-my5jv-1n1nzx'],
  ['emiten_2024', 'EmitenNews', 2025, '4 April', 'Tumbuh 16 persen, ACES 2024 tabulasi laba Rp892 miliar', 'https://www.emitennews.com/news/tumbuh-16-persen-aces-2024-tabulasi-laba-rp892-miliar'],
  // industri, pesaing, makro
  ['fortune_mdiy', 'Fortune Indonesia', 2026, '13 Maret', 'MR DIY bukukan laba Rp1,1 triliun pada 2025, pendapatan naik 16,7%', 'https://www.fortuneidn.com/market/mr-diy-bukukan-laba-rp1-1-triliun-pada-2025-pendapatan-naik-16-7-00-4vfn9-d30kpn'],
  ['bareksa_mdiy', 'Bareksa', 2026, '7 April', 'Mr DIY (MDIY) ekspansi besar-besaran, masih menarik di harga sekarang?', 'https://www.bareksa.com/berita/saham/2026-04-07/mr-diy-mdiy-ekspansi-besar-besaran-masih-menarik-di-harga-sekarang'],
  ['pasardana', 'Pasardana', 2026, '30 Oktober', 'Pendapatan MR.D.I.Y. melonjak 24,5% jadi Rp7,2 triliun, laba bersih tembus Rp894 miliar', 'https://pasardana.id/news/2026/10/30/pendapatan-mr-d-i-y-melonjak-24-5-jadi-rp7-2-triliun-laba-bersih-tembus-rp894-miliar'],
  ['infobank_2024', 'Infobanknews', 2025, '5 Februari', 'Daya beli loyo, konsumsi rumah tangga di bawah pertumbuhan ekonomi 2024', 'https://infobanknews.com/daya-beli-loyo-konsumsi-rumah-tangga-di-bawah-pertumbuhan-ekonomi-2024/'],
  ['suara_2025', 'Suara.com', 2026, '5 Februari', 'Konsumsi rumah tangga jadi penyelamat ekonomi RI sepanjang 2025', 'https://www.suara.com/bisnis/2026/02/05/123636/konsumsi-rumah-tangga-jadi-penyelamat-ekonomi-ri-sepanjang-2025'],
  ['goodstats', 'GoodStats', 2026, '1 Maret', 'Jumlah penduduk kelas menengah Indonesia turun pada 2025', 'https://goodstats.id/article/jumlah-penduduk-kelas-menengah-indanesia-turun-pada-2025-iZPou'],
  ['jawapos_rupiah', 'JawaPos', 2026, '1 Januari', 'Kaleidoskop 2025: Menengok perjalanan rupiah, naik-turun hingga sempat loyo di 17.071 per dolar AS', 'https://www.jawapos.com/finance/2601010146/kaleidoskop-2025-menengok-perjalanan-rupiah-naik-turun-hingga-sempat-loyo-di-17071-per-dolar-as'],
  ['cnbc_rupiah', 'CNBC Indonesia', 2026, '30 November', 'Nilai tukar rupiah hari ini ditutup ke Rp18.385 per dolar AS', 'https://cnbcindonesia.com/market/20261130150510-17-789764/rupiah-ditutup-ke-rp18385-per-dolar-as-sore-ini'],
  ['kat_ump', 'Katadata', 2024, '4 Desember', 'Permenaker terbit, upah minimum 2025 seluruh daerah di Indonesia naik 6,5%', 'https://katadata.co.id/amp/berita/industri/675027c55ca36/permenaker-terbit-upah-minimum-2025-seluruh-daerah-di-indonesia-naik-6-5'],
  ['cnbc_ppn', 'CNBC Indonesia', 2025, '1 Januari', 'Sri Mulyani terbitkan aturan resmi PPN 12%, begini isi lengkapnya!', 'https://www.cnbcindonesia.com/news/20250101184054-4-600083/sri-mulyani-terbitkan-aturan-resmi-ppn-12-begini-isi-lengkapnya'],
  ['it_rumah', 'Investortrust', 2026, '7 November', 'Penjualan rumah primer anjlok 8,43%, semua segmen terkoreksi', 'https://investortrust.id/business/121851/penjualan-rumah-primer-anjlok-8-43-semua-segmen-terkoreksi'],
  ['kat_rojali', 'Katadata', 2025, '23 Juli', 'Fenomena rojali marak, pendapatan mal merosot meski kunjungan naik', 'https://katadata.co.id/amp/finansial/makro/6880d1abe753c/fenomena-rojali-marak-pendapatan-mal-merosot-meski-kunjungan-naik'],
  // kasus pembanding
  ['detik_tj09', 'detikFinance', 2009, '1 Oktober', '13 gerai McD berubah jadi ToniJack\'s', 'https://finance.detik.com/berita-ekonomi-bisnis/d-1212527/13-gerai-mcd-berubah-jadi-tonijacks'],
  ['detik_tj11', 'detikFinance', 2011, '8 Juni', '599 karyawan ToniJack\'s tuntut Bambang Rachmadi', 'https://finance.detik.com/berita-ekonomi-bisnis/d-1655846/599-karyawan-tonijacks-tuntut-bambang-rachmadi'],
];
// Entri dengan format tetap: [kunci, penulis untuk sitasi, tahun, entri APA lengkap tanpa akhiran tahun -> pakai {Y}]
const FIXED = [
  ['ahi_neka', 'PT Aspirasi Hidup Indonesia Tbk', 2026, 'PT Aspirasi Hidup Indonesia Tbk. ({Y}, 30 Januari). *PT Aspirasi Hidup Indonesia Tbk (AHI) (ACES) hadirkan NEKA, perluas portofolio bisnis ritel kebutuhan rumah tangga* [Siaran pers]. https://www.kawanlamagroup.com/storage/1606/Siaran-Pers---PT-Aspirasi-Hidup-Indonesia-Tbk-%28AHI%29-%28ACES%29-Hadirkan-NEKA%2C--Perluas-Portofolio-Bisnis-Ritel-Kebutuhan-Rumah-Tangga.pdf'],
  ['mdiy_pubex', 'PT Daya Intiguna Yasa Tbk', 2025, 'PT Daya Intiguna Yasa Tbk. ({Y}, 25 Maret). *Paparan tahunan 2025: Paparan kinerja perseroan tahun buku 2024* [Paparan publik]. https://corporate-id.mrdiy.com/documents/ID_MDIY%20Annual%20Pubex_25032025.pdf'],
  ['brids_feb25', 'BRI Danareksa Sekuritas', 2025, 'BRI Danareksa Sekuritas. ({Y}, 21 Februari). *Aspirasi Hidup Indonesia (ACES IJ): Solid Jan25 sales driven by new stores, but soft SSSG at 3.4%* [Laporan riset]. https://link.brights.id/brids/storage/37725/20250221-ACES.pdf'],
  ['brids_aug25', 'BRI Danareksa Sekuritas', 2025, 'BRI Danareksa Sekuritas. ({Y}, 28 Agustus). *Aspirasi Hidup Indonesia (ACES IJ): Macro and competitive headwinds persist* [Laporan riset]. https://link.brights.id/brids/storage/40919/20250828-ACES.pdf'],
  ['brids_nov25', 'BRI Danareksa Sekuritas', 2025, 'BRI Danareksa Sekuritas. ({Y}, 17 November). *Aspirasi Hidup Indonesia (ACES IJ): Setting a low base for FY26F upside; upgrade rating to buy* [Laporan riset]. https://link.brights.id/brids/storage/42503/20251117-ACES.pdf'],
  ['brids_jan26', 'BRI Danareksa Sekuritas', 2026, 'BRI Danareksa Sekuritas. ({Y}, 30 Januari). *Aspirasi Hidup Indonesia (ACES IJ): NEKA\'s store visit takeaways: Promising value proposition, though still in early execution stage* [Laporan riset]. https://link.brights.id/brids/storage/43562/20260130-ACES.pdf'],
  ['brids_jun26', 'BRI Danareksa Sekuritas', 2026, 'BRI Danareksa Sekuritas. ({Y}, 24 Juni). *Aspirasi Hidup Indonesia (ACES IJ): 5M26 SSSG & meeting takeaways* [Laporan riset]. https://link.brights.id/brids/storage/45710/20260624-ACES.pdf'],
  ['bi_spe', 'Bank Indonesia', 2026, 'Bank Indonesia. ({Y}, 10 November). *Survei penjualan eceran September 2026: Penjualan eceran Oktober 2026 diprakirakan meningkat*. https://www.bi.go.id/id/publikasi/laporan/Documents/SPE-September-2026.pdf'],
  ['bi_shpr', 'Bank Indonesia', 2026, 'Bank Indonesia. ({Y}, 6 November). *Survei harga properti residensial triwulan III 2026: Harga properti residensial tumbuh terbatas* [Siaran pers]. https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2824426.aspx'],
  ['ken', 'Ken Research', 2026, 'Ken Research. ({Y}, Agustus). *Indonesia home improvement market size, share & forecast, by product category, project type & distribution channel, 2025-2032*. https://www.kenresearch.com/industry-reports/indonesia-home-improvement-market'],
  ['euromonitor', 'Euromonitor International', 2026, 'Euromonitor International. ({Y}, Agustus). *Home and garden in Indonesia*. https://www.euromonitor.com/home-and-garden-in-indonesia/report'],
  ['kenanga', 'Kenanga Research', 2026, 'Kenanga Research. ({Y}, 25 Februari). *MR D.I.Y. Group (M): Engine running, not accelerating* [Laporan riset]. https://www.kenanga.com.my/wp-content/uploads/2026/02/MRDIY-260225-4Q25-RN-Kenanga.pdf'],
  ['stockanalysis', 'StockAnalysis', 2026, 'StockAnalysis. ({Y}). *PT Aspirasi Hidup Indonesia Tbk (IDX: ACES): Financials, market cap, and employees*. Diakses 8 Desember 2026, dari https://stockanalysis.com/quote/idx/ACES/'],
];
const LIT = {
  rizkiana: { c: 'Rizkiana, 2025', e: 'Rizkiana, S. (2025). *Analisis brand equity pada rebranding Ace Hardware menjadi AZKO* [Skripsi sarjana, IPB University]. IPB University Scientific Repository. https://repository.ipb.ac.id/handle/123456789/171297' },
  haeril: { c: 'Haeril & Sajili, 2026', e: 'Haeril, S., & Sajili, M. (2026). The effect of rebranding on brand equity and consumer preferences at ACE Hardware Indonesia. *Journal of Applied Business Administration, 10*(1), 152–159. https://jurnal.polibatam.ac.id/index.php/JABA/article/view/12022' },
  muzellec: { c: 'Muzellec & Lambkin, 2006', e: 'Muzellec, L., & Lambkin, M. (2006). Corporate rebranding: Destroying, transferring or creating brand equity? *European Journal of Marketing, 40*(7/8), 803–824. https://doi.org/10.1108/03090560610670007' },
  merrilees: { c: 'Merrilees & Miller, 2008', e: 'Merrilees, B., & Miller, D. (2008). Principles of corporate rebranding. *European Journal of Marketing, 42*(5/6), 537–552. https://doi.org/10.1108/03090560810862499' },
  miller: { c: 'Miller et al., 2014', e: 'Miller, D., Merrilees, B., & Yakimova, R. (2014). Corporate rebranding: An integrative review of major enablers and barriers to the rebranding process. *International Journal of Management Reviews, 16*(3), 265–289. https://doi.org/10.1111/ijmr.12020' },
  horsky: { c: 'Horsky & Swyngedouw, 1987', e: 'Horsky, D., & Swyngedouw, P. (1987). Does it pay to change your company\'s name? A stock market perspective. *Marketing Science, 6*(4), 320–335. https://doi.org/10.1287/mksc.6.4.320' },
  zhao: { c: 'Zhao et al., 2018', e: 'Zhao, Y., Calantone, R. J., & Voorhees, C. M. (2018). Identity change vs. strategy change: The effects of rebranding announcements on stock returns. *Journal of the Academy of Marketing Science, 46*(5), 795–812. https://doi.org/10.1007/s11747-018-0579-4' },
  hanson: { c: 'Hanson et al., 2009', e: 'Hanson, B., Mattila, A. S., O\'Neill, J. W., & Kim, Y. (2009). Hotel rebranding and rescaling: Effects on financial performance. *Cornell Hospitality Quarterly, 50*(3), 360–370. https://doi.org/10.1177/1938965509332762' },
  keller: { c: 'Keller, 1993', e: 'Keller, K. L. (1993). Conceptualizing, measuring, and managing customer-based brand equity. *Journal of Marketing, 57*(1), 1–22. https://doi.org/10.1177/002224299305700101' },
  roy: { c: 'Roy & Sarkar, 2015', e: 'Roy, S., & Sarkar, S. (2015). To brand or to rebrand: Investigating the effects of rebranding on brand equity and consumer attitudes. *Journal of Brand Management, 22*(4), 340–360. https://doi.org/10.1057/bm.2015.21' },
  pauwels: { c: 'Pauwels-Delassus & Mogos Descotes, 2013', e: 'Pauwels-Delassus, V., & Mogos Descotes, R. (2013). Brand name change: Can trust and loyalty be transferred? *Journal of Brand Management, 20*(8), 656–669. https://doi.org/10.1057/bm.2013.7' },
  collange: { c: 'Collange, 2015', e: 'Collange, V. (2015). Consumer reaction to service rebranding. *Journal of Retailing and Consumer Services, 22*, 178–186. https://doi.org/10.1016/j.jretconser.2014.07.003' },
  frazer: { c: 'Frazer et al., 2007', e: 'Frazer, L., Merrilees, B., & Wright, O. (2007). Power and control in the franchise network: An investigation of ex-franchisees and brand piracy. *Journal of Marketing Management, 23*(9–10), 1037–1054. https://doi.org/10.1362/026725707X250458' },
  steenkamp: { c: 'Steenkamp et al., 2003', e: 'Steenkamp, J.-B. E. M., Batra, R., & Alden, D. L. (2003). How perceived brand globalness creates brand value. *Journal of International Business Studies, 34*(1), 53–65. https://doi.org/10.1057/palgrave.jibs.8400002' },
  ailawadi: { c: 'Ailawadi & Harlam, 2004', e: 'Ailawadi, K. L., & Harlam, B. (2004). An empirical analysis of the determinants of retail margins: The role of store-brand share. *Journal of Marketing, 68*(1), 147–165. https://doi.org/10.1509/jmkg.68.1.147.24027' },
  barney: { c: 'Barney, 1991', e: 'Barney, J. (1991). Firm resources and sustained competitive advantage. *Journal of Management, 17*(1), 99–120. https://doi.org/10.1177/014920639101700108' },
  joseph: { c: 'Joseph et al., 2021', e: 'Joseph, A., Gupta, S., Wang, Y., & Schoefer, K. (2021). Corporate rebranding: An internal perspective. *Journal of Business Research, 130*, 709–723. https://doi.org/10.1016/j.jbusres.2020.04.020' },
  kaplan: { c: 'Kaplan & Norton, 1996', e: 'Kaplan, R. S., & Norton, D. P. (1996). Linking the balanced scorecard to strategy. *California Management Review, 39*(1), 53–79. https://doi.org/10.2307/41165876' },
  thompson: { c: 'Thompson et al., 2024', e: 'Thompson, A. A., Peteraf, M. A., Gamble, J. E., & Strickland, A. J., III. (2024). *Crafting & executing strategy: The quest for competitive advantage: Concepts and cases* (24th ed.). McGraw Hill.' },
  porter: { c: 'Porter, 1980', e: 'Porter, M. E. (1980). *Competitive strategy: Techniques for analyzing industries and competitors*. Free Press.' },
  bain: { c: 'Bain, 1956', e: 'Bain, J. S. (1956). *Barriers to new competition: Their character and consequences in manufacturing industries*. Harvard University Press. https://doi.org/10.4159/harvard.9780674188037' },
  mcchesney: { c: 'McChesney et al., 2012', e: 'McChesney, C., Covey, S., & Huling, J. (2012). *The 4 disciplines of execution: Achieving your wildly important goals*. Free Press.' },
};
// susun akhiran a/b/c per penulis dan tahun, diurutkan menurut judul (aturan APA)
const MONTH = { Januari: 1, Februari: 2, Maret: 3, April: 4, Mei: 5, Juni: 6, Juli: 7, Agustus: 8, September: 9, Oktober: 10, November: 11, Desember: 12 };
const items = [];
WEB.forEach(([k, a, y, d, t, u]) => items.push({ k, a, y, title: t, mk: `${a}. ({Y}, ${d}). *${t}*. ${u}` }));
FIXED.forEach(([k, a, y, e]) => items.push({ k, a, y, title: (e.match(/\*(.+?)\*/) || [, ''])[1], mk: e }));
const groups = {};
items.forEach(it => { (groups[it.a + '|' + it.y] = groups[it.a + '|' + it.y] || []).push(it); });
const REFS = Object.assign({}, LIT);
Object.values(groups).forEach(g => {
  g.sort((x, y) => x.title.replace(/[^A-Za-z0-9 ]/g, '').localeCompare(y.title.replace(/[^A-Za-z0-9 ]/g, ''), 'id', { sensitivity: 'base' }));
  g.forEach((it, i) => {
    const suf = g.length > 1 ? String.fromCharCode(97 + i) : '';
    REFS[it.k] = { c: `${it.a}, ${it.y}${suf}`, e: it.mk.replace('{Y}', `${it.y}${suf}`) };
  });
});
module.exports = REFS;
