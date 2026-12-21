"""Toni Black 12.12 Mega Sale banner on a black-and-white studio photo (after "FALKE Underwear.jpeg").
Usage: TB_FONTS=<dir with Zalando/Arimo static TTFs>/ python3 compose_1212.py PHOTO CUTOUT OUT [k]
k=1 -> 1080x1620, k=2 -> 2160x3240.
Layout (the man stands right of centre; the backdrop is empty above him and on his left):
- Top band: 12.12 (Zalando Medium, tabular figures) over MEGA SALE (Zalando Bold, tracked to the width of 12.12);
  logo 6.png in #282828 top-right, its top on the cap line of 12.12.
- Left of his torso: SAVE UP TO (Zalando Bold, wide tracking as in the reference) over 45% (Zalando Black), the
  largest that keeps 40 px clear of him; the dominant element.
- Bottom-left: FREE ONGKIR and VOUCHER / NEW BUYER 5K badges, flush left, last line on the bottom margin.
All type #282828 on the light backdrop; nothing within `clear` px of the man."""
import sys, os, numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy.ndimage import binary_dilation
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from logo import make_logo
import badges
F = os.environ.get("TB_FONTS", "fonts/static/"); C = (40, 40, 40)
BLK, BLD, MED, ARB = "ZalandoSansExpanded-Black.ttf", "ZalandoSansExpanded-Bold.ttf", "ZalandoSansExpanded-Medium.ttf", "Arimo-Bold.ttf"
TNUM = ["tnum"]
def font(n, s): return ImageFont.truetype(F + n, int(s))
def ink(t, f, trk=0, feat=None):
    im = Image.new("L", (int(f.size * (len(t) + 2) + abs(trk) * len(t)), int(f.size * 2)), 0); d = ImageDraw.Draw(im); x = f.size // 2
    for ch in t: d.text((x, f.size // 2), ch, font=f, fill=255, features=feat); x += d.textlength(ch, font=f, features=feat) + trk
    a = np.asarray(im) > 100; ys = np.where(a.any(1))[0]; xs = np.where(a.any(0))[0]
    return xs.min() - f.size // 2, ys.min() - f.size // 2, xs.max() - xs.min() + 1, ys.max() - ys.min() + 1
def draw(d, t, f, x, ytop, trk=0, fill=None, feat=None):
    fill = fill or C
    dx, dy, w, h = ink(t, f, trk, feat); xx = x - dx
    for ch in t: d.text((xx, ytop - dy), ch, font=f, fill=fill, features=feat); xx += d.textlength(ch, font=f, features=feat) + trk
    return w, h
def track_to(t, f, width, feat=None):
    """Tracking that makes the ink of t exactly `width` wide."""
    w0 = ink(t, f, 0, feat)[2]; return (width - w0) / max(1, len(t) - 1)

INK = os.environ.get("TB_INK", "white")  # white type as in Banner 9.9 and the FALKE reference; "charcoal" for light paper
if INK == "white": C = (255, 255, 255)

def even_backdrop(cv, sub, k=1, M=65, clear=40):
    """Even the paper behind the type. The studio light falls off toward the top, bottom and left, so the type column
    would sit on anything from L 93 to L 167. A smooth light-falloff field is applied to the WHOLE picture (in linear
    light, all channels alike): per row it brings the paper in the type column to one level (Y 0.17 for white type,
    >= 4.5:1 against #FFFFFF; Y 0.36 for charcoal), and across the width it fades to no change at the middle of the
    man. Because the field is smooth and ignores his outline, it reads as the key light falling off to the left and
    leaves no halo or step around him."""
    from scipy.ndimage import gaussian_filter1d
    a = np.asarray(cv.convert("RGB")).astype(np.float32) / 255
    lin = np.where(a <= 0.04045, a / 12.92, ((a + 0.055) / 1.055) ** 2.4)
    Y = lin @ np.array([0.2126, 0.7152, 0.0722], np.float32)
    H, W = Y.shape; xs_ = np.where(sub.any(0))[0]; x_in = int(np.percentile(np.where(sub)[1], 5)) - clear * k
    x_mid = int(np.median(np.where(sub)[1]))
    colY = np.median(Y[:, M * k:max(M * k + 10, x_in)], axis=1)
    colY = gaussian_filter1d(colY, 90 * k, mode="nearest")
    tgt = 0.17 if INK == "white" else 0.36
    gy = np.clip(tgt / np.maximum(colY, 1e-4), 0.55, 1.6)
    u = np.clip((np.arange(W) - x_in) / max(1, x_mid - x_in), 0, 1); w = 1 - u * u * (3 - 2 * u)   # smoothstep
    gain = 1 + (gy[:, None] - 1) * w[None, :]
    out = np.clip(lin * gain[..., None], 0, 1)
    srgb = np.where(out <= 0.0031308, out * 12.92, 1.055 * out ** (1 / 2.4) - 0.055)
    return Image.fromarray((srgb * 255 + 0.5).astype(np.uint8)).convert("RGBA")

def ink_icon(ic):
    """badges.py draws a charcoal disc with a white line icon; for white type the disc is white and the line charcoal."""
    if INK != "white": return ic
    a = np.asarray(ic).astype(np.int32); a[..., :3] = np.clip(295 - a[..., :3], 0, 255)
    return Image.fromarray(a.astype(np.uint8), "RGBA")

def build(photo, cutout, out, k=1, W=1080, H=1620, M=65, clear=40):
    g = lambda v: int(round(v * k)); W, H, M = W * k, H * k, M * k
    cv = Image.open(photo).convert("RGB").resize((W, H), Image.LANCZOS).convert("RGBA")
    sub = np.asarray(Image.open(cutout).split()[3].resize((W, H), Image.LANCZOS)) > 128
    halo = binary_dilation(sub, iterations=g(clear))
    cv = even_backdrop(cv, sub, k, M // k, clear)
    def free(x0, y0, x1, y1): return not halo[max(0, int(y0)):int(y1), max(0, int(x0)):int(x1)].any()
    ys, xs = np.where(sub); head = ys.min()
    lay = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    def colw(y0, y1):
        """Widest run from the left margin that stays clear of the man between y0 and y1."""
        band = halo[max(0, int(y0)):int(y1), M:]; hitc = np.where(band.any(0))[0]
        return int(hitc.min()) if len(hitc) else W - 2 * M
    # badges first: they sit on the bottom margin and fix the floor of the column
    bi = g(54); fb = font(ARB, g(25)); tb = 0.08 * fb.size; lh = ink("H", fb)[3]; lead = int(lh * 0.6); gap = g(14); pitch = bi + g(20)
    rows = ((badges.truck, ["FREE ONGKIR"]), (badges.ticket, ["VOUCHER", "NEW BUYER 5K"]))
    by = H - M - (pitch + bi)
    # logo top-left as in Banner 9.9; it opens the column
    lg = make_logo(C, 8 * k); lw = g(250); lg = lg.resize((lw, int(lg.height * lw / lg.width)), Image.LANCZOS)
    lay.paste(lg, (M, M), lg); lgb = M + lg.height
    # four groups down the left column (logo, headline, offer, badges) with three EQUAL gaps: one rhythm, no cluster
    # and no single hole. Sizes depend on the clear width at each height, so solve by fixed-point iteration.
    fm = font(BLD, g(34)); fk = font(BLD, g(34)); kh = ink("SAVE UP TO", fk)[3]; mh = ink("MEGA SALE", fm)[3]
    inner = int(mh * 1.0)
    def headline(y, cap=None):
        for sz in range(g(300), g(40), -g(2)):
            f = font(MED, sz); w_, h_ = ink("12.12", f, 0, TNUM)[2:]
            if (cap is None or h_ <= cap) and w_ <= colw(y, y + h_ + inner + mh) and free(M, y, M + w_, y + h_ + inner + mh):
                return f, w_, h_
    def offer(y):
        for sz in range(g(700), g(100), -g(4)):
            f = font(BLK, sz); tn_ = -0.03 * sz; n_w_, nh_ = ink("45", f, tn_)[2:]
            fp_ = font(BLK, sz * 0.46); pw_ = ink("%", fp_)[2]; pg_ = int(sz * 0.04); bw2 = n_w_ + pg_ + pw_
            blk_ = kh + inner + nh_
            if bw2 <= colw(y, y + blk_) and free(M, y, M + bw2, y + blk_): return f, tn_, n_w_, nh_, fp_, pg_, bw2, blk_
    ht = lgb + g(200); oy = ht + g(400)
    for _ in range(8):
        fn_, tn, n_w, nh, fp, pg, bw_, blk = offer(oy)
        fd, dw, dh = headline(ht, cap=0.68 * nh)          # the offer stays the dominant figure
        hb = dh + inner + mh
        gp = (by - lgb - hb - blk) // 3
        ht, oy = lgb + gp, lgb + gp + hb + gp
    tm = track_to("MEGA SALE", fm, dw)
    draw(d, "12.12", fd, M, ht, 0, C, TNUM); draw(d, "MEGA SALE", fm, M, ht + dh + inner, tm)
    tk = track_to("SAVE UP TO", fk, bw_)
    draw(d, "SAVE UP TO", fk, M, oy, tk); ny = oy + kh + inner
    draw(d, "45", fn_, M, ny, tn); draw(d, "%", fp, M + n_w + pg, ny)
    top_free = lgb
    for i, (icon, labs) in enumerate(rows):
        ic = ink_icon(icon(bi)); yy = by + i * pitch; lay.paste(ic, (M, yy), ic)
        tot = lh * len(labs) + lead * (len(labs) - 1)
        for j, t in enumerate(labs): draw(d, t, fb, M + bi + gap, yy + (bi - tot) / 2 + j * (lh + lead), tb)
    bw = bi + gap + max(ink(t, fb, tb)[2] for _, l in rows for t in l)
    print(f"gaps: logo->headline {ht - lgb}, headline->offer {oy - ht - hb}, offer->badges {by - oy - blk}")
    nw = bw_
    hit = int(((np.asarray(lay.split()[3]) > 40) & halo).sum())
    L = np.asarray(cv.convert("L")).astype(np.float32) / 255; lin = np.where(L <= 0.04045, L / 12.92, ((L + 0.055) / 1.055) ** 2.4)
    m = np.asarray(lay.split()[3]) > 128; cr = (1.05 / (np.percentile(lin[m], 95) + 0.05)) if INK == "white" else (np.percentile(lin[m], 5) + 0.05) / 0.0712
    cv.alpha_composite(lay)
    print(f"{out}: head y {head}, man x {xs.min()}-{xs.max()} | 12.12 {fd.size} {dw}x{dh} | 45% {fn_.size} {nw}x{nh} at y {oy} | badges {bw}x{pitch + bi} | near man {hit} | {INK} CR worst {cr:.1f}:1")
    (cv.convert("RGB").save(out, quality=92, optimize=True, progressive=True) if out.endswith(".jpg") else cv.convert("RGB").save(out))
    return cv

if __name__ == "__main__":
    a = sys.argv; build(a[1], a[2], a[3], k=int(a[4]) if len(a) > 4 else 1)
