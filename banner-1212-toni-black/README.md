# Toni Black 12.12 Mega Sale banner

Copy (as briefed): 12.12 Mega Sale; Save up to 45%; Free ongkir; Voucher new buyer 5K.
Products: Crewneck (Drive folder "Crewneck") and the black Boxer Brief (Drive folder "Boxer dewasa").
Model: the same man as the Payday November banner. Layout after "FALKE Underwear.jpeg" (tight centred torso crop,
type on the body's axis, brand on the thighs); photo grade after "Banner 9.9" (colour, neutral grey paper, warm skin).

## Files
- `final/banner_1212_toni_black_1080x1620.{jpg,png}` and `final/banner_1212_toni_black_2160x3240.{jpg,png}`
- `final/photo_generated.jpg`: Nano Banana Pro output (tb1212h), `final/cutout.png`: its rembg cutout.
- `prompts/p1212_v8.txt`: the prompt for the final photo; the others are earlier attempts.

## Build
```
TB_FONTS=<dir with ZalandoSansExpanded-*.ttf and Arimo-*.ttf>/ python3 scripts/compose_1212_axial.py photo.png cutout.png OUT.jpg [k]
```
`scripts/compose_1212.py` and `scripts/reframe.py` are the earlier side-column version (rejected: too far from the reference).

## Design notes (axial layout, after FALKE)
- One centre axis: the body's own. Chest block on the T-shirt between collar and armpits; brand block on the thighs below the hems.
- Three voices, unequal spacing (gap between voices > gap inside a voice):
  - 12.12 MEGA SALE: Zalando Sans Expanded Medium caps, tracking 0.30 em, the DAILY COMFORT line of the reference.
  - SAVE UP TO: Zalando Bold caps, small, tracking 0.42 em.
  - 45%: Zalando Black, cap 11.5% of the height, % at 0.46x as a superior: the one loud figure.
  - Brand: logo 6.png at 34% of the width, then FREE ONGKIR - VOUCHER NEW BUYER 5K in Arimo Bold caps, tracked (FALKE / GERMANY 1895).
- Each block takes the ink (white or #282828) with the better worst-case contrast under its own letters: charcoal on the shirt
  (3.6:1), white on the thighs (3.3:1). All type is large text by WCAG (>= 14 pt bold), so 3:1 is the bar.
- Text is placed over the model, as in the reference (the usual "no text on the model" rule is set aside here on the brief).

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
| tb1212h | FALKE crop, full-length Crewneck, black Boxer Brief | yes |

Total 144 credits, 54 of them wasted by my mistakes.
