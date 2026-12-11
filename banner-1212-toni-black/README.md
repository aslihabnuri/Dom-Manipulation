# Toni Black 12.12 Mega Sale banner

Copy (as briefed): 12.12 Mega Sale; Save up to 45%; Free ongkir; Voucher new buyer 5K.
Products: Crewneck (Drive folder "Crewneck") and the black Boxer Brief (Drive folder "Boxer dewasa").
Model: the same man as the Payday November banner. Layout after "FALKE Underwear.jpeg"; photo grade after "Banner 9.9".

## Files
- `final/banner_1212_toni_black_1080x1620.{jpg,png}` and `final/banner_1212_toni_black_2160x3240.{jpg,png}`
- `final/photo_generated.jpg`: raw Nano Banana Pro output (tb1212f).
- `final/photo_reframed.jpg`, `final/cutout_reframed.png`: after `scripts/reframe.py` (scaled 0.9 about the bottom-right corner and moved right
  8.8%, with the uncovered paper rebuilt from its own edge and grain).
- `prompts/p1212_v6.txt`: the prompt used for the final photo. The other prompts are earlier attempts.

## Build
```
python3 scripts/reframe.py photo_generated.png cutout.png photo_reframed.png cutout_reframed.png 0.9 0.088
TB_FONTS=<dir with ZalandoSansExpanded-*.ttf and Arimo-*.ttf>/ python3 scripts/compose_1212.py photo_reframed.png cutout_reframed.png OUT.jpg [k]
```
`TB_INK=charcoal` switches the type to #282828 for a light backdrop; the default is white, as in Banner 9.9.

## Design notes
- Left column, four groups (logo, 12.12 / MEGA SALE, SAVE UP TO / 45%, offer badges) with three equal gaps: one rhythm, no cluster, no single hole.
- 45% is the dominant figure: Zalando Sans Expanded Black, as wide as the clear backdrop allows; % at 0.46x as a superior.
  12.12 (Medium, tabular figures) is capped at 0.68x the cap height of 45.
- SAVE UP TO and MEGA SALE are tracked to the exact measure of the figure above or below them.
- No type within 40 px of the model. The light fall-off is evened with one smooth field over the whole picture (no halo).
  Worst-case contrast of white type: 3.8:1 (all type is large text by WCAG: >= 18.75 pt bold), well above 3:1.

## Credits (kie.ai, 18 per image)
| run | result | used |
|---|---|---|
| tb1212 | upload failed, generated with no references: wrong man | no (my error) |
| tb1212b | identity-swap edit: still the wrong man | no (my error) |
| tb1212c | wrong man as a reference: wrong man again | no (my error) |
| tb1212d | right man, B&W, centred | no (framing, grade) |
| tb1212e | right man, loose boxer from "Brief dewasa B" | no (wrong product folder) |
| tb1212f | right man, colour, Boxer dewasa + Crewneck | yes |

Total 108 credits, 54 of them wasted by my mistakes.
