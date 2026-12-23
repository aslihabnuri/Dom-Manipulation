"""Put the REAL product pixels back onto the AI photographic pass.

The AI pass (gpt-image-2) re-photographs the composite: real snow, unified light, snow settling around the bases.
It also redraws the packaging, which we never ship. This script:
  1. aligns each original object (pouch, tin, drink) to where the AI placed it (masked template match, +-30 px, +-5 % scale);
  2. transfers the AI's low-frequency lighting onto the original pixels (ratio of heavily blurred, masked images),
     so the label detail is 100 % original but the light is the photograph's;
  3. pastes them back front-to-back visibility-masked, leaving the bottom few % to the AI (its snow sits in front
     of the bases).
Usage: restore_real.py SCENE_JPG AI_PNG OUT_PNG"""
import sys, json
import numpy as np, cv2
from PIL import Image

scene, ai_path, out_path = sys.argv[1:4]
objs = json.load(open(scene + ".objs.json"))
base = Image.open(scene); W, H = base.size
ai = np.asarray(Image.open(ai_path).convert("RGB").resize((W, H), Image.LANCZOS)).astype(np.float32)
out = ai.copy()
EXCL = {"ube": 0.035, "can": 0.05, "drink": 0.03}      # bottom share left to the AI snow
order = sorted(objs, key=lambda k: objs[k]["base"])     # back to front

def place(kind):
    o = objs[kind]; im = np.asarray(Image.open(scene + ".%s.png" % kind).convert("RGBA")).astype(np.float32)
    return o, im

def grad(g):
    g = cv2.GaussianBlur(g, (0, 0), 1.2)
    return cv2.magnitude(cv2.Sobel(g, cv2.CV_32F, 1, 0), cv2.Sobel(g, cv2.CV_32F, 0, 1))
G_AI = grad(cv2.cvtColor(ai.astype(np.uint8), cv2.COLOR_RGB2GRAY).astype(np.float32))
ORIG_A = {}
for k in objs:
    t = np.asarray(Image.open(scene + ".%s.png" % k).convert("RGBA"))[..., 3].astype(np.float32) / 255
    a = np.zeros((H, W), np.float32); o = objs[k]; x0, y0 = max(0, o["ox"]), max(0, o["oy"])
    x1, y1 = min(W, o["ox"] + t.shape[1]), min(H, o["oy"] + t.shape[0])
    a[y0:y1, x0:x1] = t[y0 - o["oy"]:y1 - o["oy"], x0 - o["ox"]:x1 - o["ox"]]; ORIG_A[k] = a

def align(kind, o, im, R=80):
    """best (score, scale, x, y): masked match of gradient magnitude, only where the object was visible"""
    vis = ORIG_A[kind].copy()
    for k2 in objs:
        if objs[k2]["base"] > o["base"]: vis *= (1 - ORIG_A[k2])
    vis_l = vis[max(0, o["oy"]):o["oy"] + im.shape[0], max(0, o["ox"]):o["ox"] + im.shape[1]]
    full_vis = np.zeros(im.shape[:2], np.float32); full_vis[:vis_l.shape[0], :vis_l.shape[1]] = vis_l
    best = (-1, 1.0, o["ox"], o["oy"])
    g_obj = grad(cv2.cvtColor(im[..., :3].astype(np.uint8), cv2.COLOR_RGB2GRAY).astype(np.float32))
    for sc in np.arange(0.92, 1.081, 0.01):
        w, h = int(round(im.shape[1] * sc)), int(round(im.shape[0] * sc))
        tg = cv2.resize(g_obj, (w, h), interpolation=cv2.INTER_AREA)
        tm = cv2.resize(full_vis, (w, h), interpolation=cv2.INTER_AREA)
        tm = cv2.erode((tm > 0.9).astype(np.uint8), np.ones((9, 9), np.uint8)).astype(np.float32)  # skip silhouette edges
        tm[int(h * (1 - EXCL[kind] - 0.06)):] = 0
        cx, cy = o["ox"] + im.shape[1] / 2, o["oy"] + im.shape[0] / 2
        x0, y0 = int(cx - w / 2) - R, int(cy - h / 2) - R
        x0c, y0c = max(0, x0), max(0, y0); x1c, y1c = min(W, x0 + w + 2 * R), min(H, y0 + h + 2 * R)
        reg = G_AI[y0c:y1c, x0c:x1c]
        if reg.shape[0] < h or reg.shape[1] < w: continue
        r = cv2.matchTemplate(reg, tg, cv2.TM_CCORR_NORMED, mask=tm); r[~np.isfinite(r)] = -1
        _, mx, _, loc = cv2.minMaxLoc(r)
        if mx > best[0]: best = (mx, sc, x0c + loc[0], y0c + loc[1])
    return best

placed = {}
for kind in order:
    o, im = place(kind)
    score, sc, x, y = align(kind, o, im)
    w, h = int(round(im.shape[1] * sc)), int(round(im.shape[0] * sc))
    placed[kind] = (cv2.resize(im, (w, h), interpolation=cv2.INTER_AREA), x, y, sc)
    print(kind, "match %.3f scale %.3f shift %+d %+d" % (score, sc, x - (o["ox"] + (im.shape[1] - w) // 2), y - (o["oy"] + (im.shape[0] - h) // 2)))

# visibility: an object is hidden where an object in front of it is (front = larger base)
full = {}
for kind, (t, x, y, sc) in placed.items():
    a = np.zeros((H, W), np.float32); rgb = np.zeros((H, W, 3), np.float32)
    x0, y0 = max(0, x), max(0, y); x1, y1 = min(W, x + t.shape[1]), min(H, y + t.shape[0])
    a[y0:y1, x0:x1] = t[y0 - y:y1 - y, x0 - x:x1 - x, 3] / 255
    rgb[y0:y1, x0:x1] = t[y0 - y:y1 - y, x0 - x:x1 - x, :3]
    # leave the bottom band to the AI (snow in front of the base), feathered
    hh = t.shape[0]; cut = y + hh * (1 - EXCL[kind]); rows = np.arange(H, dtype=np.float32)[:, None]
    a *= np.clip((cut - rows) / max(3, hh * 0.02), 0, 1)
    full[kind] = (a, rgb)
for i, kind in enumerate(order):
    a, rgb = full[kind]
    for k2 in order[i + 1:]: a = a * (1 - np.clip(full[k2][0] * 1.0, 0, 1))
    a = cv2.GaussianBlur(cv2.erode(a, np.ones((3, 3), np.uint8)), (0, 0), 0.9)
    # lighting transfer: low-frequency ratio AI / original inside the object
    m = (a > 0.5).astype(np.float32); sig = max(10, 0.035 * W)
    def mblur(v): return cv2.GaussianBlur(v * m[..., None], (0, 0), sig) / (cv2.GaussianBlur(m, (0, 0), sig)[..., None] + 1e-4)
    ratio = np.clip((mblur(ai) + 2) / (mblur(rgb) + 2), 0.55, 1.6)
    lum = ratio.mean(axis=2, keepdims=True)
    ratio = lum + (ratio - lum) * 0.5          # take the AI's light and tint, but only half of its colour shift
    adj = np.clip(rgb * ratio, 0, 255)
    out = out * (1 - a[..., None]) + adj * a[..., None]
Image.fromarray(out.astype(np.uint8)).save(out_path)
print("saved", out_path)
