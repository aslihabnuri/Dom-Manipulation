"""Re-matte the model's feet so they sit cleanly in front of the price numerals.

The watershed model mask (man_mask.py) cut the toes of the tiptoe foot, and the
rembg alpha around the toes is soft (about 15 px), which shows as a grey halo on
the black numerals. This rebuilds the alpha in the feet area with closed-form
matting (pymatting), removes speckles, and decontaminates the edge colour.

Usage: python3 feet_matte.py PHOTO_BLURRED CUTOUT_IN CUTOUT_OUT
"""
import sys
import numpy as np
from PIL import Image
from pymatting import estimate_alpha_cf, estimate_foreground_ml
from scipy.ndimage import grey_erosion, grey_dilation, median_filter, gaussian_filter, label

photo, src, dst = sys.argv[1:4]
ph = np.array(Image.open(photo).convert('RGB')).astype(float) / 255
mc = np.array(Image.open(src))
a = mc[..., 3] / 255.
y0, y1, x0, x1 = 2230, 2470, 560, 960          # feet box, 1536x2752 photo
A = a[y0:y1, x0:x1]; I = ph[y0:y1, x0:x1]

tri = np.full(A.shape, 0.5)
tri[grey_erosion(A, size=(5, 5)) > 0.97] = 1
tri[grey_dilation(A, size=(9, 9)) < 0.03] = 0
am = np.clip(estimate_alpha_cf(I, tri), 0, 1)
am = median_filter(am, size=5)
t = np.clip((am - 0.35) / 0.35, 0, 1); am = t * t * (3 - 2 * t)
lb, _ = label(am > 0.5); sz = np.bincount(lb.ravel()); sz[0] = 0
keep = np.isin(lb, np.where(sz >= 2000)[0])     # only the two feet
am = am * gaussian_filter(grey_dilation(keep.astype(float), size=(5, 5)), 1)
am = gaussian_filter(am, 0.7)
F = estimate_foreground_ml(I, np.clip(am, 0, 1))

w = np.clip(np.arange(y1 - y0) / 20, 0, 1)[:, None]  # fade in below the ankles
out = mc.astype(float)
out[y0:y1, x0:x1, 3] = (A * (1 - w) + am * w) * 255
out[y0:y1, x0:x1, :3] = (F * w[..., None] + mc[y0:y1, x0:x1, :3] / 255 * (1 - w[..., None])) * 255
Image.fromarray(np.clip(out, 0, 255).astype(np.uint8)).save(dst)
