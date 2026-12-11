# Toni Black 12.12 Mega Sale banner

Copy (as briefed): 12.12 Mega Sale; Save up to 45%; Free ongkir; Voucher new buyer 5K.
Product: the black Boxer Brief (Drive folder "Boxer dewasa"), worn bare-chested as in the reference (the Crewneck was dropped on the brief).
Model: the same man as the Payday November banner. Layout after "FALKE Underwear.jpeg" (tight centred torso crop,
type on the body's axis, brand on the thighs); photo grade after "Banner 9.9" (colour, neutral grey paper, warm skin).

## Files
- `final/banner_1212_toni_black_1080x1620.{jpg,png}` and `final/banner_1212_toni_black_2160x3240.{jpg,png}`
- `final/photo_generated.jpg`: tb1212i (edit of tb1212h: T-shirt removed, crop/pose/briefs/light kept), `final/cutout.png`.
- `prompts/p1212_v9_edit.txt` (final edit), `prompts/p1212_v8.txt` (the photo it edits); the others are earlier attempts.

## Build
```
TB_FONTS=<dir with ZalandoSansExpanded-*.ttf and Arimo-*.ttf>/ python3 scripts/compose_1212_falke.py photo.png cutout.png OUT.jpg [k]
```
Earlier versions: `compose_1212_axial.py` (T-shirt, stacked chest block), `compose_1212.py` + `reframe.py` (side column).

## Design notes (after FALKE)
- One axis, the body's own; all type white, as in the reference. Three groups with skin between them (gaps 180 and 160 px), never one stack:
  - A: 12.12 MEGA SALE, Zalando Sans Expanded Medium caps tracked to 64% of the width, across the upper chest at 27% of the height (DAILY COMFORT).
  - B: SAVE UP TO (Medium caps, 0.42 em) over 45% in Zalando LIGHT, cap 10.5% of the height: the offer leads by size,
    the thin strokes keep the picture clean.
  - C: logo at 26% of the width over FREE ONGKIR - VOUCHER NEW BUYER 5K (Arimo, caps, tracked) on the thighs (FALKE / GERMANY 1895).
- A soft shade (38% #141414, blurred, no edge) under the letters keeps white readable on lit skin; measured under the
  letters: A 2.1:1, B 2.9:1, C 3.6:1. The headline on the bright upper chest is the weakest point.

## Credits (kie.ai, 18 per image)
| run | result | used |
|---|---|---|
| tb1212 | upload failed, generated with no references: wrong man | no (my error) |
| tb1212b | identity-swap edit: still the wrong man | no (my error) |
| tb1212c | wrong man as a reference: wrong man again | no (my error) |
| tb1212d | right man, B&W, centred | no (framing, grade) |
| tb1212e | right man, loose boxer from "Brief dewasa B" | no (wrong product folder) |
| tb1212f | right man, colour, Boxer dewasa + Crewneck, side-column layout | no (layout too far from the reference) |
| tb1212g | FALKE crop, but the T-shirt came out as a crop top | no (product changed) |
| tb1212h | FALKE crop, full-length Crewneck, black Boxer Brief | source for the edit |
| tb1212i | edit of tb1212h: bare chest, boxer brief only | yes |

Total 162 credits, 54 of them wasted by my mistakes.
