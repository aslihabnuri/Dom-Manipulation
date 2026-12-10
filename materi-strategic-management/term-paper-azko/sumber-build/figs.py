# Diagram framework paper AZKO. Satuan = inci. Teks dari figdata.json.
# Lebar teks DIUKUR dari font (bukan diperkirakan), tinggi kartu dihitung dari isi,
# lalu setiap gambar diperiksa otomatis: teks tidak boleh keluar kartu dan tidak boleh bertabrakan.
import json, sys
import matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch, Polygon, FancyArrowPatch, Circle, Wedge, Rectangle
from matplotlib.textpath import TextPath
from matplotlib.font_manager import FontProperties
import numpy as np

FAMILY = 'Liberation Serif'
plt.rcParams.update({'font.family': FAMILY})
NAVY, BLUE, ORANGE, AMBER, INK, MUTED = '#1F3864', '#257de0', '#e0602a', '#b97a00', '#191919', '#5f6b7a'
TINT, TINT2, LINE, BROWN = '#eef2f8', '#fdf0e9', '#9aa7b8', '#8a3b12'
D = json.load(open('figdata.json', encoding='utf-8'))
W, PAD, TH = 6.0, 0.09, 0.27
REG, PROBLEMS = [], []

_fp = {}
def fp(weight='normal', style='normal'):
    if (weight, style) not in _fp: _fp[(weight, style)] = FontProperties(family=FAMILY, weight=weight, style=style)
    return _fp[(weight, style)]
def tw(s, fs, weight='normal', style='normal'):
    s = s.strip()
    return 0.0 if not s else TextPath((0, 0), s, size=fs, prop=fp(weight, style)).get_extents().width / 72 * 1.03
def LH(fs): return fs * 1.25 / 72
def wrap(t, maxw, fs, weight='normal', style='normal'):
    out = []
    for para in str(t).split('\n'):
        cur = ''
        for word in para.split():
            trial = (cur + ' ' + word).strip()
            if cur and tw(trial, fs, weight, style) > maxw: out.append(cur); cur = word
            else: cur = trial
        out.append(cur)
    return out

def canvas(h):
    fig = plt.figure(figsize=(W, h), dpi=220)
    ax = fig.add_axes([0, 0, 1, 1]); ax.set_xlim(0, W); ax.set_ylim(0, h); ax.axis('off')
    return fig, ax

def put(ax, x, y, s, fs, box=None, ha='left', va='baseline', **k):
    a = ax.text(x, y, s, ha=ha, va=va, fontsize=fs, **k); REG.append((a, box)); return a

# ---- elemen isi: tinggi dihitung dulu, baru digambar ----
def h_par(t, w, fs, weight='normal', style='normal'): return len(wrap(t, w, fs, weight, style)) * LH(fs)
def d_par(ax, x, y, t, w, fs, box=None, color=INK, weight='normal', style='normal', ha='left'):
    for i, ln in enumerate(wrap(t, w, fs, weight, style)):
        xx = x if ha == 'left' else x + w / 2
        put(ax, xx, y - 0.8 * fs / 72 - i * LH(fs), ln, fs, box, ha=ha, color=color, fontweight=weight, style=style)
    return y - h_par(t, w, fs, weight, style)
def _lab(it):
    if isinstance(it, (list, tuple)): return it[0], it[1]
    return '•', it
def _ind(items, fs): return max(tw(_lab(i)[0], fs) for i in items) + 0.07
def h_bul(items, w, fs, gap=0.035):
    ind = _ind(items, fs); return sum(h_par(_lab(i)[1], w - ind, fs) + gap for i in items) - gap
def d_bul(ax, x, y, items, w, fs, box=None, gap=0.035, color=INK):
    ind = _ind(items, fs)
    for it in items:
        lab, txt = _lab(it)
        put(ax, x, y - 0.8 * fs / 72, lab, fs, box, color=color)
        y = d_par(ax, x + ind, y, txt, w - ind, fs, box, color) - gap
    return y + gap

def card(ax, x, ytop, w, h, title=None, hc=NAVY, fc=TINT, ec=LINE, tfs=8.4, lw=0.8):
    """Kartu dengan pita judul. Mengembalikan (x isi, y awal isi, lebar isi, bbox kartu)."""
    box = (x, ytop - h, x + w, ytop)
    ax.add_patch(FancyBboxPatch((x, ytop - h), w, h, boxstyle='round,pad=0,rounding_size=0.05', fc=fc, ec=ec, lw=lw))
    y = ytop
    if title:
        while tw(title, tfs, 'bold') > w - 0.12: tfs -= 0.2
        ax.add_patch(FancyBboxPatch((x, ytop - TH), w, TH, boxstyle='round,pad=0,rounding_size=0.05', fc=hc, ec=hc, lw=lw))
        put(ax, x + w / 2, ytop - TH / 2, title, tfs, box, ha='center', va='center', color='white', fontweight='bold')
        y -= TH
    return x + PAD, y - PAD, w - 2 * PAD, box
def card_h(content_h, title=True): return (TH if title else 0) + 2 * PAD + content_h

def arrow(ax, p, q, c=MUTED, lw=1.1, ms=8):
    ax.add_patch(FancyArrowPatch(p, q, arrowstyle='-|>', mutation_scale=ms, color=c, lw=lw, shrinkA=0, shrinkB=0))

def check(fig, name):
    """Periksa: setiap teks berada di dalam kartunya dan tidak ada dua teks yang bertumpuk."""
    fig.canvas.draw(); r = fig.canvas.get_renderer(); dpi = fig.dpi; bbs = []
    for a, box in REG:
        e = a.get_window_extent(r); bb = (e.x0 / dpi, e.y0 / dpi, e.x1 / dpi, e.y1 / dpi); bbs.append((bb, a.get_text()))
        lim = box or (0, 0, W, fig.get_figheight())
        if bb[0] < lim[0] + 0.02 or bb[2] > lim[2] - 0.02 or bb[1] < lim[1] + 0.01 or bb[3] > lim[3] - 0.01:
            PROBLEMS.append(f'{name}: KELUAR KARTU -> "{a.get_text()[:50]}"')
    for i in range(len(bbs)):
        for j in range(i + 1, len(bbs)):
            (a, ta), (b, tb) = bbs[i], bbs[j]
            ox = min(a[2], b[2]) - max(a[0], b[0]); oy = min(a[3], b[3]) - max(a[1], b[1])
            if ox > 0.015 and oy > 0.02: PROBLEMS.append(f'{name}: TABRAKAN -> "{ta[:35]}" x "{tb[:35]}"')
    REG.clear()
def save(fig, name):
    check(fig, name); fig.savefig(f'fig/{name}.png'); plt.close(fig)
    DIM[name] = round(fig.get_figheight(), 2)
DIM = {}

# ---------- ABC ----------
def abc():
    d = D['abc']; fs = 7.6; wA = 1.84; wB = 2.08; xB = 0.02 + wA + 0.1; xC = xB + wB + 0.1
    hA = card_h(h_bul(d['A'], wA - 2 * PAD, fs)); hC = card_h(h_bul(d['B'], wA - 2 * PAD, fs))
    steps = [(t, s, 2 * 0.06 + LH(7.5) + h_par(s, wB - 0.16, 7.0)) for t, s in d['C']]
    hB = LH(8.4) + 0.08 + sum(s[2] for s in steps) + 0.1 * (len(steps) - 1)
    H = max(hA, hC, hB) + 0.04; fig, ax = canvas(H); top = H - 0.02; body = H - 0.04
    x, y, w, bx = card(ax, 0.02, top, wA, body, 'A. Posisi saat ini'); d_bul(ax, x, y, d['A'], w, fs, bx)
    x, y, w, bx = card(ax, xC, top, wA, body, 'B. Posisi yang dituju'); d_bul(ax, x, y, d['B'], w, fs, bx)
    put(ax, xB + wB / 2, top - LH(8.4) / 2, 'C. Cara mencapai', 8.4, ha='center', va='center', color=NAVY, fontweight='bold')
    y = top - LH(8.4) - 0.08 - (body - hB) / 2
    for i, (t, s, hh) in enumerate(steps):
        bx = (xB, y - hh, xB + wB, y)
        ax.add_patch(FancyBboxPatch((xB, y - hh), wB, hh, boxstyle='round,pad=0,rounding_size=0.04', fc='white', ec=NAVY, lw=0.8))
        yy = d_par(ax, xB + 0.08, y - 0.06, t, wB - 0.16, 7.5, bx, NAVY, 'bold', ha='center')
        d_par(ax, xB + 0.08, yy, s, wB - 0.16, 7.0, bx, INK, ha='center')
        if i < len(steps) - 1: arrow(ax, (xB + wB / 2, y - hh), (xB + wB / 2, y - hh - 0.1), c=NAVY, ms=6)
        y -= hh + 0.1
    arrow(ax, (0.02 + wA + 0.01, H / 2), (xB - 0.01, H / 2), c=NAVY, ms=6); arrow(ax, (xB + wB + 0.01, H / 2), (xC - 0.01, H / 2), c=NAVY, ms=6)
    save(fig, 'abc')

# ---------- Five Forces ----------
def forces():
    d = D['forces']; col = {'Tinggi': ORANGE, 'Sedang': AMBER, 'Rendah': BLUE}; bw = 1.92; fs = 7.4; gap = 0.18
    need = lambda f: card_h(LH(7.6) + 0.03 + h_par(f['ev'], bw - 2 * PAD, fs))
    bh = max(need(f) for f in d.values()); H = 3 * bh + 2 * gap + 0.04; fig, ax = canvas(H)
    xm = (W - bw) / 2; ytop = {0: H - 0.02, 1: H - 0.02 - bh - gap, 2: H - 0.02 - 2 * (bh + gap)}
    pos = {'entrants': (xm, ytop[0]), 'rivalry': (xm, ytop[1]), 'subs': (xm, ytop[2]), 'suppliers': (0.02, ytop[1]), 'buyers': (W - bw - 0.02, ytop[1])}
    for k, (x0, yt) in pos.items():
        f = d[k]
        x, y, w, bx = card(ax, x0, yt, bw, bh, f['name'], fc=TINT2 if k == 'rivalry' else TINT)
        y = d_par(ax, x, y, 'Tingkat: ' + f['lvl'], w, 7.6, bx, col[f['lvl']], 'bold') - 0.03
        d_par(ax, x, y, f['ev'], w, fs, bx)
    cy = ytop[1] - bh / 2
    arrow(ax, (W / 2, ytop[0] - bh - 0.02), (W / 2, ytop[1] + 0.02)); arrow(ax, (W / 2, ytop[2] + 0.02), (W / 2, ytop[1] - bh - 0.02))
    arrow(ax, (0.02 + bw + 0.02, cy), (xm - 0.02, cy)); arrow(ax, (W - bw - 0.04, cy), (xm + bw + 0.02, cy))
    save(fig, 'forces')

# ---------- Industry life cycle ----------
def ilc():
    d = D['ilc']; H = 2.4; fig, ax0 = canvas(H)
    ax = fig.add_axes([0.06, 0.13, 0.925, 0.83])
    t = np.linspace(0, 10, 400)
    old = 1 / (1 + np.exp(-(t - 3.0) * 1.3)) - 0.38 / (1 + np.exp(-(t - 8.2) * 1.4))
    new = np.where(t > 5.4, 0.62 / (1 + np.exp(-(t - 8.0) * 1.5)), np.nan)
    ax.plot(t, old, color=NAVY, lw=2); ax.plot(t, new, color=ORANGE, lw=2)
    for xv in [1.6, 4.4, 7.6]: ax.axvline(xv, color=LINE, lw=0.7, ls=(0, (3, 3)))
    for xv, lab in zip([0.8, 3.0, 6.0, 8.8], ['Perkenalan', 'Pertumbuhan', 'Kedewasaan', 'Penurunan']):
        a = ax.text(xv, 1.13, lab, ha='center', va='center', fontsize=8, color=MUTED); REG.append((a, None))
    i = np.argmin(abs(t - 8.15)); ax.scatter([t[i]], [old[i]], s=40, color=NAVY, zorder=4)
    j = np.argmin(abs(t - 8.0)); ax.scatter([t[j]], [new[j]], s=40, color=ORANGE, zorder=4)
    ax.plot([t[i], 7.5], [old[i], 0.64], color=NAVY, lw=0.7); ax.plot([t[j], 6.05], [new[j], 0.21], color=ORANGE, lw=0.7)
    def note(x, y, title, lines, c, ha='right'):
        bb = dict(fc='white', ec='none', pad=0.6)
        a = ax.text(x, y, title, ha=ha, va='bottom', fontsize=7.8, color=c, fontweight='bold', bbox=bb, zorder=5); REG.append((a, None))
        for k, ln in enumerate(lines):
            a = ax.text(x, y - 0.012 - k * 0.075, ln, ha=ha, va='top', fontsize=7.2, color=INK, bbox=bb, zorder=5); REG.append((a, None))
    note(7.45, 0.6, d['old'][0], d['old'][1:], NAVY); note(2.8, 0.17, d['new'][0], d['new'][1:], ORANGE, 'left')
    ax.set_xlim(0, 10); ax.set_ylim(0, 1.2); ax.set_xticks([]); ax.set_yticks([])
    ax.set_xlabel('Waktu', fontsize=8.5, color=MUTED); ax.set_ylabel('Penjualan format toko', fontsize=8.5, color=MUTED)
    for s in ['top', 'right']: ax.spines[s].set_visible(False)
    for s in ['left', 'bottom']: ax.spines[s].set_color(MUTED)
    save(fig, 'ilc')

# ---------- VRIN dengan pembanding ----------
def vrin():
    d = D['vrin']; rows = d['rows']; fs = 7.2
    ws = [1.62, 1.5, 0.3, 0.3, 0.3, 0.3, 0.6, 1.04]; xs = [0.02]
    for w in ws[:-1]: xs.append(xs[-1] + w)
    tcols = [0, 1, 7]
    rhs = [max(h_par(r['name'], ws[0] - 0.14, fs), h_par(r['bench'], ws[1] - 0.14, fs), h_par(r['imp'], ws[7] - 0.12, fs)) + 0.14 for r in rows]
    hh = 2 * 0.06 + 2 * LH(7.4); leg = 0.3; H = hh + sum(rhs) + leg + 0.04; fig, ax = canvas(H); top = H - 0.02
    for x, w, t in zip(xs, ws, d['heads']):
        bx = (x, top - hh, x + w, top)
        ax.add_patch(Rectangle((x, top - hh), w - 0.03, hh, fc=NAVY, ec='white'))
        hT = h_par(t, w - 0.09, 7.4, 'bold')
        d_par(ax, x + 0.03, top - (hh - hT) / 2, t, w - 0.09, 7.4, bx, 'white', 'bold', ha='center')
    def mark(cx, cy, v):
        r = 0.075
        if v == 1: ax.add_patch(Circle((cx, cy), r, fc=NAVY, ec=NAVY))
        elif v == 0.5: ax.add_patch(Circle((cx, cy), r, fc='white', ec=NAVY, lw=1)); ax.add_patch(Wedge((cx, cy), r, 90, 270, fc=NAVY, ec=NAVY))
        else: ax.add_patch(Circle((cx, cy), r, fc='white', ec=NAVY, lw=1))
    y = top - hh
    for i, (r, rh) in enumerate(zip(rows, rhs)):
        ax.add_patch(Rectangle((0.02, y - rh), W - 0.07, rh, fc=TINT if i % 2 == 0 else 'white', ec='none'))
        for c, key in [(0, 'name'), (1, 'bench')]:
            bx = (xs[c], y - rh, xs[c] + ws[c], y); hN = h_par(r[key], ws[c] - 0.14, fs)
            d_par(ax, xs[c] + 0.07, y - (rh - hN) / 2, r[key], ws[c] - 0.14, fs, bx)
        for k, v in enumerate(r['v']): mark(xs[2 + k] + (ws[2 + k] - 0.03) / 2, y - rh / 2, v)
        mark(xs[6] + (ws[6] - 0.03) / 2, y - rh / 2, r['t'])
        bx = (xs[7], y - rh, xs[7] + ws[7], y); hI = h_par(r['imp'], ws[7] - 0.12, fs)
        d_par(ax, xs[7] + 0.045, y - (rh - hI) / 2, r['imp'], ws[7] - 0.12, fs, bx, ORANGE if r['t'] == 0 else INK, ha='center')
        y -= rh
    x = 0.12
    for v, lab in [(1, 'Terpenuhi'), (0.5, 'Terpenuhi sebagian'), (0, 'Tidak terpenuhi')]:
        mark(x, y - leg / 2, v); put(ax, x + 0.14, y - leg / 2, lab, 7.4, va='center', color=MUTED); x += 0.14 + tw(lab, 7.4) + 0.35
    save(fig, 'vrin')

# ---------- Matriks dua kolom dengan baris berlabel (make or buy) ----------
def mob():
    d = D['mob']; fs = 7.5; lw_ = 0.62; cw = (W - 0.04 - lw_ - 0.04) / 2; hh = 0.46; g = 0.03
    cols = ['buy', 'make']; parts = ['pro', 'kontra']
    rh = [max(h_bul(d[c][p], cw - 2 * PAD, fs) for c in cols) + 2 * PAD for p in parts]
    H = hh + sum(rh) + 2 * g + 0.04; fig, ax = canvas(H); top = H - 0.02
    for ci, c in enumerate(cols):
        x0 = 0.02 + lw_ + g + ci * (cw + g); bx = (x0, top - hh, x0 + cw, top)
        ax.add_patch(FancyBboxPatch((x0, top - hh), cw, hh, boxstyle='round,pad=0,rounding_size=0.05', fc=NAVY, ec=NAVY))
        put(ax, x0 + cw / 2, top - hh * 0.3, d[c]['title'], 8.6, bx, ha='center', va='center', color='white', fontweight='bold')
        put(ax, x0 + cw / 2, top - hh * 0.72, d[c]['sub'], 7.6, bx, ha='center', va='center', color='white')
        y = top - hh - g
        for pi, p in enumerate(parts):
            x, yy, w, bx2 = card(ax, x0, y, cw, rh[pi], fc=TINT if p == 'pro' else TINT2)
            d_bul(ax, x, yy, d[c][p], w, fs, bx2); y -= rh[pi] + g
    y = top - hh - g
    for pi, (lab, colr) in enumerate([('Pro', BLUE), ('Kontra', ORANGE)]):
        ax.add_patch(FancyBboxPatch((0.02, y - rh[pi]), lw_, rh[pi], boxstyle='round,pad=0,rounding_size=0.05', fc=colr, ec=colr))
        put(ax, 0.02 + lw_ / 2, y - rh[pi] / 2, lab, 8.6, (0.02, y - rh[pi], 0.02 + lw_, y), ha='center', va='center', color='white', fontweight='bold')
        y -= rh[pi] + g
    save(fig, 'mob')

# ---------- Jembatan laba (waterfall) ----------
def bridge():
    d = D['bridge']; H = 2.45; fig, ax0 = canvas(H)
    ax = fig.add_axes([0.075, 0.3, 0.915, 0.65])
    labs = [s[0] for s in d['steps']]; vals = [s[1] for s in d['steps']]; kinds = [s[2] for s in d['steps']]
    run = 0; n = len(vals)
    for i, (v, k) in enumerate(zip(vals, kinds)):
        if k == 'total': b0, h, c = 0, v, NAVY; run = v
        else: b0, h, c = (run, v, BLUE) if v >= 0 else (run + v, -v, ORANGE); run += v
        ax.bar(i, h, 0.62, bottom=b0, color=c, zorder=3)
        txt = (f'{v:,.1f}' if k == 'total' else f'{v:+,.1f}').replace(',', 'X').replace('.', ',').replace('X', '.').replace('-', '−')
        a = ax.text(i, b0 + h + 18, txt, ha='center', va='bottom', fontsize=7.8, color=INK, fontweight='bold' if k == 'total' else 'normal'); REG.append((a, None))
        if i < n - 1: ax.plot([i + 0.31, i + 0.69], [run, run], color=MUTED, lw=0.7, zorder=2)
    ax.set_xlim(-0.6, n - 0.4); ax.set_ylim(0, 1180); ax.set_xticks(range(n)); ax.set_xticklabels([])
    for i, lb in enumerate(labs):
        for k, ln in enumerate(lb.split('\n')):
            a = ax.text(i, -48 - k * 92, ln, ha='center', va='top', fontsize=7.3, color=INK); REG.append((a, None))
    ax.set_yticks([0, 250, 500, 750, 1000]); ax.set_yticklabels(['0', '250', '500', '750', '1.000'], fontsize=7.6, color=MUTED)
    ax.set_ylabel('Rp miliar', fontsize=8, color=MUTED); ax.yaxis.grid(True, color='#d9d9d9', lw=0.6); ax.set_axisbelow(True)
    for s in ['top', 'right', 'left']: ax.spines[s].set_visible(False)
    ax.spines['bottom'].set_color(MUTED); ax.tick_params(axis='both', length=0)
    save(fig, 'bridge')

# ---------- Eksplorasi dan eksploitasi ----------
def ee():
    d = D['ee']; fs = 7.5; cw = (W - 0.04 - 0.08) / 2; hh = 0.46
    hc = max(h_bul(d[k]['items'], cw - 2 * PAD, fs) for k in ('exploit', 'explore')) + 2 * PAD
    hn = h_par(d['note'], W - 0.04 - 2 * PAD, 7.5) + 2 * 0.07
    H = hh + 0.03 + hc + 0.07 + hn + 0.04; fig, ax = canvas(H); top = H - 0.02
    for ci, (k, colr) in enumerate([('exploit', NAVY), ('explore', ORANGE)]):
        x0 = 0.02 + ci * (cw + 0.08); bx = (x0, top - hh, x0 + cw, top)
        ax.add_patch(FancyBboxPatch((x0, top - hh), cw, hh, boxstyle='round,pad=0,rounding_size=0.05', fc=colr, ec=colr))
        put(ax, x0 + cw / 2, top - hh * 0.3, d[k]['title'], 8.6, bx, ha='center', va='center', color='white', fontweight='bold')
        put(ax, x0 + cw / 2, top - hh * 0.72, d[k]['sub'], 7.5, bx, ha='center', va='center', color='white')
        x, y, w, bx2 = card(ax, x0, top - hh - 0.03, cw, hc, fc=TINT if ci == 0 else TINT2)
        d_bul(ax, x, y, d[k]['items'], w, fs, bx2)
    yb = top - hh - 0.03 - hc - 0.07; bx = (0.02, yb - hn, W - 0.02, yb)
    ax.add_patch(FancyBboxPatch((0.02, yb - hn), W - 0.04, hn, boxstyle='round,pad=0,rounding_size=0.05', fc='white', ec=NAVY, lw=0.9))
    d_par(ax, 0.02 + PAD, yb - 0.07, d['note'], W - 0.04 - 2 * PAD, 7.5, bx, NAVY, 'bold', ha='center')
    save(fig, 'ee')

# ---------- SWOT ----------
def swot():
    d = D['swot']; fs = 7.5; cw = (W - 0.04 - 0.06) / 2
    spec = [[('Kekuatan (Strengths)', 'S', NAVY), ('Kelemahan (Weaknesses)', 'W', ORANGE)], [('Peluang (Opportunities)', 'O', BLUE), ('Ancaman (Threats)', 'T', BROWN)]]
    rh = [max(card_h(h_bul(d[k], cw - 2 * PAD, fs, 0.03)) for _, k, _ in row) for row in spec]
    H = sum(rh) + 0.06 + 0.04; fig, ax = canvas(H); y = H - 0.02
    for row, h in zip(spec, rh):
        for ci, (t, k, c) in enumerate(row):
            x, yy, w, bx = card(ax, 0.02 + ci * (cw + 0.06), y, cw, h, t, hc=c); d_bul(ax, x, yy, d[k], w, fs, bx, 0.03)
        y -= h + 0.06
    save(fig, 'swot')

# ---------- TOWS ----------
def tows():
    d = D['tows']; fs = 7.5; lw_ = 1.3; g = 0.03; cw = (W - 0.04 - lw_ - 2 * g) / 2
    hh = 2 * 0.07 + LH(8.2) + 0.02 + max(h_par(d['Sh'], cw - 0.2, 7.2), h_par(d['Wh'], cw - 0.2, 7.2))
    cell = lambda k: card_h(h_par(d[k]['text'], cw - 2 * PAD, fs) + 0.04 + h_par(d[k]['pair'], cw - 2 * PAD, 7.0))
    side = lambda k: 2 * 0.08 + LH(8.2) + 0.03 + h_par(d[k], lw_ - 0.16, 7.2)
    rh = [max(cell('SO'), cell('WO'), side('Oh')), max(cell('ST'), cell('WT'), side('Th'))]
    H = hh + sum(rh) + 2 * g + 0.04; fig, ax = canvas(H); top = H - 0.02
    bx = (0.02, top - hh, 0.02 + lw_, top)
    ax.add_patch(FancyBboxPatch((0.02, top - hh), lw_, hh, boxstyle='round,pad=0,rounding_size=0.05', fc='white', ec=LINE))
    put(ax, 0.02 + lw_ / 2, top - hh * 0.32, 'Faktor internal →', 7.2, bx, ha='center', va='center', color=MUTED)
    put(ax, 0.02 + lw_ / 2, top - hh * 0.68, 'Faktor eksternal ↓', 7.2, bx, ha='center', va='center', color=MUTED)
    for ci, (lab, key) in enumerate([('Kekuatan (S)', 'Sh'), ('Kelemahan (W)', 'Wh')]):
        x0 = 0.02 + lw_ + g + ci * (cw + g); bx = (x0, top - hh, x0 + cw, top)
        ax.add_patch(FancyBboxPatch((x0, top - hh), cw, hh, boxstyle='round,pad=0,rounding_size=0.05', fc=NAVY, ec=NAVY))
        yy = d_par(ax, x0 + 0.1, top - 0.07, lab, cw - 0.2, 8.2, bx, 'white', 'bold', ha='center') - 0.02
        d_par(ax, x0 + 0.1, yy, d[key], cw - 0.2, 7.2, bx, 'white', ha='center')
    y = top - hh - g
    for ri, (lab, key, cells) in enumerate([('Peluang (O)', 'Oh', ['SO', 'WO']), ('Ancaman (T)', 'Th', ['ST', 'WT'])]):
        h = rh[ri]; bx = (0.02, y - h, 0.02 + lw_, y)
        ax.add_patch(FancyBboxPatch((0.02, y - h), lw_, h, boxstyle='round,pad=0,rounding_size=0.05', fc=NAVY, ec=NAVY))
        need = LH(8.2) + 0.03 + h_par(d[key], lw_ - 0.16, 7.2)
        yy = d_par(ax, 0.02 + 0.08, y - (h - need) / 2, lab, lw_ - 0.16, 8.2, bx, 'white', 'bold', ha='center') - 0.03
        d_par(ax, 0.02 + 0.08, yy, d[key], lw_ - 0.16, 7.2, bx, 'white', ha='center')
        for ci, k in enumerate(cells):
            x, yy, w, bx2 = card(ax, 0.02 + lw_ + g + ci * (cw + g), y, cw, h, 'Strategi ' + k, hc=BLUE if k in ('SO', 'ST') else ORANGE)
            yy = d_par(ax, x, yy, d[k]['text'], w, fs, bx2) - 0.04
            d_par(ax, x, yy, d[k]['pair'], w, 7.0, bx2, MUTED)
        y -= h + g
    save(fig, 'tows')

# ---------- Strategy diamond ----------
def diamond():
    d = D['diamond']; fs = 7.3; bw = 1.85
    def need(b): return 2 * 0.08 + LH(8) + 0.03 + (h_bul(b, bw - 0.16, fs, 0.01) if isinstance(b, list) else h_par(b, bw - 0.16, fs))
    bh = max(need(d[k]) for k in ('arenas', 'vehicles', 'diff', 'staging'))
    H = max(2 * bh + 0.5, 2.3); fig, ax = canvas(H); cx, cy = W / 2, H / 2; rx = 1.12; ry = H / 2 - 0.03
    ax.add_patch(Polygon([(cx, cy + ry), (cx + rx, cy), (cx, cy - ry), (cx - rx, cy)], closed=True, fc=TINT, ec=NAVY, lw=1))
    rc = 0.5; ax.add_patch(Circle((cx, cy), rc, fc='white', ec=ORANGE, lw=1.1))
    lines = wrap(d['logic'], 2 * rc - 0.2, 6.9); tot = LH(7.8) + 0.02 + len(lines) * LH(6.9); bx = (cx - rc, cy - rc, cx + rc, cy + rc)
    yy = d_par(ax, cx - rc + 0.1, cy + tot / 2, 'Economic logic', 2 * rc - 0.2, 7.8, bx, ORANGE, 'bold', 'italic', ha='center') - 0.02
    d_par(ax, cx - rc + 0.1, yy, d['logic'], 2 * rc - 0.2, 6.9, bx, INK, ha='center')
    spec = [('Arenas', 'arenas', 0.02, H - 0.02), ('Vehicles', 'vehicles', W - bw - 0.02, H - 0.02), ('Differentiators', 'diff', 0.02, bh + 0.02), ('Staging and pacing', 'staging', W - bw - 0.02, bh + 0.02)]
    for t, k, x0, yt in spec:
        bx = (x0, yt - bh, x0 + bw, yt)
        ax.add_patch(FancyBboxPatch((x0, yt - bh), bw, bh, boxstyle='round,pad=0,rounding_size=0.05', fc='white', ec=NAVY, lw=0.8))
        yy = d_par(ax, x0 + 0.08, yt - 0.08, t, bw - 0.16, 8, bx, NAVY, 'bold', 'italic') - 0.03
        if isinstance(d[k], list): d_bul(ax, x0 + 0.08, yy, d[k], bw - 0.16, fs, bx, 0.01)
        else: d_par(ax, x0 + 0.08, yy, d[k], bw - 0.16, fs, bx)
        xa = x0 + bw if x0 < 1 else x0; ya = yt - bh / 2; sx = -1 if x0 < 1 else 1; sy = 1 if yt > H / 2 + 0.1 else -1
        ax.plot([xa, cx + sx * rx * 0.48], [ya, cy + sy * ry * 0.5], color=LINE, lw=0.8, ls=(0, (3, 2)))
    save(fig, 'diamond')

# ---------- Peta risiko ----------
def risk():
    d = D['risk']; lx = 3.45; lw_ = W - lx - 0.04
    hs = [LH(7.8) + 0.01 + h_par('Mitigasi: ' + r['m'], lw_, 7.2) for r in d]
    H = max(sum(hs) + 0.07 * (len(d) - 1) + 0.08, 2.2); fig, ax = canvas(H)
    x0, y0, gw = 0.62, 0.42, 2.6; gh = H - y0 - 0.06
    shades = [[TINT, TINT, TINT2], [TINT, TINT2, '#f8d9c8'], [TINT2, '#f8d9c8', '#f2b896']]
    for r in range(3):
        for c in range(3): ax.add_patch(Rectangle((x0 + c * gw / 3, y0 + r * gh / 3), gw / 3, gh / 3, fc=shades[r][c], ec='white', lw=1.2))
    for i, lab in enumerate(['Rendah', 'Sedang', 'Tinggi']):
        put(ax, x0 + (i + 0.5) * gw / 3, y0 - 0.1, lab, 7.6, ha='center', va='center', color=MUTED)
        put(ax, x0 - 0.06, y0 + (i + 0.5) * gh / 3, lab, 7.6, ha='right', va='center', color=MUTED)
    put(ax, x0 + gw / 2, 0.1, 'Kemungkinan terjadi', 8, ha='center', va='center', color=INK)
    put(ax, 0.1, y0 + gh / 2, 'Dampak', 8, ha='center', va='center', color=INK, rotation=90)
    y = H - 0.04
    for k, (r, hh) in enumerate(zip(d, hs)):
        x = x0 + (r['p'] - 0.5) * gw / 3 + r.get('dx', 0); yy = y0 + (r['i'] - 0.5) * gh / 3 + r.get('dy', 0)
        ax.add_patch(Circle((x, yy), 0.13, fc=NAVY, ec='white', lw=1)); put(ax, x, yy, str(k + 1), 7.8, ha='center', va='center', color='white', fontweight='bold')
        y2 = d_par(ax, lx, y, f"{k + 1}. {r['n']}", lw_, 7.8, None, NAVY, 'bold') - 0.01
        d_par(ax, lx, y2, 'Mitigasi: ' + r['m'], lw_, 7.2)
        y -= hh + 0.07
    save(fig, 'risk')

# ---------- PESTEL (makro memengaruhi perusahaan melalui industri) ----------
def pestel():
    d = D['pestel']; fs = 7.3; g = 0.07; cw = (W - 0.04 - 2 * g) / 3
    col = {'+': BLUE, '-': ORANGE, '0': MUTED}; lab = {'+': 'Dampak positif', '-': 'Dampak negatif', '0': 'Dampak netral'}
    def parts(t):
        hE = h_par(t['ev'], cw - 2 * PAD, fs); hF = 2 * 0.05 + LH(7.2) + h_par(t['imp'], cw - 2 * PAD - 0.12, 7.1)
        return hE, hF
    rows = [d[:3], d[3:]]
    rh = [max(TH + PAD + parts(t)[0] + 0.07 + parts(t)[1] + 0.06 for t in row) for row in rows]
    H = sum(rh) + g + 0.04; fig, ax = canvas(H); y = H - 0.02
    for row, h in zip(rows, rh):
        for ci, t in enumerate(row):
            x0 = 0.02 + ci * (cw + g); c = col[t['sign']]
            x, yy, w, bx = card(ax, x0, y, cw, h, t['name'] + (' (dominan)' if t.get('dom') else ''), hc=BROWN if t.get('dom') else NAVY)
            d_par(ax, x, yy, t['ev'], w, fs, bx)
            hF = parts(t)[1]; fb = (x0 + 0.06, y - h + 0.06, x0 + cw - 0.06, y - h + 0.06 + hF)
            ax.add_patch(FancyBboxPatch((fb[0], fb[1]), cw - 0.12, hF, boxstyle='round,pad=0,rounding_size=0.03', fc='white', ec=c, lw=0.9))
            y2 = d_par(ax, fb[0] + 0.06, fb[3] - 0.05, lab[t['sign']] + ' pada:', cw - 0.24, 7.2, fb, c, 'bold')
            d_par(ax, fb[0] + 0.06, y2, t['imp'], cw - 0.24, 7.1, fb)
        y -= h + g
    save(fig, 'pestel')

# ---------- Strategy diamond: sebelum dan sesudah keputusan ----------
def dcompare():
    d = D['dcompare']; fs = 7.3; ws = [1.05, 2.03, 2.03, 0.85]; xs = [0.02]
    for w in ws[:-1]: xs.append(xs[-1] + w)
    rhs = [max(h_par(r[1], ws[1] - 0.14, fs), h_par(r[2], ws[2] - 0.14, fs), h_par(r[3], ws[3] - 0.1, fs)) + 0.14 for r in d['rows']]
    hh = 2 * 0.06 + 2 * LH(7.6); H = hh + sum(rhs) + 0.04; fig, ax = canvas(H); top = H - 0.02
    for x, w, t in zip(xs, ws, d['heads']):
        bx = (x, top - hh, x + w, top)
        ax.add_patch(Rectangle((x, top - hh), w - 0.03, hh, fc=NAVY, ec='white'))
        hT = h_par(t, w - 0.1, 7.6, 'bold'); d_par(ax, x + 0.035, top - (hh - hT) / 2, t, w - 0.1, 7.6, bx, 'white', 'bold', ha='center')
    y = top - hh
    for i, (r, rh) in enumerate(zip(d['rows'], rhs)):
        ax.add_patch(Rectangle((0.02, y - rh), W - 0.07, rh, fc=TINT if i % 2 == 0 else 'white', ec='none'))
        bx = (xs[0], y - rh, xs[0] + ws[0], y)
        put(ax, xs[0] + 0.07, y - rh / 2, r[0], 7.8, bx, va='center', color=NAVY, fontweight='bold', style='italic')
        for c in (1, 2):
            bx = (xs[c], y - rh, xs[c] + ws[c], y); hN = h_par(r[c], ws[c] - 0.14, fs)
            d_par(ax, xs[c] + 0.07, y - (rh - hN) / 2, r[c], ws[c] - 0.14, fs, bx)
        bx = (xs[3], y - rh, xs[3] + ws[3], y); hN = h_par(r[3], ws[3] - 0.1, fs, 'bold')
        d_par(ax, xs[3] + 0.035, y - (rh - hN) / 2, r[3], ws[3] - 0.1, fs, bx, ORANGE if r[4] else MUTED, 'bold', ha='center')
        y -= rh
    save(fig, 'dcompare')

ALL = ['abc', 'pestel', 'forces', 'ilc', 'vrin', 'dcompare', 'mob', 'bridge', 'swot', 'diamond']
for w in (sys.argv[1:] or ALL): globals()[w]()
json.dump(DIM, open('figdim.json', 'w'))
print('tinggi gambar (inci):', DIM)
print('MASALAH:' if PROBLEMS else 'pemeriksaan teks: tidak ada teks keluar kartu atau bertabrakan')
for p in PROBLEMS: print(' -', p)
