# Christmas & Year End Sale: "Merry Sips, Year End Dips"

| Size | File |
|---|---|
| 9:16 Story / Reels, 1080x1920 | `nomukita-xmas-yearend-9x16-1080x1920.jpg` |
| 2:3 feed / marketplace, 1080x1620 | `nomukita-xmas-yearend-2x3-1080x1620.jpg` |
| 1:1 feed / Shopee, 1080x1080 | `nomukita-xmas-yearend-1x1-1080x1080.jpg` |

**Brief:** the headline is **"Merry Sips, Year End Dips"**, picked by the client from the copy options. *Sips* is the drink and *Dips* is the price drop. It replaced the original "Jingle Bells, Year End Sales". Visual mood from the reference `Christmas Banner.jpeg`
(snowy night, red gifts). The drink is Matcha Ube Latte with ice cream, served in the reference glass. The products
are the Uji Matcha Tin 30 g and the Ube 250 g pouch. Copy: Disc up to 45%, Free Ongkir, Voucher 15rb.

**How it is built**
- Plate (AI): a snowy Christmas night with pine trees and bokeh. Faint golden fireworks give the
  year-end accent, so Christmas and New Year are balanced. Red gift boxes sit only at the edges, so the centre
  stays free for the products.
- Drink (AI, two steps): see `source/prompts.md`. The glass foot is neutralised from the studio lavender to a
  cool snow tone in code.
- Real-world scale (v2, after "glass too tall, packaging too small"): glass 1.0 (glass only, ~11 cm),
  Ube 250 g pouch 1.15x the glass height, Uji 30 g tin 0.68x. The pouch stands 7% smaller because it is
  further back. The layout is layered like a product shoot: the glass is front-left, the pouch is behind
  on the right with its Ube label clear, and the tin is in front in the centre.
- Photographic integration (v3, after "tin looks cut off, make it look real, not AI-edited"):
  - Snow crumbs follow each object's own bottom contour. The tin's elliptical base stays elliptical, with no
    straight cut, and the snow is sampled from in front of the object, not from the gifts behind it.
  - Product relight: studio whites are compressed, key light comes from the right, and a cool fill sits on
    the far side. A warm rim light comes from the bokeh and the plate adds a light wrap.
  - The glass foot is partly see-through, and the pouch behind is slightly out of focus.
  - Depth of field on the foreground snow, falling snow in front of everything, a soft vignette, and one
    shared film grain over the whole frame.
- Packaging: the **real** Drive mockups. They get a cool grade to match the night light. Each one is
  grounded with a contact shadow, ambient occlusion, a soft cast shadow on the snow, and a fresh-snow lip
  over its base (pasted back from the plate with a soft, irregular edge), so it sits *in* the snow
  instead of floating.
- Type: Nomukita fonts.
  - "Merry Sips," uses the Great Vibes script in champagne gold, the same script as "Sale" on 12.12.
  - "YEAR END DIPS" is All Round Gothic Bold in white.
  - The offer and pills use Comfortaa Bold.
  - In "45%", the 4 and % are drawn as vectors because both glyphs are locked in the DEMO font.
  - Truck and ticket icons are vectors, not emoji.
  - The logo is at the top (9:16: y=150, inside the Story safe zone), with the wordmark in white and the blue drop kept.
- Contrast:
  - White and gold on the darkened navy sky: ≥ 7:1.
  - Navy "Disc up to" on snow: ~14:1.
  - Red 45% on snow: ~5:1.
  - White text on the red pills: ~5.9:1.
  - Pill text is 34 px on the 1080 canvas.

**Re-render:** `XMAS_ROOT=/path/to/assets scripts/render.sh`. See the header of `render.sh` for which
assets are not in the repo: the mockups, the logo, and the All Round Gothic DEMO font.

## v4: photographic pass (real snow, unified light)
The client found v3 "too much like an AI edit", and its snow looked like fine salt.
1. `compose_xmas.py` with `"no_text": true` writes the composite without any type (`source/scene-*.jpg`). It also writes each product layer and its placement.
2. gpt-image-2 re-photographs that composite (`source/ai-pass-*.jpg`, prompt in the run notes below). The pass gives soft powder-snow drifts, snow settling around the bases, one light, and glass refraction.
3. `restore_real.py` puts the **real** product pixels back:
   - It aligns each mockup to the AI frame by gradient template match.
   - It transfers only the AI's low-frequency light onto the original pixels.
   - It leaves the bottom 3–5 % of each product to the AI snow.

   The result is `source/photo-*.jpg`, where every packaging detail is the original mockup.
4. The layouts set `base_image`, so `render.sh` only lays the type over these photographs.

Prompt (abridged): "Turn this rough composite into one authentic high-end commercial product photograph… keep framing, positions, sizes and every packaging detail… replace the ground with soft, fluffy, freshly fallen powder snow with rounded drifts, not salt or granular crystals… products settle into the snow… unified moonlit plus warm bokeh light… no text."
