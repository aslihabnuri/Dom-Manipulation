"""MEGA SALE 12.12 in the style of 'Red and Pink Minimalist Typography Drink Promotion Instagram Story':
plain tinted background, big serif word + overlapping script word, cut-out drink with floating ingredients,
real products in front, short offer lines, outline pill, logo at the bottom. Usage: compose_story.py '{json}'"""
import sys, os, json, math
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from ptools import icon, logo_rgba, ROOT
FD = ROOT + "/fonts_dl/"
SERIF, SCRIPT, SANS_M, SANS_SB = FD + "PlayfairDisplay[wght].ttf", FD + "GreatVibes-Regular.ttf", FD + "Poppins-Medium.ttf", FD + "Poppins-SemiBold.ttf"
L = json.loads(sys.argv[1]); W, H = L["size"]; K = 2
BG = tuple(L.get("bg", (238, 228, 247))); INK = tuple(L.get("ink", (84, 30, 118)))
cv = Image.new("RGBA", (W * K, H * K), BG + (255,))
boxes = {}
def F(path, size): return ImageFont.truetype(path, int(round(size * K)))
def bb(fnt, s): b = fnt.getbbox(s); return b
def draw_c(s, fnt, cx, top, fill=INK, tr=0, stroke=0, key=None):
    """centred text, `top` = top of the ink box (design px)"""
    d = ImageDraw.Draw(cv)
    if tr:
        w = sum(fnt.getlength(c) for c in s) + tr * K * (len(s) - 1); x = cx * K - w / 2; b = fnt.getbbox("H")
        for c in s: d.text((x, top * K - b[1]), c, font=fnt, fill=fill); x += fnt.getlength(c) + tr * K
        box = (cx - w / 2 / K, top, cx + w / 2 / K, top + (b[3] - b[1]) / K)
    else:
        b = fnt.getbbox(s, stroke_width=stroke * K); w = b[2] - b[0]
        d.text((cx * K - w / 2 - b[0], top * K - b[1]), s, font=fnt, fill=fill, stroke_width=int(stroke * K), stroke_fill=BG + (255,))
        box = (cx - w / 2 / K, top, cx + w / 2 / K, top + (b[3] - b[1]) / K)
    if key: boxes[key] = box
    return box

# ---------- soft glow behind the drink ----------
D = L["drink"]; gcx, gcy = D["cx"], D["cy"]
g = np.zeros((H, W), np.float32); cv2.ellipse(g, (int(gcx), int(gcy)), (int(D["w"] * 0.42), int(D["w"] * 0.42)), 0, 0, 360, 1, -1)
g = cv2.GaussianBlur(g, (0, 0), D["w"] * 0.16)
glow = np.array(L.get("glow", (247, 222, 246)), np.float32)
base = np.asarray(cv.convert("RGB").resize((W, H))).astype(np.float32)
base = base * (1 - g[..., None] * 0.85) + glow * g[..., None] * 0.85
cv = Image.fromarray(np.clip(base, 0, 255).astype(np.uint8)).resize((W * K, H * K), Image.LANCZOS).convert("RGBA")

# ---------- headline ----------
T = L["type"]; cx = T.get("cx", W / 2)
eb = draw_c("12.12", F(SANS_SB, T["eyebrow"]), cx, T["eyebrow_y"], tr=T.get("eyebrow_tr", 12), key="12.12")
mega = draw_c("MEGA", F(SERIF, T["serif"]), cx, T["serif_y"], key="MEGA")
fs = F(SCRIPT, T["script"])
sale = draw_c("Sale", fs, cx + T.get("script_dx", 60), T["script_y"], stroke=T.get("script_stroke", 5), key="Sale")

# ---------- shadows under drink and products ----------
shadow = np.zeros((H, W), np.float32)
def ell(cx_, cy_, rx, ry, op, blur):
    m = np.zeros((H, W), np.float32); cv2.ellipse(m, (int(cx_), int(cy_)), (int(rx), int(ry)), 0, 0, 360, 1, -1)
    return cv2.GaussianBlur(m, (0, 0), blur) * op
# ---------- drink ----------
dk = Image.open(ROOT + "/story/RB_D.png").convert("RGBA"); dk = dk.crop(dk.getbbox())
s = D["w"] / dk.width; dk = dk.resize((int(dk.width * s), int(dk.height * s)), Image.LANCZOS)
dx0, dy0 = int(gcx - dk.width / 2), int(gcy - dk.height / 2)
glass_bottom = dy0 + dk.height * D.get("glass_bottom_frac", 0.985); glass_cx = dx0 + dk.width * 0.48
shadow = np.maximum(shadow, ell(glass_cx, glass_bottom + 6, D["w"] * 0.21, D["w"] * 0.035, 0.45, D["w"] * 0.025))
# ---------- products ----------
P = L["products"]
def ube():
    p = Image.open(ROOT + "/assets/nomukita-ube-250g.png").convert("RGBA"); a = np.asarray(p).astype(np.int16)
    al = a[..., 3].copy(); al[(al < 250) & (a[..., :3].max(axis=2) < 120)] = 0; a[..., 3] = al
    p = Image.fromarray(a.astype(np.uint8), "RGBA"); return p.crop(p.getbbox()), 782 - 31         # body bottom within crop
def can():
    p = Image.open(ROOT + "/story/mock_uji_can.png").convert("RGBA"); p = p.crop(p.getbbox()); return p, p.height - 6
prods = []
for kind, cfg in (("ube", P["ube"]), ("can", P["can"])):
    p, bottom = ube() if kind == "ube" else can()
    sc = cfg["h"] / bottom; p = p.resize((int(p.width * sc), int(p.height * sc)), Image.LANCZOS)
    ox = int(cfg["cx"] - p.width / 2); oy = int(P["base"] - bottom * sc)
    prods.append((kind, p, ox, oy))
    shadow = np.maximum(shadow, ell(cfg["cx"], P["base"] + 4, p.width * 0.46, max(6, p.width * 0.05), 0.40, p.width * 0.04))
base = np.asarray(cv.convert("RGB")).astype(np.float32)
sh = cv2.resize(shadow, (W * K, H * K))[..., None]
base = base * (1 - sh) + np.array([120, 90, 140], np.float32) * sh
cv = Image.fromarray(np.clip(base, 0, 255).astype(np.uint8)).convert("RGBA")
def paste(im, ox, oy): cv.alpha_composite(im.resize((im.width * K, im.height * K), Image.LANCZOS), (ox * K, oy * K))
paste(dk, dx0, dy0); boxes["drink"] = (dx0, dy0, dx0 + dk.width, dy0 + dk.height)
for kind, p, ox, oy in sorted(prods, key=lambda r: r[0] != P.get("back", "ube")):
    paste(p, ox, oy); boxes[kind] = (ox, oy, ox + p.width, oy + p.height)

# ---------- offer ----------
O = L["offer"]; y = O["y"]; cx = O.get("cx", W / 2)
fsd = F(SCRIPT, O["script"]); fnum = F(SERIF, O["num"])
ws = (fsd.getbbox("Disc up to")[2] - fsd.getbbox("Disc up to")[0]) / K; wn = (fnum.getbbox("45%")[2] - fnum.getbbox("45%")[0]) / K
gap = O.get("gap", 26); x0 = cx - (ws + gap + wn) / 2
# baseline-align: put both on the same baseline
asc_s = fsd.getbbox("Disc up to"); asc_n = fnum.getbbox("45%")
d = ImageDraw.Draw(cv); base_y = (y + (asc_n[3] - asc_n[1]) / K) * K
d.text((x0 * K - asc_s[0], base_y - asc_s[3] + O.get("script_drop", 10) * K), "Disc up to", font=fsd, fill=INK)
d.text(((x0 + ws + gap) * K - asc_n[0], y * K - asc_n[1]), "45%", font=fnum, fill=INK)
boxes["offer"] = (x0, y, x0 + ws + gap + wn, y + (asc_n[3] - asc_n[1]) / K)
# pill with the two benefits
fp = F(SANS_M, O["pill_size"]); ih = O.get("icon_h", 26); items = [("truck", "Free ongkir"), ("ticket", "Voucher 15rb")]
icons = [icon(k, ih, INK) for k, _ in items]; tws = [sum(fp.getlength(c) for c in t) / K for _, t in items]
sep = O.get("sep", 40); inner = sum(i.width / K + 12 + t for i, t in zip(icons, tws)) + sep
ph = O.get("pill_h", 70); pw = inner + 2 * O.get("pill_pad", 40); py = O["pill_y"]; px = cx - pw / 2
lay = Image.new("RGBA", (int(pw * K * 3), int(ph * K * 3)), (0, 0, 0, 0))
ImageDraw.Draw(lay).rounded_rectangle([3, 3, lay.width - 4, lay.height - 4], radius=lay.height / 2, outline=INK + (255,), width=int(O.get("stroke", 2.5) * K * 3))
cv.alpha_composite(lay.resize((int(pw * K), int(ph * K)), Image.LANCZOS), (int(px * K), int(py * K)))
x = px + O.get("pill_pad", 40); capb = fp.getbbox("H"); ch = (capb[3] - capb[1]) / K
for (k, t), ic, tw_ in zip(items, icons, tws):
    cv.alpha_composite(ic, (int(x * K), int((py + ph / 2 - ih / 2) * K)))
    ImageDraw.Draw(cv).text(((x + ic.width / K + 12) * K, (py + ph / 2 - ch / 2) * K - capb[1]), t, font=fp, fill=INK)
    x += ic.width / K + 12 + tw_ + sep
boxes["pill"] = (px, py, px + pw, py + ph)
# logo at the bottom
lg = logo_rgba(ROOT + "/assets/logo01.jpg"); lw = L.get("logo_w", 170) * K
lg = lg.resize((int(lw), int(lg.height * lw / lg.width)), Image.LANCZOS)
cx = L.get("logo_cx", W / 2); cv.alpha_composite(lg, (int(cx * K - lg.width / 2), int(L["logo_y"] * K))); boxes["logo"] = (cx - lw / K / 2, L["logo_y"], cx + lw / K / 2, L["logo_y"] + lg.height / K)
print({k: tuple(round(v) for v in b) for k, b in boxes.items()})
out = cv.convert("RGB").resize((W, H), Image.LANCZOS)
for q in (94, 92, 90):
    out.save(L["out"], quality=q, optimize=True, progressive=True, subsampling=0)
    if os.path.getsize(L["out"]) <= 2_000_000: break
json.dump({k: [float(v) for v in b] for k, b in boxes.items()}, open(L["out"] + ".boxes.json", "w"))
print("saved", L["out"], out.size, os.path.getsize(L["out"]), "bytes")
