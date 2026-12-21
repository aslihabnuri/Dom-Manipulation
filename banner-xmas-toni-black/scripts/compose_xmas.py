"""Toni Black "Season's Finest" Christmas & Year-End banner, 9:16, after "Christmas Banner.jpeg".
Photo: black and white with deep Christmas red on the tree baubles, the gift ribbons and the box in his hand; the model stands still in the
centre, the shoppers blur past. Type (all #282828 on the white studio):
- Logo 6.png, small, top centre.
- CHRISTMAS & YEAR-END OFFERS: small Medium caps, wide tracking: the kicker.
- Season's: Zalando Sans Expanded Light Italic, mixed case: the soft voice.
- FINEST: Zalando Black caps across the full measure, set BEHIND the model: his head covers the foot of the middle
  letters, so type and photo share one space (the magazine-cover device). Only the hair overlaps; every letter stays
  readable.
- Floor: a triptych that repeats the photo (walker / man / walker): FREE ONGKIR left, UP TO 45% on his axis with his
  feet standing over the top of the numerals, VOUCHER NEW BUYER 5K right, all on the bottom margin.
- Fine grain over the whole picture, type included, so type and photo share one surface.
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
    src = Image.open(photo).convert("RGB").resize((W, H), Image.LANCZOS)
    alpha = Image.open(cutout).split()[3].resize((W, H), Image.LANCZOS)
    # size of the price first: it fixes where his feet have to land
    base = H - M
    for sz in range(g(400), g(40), -g(2)):
        fn_ = font(BLK, sz); tn = -0.02 * sz; nw, nh = ink("45", fn_, tn)[2:]
        fp = font(BLK, sz * 0.50); pw, ph = ink("%", fp)[2:]; pg = int(sz * 0.03)
        if nw + pg + pw <= g(470): break
    ov = g(16)                                   # how far his feet come down over the numerals
    # zoom the photo from the top edge so his feet stand ov over the top of the numerals (also enlarges the product)
    A0 = np.asarray(alpha) > 128; cx = W // 2
    feet0 = int(np.where(A0[:, cx - g(190):cx + g(190)].any(1))[0].max())
    z = max(1.0, (base - nh + ov) / feet0)
    if z > 1.0:
        zw, zh = int(round(W * z)), int(round(H * z)); x0 = (zw - W) // 2
        src = src.resize((zw, zh), Image.LANCZOS).crop((x0, 0, x0 + W, H))
        alpha = alpha.resize((zw, zh), Image.LANCZOS).crop((x0, 0, x0 + W, H))
    print(f"zoom {z:.3f}")
    cv = src.convert("RGBA")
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

    # floor, a triptych that repeats the photo: walker / man / walker above, FREE ONGKIR / UP TO 45% / VOUCHER below.
    # The price sits on his axis and his feet stand over its top edge (the same device as his head in front of FINEST):
    # headline and price clamp the figure from above and below. Everything stands on the bottom margin.
    zone = A[:, cx - g(190):cx + g(190)]; feet = int(np.where(zone.any(1))[0].max())
    # UP TO: two short lines of Medium caps, stacked left of the 4, together as tall as the superior %
    for usz in range(g(60), g(8), -1):
        fu = font(MED, usz); tu = 0.12 * usz; uw = max(ink(t, fu, tu)[2] for t in ("UP", "TO")); uh = ink("UP", fu, tu)[3]
        if 2 * uh + int(uh * 0.45) <= ph: break
    ug = int(uh * 0.45); upg = g(14)
    lw_ = uw + upg + nw + pg + pw; lx = cx - lw_ // 2; ny = base - nh
    draw(d, "UP", fu, lx, ny, tu, C); draw(d, "TO", fu, lx, ny + uh + ug, tu, C)
    draw(d, "45", fn_, lx + uw + upg, ny, tn, C); draw(d, "%", fp, lx + uw + upg + nw + pg, ny, 0, C)
    oy = ny
    # services: icon over two lines, flush to the outer margins, mirrored, bottoms on the base line
    ib = g(54); fb = font(ARB, g(27)); tb = 0.06 * fb.size; lh = ink("H", fb)[3]; lead = int(lh * 0.62); gi = g(16)
    blocks = ((badges.truck, ["FREE", "ONGKIR"], "L"), (badges.ticket, ["VOUCHER", "NEW BUYER 5K"], "R"))
    by = base - (ib + gi + 2 * lh + lead)
    bw = 0
    for icon, labs, side in blocks:
        ic = icon(ib); w_ = max(ink(t, fb, tb)[2] for t in labs); bw = max(bw, w_)
        lay.paste(ic, (M if side == "L" else W - M - ib, by), ic)
        for j, t in enumerate(labs):
            tw = ink(t, fb, tb)[2]
            draw(d, t, fb, M if side == "L" else W - M - tw, by + ib + gi + j * (lh + lead), tb, C)
    # his feet over the top of the numerals: put the photo's own feet back over the type there
    from scipy.ndimage import grey_erosion as ge, gaussian_filter as gf
    la = np.asarray(lay.split()[3]).astype(np.float32)
    a2 = np.clip((np.asarray(alpha).astype(np.float32) / 255 - 0.55) / 0.35, 0, 1)   # rembg's edge ramp is wide over
    a2 = a2 * a2 * (3 - 2 * a2)                                                         # the floor: keep only its core
    af2 = gf(ge(a2, size=(g(3), g(3))), g(0.8))
    win2 = np.zeros((H, W), np.float32); win2[ny - g(4):feet + g(6), cx - g(190):cx + g(190)] = 1
    lay.putalpha(Image.fromarray(np.clip(la * (1 - af2 * win2) + 0.5, 0, 255).astype(np.uint8)))
    # the soft edge of his toes carries floor colour; where it lies over the numerals, give it the colour of the
    # nearest solid skin instead, so the edge melts into the type rather than glowing
    from scipy.ndimage import distance_transform_edt
    af0 = np.asarray(alpha).astype(np.float32) / 255
    ramp = (af0 > 0.02) & (af0 < 0.97) & (win2 > 0) & (la > 0)
    if ramp.any():
        _, (iy, ix) = distance_transform_edt(af0 < 0.97, return_indices=True)
        px = np.asarray(cv.convert("RGB")).copy(); px[ramp] = px[iy[ramp], ix[ramp]]
        cv = Image.fromarray(px).convert("RGBA")
    base_y = by

    # checks: nothing of the floor groups on a person; contrast of charcoal on what lies under each group
    m = np.asarray(lay.split()[3]) > 128
    Lr = np.asarray(cv.convert("L")).astype(np.float32) / 255; lin = np.where(Lr <= 0.04045, Lr / 12.92, ((Lr + 0.055) / 1.055) ** 2.4)
    def cr(y0, y1, x0=0, x1=W):
        mm = np.zeros_like(m); mm[y0:y1, x0:x1] = m[y0:y1, x0:x1]; return (np.percentile(lin[mm], 5) + 0.05) / 0.0712
    hitA = int((m & A)[fy + fh:ny].sum())
    print(f"FINEST {ff.size}px {fw}x{fh} @{fy} (head {head}) | Season's {fs_.size}px @{sy} | kicker @{ky} | 45 {fn_.size}px {nw + pg + pw}x{nh} | "
          f"feet {feet} numerals top {ny} | services {bw}px | type on people between FINEST and the floor {hitA}px | CR head {cr(0, fy + fh):.1f} floor {cr(by, base):.1f}")
    cv.alpha_composite(lay)
    rng = np.random.default_rng(7); n = rng.normal(0, 2.6, (H // k, W // k)).astype(np.float32)
    n = np.asarray(Image.fromarray(n, "F").resize((W, H), Image.BICUBIC))
    px = np.asarray(cv.convert("RGB")).astype(np.float32) + n[..., None]
    cv = Image.fromarray(np.clip(px + 0.5, 0, 255).astype(np.uint8)).convert("RGBA")
    (cv.convert("RGB").save(out, quality=94, subsampling=0, optimize=True, progressive=True) if out.endswith(".jpg") else cv.convert("RGB").save(out))

if __name__ == "__main__":
    a = sys.argv; build(a[1], a[2], a[3], k=int(a[4]) if len(a) > 4 else 1)
