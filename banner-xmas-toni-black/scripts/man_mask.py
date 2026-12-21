"""Separate the model from the walkers where the cutout merges them: watershed on the image edges inside the cutout,
seeded with a few points on him and on each walker (in thumbnail coordinates, 600 px wide).
Usage: python3 man_mask.py PHOTO CUTOUT OUT_MASK"""
import sys, numpy as np
from PIL import Image
from skimage.segmentation import watershed
from skimage.filters import sobel
from scipy.ndimage import binary_dilation, gaussian_filter, binary_fill_holes, label

# seeds for final/photo_generated.jpg (the re-posed photo)
MAN = [(360, 360), (300, 470), (300, 540), (290, 620), (205, 500), (232, 555), (390, 560), (395, 640), (245, 750),
       (320, 750), (265, 895), (320, 915), (386, 720), (390, 790)]
WALK = [(165, 400), (160, 520), (120, 560), (155, 700), (180, 790), (455, 420), (450, 520), (470, 560), (455, 700),
        (500, 800), (540, 520)]
CENTRE = (300, 470)

def run(photo, cutout, out):
    im = Image.open(photo).convert("L"); W, H = im.size; s = W / 600
    a = np.asarray(Image.open(cutout).split()[3].resize((W, H))).astype(np.float32) / 255
    L = gaussian_filter(np.asarray(im).astype(np.float32) / 255, 1.5)
    el = sobel(L)
    mk = np.zeros((H, W), np.int32); mk[a < 0.25] = 3
    r = int(6 * s)
    for pts, v in ((MAN, 1), (WALK, 2)):
        for x, y in pts:
            X, Y = int(x * s), int(y * s); mk[max(0, Y - r):Y + r, max(0, X - r):X + r] = v
    seg = watershed(el, mk)
    man = binary_fill_holes(seg == 1)
    lab, _ = label(man); man = lab == lab[int(CENTRE[1] * s), int(CENTRE[0] * s)]
    soft = np.clip(a * gaussian_filter(man.astype(np.float32), 1.0), 0, 1)
    Image.fromarray((soft * 255).astype(np.uint8)).save(out)

if __name__ == "__main__":
    run(*sys.argv[1:4])
