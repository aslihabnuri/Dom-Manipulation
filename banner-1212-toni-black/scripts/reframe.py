"""Reframe the generated photo without a new generation: scale it by s about its bottom-right corner, then move it
right by dx, so the man sits further right and the clear backdrop on his left gets wider. The uncovered strips (left
and top) are backdrop only; they are filled with the edge of the paper (heavily blurred, held flat) plus the paper's
own grain taken from a mirrored strip, so there is no fold, band or seam. The cutout gets the same transform.
Usage: python3 reframe.py PHOTO CUTOUT OUT_PHOTO OUT_CUTOUT [s] [dx_fraction]"""
import sys, numpy as np
from PIL import Image, ImageFilter

def reframe(photo, cutout, outp, outc, s=0.9, dxf=0.088):
    im = Image.open(photo).convert("RGB"); W, H = im.size
    cut = Image.open(cutout).split()[3]
    nw, nh = int(round(W * s)), int(round(H * s)); dx = int(round(W * dxf))
    x0, y0 = W - nw + dx, H - nh                      # top-left of the scaled photo on the canvas
    sm = im.resize((nw, nh), Image.LANCZOS); a = np.asarray(sm).astype(np.float32)
    # smooth base: blur, then extend the edge values outward
    base = np.asarray(sm.filter(ImageFilter.GaussianBlur(40))).astype(np.float32)
    grain = a - np.asarray(sm.filter(ImageFilter.GaussianBlur(6))).astype(np.float32)
    padl, padt = x0, y0
    B = np.pad(base, ((padt, 0), (padl, 0), (0, 0)), mode="edge")
    G = np.pad(grain, ((padt, 0), (padl, 0), (0, 0)), mode="symmetric")
    A = np.pad(a, ((padt, 0), (padl, 0), (0, 0)), mode="constant")
    ext = np.zeros(A.shape[:2], bool); ext[:padt, :] = True; ext[:, :padl] = True
    # feather the join over 24 px so the flat base meets the photo invisibly
    f = 24; wgt = np.ones(A.shape[:2], np.float32)
    yy, xx = np.mgrid[0:A.shape[0], 0:A.shape[1]]
    d = np.minimum(np.where(xx >= padl, xx - padl, -1), np.where(yy >= padt, yy - padt, -1)).astype(np.float32)
    wgt = np.clip(d / f, 0, 1)
    out = A * wgt[..., None] + (B + G) * (1 - wgt[..., None])
    out = out[:, :W] if out.shape[1] > W else out
    Image.fromarray(np.clip(out[:H, :W] + 0.5, 0, 255).astype(np.uint8)).save(outp)
    c = cut.resize((nw, nh), Image.LANCZOS); C = Image.new("L", (W + dx, H), 0); C.paste(c, (x0, y0))
    rgba = Image.new("RGBA", (W, H), (0, 0, 0, 0)); rgba.putalpha(C.crop((0, 0, W, H))); rgba.save(outc)

if __name__ == "__main__":
    a = sys.argv; reframe(a[1], a[2], a[3], a[4], *(float(v) for v in a[5:7]))
