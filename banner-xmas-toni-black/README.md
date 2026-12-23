# Toni Black: Season's Finest (Christmas & Year-End Offers)

Banner 9:16 and 1:1. Photo style after the "Christmas Banner" reference (Drive); the model's pose after the user's pose reference
"_ (5).jpeg" (Drive).

## Files

| File | Use |
|---|---|
| `final/toni-black-seasons-finest-1080x1920.jpg` | Main banner |
| `final/toni-black-seasons-finest-2160x3840.jpg` | 2x version (upscaled from a 1536 px wide photo, so slightly soft at 100%) |
| `final/photo_generated.jpg` | The photo without type, walkers blurred |
| `final/photo_before_blur.jpg` | The photo as generated, before the walker blur |
| `final/toni-black-seasons-finest-1080x1080.jpg` | Square banner (feed) |
| `final/toni-black-seasons-finest-2160x2160.jpg` | Square 2x version |
| `final/photo_square_outpaint.jpg` | The 9:16 photo outpainted to a square (prompt 10); the middle is replaced by the original pixels |
| `caption.md` | Captions for the post |
| `final/cutout.png` | The model alone (alpha), for the type behind his head and under his feet |
| `prompts/` | Generation prompts (Nano Banana Pro via kie.ai), in order; `09_..._USED` made the photo in use |
| `scripts/compose_xmas_final.py` | Final layout (v4) |
| `scripts/compose_xmas.py` | Earlier layouts (v1-v3), kept for reference |
| `scripts/compose_xmas_square.py` | 1:1 layout, same system as the 9:16 |
| `scripts/square_master.py` | Builds the square photo + model alpha from the outpaint |
| `scripts/walker_blur.py` | Long-exposure blur of the passers-by |
| `scripts/man_mask.py` | Separates the model from the walkers where the cutout merges them |
| `scripts/feet_matte.py` | Re-mattes the feet (closed-form matting) so both feet stand cleanly in front of the numerals |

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
- **Type, final (v4).** The top is kept from v1, the part never criticised: logo top centre, CHRISTMAS & YEAR-END
  OFFERS in tracked Medium caps, Season's in Zalando Light Italic flush with FINEST, FINEST in Zalando Black across the
  measure with his head in front of it. The bottom carries the price as large as the floor allows (v5, after "promo kurang besar"): 45 in Zalando Black (230 px numerals at 1080, larger than FINEST) with a superior %, UP TO as two short lines at its left, his feet standing over its top edge as his head stands in front of FINEST; under it the services row with disc icons, the pattern approved in the 12.12 banner. To give the stack room the photo is lifted 110 px (empty wall cut at the top, empty floor
  stretched at the bottom). Fine grain over the whole picture. Charcoal type contrast 10:1 to 12.5:1. Margins 65 px.
- Layout directions tried and rejected on the way: a triptych floor, a price lockup, centred light (A), flush left (B),
  light FINEST (C), serif lockup (D), giant 45% (E), Z-pattern (F), the 12.12 light system on the wall (G).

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
| 1:1: square outpaint of the final photo (used) | 18 |
| **Total** | **180** |

## Rebuild

```
TB_FONTS=<fonts/static/> python3 scripts/compose_xmas_final.py final/photo_generated.jpg final/cutout.png out.png 1   # 2 for 2160x3840
```
From the raw photo: `man_mask.py` (model alpha), `walker_blur.py PHOTO CUTOUT OUT 0.06 MAN_MASK 360,685,425,830`, then
put the model alpha on the blurred photo, then `feet_matte.py` on that cutout, as `cutout.png`.

v6 fix: the watershed mask had cut the toes of the tiptoe foot, so the "4" covered that foot. The mask
now takes the rembg alpha in the feet zone, and `feet_matte.py` replaces the soft toe edges with a
clean matte. Both feet now stand in front of the numerals. No extra generation credits.

## 1:1

```
python3 scripts/square_master.py final/photo_square_outpaint.jpg final/photo_generated.jpg final/cutout.png master.png
TB_FONTS=<fonts/static/> python3 scripts/compose_xmas_square.py master.png out.png 1   # 2 for 2160x2160
```
The square holds the same stack as the 9:16, so the model is smaller (477 px of 1080). Wall above, floor below and the
outer wall columns are stretched where the layout needs more than the outpaint holds.
