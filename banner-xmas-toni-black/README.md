# Toni Black: Season's Finest (Christmas & Year-End Offers)

Banner 9:16, pose and photo style after the "Christmas Banner" reference (Drive).

## Files

| File | Use |
|---|---|
| `final/toni-black-seasons-finest-1080x1920.jpg` | Main banner, 0.45 MB |
| `final/toni-black-seasons-finest-2160x3840.jpg` | 2x version, 1.61 MB (upscaled from a 1536 px wide photo, so slightly soft at 100%) |
| `final/photo_generated.jpg` | The photo without type |
| `final/cutout.png` | Model cutout (rembg `u2net_human_seg`), used for the type behind the head |
| `prompts/` | Generation prompts (Nano Banana Pro via kie.ai) |
| `scripts/compose_xmas.py` | Layout |

All JPEGs are 4:4:4, under 2 MB.

## Copy

- Headline: Season's Finest
- Christmas & Year-End Offers
- Up to 45%
- Free ongkir
- Voucher new buyer 5K

## Design notes

- **Christmas mood without breaking the monochrome palette.** The photo is black and white. The only colour is a deep red on the
  gift ribbons and the scarf of the two motion-blurred walkers, as the burgundy shirt in the reference. The model, the product and
  all type stay in the brand greys.
- **Model and product.** The same model as the Payday banner, in the black Boxer Brief. He is the only sharp figure; the walkers
  are blurred, which puts the stillness, and the product, at the centre.
- **FINEST behind the head.** Zalando Sans Expanded Black, set to the full measure (950 px at 1080). The model's head sits in front
  of the word, which ties the type to the photo and gives depth. The matte is eroded and softened so the hair does not leave a halo.
- **Season's** in Zalando Sans Expanded Light Italic, about 0.42 of the FINEST cap height and flush left with it: the contrast of
  weight and posture carries the headline; no second colour is needed.
- **Kicker** in Medium caps, 0.5 em tracking, centred under the logo.
- **Floor.** "Up to 45%" left and the two services right, all standing on the bottom margin, under the walkers' feet and clear of
  the model. All type is charcoal #282828 on the light studio; contrast 10:1 to 12:1.
- Margins 65 px (6%).

## Credits (kie.ai)

| Step | Credits |
|---|---|
| Photo, first generation (too little headroom, weak blur) | 18 |
| Photo, outpaint and stronger motion blur (used) | 18 |
| **Total** | **36** |

## Rebuild

```
TB_FONTS=<fonts/static/> python3 scripts/compose_xmas.py final/photo_generated.jpg final/cutout.png out.png 1   # 2 for 2160x3840
```
