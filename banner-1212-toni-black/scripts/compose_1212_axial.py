"""Toni Black 12.12 Mega Sale, axial layout after "FALKE Underwear.jpeg": a tight, centred torso crop with the type
centred on the body's own axis, an offer block on the chest and the brand block on the thighs below the boxer hems.
Usage: TB_FONTS=<font dir>/ python3 compose_1212_axial.py PHOTO CUTOUT OUT [k]

Type system (one axis, three voices, modular scale ~1.5):
- 12.12 MEGA SALE: Zalando Sans Expanded Medium, caps tracked 0.32 em; its measure sets the block width (the
  reference's DAILY COMFORT line, ~64% of the width).
- SAVE UP TO: Zalando Bold caps tracked to the same measure, quiet.
- 45%: Zalando Black, the one loud figure, % at 0.46x as a superior. It is the largest thing on the page.
- Brand block: logo 6.png large, then FREE ONGKIR - VOUCHER NEW BUYER 5K in Arimo Bold caps, wide tracking (the
  reference's FALKE / GERMANY 1895).
Each block takes the ink (white or #282828) with the better worst-case contrast on the pixels under its own letters:
the chest block sits on the white T-shirt, the brand block on skin and paper."""
import sys, os, numpy as np
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from logo import make_logo
from compose_1212 import font, ink, draw, track_to, BLK, BLD, MED, ARB, TNUM
WHITE, CHAR = (255, 255, 255), (40, 40, 40)

def lin_of(img):
    a = np.asarray(img.convert("L")).astype(np.float32) / 255
    return np.where(a <= 0.04045, a / 12.92, ((a + 0.055) / 1.055) ** 2.4)

def pick_ink(lin, mask):
    v = lin[mask]
    cw = 1.05 / (np.percentile(v, 95) + 0.05); cc = (np.percentile(v, 5) + 0.05) / 0.0712
    return (WHITE, cw) if cw >= cc else (CHAR, cc)

def build(photo, cutout, out, k=1, W=1080, H=1620, M=65):
    g = lambda v: int(round(v * k)); W, H, M = W * k, H * k, M * k
    cv = Image.open(photo).convert("RGB").resize((W, H), Image.LANCZOS).convert("RGBA")
    sub = np.asarray(Image.open(cutout).split()[3].resize((W, H), Image.LANCZOS)) > 128
    L = np.asarray(cv.convert("L")); lin = lin_of(cv)
    # landmarks from the photo: the body's axis, the T-shirt (bright, inside the man), the boxer hems (dark rows)
    xs = np.where(sub)[1]; axis = int(np.median(xs))
    white = sub & (L > 200); dark = sub & (L < 45)
    rw = white.sum(1); rd = dark.sum(1)
    tee_rows = np.where(rw > 0.25 * W)[0]; box_rows = np.where(rd > 0.18 * W)[0]
    tee_top, tee_bot = int(tee_rows.min()), int(tee_rows.max())
    hem = int(box_rows.max())
    print(f"axis {axis} | tee {tee_top}-{tee_bot} | boxer hem {hem}")

    def layer_text(items):
        """items: list of (kind, args, y). Returns RGBA layer and its alpha mask."""
        lay = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
        for fn in items: fn(d, lay)
        return lay, np.asarray(lay.split()[3]) > 128

    # ---- chest block: 12.12 MEGA SALE / SAVE UP TO / 45%  (proportions of the reference: headline cap ~3% of H)
    # the block sits on the chest, between the collar and the armpits, where the shirt (sleeves included) is widest.
    # Every line stays inside the white of the shirt: on the dark arms charcoal drops to 2:1. The headline measure is
    # 88% of the shirt's width there.
    shirt = sub & (L > 170); wid = np.array([(np.ptp(np.where(r)[0]) if r.sum() > 20 else 0) for r in shirt])
    top_ = tee_top + g(60); wmax = wid[top_:top_ + g(400)].max()
    arm = top_ + int(np.argmax(wid[top_ + g(120):] < 0.8 * wmax)) + g(120)
    b0, b1 = tee_top + int(0.14 * (arm - tee_top)), arm - g(10)
    tee_w = int(np.median(wid[b0:b1])); cy = (b0 + b1) // 2
    print(f"chest band {b0}-{b1}, shirt width {tee_w}")
    for sz in range(g(60), g(20), -1):
        fh = font(MED, sz); th = 0.30 * fh.size; hw, hh = ink("12.12 MEGA SALE", fh, th, TNUM)[2:]
        if hw <= 0.88 * tee_w: break
    fk = font(BLD, g(24)); tk = 0.42 * fk.size; kw, kh = ink("SAVE UP TO", fk, tk)[2:]
    # 45%: the one loud figure, cap ~11% of H, never wider than the headline line
    for sz in range(g(420), g(100), -g(2)):
        fn_ = font(BLK, sz); tn = -0.03 * sz; nw, nh = ink("45", fn_, tn)[2:]
        fp = font(BLK, sz * 0.46); pw = ink("%", fp)[2]; pg = int(sz * 0.04)
        if nh <= 0.115 * H and nw + pg + pw <= hw * 0.92: break
    bw = nw + pg + pw
    g1 = int(hh * 1.6); g2 = int(kh * 1.2)                  # space between voices > space inside a voice
    blk = hh + g1 + kh + g2 + nh
    y0 = int(cy - blk / 2)
    x_h = axis - hw // 2; x_k = axis - kw // 2; x_n = axis - bw // 2
    def chest(d, lay, col=None):
        c = col or CHAR
        draw(d, "12.12 MEGA SALE", fh, x_h, y0, th, c, TNUM)
        draw(d, "SAVE UP TO", fk, x_k, y0 + hh + g1, tk, c)
        yn = y0 + hh + g1 + kh + g2
        draw(d, "45", fn_, x_n, yn, tn, c); draw(d, "%", fp, x_n + nw + pg, yn, 0, c)
    _, m1 = layer_text([chest]); c1, cr1 = pick_ink(lin, m1)

    # ---- brand block on the thighs: logo, then the two services on one tracked line (FALKE / GERMANY 1895)
    lw = int(0.34 * W); lg0 = make_logo(WHITE, 8 * k); lgh = int(lg0.height * lw / lg0.width)
    fs = font(ARB, g(21)); line = "FREE ONGKIR  -  VOUCHER NEW BUYER 5K"; ts = 0.18 * fs.size
    sw, sh = ink(line, fs, ts)[2:]
    gb = int(sh * 1.5); bb = lgh + gb + sh
    room0, room1 = hem + g(20), H - M
    if room1 - room0 < bb: print(f"WARN brand block needs {bb}px below the hems, has {room1 - room0}")
    by0 = int(room0 + max(0, (room1 - room0 - bb) / 2))
    def brand(d, lay, col=None):
        c = col or WHITE
        lg = make_logo(c, 8 * k).resize((lw, lgh), Image.LANCZOS); lay.paste(lg, (axis - lw // 2, by0), lg)
        draw(d, line, fs, axis - sw // 2, by0 + lgh + gb, ts, c)
    _, m2 = layer_text([brand]); c2, cr2 = pick_ink(lin, m2)

    lay, _ = layer_text([lambda d, l: chest(d, l, c1), lambda d, l: brand(d, l, c2)])
    cv.alpha_composite(lay)
    print(f"{out}: headline {fh.size}px {hw}x{hh} | 45 {fn_.size}px {bw}x{nh} | chest ink {c1} CR {cr1:.1f} | "
          f"brand at {by0}-{by0 + bb} (hem {hem}) ink {c2} CR {cr2:.1f}")
    (cv.convert("RGB").save(out, quality=92, optimize=True, progressive=True) if out.endswith(".jpg") else cv.convert("RGB").save(out))

if __name__ == "__main__":
    a = sys.argv; build(a[1], a[2], a[3], k=int(a[4]) if len(a) > 4 else 1)
