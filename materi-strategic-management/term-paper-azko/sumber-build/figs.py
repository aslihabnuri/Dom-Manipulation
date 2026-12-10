# Diagram framework untuk paper AZKO. Semua ukuran dalam inci (sumbu = inci). Teks diambil dari figdata.json.
import json, textwrap, sys
import matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch, Polygon, FancyArrowPatch, Circle, Wedge
import numpy as np

plt.rcParams.update({'font.family': 'Liberation Serif'})
NAVY, BLUE, ORANGE, AMBER, INK, MUTED = '#1F3864', '#257de0', '#e0602a', '#c98a00', '#191919', '#5f6b7a'
TINT, TINT2, LINE, BROWN = '#eef2f8', '#fdf0e9', '#9aa7b8', '#8a3b12'
D = json.load(open('figdata.json', encoding='utf-8'))
W = 6.0

def canvas(h):
    fig = plt.figure(figsize=(W, h), dpi=220)
    ax = fig.add_axes([0, 0, 1, 1]); ax.set_xlim(0, W); ax.set_ylim(0, h); ax.axis('off')
    return fig, ax

def wrap(t, w, fs):
    n = max(8, int(w * 152 / fs))  # perkiraan karakter per baris
    return '\n'.join('\n'.join(textwrap.wrap(p, n)) or '' for p in t.split('\n'))

def lh(fs): return fs * 1.2 / 72

def block(ax, x, y, t, w, fs=7.6, color=INK, weight='normal', ha='left', style='normal'):
    """Teks terbungkus, rata atas di y. Mengembalikan y bawah."""
    s = wrap(t, w, fs)
    ax.text(x if ha == 'left' else x + w / 2, y, s, ha=ha, va='top', fontsize=fs, color=color, fontweight=weight, style=style, linespacing=1.2)
    return y - lh(fs) * (s.count('\n') + 1)

def bullets(ax, x, y, items, w, fs=7.6, gap=0.035, color=INK):
    """Butir dengan indentasi gantung. Butir 'S1. teks' memakai labelnya sendiri; selain itu memakai titik."""
    for it in items:
        if len(it) > 3 and it[0] in 'SWOT' and it[1].isdigit() and it[2] == '.':
            lab, txt, ind = it[:3], it[4:], 0.24
        else:
            lab, txt, ind = '•', it, 0.1
        ax.text(x, y, lab, ha='left', va='top', fontsize=fs, color=color, linespacing=1.2)
        y = block(ax, x + ind, y, txt, w - ind, fs, color) - gap
    return y

def box(ax, x, y, w, h, title=None, fc=TINT, ec=LINE, hc=NAVY, tfs=8.6, th=0.26, lw=0.8):
    """Kotak dengan judul opsional. Mengembalikan y awal isi."""
    ax.add_patch(FancyBboxPatch((x, y), w, h, boxstyle='round,pad=0,rounding_size=0.05', fc=fc, ec=ec, lw=lw))
    top = y + h
    if title:
        ax.add_patch(FancyBboxPatch((x, top - th), w, th, boxstyle='round,pad=0,rounding_size=0.05', fc=hc, ec=hc, lw=lw))
        ax.text(x + w / 2, top - th / 2, title, ha='center', va='center', fontsize=tfs, color='white', fontweight='bold')
        top -= th
    return top - 0.08

def arrow(ax, p, q, c=MUTED, lw=1.1, ms=9):
    ax.add_patch(FancyArrowPatch(p, q, arrowstyle='-|>', mutation_scale=ms, color=c, lw=lw, shrinkA=0, shrinkB=0))

def save(fig, name):
    fig.savefig(f'fig/{name}.png'); plt.close(fig)

# ---------- ABC ----------
def abc():
    d = D['abc']; h = 1.95; fig, ax = canvas(h)
    y = box(ax, 0.02, 0.03, 1.9, h - 0.06, 'A. Posisi saat ini'); bullets(ax, 0.1, y, d['A'], 1.74, 7.6)
    y = box(ax, 4.08, 0.03, 1.9, h - 0.06, 'C. Posisi yang dituju'); bullets(ax, 4.16, y, d['C'], 1.74, 7.6)
    ax.text(3.0, h - 0.16, 'B. Cara mencapai', ha='center', va='center', fontsize=8.6, fontweight='bold', color=NAVY)
    bh = 0.34; ys = [h - 0.36 - i * 0.41 for i in range(4)]
    for i, (t, s) in enumerate(d['B']):
        yb = ys[i] - bh
        box(ax, 2.06, yb, 1.88, bh, fc='white', ec=NAVY)
        ax.text(3.0, yb + bh * 0.7, t, ha='center', va='center', fontsize=7.5, color=NAVY, fontweight='bold')
        ax.text(3.0, yb + bh * 0.28, s, ha='center', va='center', fontsize=7.0, color=INK, style='italic' if i < 3 else 'normal')
        if i < 3: arrow(ax, (3.0, yb), (3.0, yb - 0.07), c=NAVY, ms=5)
    arrow(ax, (1.93, h / 2 - 0.1), (2.05, h / 2 - 0.1), c=NAVY, ms=6); arrow(ax, (3.95, h / 2 - 0.1), (4.07, h / 2 - 0.1), c=NAVY, ms=6)
    save(fig, 'abc')

# ---------- PESTEL ----------
def pestel():
    d = D['pestel']; h = 2.48; fig, ax = canvas(h)
    cw, ch, gx, gy = 1.94, 1.2, 0.09, 0.08
    for i, f in enumerate(d):
        r, c = divmod(i, 3); x = 0.02 + c * (cw + gx); yb = h - 0.02 - (r + 1) * ch - r * gy
        col = {'+': BLUE, '-': ORANGE, '0': MUTED}[f['sign']]
        y = box(ax, x, yb, cw, ch, f['name'])
        block(ax, x + 0.08, y, f['ev'], cw - 0.16, 7.5)
        ax.add_patch(FancyBboxPatch((x + 0.06, yb + 0.06), cw - 0.12, 0.4, boxstyle='round,pad=0,rounding_size=0.03', fc='white', ec=col, lw=0.9))
        lab = {'+': 'Positif', '-': 'Negatif', '0': 'Netral'}[f['sign']]
        ax.text(x + 0.12, yb + 0.36, lab + ':', ha='left', va='center', fontsize=7.3, color=col, fontweight='bold')
        ax.text(x + 0.12, yb + 0.19, wrap(f['imp'], cw - 0.26, 7.3).split('\n')[0], ha='left', va='center', fontsize=7.3, color=INK)
    save(fig, 'pestel')

# ---------- Five Forces ----------
def forces():
    d = D['forces']; h = 2.65; fig, ax = canvas(h)
    col = {'Tinggi': ORANGE, 'Sedang': AMBER, 'Rendah': BLUE}
    bw, bh = 1.9, 0.8; cy = h / 2
    pos = {'entrants': (2.05, h - bh - 0.02), 'rivalry': (2.05, (h - bh) / 2), 'subs': (2.05, 0.02),
           'suppliers': (0.02, (h - bh) / 2), 'buyers': (W - bw - 0.02, (h - bh) / 2)}
    for k, (x, yb) in pos.items():
        f = d[k]; c = col[f['lvl']]
        y = box(ax, x, yb, bw, bh, f['name'], fc=TINT2 if k == 'rivalry' else TINT)
        ax.text(x + 0.08, y, 'Tingkat: ' + f['lvl'], ha='left', va='top', fontsize=7.4, color=c, fontweight='bold')
        block(ax, x + 0.08, y - lh(7.4) - 0.02, f['ev'], bw - 0.16, 7.3)
    arrow(ax, (3.0, h - bh - 0.04), (3.0, cy + bh / 2 + 0.02)); arrow(ax, (3.0, bh + 0.04), (3.0, cy - bh / 2 - 0.02))
    arrow(ax, (bw + 0.04, cy), (2.03, cy)); arrow(ax, (W - bw - 0.04, cy), (3.97, cy))
    save(fig, 'forces')

# ---------- Industry life cycle ----------
def ilc():
    d = D['ilc']; fig = plt.figure(figsize=(W, 2.3), dpi=220); ax = fig.add_axes([0.06, 0.12, 0.92, 0.84])
    t = np.linspace(0, 10, 400)
    old = 1 / (1 + np.exp(-(t - 3.0) * 1.3)) - 0.38 / (1 + np.exp(-(t - 8.2) * 1.4))
    new = np.where(t > 5.6, 0.62 / (1 + np.exp(-(t - 8.0) * 1.5)), np.nan)
    ax.plot(t, old, color=NAVY, lw=2); ax.plot(t, new, color=ORANGE, lw=2)
    for xv in [1.6, 4.4, 7.6]: ax.axvline(xv, color=LINE, lw=0.7, ls=(0, (3, 3)))
    for xv, lab in zip([0.8, 3.0, 6.0, 8.8], ['Perkenalan', 'Pertumbuhan', 'Kedewasaan', 'Penurunan']):
        ax.text(xv, 1.12, lab, ha='center', va='center', fontsize=8, color=MUTED)
    i = np.argmin(abs(t - 8.15)); ax.scatter([t[i]], [old[i]], s=40, color=NAVY, zorder=4)
    ax.annotate(d['old'], (t[i], old[i]), (4.6, 0.45), fontsize=7.8, color=NAVY, ha='left', va='center', arrowprops=dict(arrowstyle='-', color=NAVY, lw=0.7))
    j = np.argmin(abs(t - 8.0)); ax.scatter([t[j]], [new[j]], s=40, color=ORANGE, zorder=4)
    ax.annotate(d['new'], (t[j], new[j]), (2.3, 0.2), fontsize=7.8, color=ORANGE, ha='left', va='center', arrowprops=dict(arrowstyle='-', color=ORANGE, lw=0.7))
    ax.set_xlim(0, 10); ax.set_ylim(0, 1.2); ax.set_xticks([]); ax.set_yticks([])
    ax.set_xlabel('Waktu', fontsize=8.5, color=MUTED); ax.set_ylabel('Penjualan industri', fontsize=8.5, color=MUTED)
    for s in ['top', 'right']: ax.spines[s].set_visible(False)
    for s in ['left', 'bottom']: ax.spines[s].set_color(MUTED)
    fig.savefig('fig/ilc.png'); plt.close(fig)

# ---------- VRIN ----------
def vrin():
    d = D['vrin']; rows = d['rows']; rh = 0.33; h = 0.42 + rh * len(rows) + 0.28; fig, ax = canvas(h)
    xs = [0.02, 2.22, 2.62, 3.02, 3.42, 3.82, 4.72]; ws = [2.2, 0.4, 0.4, 0.4, 0.4, 0.9, 1.26]
    top = h - 0.02
    for x, w, t in zip(xs, ws, d['heads']):
        ax.add_patch(FancyBboxPatch((x, top - 0.36), w - 0.03, 0.36, boxstyle='square,pad=0', fc=NAVY, ec='white'))
        ax.text(x + (w - 0.03) / 2, top - 0.18, t, ha='center', va='center', fontsize=7.8, color='white', fontweight='bold')
    def mark(cx, cy, v):
        r = 0.085
        if v == 1: ax.add_patch(Circle((cx, cy), r, fc=NAVY, ec=NAVY))
        elif v == 0.5:
            ax.add_patch(Circle((cx, cy), r, fc='white', ec=NAVY, lw=1)); ax.add_patch(Wedge((cx, cy), r, 90, 270, fc=NAVY, ec=NAVY))
        else: ax.add_patch(Circle((cx, cy), r, fc='white', ec=NAVY, lw=1))
    for i, r in enumerate(rows):
        y = top - 0.36 - (i + 1) * rh
        ax.add_patch(FancyBboxPatch((0.02, y), xs[-1] + ws[-1] - 0.05, rh, boxstyle='square,pad=0', fc=TINT if i % 2 == 0 else 'white', ec='none'))
        ax.text(0.08, y + rh / 2, wrap(r['name'], 2.05, 7.6), ha='left', va='center', fontsize=7.6, color=INK, linespacing=1.1)
        for k, v in enumerate(r['v']): mark(xs[1 + k] + 0.185, y + rh / 2, v)
        mark(xs[5] + 0.435, y + rh / 2, r['t'])
        ax.text(xs[6] + 0.615, y + rh / 2, wrap(r['imp'], 1.15, 7.4), ha='center', va='center', fontsize=7.4, color=ORANGE if r['t'] == 0 else INK, linespacing=1.1)
    for k, (v, lab) in enumerate([(1, 'Terpenuhi'), (0.5, 'Terpenuhi sebagian'), (0, 'Tidak terpenuhi')]):
        mark(0.15 + k * 1.35, 0.12, v); ax.text(0.28 + k * 1.35, 0.12, lab, ha='left', va='center', fontsize=7.6, color=MUTED)
    save(fig, 'vrin')

# ---------- Make or buy: pro dan kontra ----------
def mob():
    d = D['mob']; h = 2.3; fig, ax = canvas(h)
    lw_, cw, hh = 0.62, 2.66, 0.44; rh = (h - hh - 0.08) / 2
    for c, key in enumerate(['buy', 'make']):
        x = lw_ + 0.04 + c * (cw + 0.02)
        ax.add_patch(FancyBboxPatch((x, h - hh - 0.02), cw, hh, boxstyle='round,pad=0,rounding_size=0.05', fc=NAVY, ec=NAVY))
        ax.text(x + cw / 2, h - 0.02 - hh * 0.32, d[key]['title'], ha='center', va='center', fontsize=8.6, color='white', fontweight='bold')
        ax.text(x + cw / 2, h - 0.02 - hh * 0.72, d[key]['sub'], ha='center', va='center', fontsize=7.6, color='white')
        for r, part in enumerate(['pro', 'kontra']):
            yb = h - hh - 0.04 - (r + 1) * rh
            box(ax, x, yb, cw, rh - 0.02, fc=TINT if part == 'pro' else TINT2, ec=LINE)
            bullets(ax, x + 0.09, yb + rh - 0.1, d[key][part], cw - 0.18, 7.6)
    for r, (lab, col) in enumerate([('Pro', BLUE), ('Kontra', ORANGE)]):
        yb = h - hh - 0.04 - (r + 1) * rh
        ax.add_patch(FancyBboxPatch((0.02, yb), lw_, rh - 0.02, boxstyle='round,pad=0,rounding_size=0.05', fc=col, ec=col))
        ax.text(0.02 + lw_ / 2, yb + (rh - 0.02) / 2, lab, ha='center', va='center', fontsize=8.6, color='white', fontweight='bold')
    save(fig, 'mob')

# ---------- SWOT ----------
def swot():
    d = D['swot']; h = 2.3; fig, ax = canvas(h)
    cw, ch = 2.95, 1.11
    spec = [('Kekuatan (Strengths)', d['S'], 0.02, h - ch - 0.02, NAVY), ('Kelemahan (Weaknesses)', d['W'], 3.03, h - ch - 0.02, ORANGE),
            ('Peluang (Opportunities)', d['O'], 0.02, 0.02, BLUE), ('Ancaman (Threats)', d['T'], 3.03, 0.02, BROWN)]
    for t, items, x, yb, c in spec:
        y = box(ax, x, yb, cw, ch, t, hc=c); bullets(ax, x + 0.09, y, items, cw - 0.18, 7.5, gap=0.02)
    save(fig, 'swot')

# ---------- TOWS ----------
def tows():
    d = D['tows']; h = 2.35; fig, ax = canvas(h)
    lw_, cw, hh = 1.25, 2.34, 0.52; ch = (h - hh - 0.06) / 2
    box(ax, 0.02, h - hh - 0.02, lw_, hh, fc='white')
    ax.text(0.02 + lw_ / 2, h - 0.02 - hh / 2, 'Faktor internal →\nFaktor eksternal ↓', ha='center', va='center', fontsize=7.2, color=MUTED, linespacing=1.3)
    for c, (lab, sub) in enumerate([('Kekuatan (S)', d['Sh']), ('Kelemahan (W)', d['Wh'])]):
        x = lw_ + 0.04 + c * (cw + 0.02)
        ax.add_patch(FancyBboxPatch((x, h - hh - 0.02), cw, hh, boxstyle='round,pad=0,rounding_size=0.05', fc=NAVY, ec=NAVY))
        ax.text(x + cw / 2, h - 0.02 - hh * 0.3, lab, ha='center', va='center', fontsize=8.4, color='white', fontweight='bold')
        ax.text(x + cw / 2, h - 0.02 - hh * 0.7, sub, ha='center', va='center', fontsize=7.2, color='white')
    for r, (lab, sub) in enumerate([('Peluang (O)', d['Oh']), ('Ancaman (T)', d['Th'])]):
        yb = h - hh - 0.04 - (r + 1) * ch
        ax.add_patch(FancyBboxPatch((0.02, yb), lw_, ch - 0.02, boxstyle='round,pad=0,rounding_size=0.05', fc=NAVY, ec=NAVY))
        ax.text(0.02 + lw_ / 2, yb + ch * 0.68, lab, ha='center', va='center', fontsize=8.4, color='white', fontweight='bold')
        ax.text(0.02 + lw_ / 2, yb + ch * 0.36, wrap(sub, lw_ - 0.12, 7.2), ha='center', va='center', fontsize=7.2, color='white', linespacing=1.2)
        for c, key in enumerate(['SO', 'WO'] if r == 0 else ['ST', 'WT']):
            x = lw_ + 0.04 + c * (cw + 0.02)
            y = box(ax, x, yb, cw, ch - 0.02, 'Strategi ' + key, hc=BLUE if key in ('SO', 'ST') else ORANGE)
            y = block(ax, x + 0.09, y, d[key]['text'], cw - 0.18, 7.6)
            block(ax, x + 0.09, y - 0.03, d[key]['pair'], cw - 0.18, 7.1, color=MUTED)
    save(fig, 'tows')

# ---------- Generic strategies ----------
def generic():
    d = D['generic']; h = 2.3; fig, ax = canvas(h)
    x0, y0, gw, gh = 0.95, 0.5, 5.0, 1.76
    ax.add_patch(FancyBboxPatch((x0, y0), gw, gh, boxstyle='square,pad=0', fc='white', ec=MUTED, lw=0.8))
    ax.plot([x0 + gw / 2, x0 + gw / 2], [y0, y0 + gh], color=LINE, lw=0.8); ax.plot([x0, x0 + gw], [y0 + gh / 2, y0 + gh / 2], color=LINE, lw=0.8)
    labs = [('Biaya rendah menyeluruh', 0.25, 0.9), ('Diferensiasi luas', 0.75, 0.9), ('Fokus biaya rendah', 0.25, 0.09), ('Fokus diferensiasi', 0.75, 0.09)]
    for t, fx, fy in labs: ax.text(x0 + gw * fx, y0 + gh * fy, t, ha='center', va='center', fontsize=8, color=MUTED, style='italic')
    ax.add_patch(FancyBboxPatch((x0 + gw / 2 - 0.68, y0 + gh / 2 - 0.36), 1.36, 0.72, boxstyle='round,pad=0,rounding_size=0.06', fc=TINT2, ec=ORANGE, lw=1))
    ax.text(x0 + gw / 2, y0 + gh / 2 + 0.23, 'Best-cost provider', ha='center', va='center', fontsize=8, color=ORANGE, style='italic', fontweight='bold')
    for p in d['pts']:
        x = x0 + gw * p['x']; y = y0 + gh * p['y']; c = ORANGE if p['own'] else NAVY
        ax.scatter([x], [y], s=55, color=c, zorder=4, edgecolor='white', lw=1)
        ha = p.get('ha', 'left'); ax.text(x + (0.1 if ha == 'left' else -0.1), y, p['n'], ha=ha, va='center', fontsize=7.8, color=INK, zorder=5)
    ax.text(x0 + gw * 0.25, 0.36, 'Biaya lebih rendah', ha='center', va='center', fontsize=8, color=INK)
    ax.text(x0 + gw * 0.75, 0.36, 'Diferensiasi', ha='center', va='center', fontsize=8, color=INK)
    ax.text(x0 + gw / 2, 0.12, 'Jenis keunggulan bersaing', ha='center', va='center', fontsize=8, color=MUTED)
    ax.text(0.6, y0 + gh * 0.75, 'Luas', ha='center', va='center', fontsize=8, color=INK)
    ax.text(0.6, y0 + gh * 0.25, 'Sempit', ha='center', va='center', fontsize=8, color=INK)
    ax.text(0.12, y0 + gh / 2, 'Sasaran pasar', ha='center', va='center', fontsize=8, color=MUTED, rotation=90)
    save(fig, 'generic')

# ---------- Strategy diamond ----------
def diamond():
    d = D['diamond']; h = 2.5; fig, ax = canvas(h)
    cx, cy = 3.0, h / 2
    ax.add_patch(Polygon([(cx, h - 0.03), (cx + 1.2, cy), (cx, 0.03), (cx - 1.2, cy)], closed=True, fc=TINT, ec=NAVY, lw=1))
    ax.plot([cx, cx], [0.03, h - 0.03], color=LINE, lw=0.7); ax.plot([cx - 1.2, cx + 1.2], [cy, cy], color=LINE, lw=0.7)
    ax.add_patch(Circle((cx, cy), 0.47, fc='white', ec=ORANGE, lw=1.1))
    ax.text(cx, cy + 0.19, 'Economic logic', ha='center', va='center', fontsize=7.8, color=ORANGE, style='italic', fontweight='bold')
    ax.text(cx, cy - 0.1, wrap(d['logic'], 0.82, 6.8), ha='center', va='center', fontsize=6.8, color=INK, linespacing=1.1)
    spec = [('Arenas', d['arenas'], 0.02, h - 0.87), ('Vehicles', d['vehicles'], 4.13, h - 0.87),
            ('Differentiators', d['diff'], 0.02, 0.05), ('Staging and pacing', d['staging'], 4.13, 0.05)]
    for t, b, x, yb in spec:
        box(ax, x, yb, 1.85, 0.82, fc='white', ec=NAVY)
        ax.text(x + 0.08, yb + 0.74, t, ha='left', va='top', fontsize=8, color=NAVY, style='italic', fontweight='bold')
        if isinstance(b, list): bullets(ax, x + 0.08, yb + 0.55, b, 1.7, 7.2, gap=0.0)
        else: block(ax, x + 0.08, yb + 0.55, b, 1.7, 7.3)
    for (a, b) in [((1.89, h - 0.46), (cx - 0.5, cy + 0.6)), ((4.11, h - 0.46), (cx + 0.5, cy + 0.6)),
                   ((1.89, 0.46), (cx - 0.5, cy - 0.6)), ((4.11, 0.46), (cx + 0.5, cy - 0.6))]:
        ax.plot([a[0], b[0]], [a[1], b[1]], color=LINE, lw=0.8, ls=(0, (3, 2)))
    save(fig, 'diamond')

# ---------- Risk map ----------
def risk():
    d = D['risk']; h = 2.4; fig, ax = canvas(h)
    x0, y0, gw, gh = 0.6, 0.4, 2.7, 1.92
    shades = [[TINT, TINT, TINT2], [TINT, TINT2, '#f8d9c8'], [TINT2, '#f8d9c8', '#f2b896']]
    for r in range(3):
        for c in range(3):
            ax.add_patch(FancyBboxPatch((x0 + c * gw / 3, y0 + r * gh / 3), gw / 3, gh / 3, boxstyle='square,pad=0', fc=shades[r][c], ec='white', lw=1.2))
    for i, lab in enumerate(['Rendah', 'Sedang', 'Tinggi']):
        ax.text(x0 + (i + 0.5) * gw / 3, y0 - 0.08, lab, ha='center', va='top', fontsize=7.6, color=MUTED)
        ax.text(x0 - 0.06, y0 + (i + 0.5) * gh / 3, lab, ha='right', va='center', fontsize=7.6, color=MUTED)
    ax.text(x0 + gw / 2, 0.02, 'Kemungkinan terjadi', ha='center', va='bottom', fontsize=8, color=INK)
    ax.text(0.08, y0 + gh / 2, 'Dampak', ha='center', va='center', fontsize=8, color=INK, rotation=90)
    step = (h - 0.1) / len(d)
    for k, r in enumerate(d):
        x = x0 + (r['p'] - 0.5) * gw / 3 + r.get('dx', 0); y = y0 + (r['i'] - 0.5) * gh / 3 + r.get('dy', 0)
        ax.add_patch(Circle((x, y), 0.13, fc=NAVY, ec='white', lw=1)); ax.text(x, y, str(k + 1), ha='center', va='center', fontsize=7.8, color='white', fontweight='bold')
        ty = h - 0.06 - k * step
        ax.text(3.5, ty, f"{k + 1}. {r['n']}", ha='left', va='top', fontsize=7.8, color=NAVY, fontweight='bold')
        block(ax, 3.5, ty - 0.16, 'Mitigasi: ' + r['m'], 2.45, 7.2)
    save(fig, 'risk')

which = sys.argv[1:] or ['abc', 'pestel', 'forces', 'ilc', 'vrin', 'mob', 'swot', 'tows', 'generic', 'diamond', 'risk']
for w in which: globals()[w]()
print('ok', which)
