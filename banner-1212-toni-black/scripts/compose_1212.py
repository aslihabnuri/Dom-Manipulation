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
    im = Image.new("L", (int(f.size * (len(t) + 2)), int(f.size * 2)), 0); d = ImageDraw.Draw(im); x = f.size // 2
    for ch in t: d.text((x, f.size // 2), ch, font=f, fill=255, features=feat); x += d.textlength(ch, font=f, features=feat) + trk
    a = np.asarray(im) > 100; ys = np.where(a.any(1))[0]; xs = np.where(a.any(0))[0]
    return xs.min() - f.size // 2, ys.min() - f.size // 2, xs.max() - xs.min() + 1, ys.max() - ys.min() + 1
def draw(d, t, f, x, ytop, trk=0, fill=C, feat=None):
    dx, dy, w, h = ink(t, f, trk, feat); xx = x - dx
    for ch in t: d.text((xx, ytop - dy), ch, font=f, fill=fill, features=feat); xx += d.textlength(ch, font=f, features=feat) + trk
    return w, h
def track_to(t, f, width, feat=None):
    """Tracking that makes the ink of t exactly `width` wide."""
    w0 = ink(t, f, 0, feat)[2]; return (width - w0) / max(1, len(t) - 1)

def even_backdrop(cv, sub):
    """Lift the studio fall-off on the left so the type reads evenly. Only columns left of the man change: each is
    multiplied in linear light (all three channels alike, so hue, grain and paper texture are kept) up to the level of
    the backdrop next to him."""
    from scipy.ndimage import uniform_filter1d
    a = np.asarray(cv.convert("RGB")).astype(np.float32) / 255
    lin = np.where(a <= 0.04045, a / 12.92, ((a + 0.055) / 1.055) ** 2.4)
    Y = lin @ np.array([0.2126, 0.7152, 0.0722], np.float32)
    x0 = int(np.where(sub.any(0))[0].min()) - 8
    col = uniform_filter1d(np.median(Y[:, :x0], axis=0), 41, mode="nearest")
    tgt = np.median(Y[:, x0 - 20:x0]); gain = np.ones(Y.shape[1], np.float32)
    gain[:x0] = np.maximum(1.0, tgt / np.maximum(col, 1e-4))
    out = np.clip(lin * gain[None, :, None], 0, 1)
    srgb = np.where(out <= 0.0031308, out * 12.92, 1.055 * out ** (1 / 2.4) - 0.055)
    return Image.fromarray((srgb * 255 + 0.5).astype(np.uint8)).convert("RGBA")

def build(photo, cutout, out, k=1, W=1080, H=1620, M=65, clear=40):
    g = lambda v: int(round(v * k)); W, H, M = W * k, H * k, M * k
    cv = Image.open(photo).convert("RGB").resize((W, H), Image.LANCZOS).convert("RGBA")
    sub = np.asarray(Image.open(cutout).split()[3].resize((W, H), Image.LANCZOS)) > 128
    halo = binary_dilation(sub, iterations=g(clear))
    cv = even_backdrop(cv, sub)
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
    # headline: 12.12 as wide as the clear column at the top, MEGA SALE tracked to the same measure
    ht = max(M, head)  # the headline starts on the line of his head: the band above is shared headroom
    cw_top = colw(ht, ht + g(260))
    for sz in range(g(300), g(40), -g(2)):
        fd = font(MED, sz); dw, dh = ink("12.12", fd, 0, TNUM)[2:]
        if dw <= cw_top: break
    fm = font(BLD, g(34)); tm = track_to("MEGA SALE", fm, dw); mh = ink("MEGA SALE", fm, tm)[3]
    inner = int(mh * 1.0); hb = dh + inner + mh
    # offer: 45 in Black at the full column width, % at 0.5x set as a superior, SAVE UP TO tracked to the block
    fk = font(BLD, g(34)); kh = ink("SAVE UP TO", fk)[3]
    top_free, bot_free = ht + hb, by
    best = None
    for sz in range(g(700), g(100), -g(4)):
        fn_ = font(BLK, sz); tn = -0.03 * sz; n_w, nh = ink("45", fn_, tn)[2:]
        fp = font(BLK, sz * 0.46); pw, ph = ink("%", fp)[2:]; pg = int(sz * 0.04)
        bw_ = n_w + pg + pw; blk = kh + inner + nh
        oy = (top_free + bot_free) // 2 - blk // 2
        gap_v = oy - top_free
        if gap_v < 2 * inner or bw_ > colw(oy, oy + blk): continue
        if free(M, oy, M + bw_, oy + blk): best = (fn_, tn, n_w, nh, fp, pw, ph, pg, bw_, oy); break
    fn_, tn, n_w, nh, fp, pw, ph, pg, bw_, oy = best
    tk = track_to("SAVE UP TO", fk, bw_)
    draw(d, "SAVE UP TO", fk, M, oy, tk)
    ny = oy + kh + inner
    draw(d, "45", fn_, M, ny, tn); draw(d, "%", fp, M + n_w + pg, ny)
    if not free(M, ht, M + dw, ht + hb): print("WARN headline near the man")
    draw(d, "12.12", fd, M, ht, 0, C, TNUM); draw(d, "MEGA SALE", fm, M, ht + dh + inner, tm)
    lg = make_logo(C, 8 * k); lw = g(210); lg = lg.resize((lw, int(lg.height * lw / lg.width)), Image.LANCZOS)
    lay.paste(lg, (W - M - lw, M), lg)
    for i, (icon, labs) in enumerate(rows):
        ic = icon(bi); yy = by + i * pitch; lay.paste(ic, (M, yy), ic)
        tot = lh * len(labs) + lead * (len(labs) - 1)
        for j, t in enumerate(labs): draw(d, t, fb, M + bi + gap, yy + (bi - tot) / 2 + j * (lh + lead), tb)
    bw = bi + gap + max(ink(t, fb, tb)[2] for _, l in rows for t in l)
    print(f"gaps: headline->offer {oy - top_free}, offer->badges {by - (ny + nh)} | column top {cw_top}")
    nw = bw_
    hit = int(((np.asarray(lay.split()[3]) > 40) & halo).sum())
    L = np.asarray(cv.convert("L")).astype(np.float32) / 255; lin = np.where(L <= 0.04045, L / 12.92, ((L + 0.055) / 1.055) ** 2.4)
    m = np.asarray(lay.split()[3]) > 128; cr = (np.percentile(lin[m], 5) + 0.05) / 0.0712
    cv.alpha_composite(lay)
    print(f"{out}: head y {head}, man x {xs.min()}-{xs.max()} | 12.12 {fd.size} {dw}x{dh} | 45% {fn_.size} {nw}x{nh} at y {oy} | badges {bw}x{pitch + bi} | near man {hit} | charcoal CR worst {cr:.1f}:1")
    (cv.convert("RGB").save(out, quality=92, optimize=True, progressive=True) if out.endswith(".jpg") else cv.convert("RGB").save(out))
    return cv

if __name__ == "__main__":
    a = sys.argv; build(a[1], a[2], a[3], k=int(a[4]) if len(a) > 4 else 1)
