"""Toni Black "Season's Finest", final layout (v4), on the re-posed photo with the long-exposure walkers.
Top (kept from v1, never criticised): logo top centre; CHRISTMAS & YEAR-END OFFERS tracked caps; Season's in Zalando
Light Italic flush with FINEST; FINEST in Zalando Black across the measure, set behind his head.
Bottom (rebuilt): one centred stack on his axis, clear of his feet: UP TO tracked caps, 45 in Zalando Black with a
superior % (a bookend to FINEST), and the services row with disc icons as approved in the 12.12 banner.
The photo is lifted by D px (empty wall cut at the top, empty floor stretched at the bottom) to give the stack room.
Usage: TB_FONTS=<font dir>/ python3 compose_xmas_final.py PHOTO CUTOUT OUT [k]"""
import sys, os, numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import grey_erosion, gaussian_filter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from logo import make_logo
from compose_1212 import font, ink, draw
import badges
C = (40, 40, 40)
BLK, MED, LIT, ARB = "ZalandoSansExpanded-Black.ttf", "ZalandoSansExpanded-Medium.ttf", "ZalandoSansExpanded-LightItalic.ttf", "Arimo-Bold.ttf"

def lifted(im, W, H, D, floor_from):
    top = im.crop((0, D, W, floor_from)); bot = im.crop((0, floor_from, W, H)).resize((W, H - floor_from + D), Image.BICUBIC)
    out = Image.new(im.mode, (W, H)); out.paste(top, (0, 0)); out.paste(bot, (0, floor_from - D)); return out

def build(photo, cutout, out, k=1, W=1080, H=1920, M=65, D=110):
    g = lambda v: int(round(v * k)); W, H, M, D = W * k, H * k, M * k, D * k
    cv = lifted(Image.open(photo).convert("RGB").resize((W, H), Image.LANCZOS), W, H, D, g(1720)).convert("RGBA")
    alpha = lifted(Image.open(cutout).split()[3].resize((W, H), Image.LANCZOS), W, H, D, g(1720))
    A = np.asarray(alpha) > 128; rows = np.where(A.any(1))[0]; head, feet = int(rows.min()), int(rows.max()); cx = W // 2
    lay = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)

    # top: FINEST behind his head, Season's flush with it, kicker and logo above
    meas = W - 2 * M
    for sz in range(g(400), g(60), -g(2)):
        ff = font(BLK, sz); tf = 0.02 * sz; fw, fh = ink("FINEST", ff, tf)[2:]
        if fw <= meas: break
    fy = head + int(0.30 * fh) - fh
    for sz in range(g(200), g(20), -1):
        fs_ = font(LIT, sz); sh = ink("Season's", fs_)[3]
        if sh <= 0.42 * fh: break
    sy = fy - int(0.38 * fh) - sh; sx = cx - fw // 2
    fk = font(MED, g(20)); tk = 0.50 * fk.size; kw, kh = ink("CHRISTMAS & YEAR-END OFFERS", fk, tk)[2:]
    lw = g(190); lg = make_logo(C, 8 * k); lg = lg.resize((lw, int(lg.height * lw / lg.width)), Image.LANCZOS)
    ly = M; ky = ly + lg.height + (sy - ly - lg.height - kh) // 2
    text = Image.new("RGBA", (W, H), (0, 0, 0, 0)); draw(ImageDraw.Draw(text), "FINEST", ff, cx - fw // 2, fy, tf, C)
    af = np.asarray(alpha).astype(np.float32) / 255
    af = gaussian_filter(grey_erosion(af, size=(g(7), g(7))), g(1.2))
    win = np.zeros((H, W), np.float32); win[: fy + fh + g(10), cx - g(260):cx + g(260)] = 1
    ta = np.asarray(text.split()[3]).astype(np.float32) * (1 - af * win)
    text.putalpha(Image.fromarray(np.clip(ta + 0.5, 0, 255).astype(np.uint8))); lay.alpha_composite(text)
    draw(d, "Season's", fs_, sx, sy, 0, C)
    draw(d, "CHRISTMAS & YEAR-END OFFERS", fk, cx - kw // 2, ky, tk, C)
    lay.paste(lg, (cx - lw // 2, ly), lg)

    # bottom: one centred stack, from the bottom margin up: services row, 45%, UP TO
    base = H - M
    ib = g(52); fb = font(ARB, g(27)); tb = 0.06 * fb.size; lh = ink("H", fb)[3]; gi, gg = g(14), g(56)
    items = [(badges.truck, "FREE ONGKIR"), (badges.ticket, "VOUCHER NEW BUYER 5K")]
    rw = sum(ib + gi + ink(t, fb, tb)[2] for _, t in items) + gg; x = cx - rw // 2; ry = base - ib
    for ic, t in items:
        im_ = ic(ib); lay.paste(im_, (x, ry), im_); draw(d, t, fb, x + ib + gi, ry + (ib - lh) // 2, tb, C); x += ib + gi + ink(t, fb, tb)[2] + gg
    fu = font(MED, g(22)); tu = 0.45 * fu.size; uh = ink("UP TO", fu, tu)[3]; gu = g(22); gn = g(36)
    room = ry - gn - (feet + g(30)) - uh - gu                     # height left for the numerals above the services
    for sz in range(g(300), g(40), -g(2)):
        fn_ = font(BLK, sz); tn = -0.02 * sz; nw, nh = ink("45", fn_, tn)[2:]
        fp = font(BLK, sz * 0.46); pw = ink("%", fp)[2]; pg = int(sz * 0.04)
        if nh <= min(room, 0.80 * fh): break
    ny = ry - gn - nh; nx = cx - (nw + pg + pw) // 2
    draw(d, "45", fn_, nx, ny, tn, C); draw(d, "%", fp, nx + nw + pg, ny, 0, C)
    uw = ink("UP TO", fu, tu)[2]; uy = ny - gu - uh; draw(d, "UP TO", fu, cx - uw // 2, uy, tu, C)

    m = np.asarray(lay.split()[3]) > 128
    Lr = np.asarray(cv.convert("L")).astype(np.float32) / 255; lin = np.where(Lr <= 0.04045, Lr / 12.92, ((Lr + 0.055) / 1.055) ** 2.4)
    def cr(y0, y1):
        mm = np.zeros_like(m); mm[y0:y1] = m[y0:y1]; return (np.percentile(lin[mm], 5) + 0.05) / 0.0712
    print(f"head {head} feet {feet} | FINEST {fw}x{fh} @{fy} | Season's @{sy} | kicker @{ky} | UP TO @{uy} (feet+{uy - feet}) | "
          f"45 {nw + pg + pw}x{nh} @{ny} | services {rw}px @{ry} | type on him below FINEST {int((m & A)[fy + fh:].sum())}px | "
          f"CR top {cr(0, fy + fh):.1f} bottom {cr(uy, base):.1f}")
    cv.alpha_composite(lay)
    rng = np.random.default_rng(7); n = rng.normal(0, 2.6, (H // k, W // k)).astype(np.float32)
    n = np.asarray(Image.fromarray(n, "F").resize((W, H), Image.BICUBIC))
    px = np.asarray(cv.convert("RGB")).astype(np.float32) + n[..., None]
    Image.fromarray(np.clip(px + 0.5, 0, 255).astype(np.uint8)).save(out)

if __name__ == "__main__":
    a = sys.argv; build(a[1], a[2], a[3], k=int(a[4]) if len(a) > 4 else 1)
