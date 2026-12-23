#!/bin/bash
# Re-render the three sizes. XMAS_ROOT must hold the non-committed assets:
#   nomukita-ube-250g.png, mock_uji_can.png (Drive mockup cropped to its bbox), logo01.jpg,
#   fonts/Fontspring-DEMO-allroundgothic-bold.otf (DEMO font, not redistributable)
# The plates, the drink cut-out, Comfortaa Bold and Great Vibes are linked in from this folder.
set -e
HERE=$(cd "$(dirname "$0")/.." && pwd); : "${XMAS_ROOT:?set XMAS_ROOT}"
mkdir -p "$XMAS_ROOT/fonts"
cp "$HERE"/source/plate-9x16.jpg "$HERE"/source/plate-1x1.jpg "$XMAS_ROOT/"
cp "$HERE"/source/drink-cutout.png "$XMAS_ROOT/drink_cutout.png"
cp "$HERE"/fonts/*.ttf "$XMAS_ROOT/fonts/"
cp "$HERE"/source/photo-*.jpg "$XMAS_ROOT/"   # finished photographs: AI pass + real labels restored (restore_real.py)
for f in 9x16 2x3 1x1; do
  python3 "$HERE/scripts/compose_xmas.py" "$(sed "s#OUT/#$HERE/#" "$HERE/scripts/layout-$f.json")"
done
