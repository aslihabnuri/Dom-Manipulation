# Laporan Deteksi AI: Term Paper AZKO

Alat: lynote-ai/ai-text-detector (aidetect.core.analyze_text), dijalankan lokal tanpa koneksi internet.
Ambang alat: skor 0–44 = low_ai_likelihood, 45–69 = mixed_or_uncertain, 70–100 = high_ai_likelihood. Teks di bawah 80 kata tidak dinilai (insufficient_text).

Keterbatasan: alat ini memakai heuristik sederhana (variasi panjang kalimat, rasio kata unik, kompresi, serta daftar frasa dan kata transisi berbahasa Inggris). Untuk teks bahasa Indonesia, sinyal frasa dan transisi praktis selalu nol. Hasilnya bukan prediksi skor Turnitin, GPTZero, atau detektor lain.

| Subbab | Paragraf | Kata per paragraf | Skor per paragraf | Skor subbab | Status subbab |
|---|---|---|---|---|---|
| Ringkasan Eksekutif | 3 | 48, 65, 76 | –, –, – | 10 | low_ai_likelihood |
| 1.1 Profil Perusahaan | 2 | 46, 50 | –, – | 15 | low_ai_likelihood |
| 1.2 Kondisi Industri Ritel Perlengkapan Rumah | 2 | 46, 76 | –, – | 11 | low_ai_likelihood |
| 1.3 Keputusan Mengakhiri Lisensi Ace Hardware | 3 | 46, 50, 54 | –, –, – | 8 | low_ai_likelihood |
| 1.4 Kinerja Sebelum dan Sesudah Keputusan | 3 | 9, 76, 72 | –, –, – | 17 | low_ai_likelihood |
| 2.1 Strategic Problem | 2 | 78, 46 | –, – | 13 | low_ai_likelihood |
| 2.2 Perubahan Industri Sebelum dan Sesudah Keputusan | 5 | 57, 57, 16, 65, 37 | –, –, –, –, – | 10 | low_ai_likelihood |
| 2.3 Posisi Industri dalam Siklus Hidupnya | 2 | 69, 68 | –, – | 13 | low_ai_likelihood |
| 2.4 Sumber Daya, Kapabilitas dan Transferabilitas Keunggulan | 3 | 45, 51, 49 | –, –, – | 13 | low_ai_likelihood |
| 2.5 Alasan Keputusan Diambil | 5 | 73, 52, 69, 84, 93 | –, –, –, 11, 9 | 17 | low_ai_likelihood |
| 3.1 Opsi Strategis dan Trade-off | 2 | 38, 53 | –, – | 12 | low_ai_likelihood |
| 3.2 Posisi AZKO sebagai Best-Cost Provider | 2 | 69, 45 | –, – | 7 | low_ai_likelihood |
| 3.3 Strategi Menghadapi Kembalinya Ace | 2 | 62, 59 | –, – | 15 | low_ai_likelihood |
| 3.4 Strategy Diamond | 1 | 14 | – | 0 | insufficient_text |
| 4.1 Pelaksanaan Keputusan 2024–2026 | 4 | 15, 124, 55, 51 | –, 2, –, – | 3 | low_ai_likelihood |
| 4.2 Rencana Perbaikan 2027–2029 | 2 | 27, 23 | –, – | 0 | insufficient_text |
| 5.1 Impact Report bagi Perusahaan | 3 | 43, 59, 61 | –, –, – | 8 | low_ai_likelihood |
| 5.2 Impact Report bagi Pemangku Kepentingan dan Masyarakat | 2 | 65, 76 | –, – | 10 | low_ai_likelihood |
| 5.3 Evaluasi Kritis | 3 | 72, 65, 63 | –, –, – | 9 | low_ai_likelihood |
| 5.4 Risiko dan Horizon Waktu | 3 | 13, 61, 63 | –, –, – | 11 | low_ai_likelihood |

Seluruh isi (sekitar 3.000 kata): skor 36, low_ai_likelihood, keyakinan medium. Pembanding: contoh teks AI bawaan repo mendapat skor 50.

Kesimpulan: tidak ada paragraf atau subbab yang mencapai ambang 45, sehingga tidak ada bagian yang ditandai stabilo. Tanda "–" berarti paragraf di bawah 80 kata dan tidak dinilai oleh alat.
