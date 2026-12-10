# Laporan Deteksi AI: Term Paper AZKO

Alat: lynote-ai/ai-text-detector (aidetect.core.analyze_text), dijalankan lokal tanpa koneksi internet.
Ambang alat: skor 0–44 = low_ai_likelihood, 45–69 = mixed_or_uncertain, 70–100 = high_ai_likelihood. Teks di bawah 80 kata tidak dinilai (insufficient_text).

Keterbatasan: alat ini memakai heuristik sederhana (variasi panjang kalimat, rasio kata unik, kompresi, serta daftar frasa dan kata transisi berbahasa Inggris). Untuk teks bahasa Indonesia, sinyal frasa dan transisi praktis selalu nol. Hasilnya bukan prediksi skor Turnitin, GPTZero, atau detektor lain.

| Subbab | Paragraf | Kata per paragraf | Skor per paragraf | Skor subbab | Status subbab |
|---|---|---|---|---|---|
| Ringkasan Eksekutif | 4 | 68, 115, 59, 69 | –, 12, –, – | 16 | low_ai_likelihood |
| 1.1 Profil Perusahaan | 2 | 59, 50 | –, – | 13 | low_ai_likelihood |
| 1.2 Kondisi Industri Ritel Perlengkapan Rumah | 3 | 25, 31, 70 | –, –, – | 12 | low_ai_likelihood |
| 1.3 Lisensi Ace Hardware dan Pergantian Merek | 3 | 59, 62, 70 | –, –, – | 11 | low_ai_likelihood |
| 1.4 Kinerja Keuangan Perusahaan | 3 | 13, 67, 62 | –, –, – | 9 | low_ai_likelihood |
| 2.1 Strategic Problem | 2 | 38, 66 | –, – | 10 | low_ai_likelihood |
| 2.2 Analisis PESTEL | 3 | 38, 97, 90 | –, 14, 9 | 14 | low_ai_likelihood |
| 2.3 Analisis Five Forces | 5 | 56, 83, 105, 110, 72 | –, 11, 6, 7, – | 21 | low_ai_likelihood |
| 2.4 Analisis Industry Life Cycle | 4 | 93, 98, 39, 92 | 7, 15, –, 7 | 14 | low_ai_likelihood |
| 2.5 Analisis VRIO | 5 | 59, 51, 83, 76, 135 | –, –, 11, –, 11 | 21 | low_ai_likelihood |
| 2.6 Analisis Strategy Diamond | 5 | 136, 86, 21, 73, 103 | 10, 7, –, –, 14 | 26 | low_ai_likelihood |
| 2.7 Analisis SWOT | 2 | 122, 70 | 3, – | 8 | low_ai_likelihood |
| 3.1 Evaluasi Alternatif Strategi | 5 | 33, 90, 80, 100, 92 | –, 9, 15, 15, 10 | 25 | low_ai_likelihood |
| 3.2 Generic Strategy: Best-Cost Provider | 2 | 149, 48 | 16, – | 17 | low_ai_likelihood |
| 3.3 Strategy Diamond 2027–2029 | 2 | 28, 127 | –, 6 | 3 | low_ai_likelihood |
| 4.1 Pelaksanaan Keputusan 2024–2026 | 2 | 60, 84 | –, 8 | 12 | low_ai_likelihood |
| 4.2 Rencana Implementasi 2027–2029 | 4 | 22, 106, 102, 74 | –, 10, 9, – | 14 | low_ai_likelihood |
| 5.1 Impact Report bagi Perusahaan | 2 | 42, 107 | –, 8 | 10 | low_ai_likelihood |
| 5.2 Impact Report bagi Pemangku Kepentingan dan Masyarakat | 1 | 161 | 12 | 12 | low_ai_likelihood |
| 5.3 Winning Strategy Test dan Evaluasi Kritis | 3 | 70, 102, 106 | –, 9, 8 | 13 | low_ai_likelihood |
| 5.4 Trade-off, Risiko dan Horizon Waktu | 2 | 113, 76 | 7, – | 10 | low_ai_likelihood |

Seluruh isi (4943 kata): skor 38, low_ai_likelihood. Pembanding: contoh teks AI bawaan repo mendapat skor 50.

Kesimpulan: skor paragraf tertinggi 16 dan skor subbab tertinggi 26, keduanya di bawah ambang 45, sehingga tidak ada bagian yang ditandai stabilo. Tanda "–" berarti paragraf di bawah 80 kata dan tidak dinilai oleh alat. Hasil ini tidak menjamin skor di Turnitin, GPTZero atau detektor lain.
