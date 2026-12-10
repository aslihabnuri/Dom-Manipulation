# MEGA SALE 12.12 (versi 3): Ube Matcha Latte, Ube 250 g dan Pure Matcha Uji 30 g

File
- `mega-sale-1212-ube-matcha-latte-1080x1920.jpg` (9:16 story)
- `mega-sale-1212-ube-matcha-latte-1080x1620.jpg` (2:3)
- `mega-sale-1212-ube-matcha-latte-1080x1080.jpg` (1:1, dua kolom)
- Versi lama:
  - `archive-v2-serif-script/`: Playfair dan Poppins, produk tanpa meja.
  - `archive-v1-window-light/`

Revisi terbaru
- Logo dipindah ke atas: tengah atas di 9:16 dan 2:3, kiri atas di 1:1.
- Layout 1:1 dirombak:
  - Semua teks rata kiri pada margin 80 px.
  - "Disc up to" berada di baris sendiri, dengan "45%" besar di bawahnya.
  - Benefit dipecah menjadi dua pill bertumpuk dengan teks 36 px.
  - Minuman dan produk berada di kolom kanan, di atas meja.
- Aksen matcha: daun teh dihapus karena terbaca sebagai "teh hijau", bukan matcha.
  - Taburan bubuk matcha ditambahkan di atas foam minuman (edit GPT Image 2, `source/prompt_v3_drink_edit.txt`).
  - Chashaku dan chasen yang melayang di hasil edit itu kemudian dihapus dari cut-out karena terlihat kaku.
  - Gantinya, semburan bubuk matcha (splash ala foto high-speed) di belakang gelas. Semburan ini berasal dari bagian belakang meja dan membingkai gelas di kedua sisi, tanpa menutupi produk atau teks (`source/prompt_v3_matcha_splash.txt`).
  - Yang sudah dicoba lalu ditolak:
    - Tumpukan bubuk dengan chashaku, karena sendoknya terlihat aneh.
    - Tumpukan bubuk polos, karena kurang menarik.
    - Sapuan swoosh di meja, karena terlihat seperti tumpahan.
- Kredit kie.ai untuk semua revisi aksen matcha: sekitar 87.

Perubahan v3 (revisi: "font milik Nomukita" dan "packaging masih mengambang")
- Font brand Nomukita:
  - All Round Gothic Bold dipakai untuk MEGA dan 45%. Font ini versi DEMO, jadi angka 4 dan tanda % digambar sebagai vektor.
  - All Round Gothic Demi dipakai untuk 12.12.
  - Comfortaa Bold dipakai untuk "Disc up to" dan teks di pill. File font dari folder Drive Comforta milik nomukita.id, ada di `fonts/`.
  - "Sale" tetap memakai Great Vibes (script), sesuai permintaan.
- Produk tidak lagi mengambang. Sekarang ada bidang meja: dinding lavender (238,228,247) di atas, dan meja yang sedikit lebih gelap (222,205,239) di bawah garis tepi meja.
  - Gelas, pouch, dan tin berdiri di atas meja. Gelas sedikit di belakang, produk di depan.
  - Setiap objek mendapat tiga lapis bayangan:
    - Bayangan kontak tipis di sepanjang dasarnya.
    - Ambient occlusion yang lembut.
    - Bayangan jatuh ke kanan belakang, yang memudar menjauh dari dasar.
  - Bayangan gelas dibuat lebih ringan karena gelas bening. Bagian bawah pouch dan tin sedikit digelapkan.
- Kontras teks (warna ink 84,30,118) terhadap latar:
  - Dinding: 9,4:1
  - Meja bagian jauh: 7,7:1
  - Meja bagian dekat: 8,6:1
- Teks pill berukuran 36 px pada 9:16 dan 2:3, dan 28 px pada 1:1. Di 1:1 ukuran ini dibatasi lebar kolom kiri.

Produk = mockup ASLI (tidak digambar ulang)
- Pouch Ube 250 g (nomukita-ube-250g.png)
- Tin Pure Matcha Uji 30 g (Drive: Mockup nomukita-Pure Matcha Uji_Can.png)

Render ulang: `scripts/render_v3.sh`, dijalankan dari folder kerja yang berisi `compose_v3.py`, `ptools.py`, dan aset. Aset itu adalah RB_M2.png (= source/v3-drink-cutout.png), RB_FX_SP_.png (= source/v3-matcha-splash-cutout.png), mockup, logo, dan font All Round Gothic. Font DEMO tidak di-commit.
