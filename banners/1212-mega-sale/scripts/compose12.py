"""MEGA SALE 12.12 banner in the style of '12.12 Referensi.jpeg': an arched headline rising out of the glass
(the last line sinks behind the glass rim), lime type on a darkened wall, offer block on the free wall.
Usage: compose12.py '{json}'"""
import sys, os, json, math
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont
sys.path.insert(0, "/home/user/Dom-Manipulation/banners/10.10-ube")
from ptools import *
from compose import vector_45pct
L = json.loads(sys.argv[1]); CW, CH = L["size"]
LIME = tuple(L.get("lime", (226, 234, 96))); SOFT = (244, 242, 236)
cv = Image.open(L["bg"]).convert("RGB").resize((CW * K, CH * K), Image.LANCZOS).convert("RGBA")
boxes = {}

def arched(word, cap_h, width, arc, rot, colour):
    """Render a word with an arch (frown) warp: target cap height + target width (horizontal scale)."""
    size = cap_h / 0.65 * K
    fnt = ImageFont.truetype(BOLD, int(size)); top = fnt.getbbox("H")[1]; ch = fnt.getbbox("H")[3] - top
    tr = L.get("tr", 0.0) * size
    w0 = int(sum(fnt.getlength(c) for c in word) + tr * (len(word) - 1)) + 4
    pad = int(arc * K + 20 * K)
    im = Image.new("L", (w0, int(ch + 2 * pad)), 0); d = ImageDraw.Draw(im); x = 0
    for c in word:
        d.text((x, pad - top), c, font=fnt, fill=255); x += fnt.getlength(c) + tr
    im = im.resize((int(width * K), im.height), Image.LANCZOS)            # condense/expand to the target width
    a = np.asarray(im).astype(np.float32); h, w = a.shape
    u = np.arange(w)[None, :] / max(1, w - 1); yy = np.arange(h)[:, None]
    mapy = (yy + arc * K * np.sin(np.pi * u)).astype(np.float32); mapx = np.repeat(np.arange(w, dtype=np.float32)[None, :], h, axis=0)
    warped = cv2.remap(a, mapx, mapy, cv2.INTER_LINEAR, borderValue=0)
    m = Image.fromarray(warped.astype(np.uint8)).rotate(rot, resample=Image.BICUBIC, expand=True)
    lay = Image.new("RGBA", m.size, colour + (255,)); lay.putalpha(m)
    return lay, pad

# ---------- headline ----------
gx = L["glass_cx"]; y = L["head_bottom"]; lines = L["lines"]       # listed top -> bottom; stacked upward from the rim
placed = []
for i, ln in reversed(list(enumerate(lines))):
    lay, pad = arched(ln["t"], ln["cap"], ln["w"], ln.get("arc", 14), ln.get("rot", 0), LIME)
    ox = gx + ln.get("dx", 0) - lay.width / K / 2
    oy = y - ln["cap"] - pad / K - (lay.height / K - (ln["cap"] + 2 * pad / K)) / 2
    placed.append((i, lay, ox, oy)); y = y - ln["cap"] - L.get("lead", 16) - ln.get("arc", 14) * 0.55
# the bottom line sinks behind the glass: inside the glass outline below the rim it is seen through glass
rim = L["rim_y"]; gx0, gx1 = L["glass_x"]
for i, lay, ox, oy in sorted(placed):
    a = np.asarray(lay).astype(np.float32).copy()
    if i == len(lines) - 1:
        Y = (np.arange(a.shape[0])[:, None] / K + oy); X = (np.arange(a.shape[1])[None, :] / K + ox)
        inside = (X > gx0) & (X < gx1) & (Y > rim)
        fade = np.clip(1 - (Y - rim) / L.get("sink", 60), L.get("through", 0.0), 1)
        a[..., 3] *= np.where(inside, fade * L.get("glass_op", 0.55), 1.0)
    cv.alpha_composite(Image.fromarray(a.astype(np.uint8), "RGBA"), (int(ox * K), int(oy * K)))
    boxes[f"h{i}"] = (ox, oy, ox + lay.width / K, oy + lay.height / K)
head_top = min(b[1] for k, b in boxes.items() if k.startswith("h"))
# droplets (like the reference's little splashes)
d = ImageDraw.Draw(cv)
for (dx, dy, r, ang) in L.get("drops", []):
    cx, cy = dx * K, dy * K; R = r * K
    pts = [(cx + R * math.cos(t) , cy + R * math.sin(t)) for t in np.linspace(0, 2 * math.pi, 40)]
    tip = (cx + 2.3 * R * math.cos(math.radians(ang)), cy + 2.3 * R * math.sin(math.radians(ang)))
    d.ellipse([cx - R, cy - R, cx + R, cy + R], fill=LIME)
    n = (math.cos(math.radians(ang + 90)), math.sin(math.radians(ang + 90)))
    d.polygon([(cx + n[0] * R * 0.92, cy + n[1] * R * 0.92), tip, (cx - n[0] * R * 0.92, cy - n[1] * R * 0.92)], fill=LIME)
# logo (white) above the headline, right aligned
lg = logo_rgba(ROOT + "/assets/logo01.jpg"); a = np.asarray(lg).copy(); a[..., :3] = np.where((a[..., :3].max(axis=2) < 140)[..., None], 245, a[..., :3]); lg = Image.fromarray(a, "RGBA")
lw = L.get("logo_w", 140) * K; lg = lg.resize((int(lw), int(lg.height * lw / lg.width)), Image.LANCZOS)
lx, ly = L["logo"]; cv.alpha_composite(lg, (int(lx * K), int(ly * K))); boxes["logo"] = (lx, ly, lx + lw / K, ly + lg.height / K)
# ---------- offer block ----------
O = L["offer"]; X = O["x"]; y = O["y"]; RA = O.get("align") == "right"
def ax(w): return (X - w) if RA else X
fl = f(BOLD, O.get("label", 34)); wl = sum(fl.getlength(c) for c in "DISC UP TO") / K + 5 * 9
text(cv, ax(wl), y, "DISC UP TO", fl, 5, LIME); boxes["DISC UP TO"] = (ax(wl), y, ax(wl) + wl, y + cap(fl)); y += cap(fl) + O.get("g1", 16)
fb = ImageFont.truetype(BOLD, 100); b5 = fb.getbbox("5"); em = (b5[3] - b5[1]) / 100
pct, Hh = vector_45pct(O["digit_h"] / em * K, LIME); px = (X + 4 - pct.width / K) if RA else X - 4
cv.alpha_composite(pct, (int(px * K), int(y * K)))
boxes["45%"] = (px, y, px + pct.width / K, y + pct.height / K); y += pct.height / K + O.get("g2", 30)
fo = f(DEMI, O.get("body", 34)); ih = O.get("icon_h", 30)
for i, (kind, s) in enumerate([("truck", "Free ongkir"), ("ticket", "Voucher 15rb")]):
    yy = y + i * O.get("lead", 50); ic = icon(kind, ih, SOFT); wt = sum(fo.getlength(c) for c in s) / K + 0.3 * (len(s) - 1)
    x0 = ax(ic.width / K + 14 + wt)
    cv.alpha_composite(ic, (int(x0 * K), int((yy + cap(fo) / 2 - ih / 2) * K)))
    text(cv, x0 + ic.width / K + 14, yy, s, fo, 0.3, SOFT); boxes[f"b{i}"] = (x0, yy - 4, x0 + ic.width / K + 14 + wt, yy + cap(fo) + 4)
print({k: tuple(round(v) for v in b) for k, b in boxes.items()}, "| 45% digit h", round(Hh / K))
out = cv.convert("RGB").resize((CW, CH), Image.LANCZOS)
a = np.asarray(out).astype(np.float32) + np.random.default_rng(11).normal(0, 0.8, (CH, CW, 1))
out = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
for q in (94, 92, 90):
    out.save(L["out"], quality=q, optimize=True, progressive=True, subsampling=0)
    if os.path.getsize(L["out"]) <= 2_000_000: break
json.dump({k: [float(v) for v in b] for k, b in boxes.items()}, open(L["out"] + ".boxes.json", "w"))
print("saved", L["out"], out.size, os.path.getsize(L["out"]), "bytes")
