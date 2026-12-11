"""Toni Black 12.12 Mega Sale, after "FALKE Underwear.jpeg": bare torso in boxer briefs, tight centred crop, white
type on the body's axis. Three separate groups with skin between them, never one stacked block:
  A  12.12 MEGA SALE  across the upper chest   Zalando Sans Expanded Regular caps, wide tracking (DAILY COMFORT)
  B  SAVE UP TO / 45% across the abdomen       small Medium caps over a large Light figure: the offer leads by
                                               size, the thin strokes keep the picture clean
  C  logo / FREE ONGKIR - VOUCHER NEW BUYER 5K on the thighs below the hems   (FALKE / GERMANY 1895)
Landmarks come from the photo (axis, nipple line via the chest band, navel band, boxer waistband and hems).
Usage: TB_FONTS=<font dir>/ python3 compose_1212_falke.py PHOTO CUTOUT OUT [k]"""
import sys, os, numpy as np
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from logo import make_logo
from compose_1212 import font, ink, draw, track_to, TNUM
WHITE = (255, 255, 255)
REG, MED, LIG, ARR, ARB = "ZalandoSansExpanded-Regular.ttf", "ZalandoSansExpanded-Medium.ttf", "ZalandoSansExpanded-Light.ttf", "Arimo-Regular.ttf", "Arimo-Bold.ttf"

def lin_after(cv):
    a = np.asarray(cv.convert("L")).astype(np.float32) / 255
    return np.where(a <= 0.04045, a / 12.92, ((a + 0.055) / 1.055) ** 2.4)

def build(photo, cutout, out, k=1, W=1080, H=1620, M=65):
    g = lambda v: int(round(v * k)); W, H, M = W * k, H * k, M * k
    cv = Image.open(photo).convert("RGB").resize((W, H), Image.LANCZOS).convert("RGBA")
    sub = np.asarray(Image.open(cutout).split()[3].resize((W, H), Image.LANCZOS)) > 128
    Lr = np.asarray(cv.convert("L")).astype(np.float32) / 255
    lin = np.where(Lr <= 0.04045, Lr / 12.92, ((Lr + 0.055) / 1.055) ** 2.4)
    axis = int(np.median(np.where(sub)[1]))
    dark = sub & (Lr < 0.18); rd = dark.sum(1); rows = np.where(rd > 0.25 * W)[0]
    waist, hem = int(rows.min()), int(rows.max())
    print(f"axis {axis} | boxer {waist}-{hem}")
    lay = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)

    # logo top-left on the paper (the left backdrop is the darker side: white holds there), as in Banner 9.9
    lw = g(240); lg = make_logo(WHITE, 8 * k); lg = lg.resize((lw, int(lg.height * lw / lg.width)), Image.LANCZOS)
    lay.paste(lg, (M, M), lg)

    # B first (it sets the scale): SAVE UP TO over 45% in Light on the abdomen
    for sz in range(g(400), g(80), -g(2)):
        fn_ = font(LIG, sz); tn = -0.02 * sz; nw, nh = ink("45", fn_, tn)[2:]
        fp = font(LIG, sz * 0.42); pw = ink("%", fp)[2]; pg = int(sz * 0.05)
        if nh <= 0.105 * H and nw + pg + pw <= 0.50 * W: break
    bw = nw + pg + pw
    fb = font(MED, g(24)); tb = 0.42 * fb.size; fbw, bh = ink("SAVE UP TO", fb, tb)[2:]
    gb = int(bh * 1.4); blk = bh + gb + nh

    # A: 12.12 over MEGA SALE on two lines (one line ran 64% of the width). 12.12 in Light (the same voice as 45) at 0.58x its cap,
    # MEGA SALE in Medium caps tracked to the exact width of 12.12: a justified pair, the date reads first.
    for sz in range(g(300), g(40), -1):
        fa = font(LIG, sz); ta = -0.01 * sz; aw, ah = ink("12.12", fa, ta, TNUM)[2:]
        if ah <= 0.58 * nh: break
    fm = font(MED, g(34)); tmm = track_to("MEGA SALE", fm, aw); mh = ink("MEGA SALE", fm, tmm)[3]
    ga = int(mh * 1.3); ablk = ah + ga + mh

    # vertical: A on the upper chest, B on the abdomen, the space between them larger than inside either
    ay = int(0.215 * H)
    by = int(waist - g(70) - blk)
    draw(d, "12.12", fa, axis - aw // 2, ay, ta, WHITE, TNUM)
    draw(d, "MEGA SALE", fm, axis - aw // 2, ay + ah + ga, tmm, WHITE)
    draw(d, "SAVE UP TO", fb, axis - fbw // 2, by, tb, WHITE)
    ny = by + bh + gb; x_n = axis - bw // 2
    draw(d, "45", fn_, x_n, ny, tn, WHITE); draw(d, "%", fp, x_n + nw + pg, ny, 0, WHITE)
    ah = ablk

    # C: services on one row at the bottom, each with its icon, large enough to read on a phone
    import badges
    fs = font(ARB, g(28)); ts = 0.06 * fs.size; ib = g(52); gi = g(14); sep = g(64)
    items = [(badges.truck, "FREE ONGKIR"), (badges.ticket, "VOUCHER NEW BUYER 5K")]
    widths = [ib + gi + ink(t, fs, ts)[2] for _, t in items]; rw = sum(widths) + sep
    cy0 = int(hem + (H - M - hem - ib) / 2); cb = ib; x = axis - rw // 2; capH = ink("H", fs)[3]
    for (icon, t), wdt in zip(items, widths):
        ic = np.asarray(icon(ib)).astype(np.int32); ic[..., :3] = np.clip(295 - ic[..., :3], 0, 255)
        ic = Image.fromarray(ic.astype(np.uint8), "RGBA"); lay.paste(ic, (x, cy0), ic)
        draw(d, t, fs, x + ib + gi, cy0 + (ib - capH) / 2, ts, WHITE); x += wdt + sep

    m = np.asarray(lay.split()[3]) > 128
    def cr(y0, y1):
        mm = m.copy(); mm[:y0] = False; mm[y1:] = False; v = lin[mm]; return 1.05 / (np.percentile(v, 95) + 0.05)
    print(f"A 12.12 {fa.size}px {aw}x{ah}@{ay} | B 45 {fn_.size}px {bw}x{nh}@{ny} | C row {rw}px @{cy0} | gaps A-B {by - ay - ah}, B-waist {waist - ny - nh}")
    # soft shade under the type (no edge, no frame): 38% #141414, blurred, so white holds on the lit skin
    from PIL import ImageFilter
    sa = lay.split()[3].filter(ImageFilter.GaussianBlur(g(7))).point(lambda v: int(v * 0.38))
    shade = Image.new("RGBA", (W, H), (20, 20, 20, 0)); shade.putalpha(sa)
    cv.alpha_composite(shade)
    sh_lin = lin_after(cv); m2 = m
    v = lambda y0, y1: (lambda mm: 1.05 / (np.percentile(sh_lin[mm], 95) + 0.05))(np.pad(m2[y0:y1], ((y0, H - y1), (0, 0))))
    print(f"after shade: A {v(ay, ay + ah):.1f} | B {v(by, ny + nh):.1f} | C {v(cy0, cy0 + cb):.1f}")
    cv.alpha_composite(lay)
    (cv.convert("RGB").save(out, quality=92, optimize=True, progressive=True) if out.endswith(".jpg") else cv.convert("RGB").save(out))

if __name__ == "__main__":
    a = sys.argv; build(a[1], a[2], a[3], k=int(a[4]) if len(a) > 4 else 1)
