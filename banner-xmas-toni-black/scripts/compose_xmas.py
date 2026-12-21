"""Toni Black "Season's Finest" Christmas & Year-End banner, 9:16, after "Christmas Banner.jpeg".
Photo: black and white with deep Christmas red only on the passers-by's gifts and scarf; the model stands still in the
centre, the shoppers blur past. Type (all #282828 on the white studio):
- Logo 6.png, small, top centre.
- CHRISTMAS & YEAR-END OFFERS: small Medium caps, wide tracking: the kicker.
- Season's: Zalando Sans Expanded Light Italic, mixed case: the soft voice.
- FINEST: Zalando Black caps across the full measure, set BEHIND the model: his head covers the foot of the middle
  letters, so type and photo share one space (the magazine-cover device). Only the hair overlaps; every letter stays
  readable.
- Floor, either side of his feet, on one baseline (the bottom margin): UP TO / 45% on the left, the two services with
  icons on the right: a bilateral pair under the figure.
Usage: TB_FONTS=<font dir>/ python3 compose_xmas.py PHOTO CUTOUT OUT [k]"""
import sys, os, numpy as np
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from logo import make_logo
from compose_1212 import font, ink, draw, track_to
import badges
C = (40, 40, 40)
BLK, MED, LIT, ARB = "ZalandoSansExpanded-Black.ttf", "ZalandoSansExpanded-Medium.ttf", "ZalandoSansExpanded-LightItalic.ttf", "Arimo-Bold.ttf"

def build(photo, cutout, out, k=1, W=1080, H=1920, M=65):
    g = lambda v: int(round(v * k)); W, H, M = W * k, H * k, M * k
    cv = Image.open(photo).convert("RGB").resize((W, H), Image.LANCZOS).convert("RGBA")
    alpha = Image.open(cutout).split()[3].resize((W, H), Image.LANCZOS)
    A = np.asarray(alpha) > 128
    # the main man: the person around the centre column; his head top and his feet
    cx = W // 2; band = A[:, cx - g(60):cx + g(60)]
    rows = np.where(band.any(1))[0]; head, feet = int(rows.min()), int(rows.max())
    print(f"head {head} feet {feet}")
    lay = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)

    # FINEST across the measure; its foot sits 0.30 cap below the top of his head
    meas = W - 2 * M
    for sz in range(g(400), g(60), -g(2)):
        ff = font(BLK, sz); tf = 0.02 * sz; fw, fh = ink("FINEST", ff, tf)[2:]
        if fw <= meas: break
    fy = head + int(0.30 * fh) - fh
    # Season's above, Light Italic, cap 0.42 of FINEST, flush with the left edge of FINEST (a step, not a stack)
    for sz in range(g(200), g(20), -1):
        fs_ = font(LIT, sz); sw, sh = ink("Season's", fs_)[2:]
        if sh <= 0.42 * fh: break
    sy = fy - int(0.38 * fh) - sh; sx = cx - fw // 2
    # kicker and logo above, with the largest gaps on the page between them
    fk = font(MED, g(20)); tk = 0.50 * fk.size; kw, kh = ink("CHRISTMAS & YEAR-END OFFERS", fk, tk)[2:]
    lw = g(190); lg = make_logo(C, 8 * k); lg = lg.resize((lw, int(lg.height * lw / lg.width)), Image.LANCZOS)
    ly = M; ky = ly + lg.height + (sy - ly - lg.height - kh) // 2

    text = Image.new("RGBA", (W, H), (0, 0, 0, 0)); dt = ImageDraw.Draw(text)
    draw(dt, "FINEST", ff, cx - fw // 2, fy, tf, C)
    # his head in front of FINEST: paste the photo's own pixels back over the type where the man is (above the shoulders)
    # soft matte, pulled in by ~3 px so the paper fringe of the cutout does not leave a white halo round the hair
    from scipy.ndimage import grey_erosion, gaussian_filter
    af = np.asarray(alpha).astype(np.float32) / 255
    af = gaussian_filter(grey_erosion(af, size=(g(7), g(7))), g(1.2))
    win = np.zeros((H, W), np.float32); win[: fy + fh + g(10), cx - g(240):cx + g(240)] = 1
    ta = np.asarray(text.split()[3]).astype(np.float32) * (1 - af * win)
    text.putalpha(Image.fromarray(np.clip(ta + 0.5, 0, 255).astype(np.uint8)))
    lay.alpha_composite(text)
    draw(d, "Season's", fs_, sx, sy, 0, C)
    draw(d, "CHRISTMAS & YEAR-END OFFERS", fk, cx - kw // 2, ky, tk, C)
    lay.paste(lg, (cx - lw // 2, ly), lg)

    # floor: offer left, services right, both standing on the bottom margin
    base = H - M
    fu = font(MED, g(22)); tu = 0.40 * fu.size; uw, uh = ink("UP TO", fu, tu)[2:]
    for sz in range(g(300), g(40), -g(2)):
        fn_ = font(BLK, sz); tn = -0.02 * sz; nw, nh = ink("45", fn_, tn)[2:]
        fp = font(BLK, sz * 0.46); pw = ink("%", fp)[2]; pg = int(sz * 0.04)
        if nw + pg + pw <= g(330) and nh <= g(110): break
    gu = int(uh * 1.1); oy = base - nh - gu - uh
    draw(d, "UP TO", fu, M, oy, tu, C); draw(d, "45", fn_, M, oy + uh + gu, tn, C); draw(d, "%", fp, M + nw + pg, oy + uh + gu, 0, C)
    ib = g(48); fb = font(ARB, g(24)); tb = 0.06 * fb.size; lh = ink("H", fb)[3]; lead = int(lh * 0.55); gi = g(14); pitch = ib + g(16)
    rows_ = ((badges.truck, ["FREE ONGKIR"]), (badges.ticket, ["VOUCHER", "NEW BUYER 5K"]))
    bw = ib + gi + max(ink(t, fb, tb)[2] for _, l in rows_ for t in l); bx = W - M - bw; by = base - (pitch + ib)
    for i, (icon, labs) in enumerate(rows_):
        ic = icon(ib); yy = by + i * pitch; lay.paste(ic, (bx, yy), ic)
        tot = lh * len(labs) + lead * (len(labs) - 1)
        for j, t in enumerate(labs): draw(d, t, fb, bx + ib + gi, yy + (bi_ := (ib - tot) / 2) + j * (lh + lead), tb, C)

    # checks: nothing of the floor groups on a person; contrast of charcoal on what lies under each group
    m = np.asarray(lay.split()[3]) > 128
    Lr = np.asarray(cv.convert("L")).astype(np.float32) / 255; lin = np.where(Lr <= 0.04045, Lr / 12.92, ((Lr + 0.055) / 1.055) ** 2.4)
    def cr(y0, y1, x0=0, x1=W):
        mm = np.zeros_like(m); mm[y0:y1, x0:x1] = m[y0:y1, x0:x1]; return (np.percentile(lin[mm], 5) + 0.05) / 0.0712
    hitA = int((m & A)[fy + fh:].sum())
    print(f"FINEST {ff.size}px {fw}x{fh} @{fy} (head {head}) | Season's {fs_.size}px @{sy} | kicker @{ky} | 45 {fn_.size}px {nw + pg + pw}x{nh} | "
          f"services {bw}px | type on people below FINEST {hitA}px | CR head {cr(0, fy + fh):.1f} floor-left {cr(oy, base, 0, W // 2):.1f} floor-right {cr(by, base, W // 2, W):.1f}")
    cv.alpha_composite(lay)
    (cv.convert("RGB").save(out, quality=94, subsampling=0, optimize=True, progressive=True) if out.endswith(".jpg") else cv.convert("RGB").save(out))

if __name__ == "__main__":
    a = sys.argv; build(a[1], a[2], a[3], k=int(a[4]) if len(a) > 4 else 1)
