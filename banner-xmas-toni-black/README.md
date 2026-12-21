# Toni Black: Season's Finest (Christmas & Year-End Offers)

Banner 9:16, pose and photo style after the "Christmas Banner" reference (Drive).

## Files

| File | Use |
|---|---|
| `final/toni-black-seasons-finest-1080x1920.jpg` | Main banner, 0.82 MB |
| `final/toni-black-seasons-finest-2160x3840.jpg` | 2x version, 1.81 MB (upscaled from a 1536 px wide photo, so slightly soft at 100%) |
| `final/photo_generated.jpg` | The photo without type |
| `final/cutout.png` | Model cutout (rembg `u2net_human_seg`), used for the type behind the head |
| `prompts/` | Generation prompts (Nano Banana Pro via kie.ai). 01-02: first version (replaced); 03-04: the photo in use |
| `scripts/compose_xmas.py` | Layout |

All JPEGs are 4:4:4, under 2 MB.

## Copy

- Headline: Season's Finest
- Christmas & Year-End Offers
- Up to 45%
- Free ongkir
- Voucher new buyer 5K

## Design notes (version 2)

- **One photoshoot, not a composite.** Version 1 looked pasted: no contact shadow under his feet, the walkers' blur was
  stacked copies (a filter look), the man was crisper than his surroundings, and winter coats next to a barefoot man put
  them in two different worlds. Version 2 is generated as one long exposure: one key light from the upper left (the
  diagonal light on the wall falls across everyone), real soft shadows under his feet, walkers in dark knitwear and
  barefoot (the same indoor world as him), smooth translucent blur. A fine grain over the whole picture, type included,
  puts type and photo on one surface.
- **Christmas, clearly.** Black and white with selective deep red: a Christmas tree with red baubles (left), a stack of
  gifts with red ribbons (right), and a white box with a red bow in his hand. The red is larger and stronger than in v1,
  and the box in his hand ties him to the story instead of standing apart from it. The brand greys stay on him, the
  product and all type.
- **FINEST behind his head.** Zalando Sans Expanded Black across the full measure; his head sits in front of the word.
- **Floor: a triptych that repeats the photo.** The photo has three figures (walker, man, walker); the floor has three
  parts under them: FREE ONGKIR under the tree, UP TO 45% on his axis, VOUCHER NEW BUYER 5K under the gifts. His feet
  stand over the top edge of the numerals: the same device as his head in front of FINEST, so the headline and the price
  clamp him from above and below. 45 has the same cap height as FINEST (150 vs 152 px), so the two read as a matched
  pair. UP TO is two short lines of Medium caps, as tall as the superior %. The services are an icon over two lines,
  mirrored, flush to the outer margins; all three parts stand on the bottom margin.
- **Season's** Light Italic, **kicker** Medium caps with 0.5 em tracking, logo top centre. Contrast of the charcoal type
  10:1 to 12:1. Margins 65 px (6%).

## Credits (kie.ai)

| Step | Credits |
|---|---|
| v1 photo, first generation (too little headroom, weak blur) | 18 |
| v1 photo, outpaint and stronger blur (replaced by v2) | 18 |
| v2 photo, one-shoot generation (head too high, walkers in underwear, weak blur) | 18 |
| v2 photo, outpaint, walkers dressed, stronger blur (used) | 18 |
| **Total** | **72** |

## Rebuild

```
TB_FONTS=<fonts/static/> python3 scripts/compose_xmas.py final/photo_generated.jpg final/cutout.png out.png 1   # 2 for 2160x3840
```
