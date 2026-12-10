"""MEGA SALE 12.12 v3: minimalist typography story layout with the Nomukita brand fonts
(All Round Gothic + Comfortaa) and a table surface, so the glass, the Ube pouch and the Uji tin
stand on it with contact, ambient and cast shadows. Usage: compose_v3.py '{json}'"""
import sys, os, json, math
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont
from ptools import icon, logo_rgba, ROOT
sys.path.insert(0, "/home/user/Dom-Manipulation/banners/10.10-ube")
from compose import vector_45pct
AF = ROOT + "/assets/fonts/All Round Gothic/Fontspring-DEMO-allroundgothic-"
CF = ROOT + "/assets/fonts/Comfortaa/Comfortaa-"
ARG_B, ARG_D, COM_B, COM_SB = AF + "bold.otf", AF + "demi.otf", CF + "Bold.ttf", CF + "SemiBold.ttf"
SCRIPT = ROOT + "/fonts_dl/GreatVibes-Regular.ttf"   # 'Sale' keeps the script face (user request)
L = json.loads(sys.argv[1]); W, H = L["size"]; K = 2
WALL = np.array(L.get("wall", (238, 228, 247)), np.float32)
FLOOR_FAR = np.array(L.get("floor_far", (222, 205, 239)), np.float32)
FLOOR_NEAR = np.array(L.get("floor_near", (231, 218, 244)), np.float32)
INK = tuple(L.get("ink", (84, 30, 118))); UBE = tuple(L.get("ube", (112, 46, 168)))
SHADOW = np.array((64, 30, 96), np.float32)
boxes = {}

# ---------- wall + table surface (design px, upscaled later) ----------
FL = L["floor"]; hy = FL["y"]
yy = np.arange(H, dtype=np.float32)[:, None]
t_floor = np.clip((yy - hy) / max(1, H - hy), 0, 1)
floor = FLOOR_FAR * (1 - t_floor[..., None]) + FLOOR_NEAR * t_floor[..., None]
wall = WALL * np.ones((H, 1, 3), np.float32)
# wall darkens a touch towards the table edge (cove light falloff)
wall = wall * (1 - 0.035 * np.clip((yy - (hy - 260)) / 260, 0, 1))[..., None]
edge = np.clip((yy - hy) / FL.get("soft", 3.0) + 0.5, 0, 1)
bg = wall * (1 - edge[..., None]) + floor * edge[..., None]
bg = np.repeat(bg, W, axis=1) if bg.shape[1] == 1 else bg
# soft glow behind the drink
D = L["drink"]; gcx, gcy = D["cx"], D["cy"]
g = np.zeros((H, W), np.float32); cv2.ellipse(g, (int(gcx), int(gcy)), (int(D["w"] * 0.42),) * 2, 0, 0, 360, 1, -1)
g = cv2.GaussianBlur(g, (0, 0), D["w"] * 0.16) * (1 - edge * 0.6)
glow = np.array(L.get("glow", (247, 224, 247)), np.float32)
bg = bg * (1 - g[..., None] * 0.8) + glow * g[..., None] * 0.8

# ---------- objects ----------
def load_drink():
    dk = Image.open(ROOT + "/story/" + D.get("img", "RB_M2.png")).convert("RGBA"); dk = dk.crop(dk.getbbox())
    s = D["w"] / dk.width; dk = dk.resize((int(dk.width * s), int(dk.height * s)), Image.LANCZOS)
    return dk, dk.height - 1
def load_ube():
    p = Image.open(ROOT + "/assets/nomukita-ube-250g.png").convert("RGBA"); a = np.asarray(p).astype(np.int16)
    al = a[..., 3].copy(); al[(al < 250) & (a[..., :3].max(axis=2) < 120)] = 0; a[..., 3] = al
    p = Image.fromarray(a.astype(np.uint8), "RGBA"); return p.crop(p.getbbox()), 782 - 31
def load_can():
    p = Image.open(ROOT + "/story/mock_uji_can.png").convert("RGBA"); p = p.crop(p.getbbox()); return p, p.height - 6
P = L["products"]; objs = []
dk, dbot = load_drink()
dbase = D.get("base", P["base"] - 50)
objs.append(dict(kind="drink", im=dk, ox=int(gcx - dk.width / 2), oy=int(dbase - dbot), base=dbase, glass=True))
for kind, cfg in (("ube", P["ube"]), ("can", P["can"])):
    p, bottom = load_ube() if kind == "ube" else load_can()
    sc = cfg["h"] / bottom; p = p.resize((int(p.width * sc), int(p.height * sc)), Image.LANCZOS)
    base = P["base"] + cfg.get("dy", 0)
    objs.append(dict(kind=kind, im=p, ox=int(cfg["cx"] - p.width / 2), oy=int(base - bottom * sc), base=base, glass=False))
for n, c in enumerate(P.get("fx", [P["pile"]] if "pile" in P else [])):
    # matcha powder elements; layer: "floor" (part of the table, under every shadow), "behind" (behind the glass), "front"
    p = Image.open(ROOT + "/story/" + c.get("img", "RB_PILE2.png")).convert("RGBA"); p = p.crop(p.getbbox())
    if c.get("flip"): p = p.transpose(Image.FLIP_LEFT_RIGHT)
    sc = c["w"] / p.width; p = p.resize((int(p.width * sc), max(1, int(p.height * sc * c.get("sy", 1)))), Image.LANCZOS)
    objs.append(dict(kind="fx%d" % n, im=p, ox=int(c["cx"] - p.width / 2), oy=int(c["base"] - p.height + 1), base=c["base"], glass=False,
                     layer=c.get("layer", "front"), shadow_k=c.get("shadow_k", 1.0), cast_k=c.get("cast_k", 1.0), op=c.get("op", 1.0)))

for o in objs:
    if o.get("layer") == "floor":
        a = np.asarray(o["im"]).astype(np.float32); al = a[..., 3:] / 255 * o["op"]
        x0, y0 = o["ox"], o["oy"]; h, w = al.shape[:2]
        sub = bg[y0:y0 + h, x0:x0 + w]; bg[y0:y0 + h, x0:x0 + w] = sub * (1 - al) + a[..., :3] * al
# ---------- shadows ----------
shadow = np.zeros((H, W), np.float32)
def put(m, ox, oy, op):
    """max-blend mask m (float 0..1) into the shadow map at (ox, oy), clipped to the canvas"""
    global shadow
    h, w = m.shape; x0, y0 = max(0, ox), max(0, oy); x1, y1 = min(W, ox + w), min(H, oy + h)
    if x1 <= x0 or y1 <= y0: return
    sub = m[y0 - oy:y1 - oy, x0 - ox:x1 - ox] * op
    shadow[y0:y1, x0:x1] = 1 - (1 - shadow[y0:y1, x0:x1]) * (1 - sub)
S = L.get("shadow", {}); shear = S.get("shear", 0.55); sq = S.get("squash", 0.16)
for o in [x for x in objs if x.get("layer") != "floor"]:
    a = np.asarray(o["im"])[..., 3].astype(np.float32) / 255; h, w = a.shape
    bot = o["base"] - o["oy"]                       # base row inside the object image
    k = (S.get("glass_k", 0.8) if o["glass"] else 1.0) * o.get("shadow_k", 1.0)                  # clear glass casts a lighter shadow
    pad = 60
    # 1) contact: the lowest band of the silhouette, pushed down 2 px, tight blur
    band = a.copy(); band[:max(0, int(bot - h * 0.06))] = 0; band[int(bot) + 1:] = 0
    big = np.zeros((h + 2 * pad, w + 2 * pad), np.float32); big[pad:pad + h, pad:pad + w] = band
    con = cv2.GaussianBlur(np.roll(big, S.get("contact_dy", 4), axis=0), (0, 0), S.get("contact_blur", 2.2))
    put(np.clip(con * 2.2, 0, 1), o["ox"] - pad, o["oy"] - pad, S.get("contact", 0.62) * k)
    # 2) ambient occlusion: same band, widened and softened
    amb = cv2.GaussianBlur(cv2.dilate(np.roll(big, S.get("amb_dy", 8), axis=0), np.ones((5, 21), np.uint8)), (0, 0), S.get("amb_blur", 11))
    put(np.clip(amb * 1.3, 0, 1), o["ox"] - pad, o["oy"] - pad, S.get("ambient", 0.34) * k)
    # 3) cast shadow on the table: silhouette squashed and sheared back-right, fading with distance
    sil = a[:int(bot) + 1]; hs = max(4, int(sil.shape[0] * sq))
    sil = cv2.resize(sil, (w, hs), interpolation=cv2.INTER_AREA)
    off = int(hs * shear) + 4; M = np.float32([[1, shear, 0], [0, 1, 0]])
    M[0, 2] = -shear * 0 + 0
    cast = np.zeros((hs, w + off), np.float32)
    for r in range(hs):                              # row r: distance from base = hs-1-r
        sft = int(round((hs - 1 - r) * shear)); cast[r, sft:sft + w] = sil[r]
    fade = np.linspace(0.25, 1.0, hs)[:, None]; cast *= fade
    big2 = np.zeros((hs + 2 * pad, w + off + 2 * pad), np.float32); big2[pad:pad + hs, pad:pad + w + off] = cast
    big2 = cv2.GaussianBlur(big2, (0, 0), S.get("cast_blur", 7))
    put(big2, o["ox"] - pad, int(o["base"]) - hs + 2 - pad, S.get("cast", 0.30) * k * o.get("cast_k", 1.0))
shadow *= np.clip((yy - hy + 4) / 8, 0, 1)        # shadows live on the table only
bg = bg * (1 - shadow[..., None]) + SHADOW * shadow[..., None]
cv = Image.fromarray(np.clip(bg, 0, 255).astype(np.uint8)).resize((W * K, H * K), Image.LANCZOS).convert("RGBA")

def paste(im, ox, oy): cv.alpha_composite(im.resize((im.width * K, im.height * K), Image.LANCZOS), (ox * K, oy * K))
def self_ao(im, bot, depth=0.05, amount=0.22):
    """darken the last few % of an object above its base, as the table occludes bounced light"""
    a = np.asarray(im).astype(np.float32); h = a.shape[0]; r = np.arange(h, dtype=np.float32)
    f = 1 - amount * np.clip((r - (bot - h * depth)) / (h * depth), 0, 1)
    a[..., :3] *= f[:, None, None]; return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8), "RGBA")
fx = [o["kind"] for o in objs if o["kind"].startswith("fx")]
lay = lambda name: [k for k in fx if next(o for o in objs if o["kind"] == k)["layer"] == name]
order = lay("behind") + ["drink"] + sorted(["ube", "can"], key=lambda k: k != P.get("back", "ube")) + lay("front")
for kind in order:
    o = next(x for x in objs if x["kind"] == kind)
    im = o["im"] if o["glass"] else self_ao(o["im"], o["base"] - o["oy"])
    paste(im, o["ox"], o["oy"]); boxes[kind] = (o["ox"], o["oy"], o["ox"] + im.width, o["oy"] + im.height)

# ---------- type ----------
def F(path, size): return ImageFont.truetype(path, int(round(size * K)))
def draw_c(s, fnt, cx, top, fill=INK, tr=0, stroke=0, key=None, stroke_fill=None):
    d = ImageDraw.Draw(cv)
    sf = tuple(int(v) for v in (stroke_fill if stroke_fill is not None else WALL)) + (255,)
    if tr:
        w = sum(fnt.getlength(c) for c in s) + tr * K * (len(s) - 1); x = cx * K - w / 2; b = fnt.getbbox(s)
        for c in s: d.text((x, top * K - b[1]), c, font=fnt, fill=fill); x += fnt.getlength(c) + tr * K
        box = (cx - w / 2 / K, top, cx + w / 2 / K, top + (b[3] - b[1]) / K)
    else:
        b = fnt.getbbox(s, stroke_width=int(stroke * K)); w = b[2] - b[0]
        d.text((cx * K - w / 2 - b[0], top * K - b[1]), s, font=fnt, fill=fill, stroke_width=int(stroke * K), stroke_fill=sf)
        box = (cx - w / 2 / K, top, cx + w / 2 / K, top + (b[3] - b[1]) / K)
    if key: boxes[key] = box
    return box
def text_w(s, fnt, tr=0, stroke=0):
    if tr: return (sum(fnt.getlength(c) for c in s) + tr * K * (len(s) - 1)) / K
    b = fnt.getbbox(s, stroke_width=int(stroke * K)); return (b[2] - b[0]) / K
def draw_at(s, fnt, top, cx=None, left=None, **kw):
    """centred on cx, or left-aligned at `left` (design px)"""
    if left is not None: cx = left + text_w(s, fnt, kw.get("tr", 0), kw.get("stroke", 0)) / 2
    return draw_c(s, fnt, cx, top, **kw)

# ---------- logo (top) ----------
LG = L["logo"]; lg = logo_rgba(ROOT + "/assets/logo01.jpg"); lw = LG.get("w", 170)
lg = lg.resize((int(lw * K), int(lg.height * lw * K / lg.width)), Image.LANCZOS)
lx = LG["x"] if "x" in LG else LG.get("cx", W / 2) - lw / 2
cv.alpha_composite(lg, (int(lx * K), int(LG["y"] * K))); boxes["logo"] = (lx, LG["y"], lx + lw, LG["y"] + lg.height / K)

# ---------- headline ----------
T = L["type"]; tx = T.get("x"); cx = T.get("cx", W / 2)
pos = (lambda dx=0: dict(left=tx + dx)) if tx is not None else (lambda dx=0: dict(cx=cx + dx))
draw_at("12.12", F(ARG_D, T["eyebrow"]), T["eyebrow_y"], tr=T.get("eyebrow_tr", 10), key="12.12", **pos())
draw_at("MEGA", F(ARG_B, T["mega"]), T["mega_y"], key="MEGA", **pos())
draw_at("Sale", F(SCRIPT, T["sale"]), T["sale_y"], fill=tuple(T.get("sale_ink", INK)), stroke=T.get("sale_stroke", 5), key="Sale", **pos(T.get("sale_dx", 60)))

# ---------- offer ----------
O = L["offer"]; y = O["y"]; ox_ = O.get("x"); cx = O.get("cx", W / 2)
fd = F(COM_B, O["disc"]); pct, ph_ = vector_45pct(int(O["num"] * K), INK)
bd = fd.getbbox("Disc up to"); bD = fd.getbbox("D")
wd = (bd[2] - bd[0]) / K; wn = pct.width / K; d = ImageDraw.Draw(cv)
if O.get("stack"):          # "Disc up to" on its own line, big 45% underneath, left-aligned
    x0 = ox_; d.text((x0 * K - bd[0], y * K - bD[1]), "Disc up to", font=fd, fill=INK)
    ny = y + (bD[3] - bD[1]) / K + O.get("line_gap", 18)
    cv.alpha_composite(pct, (int(x0 * K), int(ny * K)))
    boxes["disc"] = (x0, y, x0 + wd, y + (bd[3] - bD[1]) / K); boxes["45%"] = (x0, ny, x0 + wn, ny + pct.height / K)
else:
    gap = O.get("gap", 22); x0 = cx - (wd + gap + wn) / 2; base_y = y * K + pct.height     # shared baseline
    d.text((x0 * K - bd[0], base_y - bD[3]), "Disc up to", font=fd, fill=INK)
    cv.alpha_composite(pct, (int((x0 + wd + gap) * K), int(y * K)))
    boxes["offer"] = (x0, y, x0 + wd + gap + wn, y + pct.height / K)
fp = F(COM_B, O["pill_size"]); ih = O.get("icon_h", 26); items = [("truck", "Free ongkir"), ("ticket", "Voucher 15rb")]
icons = [icon(k, ih, INK) for k, _ in items]; tws = [fp.getlength(t) / K for _, t in items]
ph = O.get("pill_h", 70); pad = O.get("pill_pad", 40); capb = fp.getbbox("H"); ch = (capb[3] - capb[1]) / K
def pill(px, py, pw, group):
    lay = Image.new("RGBA", (int(pw * K * 3), int(ph * K * 3)), (0, 0, 0, 0))
    ImageDraw.Draw(lay).rounded_rectangle([3, 3, lay.width - 4, lay.height - 4], radius=lay.height / 2, outline=INK + (255,), width=int(O.get("stroke", 2.5) * K * 3))
    cv.alpha_composite(lay.resize((int(pw * K), int(ph * K)), Image.LANCZOS), (int(px * K), int(py * K)))
    x = px + pad
    for (k, t), ic, tw_ in group:
        cv.alpha_composite(ic, (int(x * K), int((py + ph / 2 - ih / 2) * K)))
        ImageDraw.Draw(cv).text(((x + ic.width / K + 12) * K, (py + ph / 2 - ch / 2) * K - capb[1]), t, font=fp, fill=INK)
        x += ic.width / K + 12 + tw_ + O.get("sep", 40)
rows = list(zip(items, icons, tws))
if O.get("stack"):          # one pill per benefit, stacked, same width, left-aligned
    pw = max(ic.width / K + 12 + t for _, ic, t in rows) + 2 * pad
    for i, r in enumerate(rows):
        py = O["pill_y"] + i * (ph + O.get("pill_gap", 14)); pill(ox_, py, pw, [r]); boxes["pill%d" % i] = (ox_, py, ox_ + pw, py + ph)
else:
    pw = sum(ic.width / K + 12 + t for _, ic, t in rows) + O.get("sep", 40) + 2 * pad; px = cx - pw / 2
    pill(px, O["pill_y"], pw, rows); boxes["pill"] = (px, O["pill_y"], px + pw, O["pill_y"] + ph)
print({k: tuple(round(v) for v in b) for k, b in boxes.items()})
out = cv.convert("RGB").resize((W, H), Image.LANCZOS)
for q in (94, 92, 90):
    out.save(L["out"], quality=q, optimize=True, progressive=True, subsampling=0)
    if os.path.getsize(L["out"]) <= 2_000_000: break
json.dump({k: [float(v) for v in b] for k, b in boxes.items()}, open(L["out"] + ".boxes.json", "w"))
print("saved", L["out"], out.size, os.path.getsize(L["out"]), "bytes")
