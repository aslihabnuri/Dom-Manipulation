"""Long-exposure blur for the passers-by, as in the reference: their WHOLE figure (head, body, legs, what they carry)
is smeared sideways and turns translucent, while the model, who held still, stays sharp, and the floor under his feet
keeps its shadows. Done after generation so the amount is controlled, not left to the image model.
Usage: python3 walker_blur.py PHOTO CUTOUT OUT [length as a fraction of the width] [MAN_MASK] [x0,y0,x1,y1 of a held object, 600-wide coords]"""
import sys, numpy as np
from PIL import Image
from scipy.ndimage import label, binary_dilation, gaussian_filter, uniform_filter1d, maximum_filter1d

MANMASK = None
KEEPRECT = None
def run(photo, cutout, out, frac=0.075):
    im = Image.open(photo).convert("RGB"); W, H = im.size
    a = np.asarray(Image.open(cutout).split()[3].resize((W, H))).astype(np.float32) / 255
    # the model: the person under the centre column
    # the model: a separate mask (man_mask.py) when given, else the centre component of the cutout
    if MANMASK:
        man = np.asarray(Image.open(MANMASK).convert("L").resize((W, H))) > 128
    else:
        lab, _ = label(a > 0.5); cx = W // 2; band = lab[:, cx - W // 20:cx + W // 20]
        ids, cnt = np.unique(band[band > 0], return_counts=True); man = lab == ids[np.argmax(cnt)]
    if KEEPRECT:   # what he holds (the gift box): still, so sharp; its pixels inside the given rect (600-wide coords)
        x0, y0, x1, y1 = [int(v * W / 600) for v in KEEPRECT]
        px0 = np.asarray(im).astype(np.float32)
        held = np.zeros_like(man); rr = px0[y0:y1, x0:x1]; lum = rr.mean(2) / 255; red = (rr[..., 0] - rr[..., 1]) > 18
        sub = red | ((a[y0:y1, x0:x1] > 0.08) & (lum > 0.55))           # white paper and red ribbon, not the dark walker
        from scipy.ndimage import binary_closing; sub = binary_closing(sub, iterations=3)
        held[y0:y1, x0:x1] = sub; man = man | binary_dilation(held, iterations=2)
    keep = binary_dilation(man, iterations=max(2, W // 300))
    ys = np.where(man.any(1))[0]; feet = ys.max()
    # keep the floor round his feet (his own contact shadows) out of the smear
    foot = np.zeros_like(man); fx = np.where(man[feet - H // 40:feet + 1].any(0))[0]
    foot[feet - H // 25:min(H, feet + H // 60), max(0, fx.min() - W // 30):fx.max() + W // 30] = True
    px = np.asarray(im).astype(np.float32)
    L = np.clip(px.mean(2) / 255, 0, 1)
    # what moves: anything that is not paper and not him (walkers, tree, gifts, their shadows)
    obj = (L < 0.80) | ((px[..., 0] - px[..., 1]) > 18)
    obj &= ~keep & ~foot
    n = int(W * frac) | 1
    w = (~keep).astype(np.float32)
    def hblur(x, n): return uniform_filter1d(x, n, axis=1, mode="nearest")
    # two exposures stacked: a long smear and a shorter one that keeps a hint of the figure, as in the reference
    num_l = hblur(px * w[..., None], n); den_l = hblur(w, n)[..., None] + 1e-4
    num_s = hblur(px * w[..., None], n // 3 | 1); den_s = hblur(w, n // 3 | 1)[..., None] + 1e-4
    bl = 0.65 * num_l / den_l + 0.35 * num_s / den_s
    bl = gaussian_filter(bl, (1.2, 0.6, 0))
    # where to use it: the moving objects, widened sideways by the smear length, feathered
    R = maximum_filter1d(obj.astype(np.float32), n, axis=1)
    R = binary_dilation(R > 0, iterations=max(1, W // 200)).astype(np.float32)
    R = gaussian_filter(R, W / 150) * (1 - gaussian_filter(keep.astype(np.float32), 2)) * (1 - gaussian_filter(foot.astype(np.float32), W / 200))
    o = px * (1 - R[..., None]) + bl * R[..., None]
    Image.fromarray(np.clip(o + 0.5, 0, 255).astype(np.uint8)).save(out)
    Image.fromarray((man * 255).astype(np.uint8)).save(out.rsplit(".", 1)[0] + "_man.png")
    return man

if __name__ == "__main__":
    a = sys.argv; MANMASK = a[5] if len(a) > 5 else None; KEEPRECT = [float(v) for v in a[6].split(',')] if len(a) > 6 else None; run(a[1], a[2], a[3], float(a[4]) if len(a) > 4 else 0.075)
