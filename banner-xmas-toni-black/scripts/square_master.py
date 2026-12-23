"""Build the square master for compose_xmas_square.py: the square outpaint (prompt 10, 2048x2048, made from the
9:16 photo padded to 1015 px wide at x=516, y=0) upscaled so the original sits at native size, the original pixels
pasted back over the middle with a 48 px feathered edge, and the model alpha from cutout.png.
Usage: python3 square_master.py OUTPAINT PHOTO CUTOUT OUT.png"""
import sys, numpy as np
from PIL import Image
op, photo, cut, out = sys.argv[1:5]
g = Image.open(op).convert("RGB"); o = Image.open(photo).convert("RGB"); W, H = o.size
S = round(2048 * W / 1015); x0 = round(516 * S / 2048)
G = np.asarray(g.resize((S, S), Image.LANCZOS), np.float32)
fe = 48; r = np.clip(np.arange(W) / fe, 0, 1); b = np.clip((H - 1 - np.arange(H)) / fe, 0, 1)
w = np.minimum(r, r[::-1])[None, :] * b[:, None]
m = np.zeros((S, S), np.float32); m[:H, x0:x0 + W] = w
O = np.zeros((S, S, 3), np.float32); O[:H, x0:x0 + W] = np.asarray(o, np.float32)
rgb = Image.fromarray(np.clip(O * m[..., None] + G * (1 - m[..., None]) + 0.5, 0, 255).astype(np.uint8))
A = Image.new("L", (S, S), 0); A.paste(Image.open(cut).split()[3], (x0, 0))
Image.merge("RGBA", (*rgb.split(), A)).save(out)
