# Toni Black: Season's Finest (Christmas & Year-End Offers)

Banner 9:16. Photo style after the "Christmas Banner" reference (Drive); the model's pose after the user's pose reference
"_ (5).jpeg" (Drive).

## Files

| File | Use |
|---|---|
| `final/toni-black-seasons-finest-1080x1920.jpg` | Main banner, 0.78 MB |
| `final/toni-black-seasons-finest-2160x3840.jpg` | 2x version, 1.87 MB (upscaled from a 1536 px wide photo, so slightly soft at 100%) |
| `final/photo_generated.jpg` | The photo without type, walkers blurred |
| `final/photo_before_blur.jpg` | The photo as generated, before the walker blur |
| `final/cutout.png` | The model alone (alpha), for the type behind his head and under his feet |
| `prompts/` | Generation prompts (Nano Banana Pro via kie.ai), in order; `09_..._USED` made the photo in use |
| `scripts/compose_xmas.py` | Layout |
| `scripts/walker_blur.py` | Long-exposure blur of the passers-by |
| `scripts/man_mask.py` | Separates the model from the walkers where the cutout merges them |

All JPEGs are 4:4:4, under 2 MB.

## Copy

- Headline: Season's Finest
- Christmas & Year-End Offers
- Up to 45%
- Free ongkir
- Voucher new buyer 5K

## Design notes (version 3)

- **Pose from a real shoot.** Text descriptions of a pose gave stiff or awkward "AI poses" (v1-v2 square to camera;
  v3 attempts with crossed legs, a fist on the waistband, a wide power stance). The pose now copies the user's reference:
  weight on one leg, the other knee bent forward, one hand on the back of the hip, the other arm loose, head bowed,
  eyes down, as if caught between shots. The reference was used headless, in grey and with its waistband logo covered,
  so neither the other model's face nor another brand's lettering could carry over. His relaxed hand holds the gift box
  by its long red ribbon.
- **Walkers as in the reference.** The two walkers of v2 are kept (left one walking left with the tree, right one
  walking right with the gifts, in opposite directions). Their WHOLE figures are smeared sideways and turn translucent,
  as in the reference; the blur is done in post (`walker_blur.py`) so its amount is controlled: two stacked exposures,
  6% and 2% of the width, normalised so the smear never picks up the model. He, the box he holds and the shadows under
  his feet stay sharp.
- **Christmas.** Black and white with selective deep red: the sharp gift box in his hand, and the tree with red baubles
  and the red-ribboned gifts in the walkers' smear.
- **FINEST behind his head.** Zalando Sans Expanded Black across the full measure; his bowed head sits in front of ES.
- **One price lockup, no icons.** UP TO (two short lines of Medium caps) at the top left of 45%; FREE ONGKIR / VOUCHER
  NEW BUYER 5K (Arimo Bold 25, two lines) at the bottom right on the baseline of the numerals. 45% is the only focal
  point; the two captions balance it on the diagonal, and all offer information sits in one block. His feet stand over
  the top of the numerals: with his head in front of FINEST, the headline and the price hold him from above and below.
- **Season's** Light Italic, **kicker** Medium caps with 0.5 em tracking, logo top centre. Fine grain over the whole
  picture, type included. Charcoal type contrast 10:1 to 12:1. Margins 65 px (6%).

## Credits (kie.ai)

| Step | Credits |
|---|---|
| v1 photo: generation and outpaint (replaced) | 36 |
| v2 photo: generation and outpaint; its walkers are kept in v3 | 36 |
| v3: pose by text, generation (crossed legs) | 18 |
| v3: outpaint with pose fix (pose fix ignored) | 18 |
| v3: re-pose by text (legs fixed, but on the wrong walkers) | 18 |
| v3: that pose moved onto the v2 photo (wide stance, rejected) | 18 |
| v3: re-pose from the user's pose reference onto the v2 photo (used) | 18 |
| **Total** | **162** |

## Rebuild

```
TB_FONTS=<fonts/static/> python3 scripts/compose_xmas.py final/photo_generated.jpg final/cutout.png out.png 1   # 2 for 2160x3840
```
From the raw photo: `man_mask.py` (model alpha), `walker_blur.py PHOTO CUTOUT OUT 0.06 MAN_MASK 360,685,425,830`, then
put the model alpha on the blurred photo as `cutout.png`.
