"""Jingle Bells, Year End Sales: Christmas & Year End banner for Nomukita.
Snowy night plate (AI, from the 'Christmas Banner' reference mood) + Matcha Ube Latte with ice cream (AI cut-out)
+ the REAL Ube 250 g pouch and Uji Matcha 30 g tin mockups, nestled into the snow with contact/ambient/cast shadows.
Usage: compose_xmas.py '{json}'   (asset folder in $XMAS_ROOT)"""
import sys, os, json, math
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont

ROOT = os.environ["XMAS_ROOT"]
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from vec import icon, logo_rgba, pct_vec

AF = ROOT + "/fonts/Fontspring-DEMO-allroundgothic-"
ARG_B, ARG_D = AF + "bold.otf", AF + "demi.otf"
COM_B = ROOT + "/fonts/Comfortaa-Bold.ttf"
SCRIPT = ROOT + "/fonts/GreatVibes-Regular.ttf"
L = json.loads(sys.argv[1]); W, H = L["size"]; K = 2
NAVY = (18, 30, 72); RED = (196, 30, 46); GOLD = (250, 214, 158); WHITE = (255, 255, 255)
SHADOW = np.array((52, 66, 104), np.float32)      # cool blue shadow on snow
boxes = {}

# ---------- plate ----------
pl = Image.open(ROOT + "/" + L["plate"]).convert("RGB")
s = W / pl.width; pl = pl.resize((W, round(pl.height * s)), Image.LANCZOS)
cy0 = L.get("crop_y", 0); pl = pl.crop((0, cy0, W, cy0 + H))
bg = np.asarray(pl).astype(np.float32)
yy = np.arange(H, dtype=np.float32)[:, None]; xx = np.arange(W, dtype=np.float32)[None, :]
# deepen the sky behind the headline a little for contrast
for zone in L.get("darken", []):
    cx, cy, rx, ry, amt = zone
    m = np.exp(-(((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2))
    bg *= (1 - amt * m)[..., None]
hy = L["snow_y"]

# ---------- objects ----------
def load(kind):
    if kind == "drink":
        p = Image.open(ROOT + "/drink_cutout.png").convert("RGBA"); p = p.crop(p.getbbox())
        # the thick glass foot still carries the lavender studio backdrop: neutralise it to a cool snow tone
        a = np.asarray(p).astype(np.float32); h = a.shape[0]; r = np.arange(h, dtype=np.float32)
        t = np.clip((r / h - L["drink"].get("foot", 0.905)) / 0.025, 0, 1)[:, None, None]
        lum = a[..., :3].mean(axis=2, keepdims=True); cool = lum * np.array((0.93, 0.97, 1.04), np.float32)
        a[..., :3] = a[..., :3] * (1 - 0.85 * t) + cool * 0.85 * t
        return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8), "RGBA"), h - 1
    if kind == "ube":
        p = Image.open(ROOT + "/nomukita-ube-250g.png").convert("RGBA"); a = np.asarray(p).astype(np.int16)
        al = a[..., 3].copy(); al[(al < 250) & (a[..., :3].max(axis=2) < 120)] = 0; a[..., 3] = al   # drop the baked-in shadow
        p = Image.fromarray(a.astype(np.uint8), "RGBA"); return p.crop(p.getbbox()), 782 - 31
    p = Image.open(ROOT + "/mock_uji_can.png").convert("RGBA"); p = p.crop(p.getbbox()); return p, p.height - 6
objs = []
for kind in ("drink", "ube", "can"):
    c = L[kind]; p, bot = load(kind)
    sc = (c["w"] / p.width) if "w" in c else (c["h"] / bot)
    p = p.resize((round(p.width * sc), round(p.height * sc)), Image.LANCZOS)
    if kind != "drink":   # match the cool night ambience: the studio mockups are lit neutral-white
        a = np.asarray(p).astype(np.float32); a[..., :3] *= np.array(L.get("grade", (0.90, 0.93, 0.99)), np.float32)
        p = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8), "RGBA")
    objs.append(dict(kind=kind, im=p, ox=round(c["cx"] - p.width / 2), oy=round(c["base"] - bot * sc), base=c["base"],
                     glass=kind == "drink", sink=c.get("sink", 10)))

# warm glow behind the drink (bokeh-lit)
d = next(o for o in objs if o["kind"] == "drink")
g = np.zeros((H, W), np.float32)
cv2.ellipse(g, (d["ox"] + d["im"].width // 2, d["oy"] + int(d["im"].height * 0.45)), (int(d["im"].width * 0.62), int(d["im"].height * 0.5)), 0, 0, 360, 1, -1)
g = cv2.GaussianBlur(g, (0, 0), d["im"].width * 0.22) * L.get("glow", 0.22)
bg = bg * (1 - g[..., None]) + np.array((255, 226, 170), np.float32) * g[..., None]

# ---------- shadows on the snow ----------
shadow = np.zeros((H, W), np.float32)
def put(m, ox, oy, op):
    global shadow
    h, w = m.shape; x0, y0 = max(0, ox), max(0, oy); x1, y1 = min(W, ox + w), min(H, oy + h)
    if x1 <= x0 or y1 <= y0: return
    sub = m[y0 - oy:y1 - oy, x0 - ox:x1 - ox] * op
    shadow[y0:y1, x0:x1] = 1 - (1 - shadow[y0:y1, x0:x1]) * (1 - sub)
S = L.get("shadow", {}); shear = S.get("shear", -0.5); sq = S.get("squash", 0.14)
for o in objs:
    a = np.asarray(o["im"])[..., 3].astype(np.float32) / 255; h, w = a.shape
    bot = o["base"] - o["oy"]; k = 0.8 if o["glass"] else 1.0; pad = 80
    band = a.copy(); band[:max(0, int(bot - h * 0.06))] = 0; band[int(bot) + 1:] = 0
    big = np.zeros((h + 2 * pad, w + 2 * pad), np.float32); big[pad:pad + h, pad:pad + w] = band
    con = cv2.GaussianBlur(np.roll(big, 3, axis=0), (0, 0), 2.4)
    put(np.clip(con * 2.2, 0, 1), o["ox"] - pad, o["oy"] - pad, S.get("contact", 0.7) * k)
    amb = cv2.GaussianBlur(cv2.dilate(np.roll(big, 8, axis=0), np.ones((7, 25), np.uint8)), (0, 0), 13)
    put(np.clip(amb * 1.3, 0, 1), o["ox"] - pad, o["oy"] - pad, S.get("ambient", 0.42) * k)
    # cast shadow falls back onto the snow (light from the viewer side, slightly from the right)
    sil = a[:int(bot) + 1]; hs = max(4, int(sil.shape[0] * sq))
    sil = cv2.resize(sil, (w, hs), interpolation=cv2.INTER_AREA)
    off = int(abs(hs * shear)) + 4; cast = np.zeros((hs, w + off), np.float32)
    for r in range(hs):
        sft = int(round((hs - 1 - r) * abs(shear))); sft = sft if shear > 0 else off - 4 - sft
        cast[r, sft:sft + w] = sil[r]
    cast *= np.linspace(0.2, 1.0, hs)[:, None]
    big2 = np.zeros((hs + 2 * pad, w + off + 2 * pad), np.float32); big2[pad:pad + hs, pad:pad + w + off] = cast
    big2 = cv2.GaussianBlur(big2, (0, 0), 8)
    xoff = 0 if shear > 0 else -(off - 4)
    put(big2, o["ox"] - pad + xoff, int(o["base"]) - hs + 2 - pad, S.get("cast", 0.32) * k)
shadow *= np.clip((yy - hy + 6) / 12, 0, 1)
bg = bg * (1 - shadow[..., None]) + SHADOW * shadow[..., None]
snow = bg.copy()                                   # used to bury the product bottoms
cvs = Image.fromarray(np.clip(bg, 0, 255).astype(np.uint8)).resize((W * K, H * K), Image.LANCZOS).convert("RGBA")
snowK = cvs.copy()

def self_ao(im, bot, depth=0.06, amount=0.24, tint=(70, 90, 140)):
    a = np.asarray(im).astype(np.float32); h = a.shape[0]; r = np.arange(h, dtype=np.float32)
    f = amount * np.clip((r - (bot - h * depth)) / (h * depth), 0, 1)
    a[..., :3] = a[..., :3] * (1 - f[:, None, None]) + np.array(tint, np.float32) * f[:, None, None] * 0.5
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8), "RGBA")
rng = np.random.default_rng(7)
order = sorted(objs, key=lambda o: o["base"])          # back to front
for o in order:
    im = o["im"] if o["glass"] else self_ao(o["im"], o["base"] - o["oy"])
    cvs.alpha_composite(im.resize((im.width * K, im.height * K), Image.LANCZOS), (o["ox"] * K, o["oy"] * K))
    boxes[o["kind"]] = (o["ox"], o["oy"], o["ox"] + im.width, o["oy"] + im.height)
    # bury the base a few px in snow: paste the snow back over a band with a soft, irregular top edge
    sk = o["sink"]
    if sk > 0:
        x0, x1 = o["ox"] - 20, o["ox"] + im.width + 20; y_top, y_bot = o["base"] - sk - 8, o["base"] + 10
        hh, ww = (y_bot - y_top) * K, (x1 - x0) * K
        noise = cv2.GaussianBlur(rng.random(ww).astype(np.float32), (0, 0), 26 * K)
        noise = (noise - noise.min()) / (np.ptp(noise) + 1e-6)
        edge = (o["base"] - sk + noise * sk * 0.45 - y_top) * K                    # top of the snow lip per column
        r = np.arange(hh, dtype=np.float32)[:, None]
        m = np.clip((r - edge[None, :]) / (3.5 * K) + 0.5, 0, 1)
        # only where the object actually is (plus its contact zone)
        oa = np.zeros((hh, ww), np.float32); ai = np.asarray(im.resize((im.width * K, im.height * K)))[..., 3].astype(np.float32) / 255
        ys, ye = (y_top - o["oy"]) * K, (y_bot - o["oy"]) * K
        sub = ai[max(0, ys):min(ai.shape[0], ye)]
        oa[max(0, -ys):max(0, -ys) + sub.shape[0], 20 * K:20 * K + sub.shape[1]] = sub
        oa = cv2.GaussianBlur(cv2.dilate(oa, np.ones((1, 9), np.uint8)), (0, 0), 2)
        m *= np.clip(oa * 1.5, 0, 1)
        patch = snowK.crop((x0 * K, y_top * K, x1 * K, y_bot * K)); pa = np.asarray(patch).astype(np.float32)
        pa[..., :3] = np.clip(pa[..., :3] * 1.03 + 4, 0, 255)                     # a touch brighter: fresh snow lip
        pa[..., 3] = m * 255
        cvs.alpha_composite(Image.fromarray(pa.astype(np.uint8), "RGBA"), (x0 * K, y_top * K))

# ---------- type ----------
def F(path, size): return ImageFont.truetype(path, int(round(size * K)))
def tw(s, f, tr=0): return (sum(f.getlength(c) for c in s) + tr * K * (len(s) - 1)) / K if tr else (f.getbbox(s)[2] - f.getbbox(s)[0]) / K
def draw(s, f, top, cx=None, left=None, fill=WHITE, tr=0, key=None, shadow_=True):
    w = tw(s, f, tr); x = (left if left is not None else cx - w / 2)
    b = f.getbbox(s); lay = Image.new("RGBA", cvs.size, (0, 0, 0, 0)); dd = ImageDraw.Draw(lay)
    if tr:
        X = x * K
        for c in s: dd.text((X, top * K - b[1]), c, font=f, fill=fill); X += f.getlength(c) + tr * K
    else:
        dd.text((x * K - b[0], top * K - b[1]), s, font=f, fill=fill)
    if shadow_:   # soft dark halo so light type stays crisp over bokeh
        a = np.asarray(lay)[..., 3].astype(np.float32)
        hal = cv2.GaussianBlur(a, (0, 0), 7 * K) * 0.55
        sh = np.zeros(a.shape + (4,), np.uint8); sh[..., :3] = (8, 14, 40); sh[..., 3] = np.clip(hal, 0, 255).astype(np.uint8)
        cvs.alpha_composite(Image.fromarray(sh, "RGBA"))
    cvs.alpha_composite(lay)
    bx = (x, top, x + w, top + (b[3] - b[1]) / K)
    if key: boxes[key] = bx
    return bx

LG = L["logo"]; lg = logo_rgba(ROOT + "/logo01.jpg")
la = np.asarray(lg).copy(); blue = (la[..., 2].astype(int) - la[..., 0].astype(int)) > 60
la[~blue, :3] = 255                                               # wordmark white, keep the blue drop
lg = Image.fromarray(la, "RGBA"); lw = LG["w"]
lg = lg.resize((int(lw * K), int(lg.height * lw * K / lg.width)), Image.LANCZOS)
lx = LG["x"] if "x" in LG else LG.get("cx", W / 2) - lw / 2
cvs.alpha_composite(lg, (int(lx * K), int(LG["y"] * K))); boxes["logo"] = (lx, LG["y"], lx + lw, LG["y"] + lg.height / K)

T = L["type"]; pos = (lambda dx=0: dict(left=T["x"] + dx)) if "x" in T else (lambda dx=0: dict(cx=T.get("cx", W / 2) + dx))
draw("Jingle Bells,", F(SCRIPT, T["script"]), T["script_y"], fill=GOLD, key="jingle", **pos(T.get("script_dx", 0)))
lines = T.get("lines", ["YEAR END SALE"])
for i, s_ in enumerate(lines):
    draw(s_, F(ARG_B, T["head"]), T["head_y"] + i * T.get("lh", T["head"] * 1.05), tr=T.get("tr", 3), key="head%d" % i, **pos())

O = L["offer"]; on_snow = O.get("on_snow", True)
ink = NAVY if on_snow else WHITE; num_ink = RED if on_snow else GOLD
fd = F(COM_B, O["disc"]); pct = pct_vec("45", O["num"], num_ink, ARG_B, K)
bd = fd.getbbox("Disc up to"); bD = fd.getbbox("D"); wd = (bd[2] - bd[0]) / K; wn = pct.width / K
dr = ImageDraw.Draw(cvs)
if O.get("stack"):
    x0 = O["x"]; y = O["y"]
    draw("Disc up to", fd, y, left=x0, fill=ink, shadow_=not on_snow, key="disc")
    ny = y + (bD[3] - bD[1]) / K + O.get("line_gap", 16)
    if not on_snow:
        a = np.asarray(pct)[..., 3].astype(np.float32); hal = cv2.GaussianBlur(a, (0, 0), 7 * K) * 0.5
        sh = np.zeros(a.shape + (4,), np.uint8); sh[..., :3] = (8, 14, 40); sh[..., 3] = np.clip(hal, 0, 255).astype(np.uint8)
        cvs.alpha_composite(Image.fromarray(sh, "RGBA"), (int(x0 * K), int(ny * K)))
    cvs.alpha_composite(pct, (int(x0 * K), int(ny * K))); boxes["45%"] = (x0, ny, x0 + wn, ny + pct.height / K)
else:
    y = O["y"]; gap = O.get("gap", 22); x0 = O.get("cx", W / 2) - (wd + gap + wn) / 2; base_y = y * K + pct.height
    dr.text((x0 * K - bd[0], base_y - bD[3]), "Disc up to", font=fd, fill=ink)
    cvs.alpha_composite(pct, (int((x0 + wd + gap) * K), int(y * K)))
    boxes["offer"] = (x0, y, x0 + wd + gap + wn, y + pct.height / K)

fp = F(COM_B, O["pill_size"]); ih = O.get("icon_h", 28); items = [("truck", "Free Ongkir"), ("ticket", "Voucher 15rb")]
ph = O.get("pill_h", 76); pad = O.get("pill_pad", 34); capb = fp.getbbox("H"); ch = (capb[3] - capb[1]) / K
rows = [(k, t, icon(k, ih, WHITE, K), fp.getlength(t) / K) for k, t in items]
def pill(px, py, pw, group):
    lay = Image.new("RGBA", (int(pw * K * 3), int(ph * K * 3)), (0, 0, 0, 0))
    ImageDraw.Draw(lay).rounded_rectangle([0, 0, lay.width - 1, lay.height - 1], radius=lay.height / 2, fill=RED + (255,))
    lay = lay.resize((int(pw * K), int(ph * K)), Image.LANCZOS)
    a = np.asarray(lay)[..., 3].astype(np.float32); hal = cv2.GaussianBlur(np.roll(a, 6 * K, axis=0), (0, 0), 8 * K) * 0.35
    big = np.zeros((a.shape[0] + 60 * K, a.shape[1] + 60 * K, 4), np.uint8); big[..., :3] = (30, 30, 60)
    big[30 * K:30 * K + a.shape[0], 30 * K:30 * K + a.shape[1], 3] = np.clip(hal, 0, 255).astype(np.uint8)
    big[..., 3] = cv2.GaussianBlur(big[..., 3], (0, 0), 6 * K)
    cvs.alpha_composite(Image.fromarray(big, "RGBA"), (int((px - 30) * K), int((py - 30) * K)))
    cvs.alpha_composite(lay, (int(px * K), int(py * K))); x = px + pad
    for k, t, ic, w_ in group:
        cvs.alpha_composite(ic, (int(x * K), int((py + ph / 2 - ih / 2) * K)))
        ImageDraw.Draw(cvs).text(((x + ic.width / K + 12) * K, (py + ph / 2 - ch / 2) * K - capb[1]), t, font=fp, fill=WHITE)
        x += ic.width / K + 12 + w_ + O.get("sep", 36)
if O.get("pills_stack"):
    pw = max(ic.width / K + 12 + w_ for _, _, ic, w_ in rows) + 2 * pad
    for i, r in enumerate(rows):
        py = O["pill_y"] + i * (ph + O.get("pill_gap", 14)); pill(O["pill_x"], py, pw, [r]); boxes["pill%d" % i] = (O["pill_x"], py, O["pill_x"] + pw, py + ph)
elif O.get("pills_row"):   # two separate pills side by side, centred
    ws = [ic.width / K + 12 + w_ + 2 * pad for _, _, ic, w_ in rows]; g_ = O.get("pill_gap", 18)
    px = O.get("cx", W / 2) - (sum(ws) + g_) / 2
    for i, (r, w_) in enumerate(zip(rows, ws)):
        pill(px, O["pill_y"], w_, [r]); boxes["pill%d" % i] = (px, O["pill_y"], px + w_, O["pill_y"] + ph); px += w_ + g_

print({k: tuple(round(v) for v in b) for k, b in boxes.items()})
out = cvs.convert("RGB").resize((W, H), Image.LANCZOS)
for q in (94, 92, 90):
    out.save(L["out"], quality=q, optimize=True, progressive=True, subsampling=0)
    if os.path.getsize(L["out"]) <= 2_000_000: break
json.dump({k: [float(v) for v in b] for k, b in boxes.items()}, open(L["out"] + ".boxes.json", "w"))
print("saved", L["out"], out.size, os.path.getsize(L["out"]))
