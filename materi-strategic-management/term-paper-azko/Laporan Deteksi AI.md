# Laporan Deteksi AI: Term Paper AZKO

Alat: lynote-ai/ai-text-detector (aidetect.core.analyze_text), dijalankan lokal tanpa koneksi internet.
Ambang alat: skor 0–44 = low_ai_likelihood, 45–69 = mixed_or_uncertain, 70–100 = high_ai_likelihood. Teks di bawah 80 kata tidak dinilai (insufficient_text).

Keterbatasan: alat ini memakai heuristik sederhana (variasi panjang kalimat, rasio kata unik, kompresi, serta daftar frasa dan kata transisi berbahasa Inggris). Untuk teks bahasa Indonesia, sinyal frasa dan transisi praktis selalu nol. Hasilnya bukan prediksi skor Turnitin, GPTZero, atau detektor lain.

| Subbab | Paragraf | Kata per paragraf | Skor per paragraf | Skor subbab | Status subbab |
|---|---|---|---|---|---|
| Ringkasan Eksekutif | 4 | 68, 106, 56, 58 | –, 12, –, – | 18 | low_ai_likelihood |
| 1.1 Profil Perusahaan | 2 | 67, 74 | –, – | 28 | low_ai_likelihood |
| 1.2 Kondisi Industri Ritel Perlengkapan Rumah | 3 | 35, 50, 77 | –, –, – | 16 | low_ai_likelihood |
| 1.3 Keputusan Mengakhiri Lisensi Ace Hardware | 3 | 64, 52, 80 | –, –, 13 | 15 | low_ai_likelihood |
| 1.4 Kinerja Sebelum dan Sesudah Keputusan | 4 | 8, 35, 81, 57 | –, –, 9, – | 18 | low_ai_likelihood |
| 2.1 Strategic Problem | 3 | 34, 70, 27 | –, –, – | 13 | low_ai_likelihood |
| 2.2 Analisis PESTEL | 3 | 30, 81, 74 | –, 6, – | 9 | low_ai_likelihood |
| 2.3 Analisis Five Forces | 3 | 27, 74, 57 | –, –, – | 15 | low_ai_likelihood |
| 2.4 Analisis Industry Life Cycle | 3 | 48, 70, 64 | –, –, – | 10 | low_ai_likelihood |
| 2.5 Analisis VRIN | 3 | 51, 48, 101 | –, –, 5 | 15 | low_ai_likelihood |
| 2.6 Analisis Make or Buy | 5 | 49, 55, 75, 77, 21 | –, –, –, –, – | 11 | low_ai_likelihood |
| 2.7 Analisis SWOT | 2 | 67, 83 | –, 15 | 7 | low_ai_likelihood |
| 3.1 Matriks TOWS | 2 | 38, 42 | –, – | 10 | low_ai_likelihood |
| 3.2 Evaluasi Pro dan Kontra Alternatif Strategi | 3 | 12, 76, 77 | –, –, – | 10 | low_ai_likelihood |
| 3.3 Generic Strategy: Best-Cost Provider | 3 | 44, 67, 52 | –, –, – | 8 | low_ai_likelihood |
| 3.4 Strategy Diamond | 2 | 30, 56 | –, – | 9 | low_ai_likelihood |
| 4.1 Pelaksanaan Keputusan 2024–2026 | 4 | 15, 73, 58, 61 | –, –, –, – | 4 | low_ai_likelihood |
| 4.2 Rencana Perbaikan 2027–2029 | 2 | 28, 62 | –, – | 10 | low_ai_likelihood |
| 5.1 Impact Report bagi Perusahaan | 3 | 43, 39, 83 | –, –, 10 | 12 | low_ai_likelihood |
| 5.2 Impact Report bagi Pemangku Kepentingan dan Masyarakat | 2 | 74, 41 | –, – | 14 | low_ai_likelihood |
| 5.3 Winning Strategy Test dan Evaluasi Kritis | 3 | 86, 74, 67 | 9, –, – | 10 | low_ai_likelihood |
| 5.4 Peta Risiko dan Horizon Waktu | 3 | 21, 63, 74 | –, –, – | 9 | low_ai_likelihood |

Seluruh isi (sekitar 4000 kata): skor 37, low_ai_likelihood, keyakinan medium. Pembanding: contoh teks AI bawaan repo mendapat skor 50.

Kesimpulan: tidak ada paragraf atau subbab yang mencapai ambang 45, sehingga tidak ada bagian yang ditandai stabilo. Tanda "–" berarti paragraf di bawah 80 kata dan tidak dinilai oleh alat. Hasil ini tidak menjamin skor di Turnitin, GPTZero atau detektor lain.
