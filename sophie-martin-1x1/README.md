# Sophie Martin — konversi 1:1 (REQ ADS SM)

Sumber: folder Drive "REQ ADS SM". Frame referensi: `SM ADS_7 SEPT.mp4`.

| Output | Sumber | Penanganan |
|---|---|---|
| Jezz Bag 1_1x1.mp4 | 960x720 split-screen | Video kiri di atas, strip teks "Meet the new tote bag" di bawah |
| Jezz Bag 2_1x1.mp4 | 720x1280 60fps | Isi penuh panel, 30fps |
| Jezz Bag 3_1x1.mp4 | 1080x1920 | Isi penuh panel |
| Francine Medium 1_1x1.mp4 | 720x1280 | Isi penuh panel |
| Francine Medium 2_1x1.mp4 | 1440x1080 | Crop tengah 9:16 (teks muat, margin tipis) |
| Francine Medium 3_1x1.mp4 | 360x640 | Isi penuh panel (sumber resolusi rendah, di-upscale 1.5x) |
| Kezie Bag 1_1x1.mp4 | 576x1024 | Isi penuh panel (batch 16 Nov) |
| Kezie Bag 2_1x1.mp4 | 576x1024 | Isi penuh panel (batch 16 Nov) |
| Zurry Bag 1_1x1.mp4 | 576x1024 | Isi penuh panel (batch 16 Nov) |
| Zurry Bag 2_1x1.mp4 | 576x1024 | Isi penuh panel (batch 16 Nov) |
| FRANCINE LARGE_1x1.mp4 | 1080x1920, 30 dtk | Isi penuh panel (batch 30 Nov). Sumber ada watermark CapCut di kiri atas |
| FRANCINE MEDIUM BAG_1x1.mp4 | 1080x1920 60fps | Isi penuh panel, 30fps (batch 30 Nov) |
| FRANCINE MEDIUM BAG 2_1x1.mp4 | 1080x1920 | Isi penuh panel (batch 30 Nov) |
| FRANCINE MINI BAG_1x1.mp4 | 1080x1920 | Isi penuh panel (batch 30 Nov) |
| FRANCINE SHOULDER BAG_1x1.mp4 | 1080x1920 | Isi penuh panel (batch 30 Nov) |
| KEZIE BAG_1x1.mp4 | 720x1280 | Isi penuh panel (batch 30 Nov) |
| PAULINE BAG_1x1.mp4 | 1080x1920 | Isi penuh panel (batch 30 Nov) |

Spesifikasi output: 1080x1080, H.264 CRF 18, 30fps, AAC 192k, audio asli.
Render ulang: `tools/render.sh <src.mp4> <out.mp4> cover|jezz1`

File di `output/` adalah versi kualitas penuh (CRF 18). Versi yang diunggah ke Drive
dikompres <3 MB karena batas konektor (~3,1 MB/file): `tools/render_drive.sh <src.mp4> <out.mp4>`.
