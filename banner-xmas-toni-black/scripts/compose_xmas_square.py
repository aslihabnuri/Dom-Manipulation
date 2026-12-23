"""Toni Black "Season's Finest", 1:1 layout. Same system as the 9:16 (compose_xmas_final.py), set for a square:
logo top centre, CHRISTMAS & YEAR-END OFFERS, Season's flush with FINEST, FINEST behind his head; UP TO 45% under him
with his feet standing over the top edge of the numerals; the services row at the bottom.
The photo is the square outpaint of the 9:16 photo (prompt 10) with the original pixels pasted back in the middle.
Plain wall above and plain floor below are stretched when the layout needs more than the photo holds.
Usage: TB_FONTS=<font dir>/ python3 compose_xmas_square.py MASTER_RGBA OUT [k] [FINEST_W] [PRICE_H]"""
import sys, os, numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import grey_erosion, gaussian_filter, distance_transform_edt
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from logo import make_logo
from compose_1212 import font, ink, draw
import badges
C = (40, 40, 40)
BLK, MED, LIT, ARB = "ZalandoSansExpanded-Black.ttf", "ZalandoSansExpanded-Medium.ttf", "ZalandoSansExpanded-LightItalic.ttf", "Arimo-Bold.ttf"

def extend(im, top, bot, side, wall=300, floor_from=None):
    """Stretch the plain wall band (rows 0..wall) upward by `top`, the plain floor (rows floor_from..) downward by
    `bot`, and the outer columns sideways by `side`."""
    W, H = im.size
    if top > 0:
        o = Image.new(im.mode, (W, H + top)); o.paste(im.crop((0, 0, W, wall)).resize((W, wall + top), Image.BICUBIC), (0, 0))
        o.paste(im.crop((0, wall, W, H)), (0, wall + top)); im = o; H += top
        if floor_from: floor_from += top
    if bot > 0:
        o = Image.new(im.mode, (W, H + bot)); o.paste(im.crop((0, 0, W, floor_from)), (0, 0))
        o.paste(im.crop((0, floor_from, W, H)).resize((W, H - floor_from + bot), Image.BICUBIC), (0, floor_from)); im = o; H += bot
    if side > 0:
        b = 80; o = Image.new(im.mode, (W + 2 * side, H)); o.paste(im, (side, 0))
        o.paste(im.crop((0, 0, b, H)).resize((b + side, H), Image.BICUBIC), (0, 0))
        o.paste(im.crop((W - b, 0, W, H)).resize((b + side, H), Image.BICUBIC), (W - b + side, 0)); im = o
    return im

def build(master, out, k=1, S=1080, M=65, FW=780, PH=180):
    g = lambda v: int(round(v * k)); S, M = S * k, M * k; cx = S // 2
    src = Image.open(master).convert("RGBA"); A0 = np.asarray(src.split()[3]) > 128
    rows = np.where(A0.any(1))[0]; cols = np.where(A0.any(0))[0]; mh0, mf0 = int(rows.min()), int(rows.max())
    mcx = src.width / 2

    # top stack, from the top margin down: logo, kicker, Season's, FINEST (his head 70% down its height)
    lw = g(170); lg = make_logo(C, 8 * k); lg = lg.resize((lw, int(lg.height * lw / lg.width)), Image.LANCZOS)
    fk = font(MED, g(17)); tk = 0.50 * fk.size; kw, kh = ink("CHRISTMAS & YEAR-END OFFERS", fk, tk)[2:]
    for sz in range(g(400), g(40), -g(1)):
        ff = font(BLK, sz); tf = 0.02 * sz; fw, fh = ink("FINEST", ff, tf)[2:]
        if fw <= g(FW): break
    for sz in range(g(200), g(16), -1):
        fs_ = font(LIT, sz); sh = ink("Season's", fs_)[3]
        if sh <= 0.42 * fh: break
    ly = M; ky = ly + lg.height + g(22); sy = ky + kh + g(26); fy = sy + sh + int(0.24 * fh); head = fy + int(0.70 * fh)

    # bottom stack, from the bottom margin up: services row, the price, his feet over its top edge
    ib = g(44); fb = font(ARB, g(23)); tb = 0.06 * fb.size; lh = ink("H", fb)[3]; gi, gg = g(12), g(48)
    ry = S - M - ib; bot = ry - g(30)
    for sz in range(g(600), g(40), -g(1)):
        fn_ = font(BLK, sz); tn = -0.02 * sz; nw, nh = ink("45", fn_, tn)[2:]
        if nh <= g(PH): break
    fp = font(BLK, sz * 0.46); pw, ph = ink("%", fp)[2:]; pg = int(sz * 0.04)
    ny = bot - nh; feet = ny + int(0.19 * nh)

    # place the photo so his head and feet land on those lines
    s = (feet - head) / (mf0 - mh0)
    top_m = mh0 - head / s; bot_m = mh0 + (S - head) / s; half = (S / 2) / s
    T = max(0, int(np.ceil(-top_m)) + 2); B = max(0, int(np.ceil(bot_m - src.height)) + 2); SD = max(0, int(np.ceil(half - mcx)) + 2)
    # RGB and alpha apart: PIL premultiplies an RGBA resize, which would blacken the wall around him
    rgb = extend(src.convert("RGB"), T, B, SD, floor_from=mf0 + 120); al = extend(src.split()[3], T, B, SD, floor_from=mf0 + 120)
    X0 = mcx + SD - half; Y0 = top_m + T; box = (X0, Y0, X0 + S / s, Y0 + S / s)
    cv = rgb.resize((S, S), Image.LANCZOS, box=box).convert("RGBA"); alpha = al.resize((S, S), Image.LANCZOS, box=box)
    A = np.asarray(alpha) > 128; rr = np.where(A.any(1))[0]; head_r, feet_r = int(rr.min()), int(rr.max())
    lay = Image.new("RGBA", (S, S), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)

    text = Image.new("RGBA", (S, S), (0, 0, 0, 0)); draw(ImageDraw.Draw(text), "FINEST", ff, cx - fw // 2, fy, tf, C)
    af = np.asarray(alpha).astype(np.float32) / 255
    af = gaussian_filter(grey_erosion(af, size=(g(5), g(5))), g(1.0))
    win = np.zeros((S, S), np.float32); win[: fy + fh + g(8), cx - g(200):cx + g(200)] = 1
    ta = np.asarray(text.split()[3]).astype(np.float32) * (1 - af * win)
    text.putalpha(Image.fromarray(np.clip(ta + 0.5, 0, 255).astype(np.uint8))); lay.alpha_composite(text)
    draw(d, "Season's", fs_, cx - fw // 2, sy, 0, C)
    draw(d, "CHRISTMAS & YEAR-END OFFERS", fk, cx - kw // 2, ky, tk, C)
    lay.paste(lg, (cx - lw // 2, ly), lg)

    items = [(badges.truck, "FREE ONGKIR"), (badges.ticket, "VOUCHER NEW BUYER 5K")]
    rw = sum(ib + gi + ink(t, fb, tb)[2] for _, t in items) + gg; x = cx - rw // 2
    for ic, t in items:
        im_ = ic(ib); lay.paste(im_, (x, ry), im_); draw(d, t, fb, x + ib + gi, ry + (ib - lh) // 2, tb, C); x += ib + gi + ink(t, fb, tb)[2] + gg
    for usz in range(g(80), g(8), -1):
        fu = font(MED, usz); tu = 0.14 * usz; uw = max(ink(t, fu, tu)[2] for t in ("UP", "TO")); uh = ink("UP", fu, tu)[3]
        if 2 * uh + int(uh * 0.5) <= ph: break
    ug = int(uh * 0.5); upg = g(14)
    lw_ = uw + upg + nw + pg + pw; lx = cx - lw_ // 2; nx = lx + uw + upg
    price = Image.new("RGBA", (S, S), (0, 0, 0, 0)); dp = ImageDraw.Draw(price)
    draw(dp, "UP", fu, lx, ny, tu, C); draw(dp, "TO", fu, lx, ny + uh + ug, tu, C)
    draw(dp, "45", fn_, nx, ny, tn, C); draw(dp, "%", fp, nx + nw + pg, ny, 0, C)
    a0 = np.asarray(alpha).astype(np.float32) / 255
    a2 = np.clip((a0 - 0.15) / 0.45, 0, 1); a2 = a2 * a2 * (3 - 2 * a2); af2 = gaussian_filter(a2, g(0.6))
    pa = np.asarray(price.split()[3]).astype(np.float32)
    price.putalpha(Image.fromarray(np.clip(pa * (1 - af2) + 0.5, 0, 255).astype(np.uint8)))
    ramp = (a0 > 0.02) & (a0 < 0.97) & (pa > 0)
    if ramp.any():
        _, (iy, ix) = distance_transform_edt(a0 < 0.97, return_indices=True)
        px0 = np.asarray(cv.convert("RGB")).copy(); px0[ramp] = px0[iy[ramp], ix[ramp]]; cv = Image.fromarray(px0).convert("RGBA")
    lay.alpha_composite(price)
    print(f"scale {s:.3f} ext T{T} B{B} S{SD} | head {head_r} feet {feet_r} (model {feet_r - head_r}px) | FINEST {fw}x{fh} @{fy} | "
          f"Season's @{sy} | kicker @{ky} | price {lw_}x{nh} @{ny} (feet over it {feet_r - ny}px) | services {rw}px @{ry}")
    cv.alpha_composite(lay)
    rng = np.random.default_rng(7); n = rng.normal(0, 2.6, (S // k, S // k)).astype(np.float32)
    n = np.asarray(Image.fromarray(n, "F").resize((S, S), Image.BICUBIC))
    px = np.asarray(cv.convert("RGB")).astype(np.float32) + n[..., None]
    Image.fromarray(np.clip(px + 0.5, 0, 255).astype(np.uint8)).save(out)

if __name__ == "__main__":
    a = sys.argv
    build(a[1], a[2], k=int(a[3]) if len(a) > 3 else 1, FW=int(a[4]) if len(a) > 4 else 780, PH=int(a[5]) if len(a) > 5 else 180)
