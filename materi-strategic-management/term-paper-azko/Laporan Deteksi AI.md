# Laporan Deteksi AI: Term Paper AZKO

Alat: lynote-ai/ai-text-detector (aidetect.core.analyze_text), dijalankan lokal tanpa koneksi internet.
Ambang alat: skor 0–44 = low_ai_likelihood, 45–69 = mixed_or_uncertain, 70–100 = high_ai_likelihood. Teks di bawah 80 kata tidak dinilai (insufficient_text).

Keterbatasan: alat ini memakai heuristik sederhana (variasi panjang kalimat, rasio kata unik, kompresi, serta daftar frasa dan kata transisi berbahasa Inggris). Untuk teks bahasa Indonesia, sinyal frasa dan transisi praktis selalu nol. Hasilnya bukan prediksi skor Turnitin, GPTZero, atau detektor lain.

| Subbab | Paragraf | Kata per paragraf | Skor per paragraf | Skor subbab | Status subbab |
|---|---|---|---|---|---|
| Ringkasan Eksekutif | 4 | 68, 113, 50, 53 | –, 12, –, – | 16 | low_ai_likelihood |
| 1.1 Profil Perusahaan | 2 | 67, 69 | –, – | 31 | low_ai_likelihood |
| 1.2 Kondisi Industri Ritel Perlengkapan Rumah | 2 | 45, 72 | –, – | 9 | low_ai_likelihood |
| 1.3 Keputusan Mengakhiri Lisensi Ace Hardware | 3 | 64, 52, 72 | –, –, – | 15 | low_ai_likelihood |
| 1.4 Kinerja Sebelum dan Sesudah Keputusan | 3 | 8, 79, 57 | –, –, – | 14 | low_ai_likelihood |
| 2.1 Strategic Problem | 2 | 34, 85 | –, 15 | 11 | low_ai_likelihood |
| 2.2 Analisis PESTEL | 3 | 40, 86, 60 | –, 11, – | 12 | low_ai_likelihood |
| 2.3 Analisis Five Forces | 4 | 37, 92, 79, 71 | –, 9, –, – | 18 | low_ai_likelihood |
| 2.4 Analisis Industry Life Cycle | 4 | 48, 71, 60, 108 | –, –, –, 5 | 19 | low_ai_likelihood |
| 2.5 Analisis VRIN | 5 | 58, 42, 108, 50, 92 | –, –, 6, –, 19 | 22 | low_ai_likelihood |
| 2.6 Analisis Strategy Diamond | 7 | 43, 73, 109, 15, 100, 91, 127 | –, –, 12, –, 17, 4, 11 | 29 | low_ai_likelihood |
| 2.7 Analisis SWOT | 2 | 42, 80 | –, 14 | 8 | low_ai_likelihood |
| 3.1 Evaluasi Alternatif Strategi | 4 | 49, 10, 80, 73 | –, –, 11, – | 12 | low_ai_likelihood |
| 3.2 Generic Strategy: Best-Cost Provider | 1 | 131 | 3 | 3 | low_ai_likelihood |
| 3.3 Strategy Diamond | 2 | 23, 65 | –, – | 6 | low_ai_likelihood |
| 4.1 Pelaksanaan Keputusan 2024–2026 | 4 | 15, 59, 80, 51 | –, –, 7, – | 6 | low_ai_likelihood |
| 4.2 Rencana Perbaikan 2027–2029 | 2 | 17, 62 | –, – | 0 | insufficient_text |
| 5.1 Impact Report bagi Perusahaan | 2 | 43, 88 | –, 7 | 7 | low_ai_likelihood |
| 5.2 Impact Report bagi Pemangku Kepentingan dan Masyarakat | 1 | 115 | 14 | 14 | low_ai_likelihood |
| 5.3 Winning Strategy Test dan Evaluasi Kritis | 3 | 107, 61, 52 | 10, –, – | 14 | low_ai_likelihood |
| 5.4 Risiko dan Horizon Waktu | 2 | 92, 72 | 7, – | 10 | low_ai_likelihood |

Seluruh isi (sekitar 4400 kata): skor 39, low_ai_likelihood, keyakinan medium. Pembanding: contoh teks AI bawaan repo mendapat skor 50.

Kesimpulan: tidak ada paragraf atau subbab yang mencapai ambang 45, sehingga tidak ada bagian yang ditandai stabilo. Tanda "–" berarti paragraf di bawah 80 kata dan tidak dinilai oleh alat. Hasil ini tidak menjamin skor di Turnitin, GPTZero atau detektor lain.
