"""Vector helpers: logo extraction, '45%' with vector 4 and % (both glyphs are locked in the
All Round Gothic DEMO font), and flat truck / ticket icons (no emoji)."""
import math
import numpy as np
from PIL import Image, ImageDraw, ImageFont


def logo_rgba(path):
    """nomukita logo from its white-background JPG into true RGBA (un-premultiplied against white)."""
    a = np.asarray(Image.open(path).convert("RGB")).astype(np.float32)
    alpha = np.clip((255.0 - a.min(axis=2)) * 1.15, 0, 255)
    an = np.clip(alpha / 255.0, 1e-3, 1)[..., None]
    col = np.clip((a - 255.0 * (1 - an)) / an, 0, 255)
    out = Image.fromarray(np.dstack([col, alpha]).astype(np.uint8), "RGBA")
    return out.crop(out.getbbox())


def pct_vec(digits, digit_h, color, bold_path, K=2):
    """Digits at cap height digit_h (design px). '5' comes from the font; '4' and '%' are drawn as vectors."""
    ref = ImageFont.truetype(bold_path, 400); b5 = ref.getbbox("5")
    size = 400 * digit_h * K / (b5[3] - b5[1]); fb = ImageFont.truetype(bold_path, int(round(size)))
    b5 = fb.getbbox("5"); Hd = b5[3] - b5[1]; top = b5[1]
    t = 0.135 * size; ss = 4
    w4 = (b5[2] - b5[0]) * 1.05; wp = 0.60 * size; gap = 0.05 * size
    w5 = fb.getlength("5")
    Wt = int(w4 + gap + w5 + gap * 1.4 + wp + 10)
    m = Image.new("L", (Wt * ss, int(Hd + 6) * ss), 0); d = ImageDraw.Draw(m)
    # vector '4': diagonal, crossbar, stem
    x0 = 0; stem_x = x0 + w4 * 0.70; bar_y = Hd * 0.70
    P = lambda pts: d.polygon([(px * ss, py * ss) for px, py in pts], fill=255)
    P([(stem_x - t / 2, 0), (stem_x + t / 2, 0), (stem_x + t / 2, Hd), (stem_x - t / 2, Hd)])
    P([(x0, bar_y - t / 2), (x0 + w4, bar_y - t / 2), (x0 + w4, bar_y + t / 2), (x0, bar_y + t / 2)])
    dx, dy = stem_x - x0, bar_y; L_ = math.hypot(dx, dy); nx, ny = -dy / L_ * t * 0.55, dx / L_ * t * 0.55
    P([(x0 + nx, bar_y + ny), (x0 - nx, bar_y - ny), (stem_x - nx, -ny), (stem_x + nx, +ny)])
    P([(stem_x - t / 2, 0), (stem_x + t / 2, 0), (stem_x + t / 2, t), (stem_x - t / 2, t)])
    m = m.resize((Wt, int(Hd + 6)), Image.LANCZOS)
    lay = Image.new("RGBA", m.size, color + (255,)); lay.putalpha(m)
    # '5' from the font
    d2 = ImageDraw.Draw(lay); x5 = w4 + gap
    d2.text((x5 - b5[0], -top), "5", font=fb, fill=color + (255,))
    # vector '%'
    r = 0.142 * size; ring = 0.082 * size; xp = x5 + w5 + gap * 1.4
    mm = Image.new("L", (int((wp + 4) * ss), int((Hd + 4) * ss)), 0); md = ImageDraw.Draw(mm)
    R_, RI = r * ss, (r - ring) * ss; c1 = (R_ + 2, R_ + 2); c2 = (wp * ss - R_ - 2, Hd * ss - R_ - 2)
    for c0 in (c1, c2):
        md.ellipse([c0[0] - R_, c0[1] - R_, c0[0] + R_, c0[1] + R_], fill=255)
        md.ellipse([c0[0] - RI, c0[1] - RI, c0[0] + RI, c0[1] + RI], fill=0)
    q1 = (wp * ss - r * 0.55 * ss, 0); q2 = (r * 0.55 * ss, Hd * ss); ddx, ddy = q2[0] - q1[0], q2[1] - q1[1]; Ln = math.hypot(ddx, ddy)
    nx, ny = -ddy / Ln, ddx / Ln; th = t * 0.72 / 2 * ss
    md.polygon([(q1[0] + nx * th, q1[1] + ny * th), (q1[0] - nx * th, q1[1] - ny * th), (q2[0] - nx * th, q2[1] - ny * th), (q2[0] + nx * th, q2[1] + ny * th)], fill=255)
    mm = mm.resize((int(wp + 4), int(Hd + 4)), Image.LANCZOS)
    col = Image.new("RGBA", mm.size, color + (255,)); col.putalpha(mm); lay.alpha_composite(col, (int(xp), 0))
    return lay.crop(lay.getbbox())


def icon(kind, h, color, K=2):
    """Flat vector icons on a 120x80 grid: delivery truck / voucher ticket."""
    ss = 8; W0, H0 = 120, 80
    m = Image.new("L", (W0 * ss, H0 * ss), 0); d = ImageDraw.Draw(m)
    def R(box, rad, fill=255): d.rounded_rectangle([v * ss for v in box], radius=rad * ss, fill=fill)
    def C(cx, cy, r, fill=255): d.ellipse([(cx - r) * ss, (cy - r) * ss, (cx + r) * ss, (cy + r) * ss], fill=fill)
    if kind == "truck":
        R((2, 10, 70, 58), 7)
        d.polygon([(v[0] * ss, v[1] * ss) for v in [(74, 24), (97, 24), (116, 42), (116, 58), (74, 58)]], fill=255)
        R((74, 24, 100, 58), 5); R((96, 40, 116, 58), 5)
        d.polygon([(v[0] * ss, v[1] * ss) for v in [(81, 30), (95, 30), (107, 42), (81, 42)]], fill=0)
        for cx in (26, 94):
            C(cx, 60, 15.5, 0); C(cx, 60, 12); C(cx, 60, 4.6, 0)
    else:
        R((2, 14, 118, 66), 9)
        C(2, 40, 10, 0); C(118, 40, 10, 0)
        for y in range(20, 64, 9): R((80.5, y, 84.5, y + 5), 2, 0)
        d.polygon([(v[0] * ss, v[1] * ss) for v in [(36, 52), (60, 26), (64.5, 30), (40.5, 56)]], fill=0)
        C(37, 31, 7, 0); C(37, 31, 2.6); C(63, 51, 7, 0); C(63, 51, 2.6)
    w = round(h * K * W0 / H0); m = m.resize((w, int(h * K)), Image.LANCZOS)
    lay = Image.new("RGBA", m.size, color + (255,)); lay.putalpha(m); return lay
