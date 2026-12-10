# Laporan Deteksi AI: Term Paper AZKO

Alat: lynote-ai/ai-text-detector (aidetect.core.analyze_text), dijalankan lokal tanpa koneksi internet.
Ambang alat: skor 0–44 = low_ai_likelihood, 45–69 = mixed_or_uncertain, 70–100 = high_ai_likelihood. Teks di bawah 80 kata tidak dinilai (insufficient_text).

Keterbatasan: alat ini memakai heuristik sederhana (variasi panjang kalimat, rasio kata unik, kompresi, serta daftar frasa dan kata transisi berbahasa Inggris). Untuk teks bahasa Indonesia, sinyal frasa dan transisi praktis selalu nol. Hasilnya bukan prediksi skor Turnitin, GPTZero, atau detektor lain.

| Subbab | Paragraf | Kata per paragraf | Skor per paragraf | Skor subbab | Status subbab |
|---|---|---|---|---|---|
| Ringkasan Eksekutif | 4 | 68, 115, 55, 69 | –, 12, –, – | 16 | low_ai_likelihood |
| 1.1 Profil Perusahaan | 2 | 59, 66 | –, – | 19 | low_ai_likelihood |
| 1.2 Kondisi Industri Ritel Perlengkapan Rumah | 2 | 45, 79 | –, – | 10 | low_ai_likelihood |
| 1.3 Keputusan Mengakhiri Lisensi Ace Hardware | 3 | 56, 48, 69 | –, –, – | 12 | low_ai_likelihood |
| 1.4 Kinerja Sebelum dan Sesudah Keputusan | 3 | 13, 91, 60 | –, 14, – | 15 | low_ai_likelihood |
| 2.1 Strategic Problem | 2 | 36, 81 | –, 14 | 12 | low_ai_likelihood |
| 2.2 Analisis PESTEL | 3 | 41, 111, 85 | –, 14, 9 | 13 | low_ai_likelihood |
| 2.3 Analisis Five Forces | 4 | 54, 99, 121, 77 | –, 11, 9, – | 21 | low_ai_likelihood |
| 2.4 Analisis Industry Life Cycle | 4 | 48, 97, 54, 133 | –, 15, –, 3 | 16 | low_ai_likelihood |
| 2.5 Analisis VRIN | 5 | 58, 51, 113, 99, 57 | –, –, 13, 7, – | 21 | low_ai_likelihood |
| 2.6 Analisis Strategy Diamond | 5 | 141, 89, 16, 77, 147 | 8, 3, –, –, 7 | 23 | low_ai_likelihood |
| 2.7 Analisis SWOT | 2 | 42, 131 | –, 13 | 8 | low_ai_likelihood |
| 3.1 Evaluasi Alternatif Strategi | 5 | 38, 85, 94, 99, 90 | –, 8, 8, 9, 5 | 22 | low_ai_likelihood |
| 3.2 Generic Strategy: Best-Cost Provider | 1 | 143 | 4 | 4 | low_ai_likelihood |
| 3.3 Strategy Diamond 2027–2029 | 1 | 124 | 15 | 15 | low_ai_likelihood |
| 4.1 Pelaksanaan Keputusan 2024–2026 | 4 | 15, 50, 76, 63 | –, –, –, – | 6 | low_ai_likelihood |
| 4.2 Rencana Implementasi 2027–2029 | 4 | 21, 133, 102, 66 | –, 11, 5, – | 15 | low_ai_likelihood |
| 5.1 Impact Report bagi Perusahaan | 3 | 51, 106, 58 | –, 10, – | 14 | low_ai_likelihood |
| 5.2 Impact Report bagi Pemangku Kepentingan dan Masyarakat | 1 | 132 | 13 | 13 | low_ai_likelihood |
| 5.3 Winning Strategy Test dan Evaluasi Kritis | 3 | 73, 109, 109 | –, 6, 9 | 12 | low_ai_likelihood |
| 5.4 Risiko dan Horizon Waktu | 2 | 88, 85 | 5, 19 | 6 | low_ai_likelihood |

Seluruh isi (sekitar 4.960 kata): skor 38, low_ai_likelihood. Pembanding: contoh teks AI bawaan repo mendapat skor 50.

Kesimpulan: skor paragraf tertinggi 19 dan skor subbab tertinggi 23, keduanya di bawah ambang 45, sehingga tidak ada bagian yang ditandai stabilo. Tanda "–" berarti paragraf di bawah 80 kata dan tidak dinilai oleh alat. Hasil ini tidak menjamin skor di Turnitin, GPTZero atau detektor lain.
