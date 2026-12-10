"""Plate (AI scene without pouches) + real 250 g pouches with window-light shadows + wall grade for type contrast.
Usage: scene.py plate out '{"edge":755,"base":815,"x0":590,"x1":1062,"gap":16,"dark_top":0.62,"dark_edge":0.92}'"""
import sys, json, numpy as np, cv2
from PIL import Image
ROOT = "/tmp/claude-0/-home-user-Dom-Manipulation/cc5b59a6-6b87-5897-882c-ef3d3b14e312/scratchpad"
src, dst, G = sys.argv[1], sys.argv[2], json.loads(sys.argv[3])
A = np.asarray(Image.open(src).convert('RGB')).astype(np.float32); H, W, _ = A.shape
# 1) wall grade: darker toward the top (like the reference), untouched at the table edge
y = np.arange(H)[:, None]; e = G["edge"]
t = np.clip(y / e, 0, 1); f = G["dark_top"] + (G["dark_edge"] - G["dark_top"]) * t ** 1.2
f = np.where(y < e, f, 1.0); f = cv2.GaussianBlur(f.astype(np.float32), (0, 0), sigmaX=0.1, sigmaY=6)
f = np.repeat(f, W, axis=1) if f.shape[1] == 1 else f
if "protect" in G:                                   # keep the glass at its original exposure
    x0, y0, x1, y1 = G["protect"]; zone = np.zeros((H, W), np.uint8); zone[y0:y1, x0:x1] = 1
    sat = A.max(axis=2) - A.min(axis=2); wall = np.median(A[y0 - 30:y0 - 5, x0:x1].reshape(-1, 3), axis=0).mean()
    glass = ((sat > 22) | (A.mean(axis=2) > wall + 28)).astype(np.uint8) & zone
    glass = cv2.morphologyEx(glass, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
    n, lab, st, _ = cv2.connectedComponentsWithStats(glass)
    if n > 1: glass = (lab == 1 + np.argmax(st[1:, cv2.CC_STAT_AREA])).astype(np.uint8)
    cnts, _ = cv2.findContours(glass, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE); cv2.drawContours(glass, cnts, -1, 1, -1)
    pm = cv2.GaussianBlur(cv2.dilate(glass, np.ones((3, 3), np.uint8)).astype(np.float32), (0, 0), 1.2); f = f * (1 - pm) + pm
A = A * f[..., None]
# 2) real pouches, same size, side by side, bottoms on the base line
def real(name):
    p = Image.open(f"{ROOT}/assets/nomukita-{name}-250g.png").convert("RGBA"); a = np.asarray(p).astype(np.int16)
    al = a[..., 3].copy(); al[(al < 250) & (a[..., :3].max(axis=2) < 120)] = 0; a[..., 3] = al
    return Image.fromarray(a.astype(np.uint8), "RGBA")
BW = (G["x1"] - G["x0"] - G["gap"]) / 2; sc = BW / 755.0; base = G["base"]
lays = []
for k, name in enumerate(("ube", "matcha-latte")):
    p = real(name); p = p.resize((round(p.width * sc), round(p.height * sc)), Image.LANCZOS)
    bx = G["x0"] + k * (BW + G["gap"]); ox, oy = round(bx - 150 * sc), round(base - 782 * sc)
    lay = Image.new("RGBA", (W, H), (0, 0, 0, 0)); lay.paste(p, (ox, oy)); lays.append(np.asarray(lay).astype(np.float32))
alpha = np.maximum(lays[0][..., 3], lays[1][..., 3]) / 255
body = (alpha > 0.5).astype(np.float32)
shade = np.array([52, 44, 50], np.float32)
# window light comes from the left (shadows of the glass and ice fall to the right, slightly back)
ws = np.zeros((H, W), np.float32); ts = np.zeros((H, W), np.float32); cs = np.zeros((H, W), np.float32)
edge_y = G["edge"]
for k in range(2):
    bx = G["x0"] + k * (BW + G["gap"]); top = base - 750 * sc
    L = BW * G.get("sh_len", 0.75); up = BW * 0.10
    # on the table: parallelogram from the base line to the right and slightly back
    pts = np.array([[bx + BW * 0.05, base], [bx + BW, base], [bx + BW + L, base - up], [bx + BW * 0.05 + L, base - up]], np.int32)
    cv2.fillPoly(ts, [pts], 1.0)
    # climbing the wall: the silhouette shifted right, above the table edge
    pts2 = np.array([[bx + BW + L * 0.55, edge_y + 4], [bx + BW + L * 0.55, top + BW * 0.18], [bx + BW * 0.35 + L * 0.55, top + BW * 0.12], [bx + BW * 0.35 + L * 0.55, edge_y + 4]], np.int32)
    cv2.fillPoly(ws, [pts2], 1.0)
    cv2.ellipse(cs, (int(bx + BW / 2 + BW * 0.04), int(base + 1)), (int(BW * 0.55), int(max(6, BW * 0.05))), 0, 0, 360, 1, -1)
    amb = np.zeros((H, W), np.float32); cv2.rectangle(amb, (int(bx + BW * 0.02), int(base - 2)), (int(bx + BW * 1.12), int(base + BW * 0.10)), 1.0, -1)
    ts = np.maximum(ts, cv2.GaussianBlur(amb, (0, 0), BW * 0.05) * 0.45)
ts = cv2.GaussianBlur(ts, (0, 0), BW * 0.05) * G.get("table_op", 0.40)
ws = cv2.GaussianBlur(ws, (0, 0), BW * 0.07) * G.get("wall_op", 0.22)
cs = cv2.GaussianBlur(cs, (0, 0), max(3, BW * 0.02)) * 0.80
sh = np.clip(np.maximum(np.maximum(ws, ts), cs), 0, 0.75)[..., None]
A = A * (1 - sh) + shade * sh
out = A
for l in lays:
    a = cv2.GaussianBlur(cv2.erode(l[..., 3].astype(np.uint8), np.ones((3, 3), np.uint8)).astype(np.float32) / 255, (0, 0), 0.6)[..., None]
    xs = np.arange(W)[None, :]; nz = np.where(l[..., 3].max(axis=0) > 0)[0]
    g = 1.0 - 0.13 * np.clip((xs - nz.min()) / max(1, nz.max() - nz.min()), 0, 1)        # lit from the left
    rgb = l[..., :3] * G.get("pouch_gain", 0.95) * g[..., None]
    out = out * (1 - a) + rgb * a
Image.fromarray(np.clip(out, 0, 255).astype(np.uint8)).save(dst)
json.dump(dict(base=base, body=BW, x0=G["x0"], x1=G["x1"], top=base - 750 * sc), open(dst + ".json", "w"))
print("saved", dst, "pouch body", round(BW), "x", round(750 * sc), "top", round(base - 750 * sc))
