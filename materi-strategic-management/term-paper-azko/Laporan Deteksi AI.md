# Laporan Deteksi AI: Term Paper AZKO

Alat: lynote-ai/ai-text-detector (aidetect.core.analyze_text), dijalankan lokal tanpa koneksi internet.
Ambang alat: skor 0–44 = low_ai_likelihood, 45–69 = mixed_or_uncertain, 70–100 = high_ai_likelihood. Teks di bawah 80 kata tidak dinilai (insufficient_text).

Keterbatasan: alat ini memakai heuristik sederhana (variasi panjang kalimat, rasio kata unik, kompresi, serta daftar frasa dan kata transisi berbahasa Inggris). Untuk teks bahasa Indonesia, sinyal frasa dan transisi praktis selalu nol. Hasilnya bukan prediksi skor Turnitin, GPTZero, atau detektor lain.

| Subbab | Paragraf | Kata per paragraf | Skor per paragraf | Skor subbab | Status subbab |
|---|---|---|---|---|---|
| Ringkasan Eksekutif | 3 | 79, 85, 63 | –, 12, – | 14 | low_ai_likelihood |
| 1.1 Profil Perusahaan | 2 | 91, 55 | 18, – | 19 | low_ai_likelihood |
| 1.2 Kondisi Industri Ritel Perlengkapan Rumah | 2 | 56, 97 | –, 8 | 10 | low_ai_likelihood |
| 1.3 Keputusan Mengakhiri Lisensi Ace Hardware | 2 | 84, 97 | 9, 14 | 13 | low_ai_likelihood |
| 1.4 Kinerja Sebelum dan Sesudah Keputusan | 3 | 11, 83, 64 | –, 16, – | 12 | low_ai_likelihood |
| 2.1 Strategic Problem | 2 | 27, 83 | –, 16 | 9 | low_ai_likelihood |
| 2.2 Analisis PESTEL | 3 | 23, 96, 49 | –, 6, – | 6 | low_ai_likelihood |
| 2.3 Analisis Five Forces | 3 | 35, 78, 57 | –, –, – | 13 | low_ai_likelihood |
| 2.4 Analisis Industry Life Cycle | 3 | 42, 62, 68 | –, –, – | 8 | low_ai_likelihood |
| 2.5 Analisis VRIN | 3 | 47, 54, 93 | –, –, 9 | 12 | low_ai_likelihood |
| 2.6 Analisis Make or Buy | 4 | 54, 80, 77, 79 | –, 10, –, – | 9 | low_ai_likelihood |
| 2.7 Analisis SWOT | 2 | 70, 58 | –, – | 5 | low_ai_likelihood |
| 3.1 Matriks TOWS | 3 | 43, 55, 41 | –, –, – | 6 | low_ai_likelihood |
| 3.2 Generic Strategy: Best-Cost Provider | 3 | 41, 74, 34 | –, –, – | 5 | low_ai_likelihood |
| 3.3 Defensive Strategy terhadap Kembalinya Ace | 2 | 65, 90 | –, 10 | 15 | low_ai_likelihood |
| 3.4 Strategy Diamond | 2 | 39, 30 | –, – | 0 | insufficient_text |
| 4.1 Pelaksanaan Keputusan 2024–2026 | 4 | 27, 74, 79, 73 | –, –, –, – | 4 | low_ai_likelihood |
| 4.2 Rencana Perbaikan 2027–2029 | 2 | 28, 68 | –, – | 12 | low_ai_likelihood |
| 5.1 Impact Report bagi Perusahaan | 3 | 44, 59, 83 | –, –, 12 | 13 | low_ai_likelihood |
| 5.2 Impact Report bagi Pemangku Kepentingan dan Masyarakat | 2 | 58, 81 | –, 14 | 11 | low_ai_likelihood |
| 5.3 Winning Strategy Test dan Evaluasi Kritis | 3 | 81, 62, 63 | 11, –, – | 15 | low_ai_likelihood |
| 5.4 Peta Risiko dan Horizon Waktu | 4 | 17, 70, 29, 61 | –, –, –, – | 8 | low_ai_likelihood |

Seluruh isi (sekitar 3900 kata): skor 37, low_ai_likelihood, keyakinan medium. Pembanding: contoh teks AI bawaan repo mendapat skor 50.

Kesimpulan: tidak ada paragraf atau subbab yang mencapai ambang 45, sehingga tidak ada bagian yang ditandai stabilo. Tanda "–" berarti paragraf di bawah 80 kata dan tidak dinilai oleh alat. Hasil ini tidak menjamin skor di Turnitin, GPTZero atau detektor lain.
