# Laporan Deteksi AI: Term Paper AZKO

Alat: lynote-ai/ai-text-detector (aidetect.core.analyze_text), dijalankan lokal tanpa koneksi internet.
Ambang alat: skor 0–44 = low_ai_likelihood, 45–69 = mixed_or_uncertain, 70–100 = high_ai_likelihood. Teks di bawah 80 kata tidak dinilai (insufficient_text).

Keterbatasan: alat ini memakai heuristik sederhana (variasi panjang kalimat, rasio kata unik, kompresi, serta daftar frasa dan kata transisi berbahasa Inggris). Untuk teks bahasa Indonesia, sinyal frasa dan transisi praktis selalu nol. Hasilnya bukan prediksi skor Turnitin, GPTZero, atau detektor lain.

| Subbab | Paragraf | Kata per paragraf | Skor per paragraf | Skor subbab | Status subbab |
|---|---|---|---|---|---|
| Ringkasan Eksekutif | 4 | 68, 115, 59, 69 | –, 12, –, – | 16 | low_ai_likelihood |
| 1.1 Profil Perusahaan | 2 | 59, 50 | –, – | 13 | low_ai_likelihood |
| 1.2 Kondisi Industri Ritel Perlengkapan Rumah | 2 | 45, 79 | –, – | 10 | low_ai_likelihood |
| 1.3 Keputusan Mengakhiri Lisensi Ace Hardware | 3 | 59, 62, 70 | –, –, – | 11 | low_ai_likelihood |
| 1.4 Kinerja Sebelum dan Sesudah Keputusan | 3 | 13, 67, 62 | –, –, – | 9 | low_ai_likelihood |
| 2.1 Strategic Problem | 2 | 36, 66 | –, – | 11 | low_ai_likelihood |
| 2.2 Analisis PESTEL | 3 | 41, 107, 93 | –, 13, 8 | 13 | low_ai_likelihood |
| 2.3 Analisis Five Forces | 5 | 54, 85, 103, 118, 72 | –, 11, 6, 6, – | 21 | low_ai_likelihood |
| 2.4 Analisis Industry Life Cycle | 4 | 93, 98, 52, 106 | 7, 15, –, 5 | 15 | low_ai_likelihood |
| 2.5 Analisis VRIO | 5 | 47, 51, 135, 99, 57 | –, –, 9, 7, – | 19 | low_ai_likelihood |
| 2.6 Analisis Strategy Diamond | 5 | 136, 86, 21, 73, 127 | 10, 7, –, –, 6 | 22 | low_ai_likelihood |
| 2.7 Analisis SWOT | 2 | 134, 70 | 4, – | 8 | low_ai_likelihood |
| 3.1 Evaluasi Alternatif Strategi | 5 | 33, 109, 97, 100, 91 | –, 7, 15, 15, 5 | 24 | low_ai_likelihood |
| 3.2 Generic Strategy: Best-Cost Provider | 3 | 54, 95, 48 | –, 9, – | 17 | low_ai_likelihood |
| 3.3 Strategy Diamond 2027–2029 | 2 | 28, 140 | –, 7 | 4 | low_ai_likelihood |
| 4.1 Pelaksanaan Keputusan 2024–2026 | 3 | 60, 51, 32 | –, –, – | 12 | low_ai_likelihood |
| 4.2 Rencana Implementasi 2027–2029 | 4 | 21, 114, 101, 34 | –, 9, 5, – | 11 | low_ai_likelihood |
| 5.1 Impact Report bagi Perusahaan | 3 | 42, 107, 33 | –, 8, – | 12 | low_ai_likelihood |
| 5.2 Impact Report bagi Pemangku Kepentingan dan Masyarakat | 1 | 125 | 13 | 13 | low_ai_likelihood |
| 5.3 Winning Strategy Test dan Evaluasi Kritis | 3 | 74, 110, 111 | –, 6, 9 | 12 | low_ai_likelihood |
| 5.4 Risiko dan Horizon Waktu | 2 | 78, 76 | –, – | 5 | low_ai_likelihood |

Seluruh isi (5001 kata): skor 37, low_ai_likelihood. Pembanding: contoh teks AI bawaan repo mendapat skor 50.

Kesimpulan: skor paragraf tertinggi 15 dan skor subbab tertinggi 24, keduanya di bawah ambang 45, sehingga tidak ada bagian yang ditandai stabilo. Tanda "–" berarti paragraf di bawah 80 kata dan tidak dinilai oleh alat. Hasil ini tidak menjamin skor di Turnitin, GPTZero atau detektor lain.
