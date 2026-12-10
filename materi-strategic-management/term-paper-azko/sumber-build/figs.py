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


GRID = '#d9dde3'; LBLUE = '#cfe0f5'; LAMB = '#f6e3b5'
def idn(v, d=1): return f'{v:,.{d}f}'.replace(',', 'X').replace('.', ',').replace('X', '.').replace('-', '−')
def axstyle(ax, left=False):
    for s in ['top', 'right'] + ([] if left else ['left']): ax.spines[s].set_visible(False)
    ax.spines['bottom'].set_color(MUTED); ax.tick_params(axis='both', length=0)
def atext(ax, x, y, s, fs, **k):
    a = ax.text(x, y, s, fontsize=fs, **k); REG.append((a, None)); return a

# ---------- 1. Kinerja 2019-2025: tiga panel kecil ----------
def perf():
    H = 1.62; fig, ax0 = canvas(H)
    yrs = ['2019', '2020', '2021', '2022', '2023', '2024', '2025']
    panels = [('Penjualan (Rp triliun)', [8.14, 7.41, 6.54, 6.76, 7.61, 8.58, 8.64], 2, 10.6),
              ('Net profit (Rp miliar)', [1030.1, 733.2, 704.4, 664.3, 763.5, 892.0, 668.7], 0, 1290),
              ('Penjualan per toko (Rp miliar)', [41.3, 35.6, 30.3, 29.7, 32.7, 35.0, 32.6], 1, 51)]
    for k, (title, vals, dec, ymax) in enumerate(panels):
        ax = fig.add_axes([0.035 + k * 0.325, 0.2, 0.295, 0.62])
        cols = [NAVY] * 6 + [ORANGE]
        ax.bar(range(7), vals, 0.66, color=cols, zorder=3)
        for i in (0, 5, 6):
            atext(ax, i, vals[i] + ymax * 0.025, idn(vals[i], dec), 7.4, ha='center', va='bottom', color=INK)
        ax.set_ylim(0, ymax); ax.set_yticks([]); ax.set_xticks(range(7))
        ax.set_xticklabels(["'19", "'20", "'21", "'22", "'23", "'24", "'25"], fontsize=7.4, color=MUTED)
        axstyle(ax); put(ax0, 0.035 * W + k * 0.325 * W, H - 0.17, title, 8.2, color=NAVY, fontweight='bold')
    y = 0.1
    ax0.add_patch(Rectangle((1.55, y - 0.04), 0.11, 0.09, fc=NAVY, ec='none')); put(ax0, 1.71, y - 0.03, 'Ace Hardware (2019–2024)', 7.6, color=INK)
    ax0.add_patch(Rectangle((3.55, y - 0.04), 0.11, 0.09, fc=ORANGE, ec='none')); put(ax0, 3.71, y - 0.03, 'AZKO (2025)', 7.6, color=INK)
    save(fig, 'perf')

# ---------- 0. Indeks penjualan riil BI per triwulan ----------
def bi():
    H = 1.65; fig, ax0 = canvas(H); ax = fig.add_axes([0.07, 0.2, 0.92, 0.74])
    vals = [-9.1, -6.1, -5.1, 3.1, 3.1, -3.4, -6.6, -6.8, -6.3, -7.4, -0.2, -2.2, -0.9, 0.8, -5.3]; q = ['I', 'II', 'III', 'IV'] * 3 + ['I', 'II', 'III']
    xs = list(range(len(vals))); ax.bar(xs, vals, 0.62, color=NAVY, zorder=3)
    for x, v in zip(xs, vals): atext(ax, x, v + (0.35 if v >= 0 else -0.35), idn(v), 7.4, ha='center', va='bottom' if v >= 0 else 'top', color=INK)
    ax.axhline(0, color=INK, lw=0.7); ax.axvline(7.5, color=MUTED, lw=0.8, ls=(0, (4, 3)))
    atext(ax, 7.7, 6.6, 'AZKO diluncurkan 1 Januari 2025', 7.6, ha='left', va='center', color=MUTED)
    ax.set_xticks(xs); ax.set_xticklabels(q, fontsize=7.4, color=MUTED)
    for c_, y in zip([1.5, 5.5, 9.5, 13.0], ['2023', '2024', '2025', '2026']): atext(ax, c_, -13.6, y, 8.0, ha='center', va='top', color=INK)
    ax.set_ylim(-11.2, 7.6); ax.set_yticks([-10, -5, 0, 5]); ax.set_yticklabels(['−10', '−5', '0', '5'], fontsize=7.4, color=MUTED)
    ax.set_ylabel('% yoy', fontsize=7.8, color=MUTED); ax.yaxis.grid(True, color=GRID, lw=0.6); ax.set_axisbelow(True)
    for sp in ['top', 'right', 'left', 'bottom']: ax.spines[sp].set_visible(False)
    ax.tick_params(axis='both', length=0); save(fig, 'bi')

# ---------- 2. ABC: jalur dari A ke B melalui pertanyaan C ----------
def abc():
    d = D['abc']; fs = 7.9; wA = 1.78; xA = 0.04; xB = W - 0.04 - wA; cx0, cx1 = xA + wA + 0.1, xB - 0.1
    hA = 0.36 + h_bul(d['A'], wA, fs); hB = 0.36 + h_bul(d['B'], wA, fs)
    wC = cx1 - cx0 - 0.42; hC = LH(8.2) + 0.05 + h_par(d['C'], wC, fs)
    H = max(hA, hB, hC + 0.36) + 0.06; fig, ax = canvas(H); top = H - 0.03
    for x, lab, title, items, c in [(xA, 'A', 'Posisi saat ini', d['A'], NAVY), (xB, 'B', 'Posisi yang dituju', d['B'], ORANGE)]:
        ax.add_patch(Circle((x + 0.15, top - 0.15), 0.15, fc=c, ec='none'))
        put(ax, x + 0.15, top - 0.155, lab, 9.5, ha='center', va='center', color='white', fontweight='bold')
        put(ax, x + 0.38, top - 0.155, title, 8.6, va='center', color=c, fontweight='bold')
        ax.plot([x, x + wA], [top - 0.33, top - 0.33], color=c, lw=0.9)
        d_bul(ax, x, top - 0.38, items, wA, fs)
    ch = hC + 0.3; cy = H / 2; tip = 0.34
    pts = [(cx0, cy + ch / 2), (cx1 - tip, cy + ch / 2), (cx1, cy), (cx1 - tip, cy - ch / 2), (cx0, cy - ch / 2), (cx0 + 0.16, cy)]
    ax.add_patch(Polygon(pts, closed=True, fc=TINT, ec=NAVY, lw=1.0, joinstyle='round'))
    y = cy + hC / 2
    put(ax, cx0 + 0.24 + wC / 2, y - 0.8 * 8.2 / 72, 'C. Pertanyaan strategis', 8.2, ha='center', color=NAVY, fontweight='bold')
    d_par(ax, cx0 + 0.24, y - LH(8.2) - 0.05, d['C'], wC, fs, ha='center')
    save(fig, 'abc')

# ---------- 3. PESTEL: roda enam faktor dengan keterangan di kiri dan kanan ----------
def pestel():
    d = D['pestel']; fs = 7.7; cw = 1.86; gap = 0.09
    def hh(f): return LH(8.2) + 0.02 + h_par(f['ev'], cw, fs) + h_par('Dampak: ' + f['imp'], cw, fs, style='italic')
    left = [f for f in d if 90 < f['ang'] < 270]; right = [f for f in d if not (90 < f['ang'] < 270)]
    left.sort(key=lambda f: f['ang']); right.sort(key=lambda f: -((f['ang'] + 90) % 360))
    hl = sum(hh(f) for f in left) + gap * 2; hr = sum(hh(f) for f in right) + gap * 2
    H = max(hl, hr, 1.9) + 0.06; fig, ax = canvas(H); cx, cy, R, r = W / 2, H / 2, 0.9, 0.42
    col = {'menekan': ORANGE, 'mendukung': BLUE, 'netral': MUTED}
    anchors = {}
    for f in d:
        c = ORANGE if f.get('dom') else NAVY
        ax.add_patch(Wedge((cx, cy), R, f['ang'] - 30, f['ang'] + 30, width=R - r, fc=c, ec='white', lw=2))
        a = np.deg2rad(f['ang']); rm = (R + r) / 2
        put(ax, cx + rm * np.cos(a), cy + rm * np.sin(a) - 0.005, f['k'], 12, ha='center', va='center', color='white', fontweight='bold')
        anchors[f['name']] = (cx + R * np.cos(a), cy + R * np.sin(a))
    ax.add_patch(Circle((cx, cy), r - 0.03, fc='white', ec=LINE, lw=0.8))
    for i, ln in enumerate(['Industri ritel', 'perlengkapan', 'rumah']):
        put(ax, cx, cy + 0.115 - i * 0.115, ln, 7.4, ha='center', va='center', color=NAVY, fontweight='bold')
    for side, items, x0, tot in (('L', left, 0.04, hl), ('R', right, W - 0.04 - cw, hr)):
        y = cy + tot / 2
        for f in items:
            c = ORANGE if f.get('dom') else NAVY
            t1 = f['name']; put(ax, x0, y - 0.8 * 8.2 / 72, t1, 8.2, color=c, fontweight='bold')
            tag = '(' + f['dir'] + (', dominan' if f.get('dom') else '') + ')'
            put(ax, x0 + tw(t1, 8.2, 'bold') + 0.06, y - 0.8 * 8.2 / 72, tag, 7.4, color=col[f['dir']], style='italic')
            yy = d_par(ax, x0, y - LH(8.2) - 0.02, f['ev'], cw, fs)
            d_par(ax, x0, yy, 'Dampak: ' + f['imp'], cw, fs, color=MUTED, style='italic')
            ax_, ay_ = anchors[f['name']]; ty = y - LH(8.2) / 2
            tx = x0 + cw + 0.04 if side == 'L' else x0 - 0.06
            ax.plot([ax_, tx], [ay_, ty], color=LINE, lw=0.7, zorder=1)
            ax.add_patch(Circle((tx, ty), 0.018, fc=c, ec='none'))
            y -= hh(f) + gap
    save(fig, 'pestel')

# ---------- 4. Five forces: lingkaran bernomor dan catatan bukti ----------
def forces():
    d = D['forces']; fs = 7.7; nx0 = 3.02; nw = W - nx0 - 0.05
    fill = {'Tinggi': (ORANGE, 'white'), 'Sedang': (LAMB, INK), 'Rendah': (LBLUE, INK)}
    def nh(f): return LH(8.0) + 0.015 + h_par(f['ev'], nw - 0.3, fs)
    ngap = 0.105; Hn = sum(nh(f) for f in d) + ngap * (len(d) - 1)
    rc, ro, sp = 0.43, 0.33, 0.84; H = max(Hn, 2 * (sp + ro)) + 0.1; fig, ax = canvas(H); cx, cy = 1.43, H / 2
    pos = {'rivalry': (cx, cy), 'entrants': (cx, cy + sp), 'subs': (cx, cy - sp), 'suppliers': (cx - sp, cy), 'buyers': (cx + sp, cy)}
    for n, f in enumerate(d, 1):
        x, y = pos[f['id']]; r = rc if f['id'] == 'rivalry' else ro; fc, tc = fill[f['lvl']]
        ax.add_patch(Circle((x, y), r, fc=fc, ec=NAVY if f['id'] == 'rivalry' else 'none', lw=1.4))
        lines = f['short'] + [f['lvl'].upper()]; n_l = len(lines); lh = 0.118
        for i, ln in enumerate(lines):
            last = i == n_l - 1
            put(ax, x, y + (n_l - 1) * lh / 2 - i * lh, ln, 6.9 if last else 7.3, ha='center', va='center', color=tc, fontweight='bold' if last else 'normal')
        bx, by = x - r * 0.98, y + r * 0.5
        ax.add_patch(Circle((bx, by), 0.095, fc=NAVY, ec='white', lw=0.8, zorder=5))
        put(ax, bx, by - 0.004, str(n), 7.4, ha='center', va='center', color='white', fontweight='bold', zorder=6)
        if f['id'] != 'rivalry':
            dx, dy = cx - x, cy - y; L = (dx * dx + dy * dy) ** 0.5; ux, uy = dx / L, dy / L
            arrow(ax, (x + ux * (r + 0.02), y + uy * (r + 0.02)), (cx - ux * (rc + 0.03), cy - uy * (rc + 0.03)), c=NAVY, lw=1.2, ms=7)
    y = H / 2 + Hn / 2
    for n, f in enumerate(d, 1):
        ax.add_patch(Circle((nx0 + 0.1, y - LH(8.0) / 2), 0.095, fc=NAVY, ec='none'))
        put(ax, nx0 + 0.1, y - LH(8.0) / 2 - 0.004, str(n), 7.4, ha='center', va='center', color='white', fontweight='bold')
        t1 = f['name'] + ':'; put(ax, nx0 + 0.3, y - 0.8 * 8.0 / 72, t1, 8.0, color=NAVY, fontweight='bold')
        lv = f['lvl'].lower() + (', ' + f['note'] if f['note'] else '')
        put(ax, nx0 + 0.3 + tw(t1, 8.0, 'bold') + 0.05, y - 0.8 * 8.0 / 72, lv, 8.0, color=ORANGE if f['lvl'] == 'Tinggi' else (AMBER if f['lvl'] == 'Sedang' else BLUE), fontweight='bold')
        d_par(ax, nx0 + 0.3, y - LH(8.0) - 0.015, f['ev'], nw - 0.3, fs)
        y -= nh(f) + ngap
    save(fig, 'forces')

# ---------- 5. Industry life cycle: kurva ----------
def ilc():
    d = D['ilc']; H = 1.9; fig, ax0 = canvas(H)
    ax = fig.add_axes([0.06, 0.13, 0.925, 0.83])
    t = np.linspace(0, 10, 400)
    old = 1 / (1 + np.exp(-(t - 3.0) * 1.3)) - 0.38 / (1 + np.exp(-(t - 8.2) * 1.4))
    new = np.where(t > 5.4, 0.62 / (1 + np.exp(-(t - 8.0) * 1.5)), np.nan)
    ax.plot(t, old, color=NAVY, lw=2); ax.plot(t, new, color=ORANGE, lw=2)
    for xv in [1.6, 4.4, 7.6]: ax.axvline(xv, color=LINE, lw=0.7, ls=(0, (3, 3)))
    for xv, lab in zip([0.8, 3.0, 6.0, 8.8], ['Perkenalan', 'Pertumbuhan', 'Kedewasaan', 'Penurunan']):
        atext(ax, xv, 1.13, lab, 8.2, ha='center', va='center', color=MUTED)
    i = np.argmin(abs(t - 8.15)); ax.scatter([t[i]], [old[i]], s=40, color=NAVY, zorder=4)
    j = np.argmin(abs(t - 8.0)); ax.scatter([t[j]], [new[j]], s=40, color=ORANGE, zorder=4)
    ax.plot([t[i], 7.5], [old[i], 0.64], color=NAVY, lw=0.7); ax.plot([t[j], 6.05], [new[j], 0.21], color=ORANGE, lw=0.7)
    def note(x, y, title, lines, c, ha='right'):
        bb = dict(fc='white', ec='none', pad=0.6)
        atext(ax, x, y, title, 8.0, ha=ha, va='bottom', color=c, fontweight='bold', bbox=bb, zorder=5)
        for k, ln in enumerate(lines):
            atext(ax, x, y - 0.012 - k * 0.082, ln, 7.6, ha=ha, va='top', color=INK, bbox=bb, zorder=5)
    note(7.45, 0.6, d['old'][0], d['old'][1:], NAVY); note(2.6, 0.19, d['new'][0], d['new'][1:], ORANGE, 'left')
    ax.set_xlim(0, 10); ax.set_ylim(0, 1.2); ax.set_xticks([]); ax.set_yticks([])
    ax.set_xlabel('Waktu', fontsize=8.5, color=MUTED); ax.set_ylabel('Penjualan format toko', fontsize=8.5, color=MUTED)
    for s in ['top', 'right']: ax.spines[s].set_visible(False)
    for s in ['left', 'bottom']: ax.spines[s].set_color(MUTED)
    save(fig, 'ilc')

# ---------- 6. VRIN: matriks titik ----------
def vrin():
    d = D['vrin']; fs = 7.9; x0 = 0.05; wN = 2.62; xd = [2.92, 3.24, 3.56, 3.88]; xt = 4.42; xi = 4.82; wi = W - xi - 0.04
    hd = 0.3; rows = [max(LH(fs) + LH(7.2) + 0.02, h_par(r['imp'], wi, fs, 'bold')) + 0.11 for r in d]
    H = hd + sum(rows) + 0.3; fig, ax = canvas(H); top = H - 0.03
    put(ax, x0, top - hd / 2, 'Sumber daya dan pembandingnya', 8.0, va='center', color=NAVY, fontweight='bold')
    for x, l in zip(xd, 'VRIO'): put(ax, x, top - hd / 2, l, 9.0, ha='center', va='center', color=NAVY, fontweight='bold')
    put(ax, xt, top - hd / 2 + 0.06, 'Ikut ke', 7.6, ha='center', va='center', color=NAVY, fontweight='bold')
    put(ax, xt, top - hd / 2 - 0.06, 'AZKO', 7.6, ha='center', va='center', color=NAVY, fontweight='bold')
    put(ax, xi, top - hd / 2, 'Implikasi', 8.0, va='center', color=NAVY, fontweight='bold')
    y = top - hd; ax.plot([x0, W - 0.04], [y, y], color=NAVY, lw=1.1)
    def dot(x, yc, v):
        r = 0.075
        ax.add_patch(Circle((x, yc), r, fc='white', ec=NAVY, lw=0.9))
        if v == 1: ax.add_patch(Circle((x, yc), r, fc=NAVY, ec=NAVY, lw=0.9))
        elif v == 0.5: ax.add_patch(Wedge((x, yc), r, 90, 270, fc=NAVY, ec=NAVY, lw=0.9))
    for r, rh in zip(d, rows):
        yc = y - rh / 2; c = ORANGE if r.get('bad') else NAVY
        put(ax, x0, yc + 0.02, r['name'], fs, va='bottom', color=INK, fontweight='bold')
        put(ax, x0, yc - 0.02, r['bench'], 7.2, va='top', color=MUTED, style='italic')
        for x, v in zip(xd, r['v']): dot(x, yc, v)
        put(ax, xt, yc, r['t'], fs, ha='center', va='center', color=ORANGE if r['t'] == 'Tidak' else INK, fontweight='bold' if r['t'] != 'Ya' else 'normal')
        hI = h_par(r['imp'], wi, fs, 'bold'); d_par(ax, xi, yc + hI / 2, r['imp'], wi, fs, color=c, weight='bold')
        y -= rh; ax.plot([x0, W - 0.04], [y, y], color=GRID, lw=0.7)
    yl = y - 0.15; x = x0
    for v, lab in [(1, 'memenuhi'), (0.5, 'sebagian'), (0, 'tidak memenuhi')]:
        dot(x + 0.08, yl, v); put(ax, x + 0.21, yl, lab, 7.4, va='center', color=MUTED); x += 0.21 + tw(lab, 7.4) + 0.25
    put(ax, W - 0.04, yl, 'V bernilai, R langka, I sulit ditiru, O organisasi siap memanfaatkan', 7.4, ha='right', va='center', color=MUTED)
    save(fig, 'vrin')

# ---------- 7. Strategy diamond: belah ketupat sebelum dan sesudah ----------
def diamond():
    d = D['diamond']; fs = 7.7; tcol = [MUTED, NAVY, ORANGE]
    hw, hh_ = 1.12, 0.72; tb = 3 * LH(fs) + 0.06; H = 2 * hh_ + 2 * tb + 0.3; fig, ax = canvas(H); cx, cy = W / 2, H / 2
    P = {'arenas': (cx, cy + hh_), 'diff': (cx, cy - hh_), 'staging': (cx - hw, cy), 'vehicles': (cx + hw, cy)}
    ax.add_patch(Polygon([P['arenas'], P['vehicles'], P['diff'], P['staging']], closed=True, fc=TINT, ec=NAVY, lw=1.3, joinstyle='round'))
    for k, (x, y) in P.items():
        ax.add_patch(Circle((x, y), 0.07, fc=tcol[d[k][2]], ec='white', lw=1.0, zorder=4))
    def head(x, y, k, ha):
        nm, st, ci = d[k][0], '(' + d[k][1] + ')', d[k][2]
        w1 = tw(nm, 8.3, 'bold'); w2 = tw(st, 7.6, 'normal', 'italic'); tot = w1 + 0.06 + w2
        xs = x if ha == 'left' else (x - tot if ha == 'right' else x - tot / 2)
        put(ax, xs, y - 0.8 * 8.3 / 72, nm, 8.3, color=NAVY, fontweight='bold')
        put(ax, xs + w1 + 0.06, y - 0.8 * 8.3 / 72, st, 7.6, color=tcol[ci], style='italic', fontweight='bold')
    def block(k, x, ytop, w, ha):
        head(x if ha == 'left' else (x + w if ha == 'right' else x + w / 2), ytop, k, ha)
        y = ytop - LH(8.3) - 0.01
        for lab, txt in (('2024: ', d[k][3]), ('2026: ', d[k][4])):
            for ln in wrap(lab + txt, w, fs):
                xx = x if ha == 'left' else (x + w if ha == 'right' else x + w / 2)
                put(ax, xx, y - 0.8 * fs / 72, ln, fs, ha=ha, color=INK); y -= LH(fs)
        return y
    block('arenas', cx - 2.4, H - 0.04, 4.8, 'center')
    block('diff', cx - 2.4, cy - hh_ - 0.12, 4.8, 'center')
    ws = cx - hw - 0.14 - 0.04
    def hside(k): return LH(8.3) + 0.01 + sum(len(wrap(l + d[k][i], ws, fs)) for l, i in (('2024: ', 3), ('2026: ', 4))) * LH(fs)
    block('staging', 0.04, cy + hside('staging') / 2, ws, 'right')
    block('vehicles', cx + hw + 0.14, cy + hside('vehicles') / 2, ws, 'left')
    wc = 1.34; k = 'logic'
    hc = LH(8.3) + 0.01 + sum(len(wrap(l + d[k][i], wc, fs)) for l, i in (('2024: ', 3), ('2026: ', 4))) * LH(fs)
    block('logic', cx - wc / 2, cy + hc / 2, wc, 'center')
    save(fig, 'diamond')

# ---------- 8. Sumber penurunan core operating profit: batang mendatar ----------
def bridge():
    d = D['bridge']; fs = 7.9; x0 = 0.04; wl = 2.05; bx0 = x0 + wl + 0.12; bw = 1.75; rows = d['rows']; vmax = max(r[1] for r in rows); tot = sum(r[1] for r in rows)
    rh = [max(h_par(r[0], wl, fs), 0.2) + 0.08 for r in rows]
    hd = LH(8.4) + 0.14; H = hd + sum(rh) + 0.3; fig, ax = canvas(H); top = H - 0.03
    put(ax, x0, top - 0.8 * 8.4 / 72, d['head'], 8.4, color=NAVY, fontweight='bold')
    y = top - hd; ax.plot([x0, W - 0.04], [y, y], color=NAVY, lw=1.1)
    ax.plot([bx0, bx0], [y, y - sum(rh)], color=MUTED, lw=0.8)
    for (lab, v, hl), h in zip(rows, rh):
        yc = y - h / 2; c = ORANGE if hl else NAVY
        hL = h_par(lab, wl, fs); d_par(ax, x0, yc + hL / 2, lab, wl, fs, color=c if hl else INK, weight='bold' if hl else 'normal')
        w = bw * v / vmax
        ax.add_patch(Rectangle((bx0, yc - 0.085), w, 0.17, fc=c, ec='none'))
        put(ax, bx0 + w + 0.08, yc, 'Rp' + idn(v) + ' miliar', fs, va='center', color=INK, fontweight='bold')
        put(ax, bx0 + w + 0.08 + tw('Rp' + idn(v) + ' miliar', fs, 'bold') + 0.07, yc, '(' + str(round(v / tot * 100)) + '% dari penurunan)', 7.4, va='center', color=MUTED)
        y -= h; ax.plot([x0, W - 0.04], [y, y], color=GRID, lw=0.7)
    put(ax, x0, y - 0.15, 'Jumlah kelima sumber: Rp' + idn(tot) + ' miliar. Batang jingga adalah biaya bersih pergantian merek.', 7.4, va='center', color=MUTED)
    save(fig, 'bridge')

# ---------- 9. SWOT: empat kuadran tanpa kartu ----------
def swot():
    d = D['swot']; fs = 7.9; xl, wl = 0.34, 2.36; xr, wr = 3.28, W - 3.28 - 0.04
    Q = [('S', 'Kekuatan', xl, wl, BLUE), ('W', 'Kelemahan', xr, wr, ORANGE), ('O', 'Peluang', xl, wl, BLUE), ('T', 'Ancaman', xr, wr, ORANGE)]
    hq = lambda k, w: LH(8.6) + 0.05 + h_bul(d[k], w, fs)
    h1 = max(hq('S', wl), hq('W', wr)); h2 = max(hq('O', wl), hq('T', wr)); pad = 0.09
    H = 0.2 + h1 + h2 + 4 * pad; fig, ax = canvas(H); ytop = H - 0.2; ymid = ytop - h1 - 2 * pad; xm = 2.98
    put(ax, xl + wl / 2, H - 0.09, 'Mendukung', 7.8, ha='center', va='center', color=MUTED, style='italic')
    put(ax, xr + wr / 2, H - 0.09, 'Menghambat', 7.8, ha='center', va='center', color=MUTED, style='italic')
    put(ax, 0.12, ytop - (h1 + 2 * pad) / 2, 'Internal', 7.8, ha='center', va='center', color=MUTED, style='italic', rotation=90)
    put(ax, 0.12, ymid - (h2 + 2 * pad) / 2, 'Eksternal', 7.8, ha='center', va='center', color=MUTED, style='italic', rotation=90)
    ax.plot([0.26, W - 0.04], [ymid, ymid], color=NAVY, lw=1.1); ax.plot([xm, xm], [0.03, ytop], color=NAVY, lw=1.1)
    ax.add_patch(Circle((xm, ymid), 0.2, fc=NAVY, ec='white', lw=1.5, zorder=4))
    put(ax, xm, ymid - 0.004, 'AZKO', 7.0, ha='center', va='center', color='white', fontweight='bold', zorder=5)
    for i, (k, title, x, w, c) in enumerate(Q):
        y = (ytop if i < 2 else ymid) - pad
        put(ax, x, y - 0.8 * 8.6 / 72, title, 8.6, color=c, fontweight='bold')
        d_bul(ax, x, y - LH(8.6) - 0.05, d[k], w, fs)
    save(fig, 'swot')

# ---------- 10. Peta jalan 2027-2029 ----------
def roadmap():
    d = D['roadmap']; fs = 7.7; x0 = 0.04; wn = 1.6; tx0 = 1.74; tw_ = 2.28; col = tw_ / 6; kx = tx0 + tw_ + 0.14; kw = W - kx - 0.04
    rows = [max(h_par(r['name'], wn, fs, 'bold') + LH(7.2), h_par(r['kpi'], kw, fs)) + 0.1 for r in d]
    hd = 0.42; H = hd + sum(rows) + 0.3; fig, ax = canvas(H); top = H - 0.03
    put(ax, x0, top - 0.3, 'Program dan penanggung jawab', 8.0, va='center', color=NAVY, fontweight='bold')
    put(ax, kx, top - 0.3, 'Ukuran keberhasilan', 8.0, va='center', color=NAVY, fontweight='bold')
    for i, yr in enumerate(['2027', '2028', '2029']):
        put(ax, tx0 + (2 * i + 1) * col, top - 0.11, yr, 8.2, ha='center', va='center', color=NAVY, fontweight='bold')
        for j in (0, 1): put(ax, tx0 + (2 * i + j + 0.5) * col, top - 0.3, 'S' + str(j + 1), 7.0, ha='center', va='center', color=MUTED)
    y = top - hd; ax.plot([x0, W - 0.04], [y, y], color=NAVY, lw=1.1); ybot = y - sum(rows)
    for i in range(7): ax.plot([tx0 + i * col] * 2, [ybot, y], color=GRID, lw=0.6 if i % 2 else 0.9, zorder=1)
    for r, rh in zip(d, rows):
        yc = y - rh / 2
        hN = h_par(r['name'], wn, fs, 'bold') + LH(7.2); yy = d_par(ax, x0, yc + hN / 2, r['name'], wn, fs, color=INK, weight='bold'); put(ax, x0, yy - 0.8 * 7.2 / 72, r['own'], 7.2, color=MUTED, style='italic')
        for a, b, kind in r['bars']:
            ax.add_patch(FancyBboxPatch((tx0 + a * col + 0.03, yc - 0.075), (b - a) * col - 0.06, 0.15, boxstyle='round,pad=0,rounding_size=0.04',
                                        fc=NAVY if kind == 'full' else 'white', ec=NAVY, lw=0.9, hatch=None if kind == 'full' else '////', zorder=3))
        if 'gate' in r:
            gx = tx0 + r['gate'] * col; s = 0.085
            ax.add_patch(Polygon([(gx, yc + s), (gx + s, yc), (gx, yc - s), (gx - s, yc)], closed=True, fc=ORANGE, ec='white', lw=0.9, zorder=5))
        hK = h_par(r['kpi'], kw, fs); d_par(ax, kx, yc + hK / 2, r['kpi'], kw, fs)
        y -= rh; ax.plot([x0, W - 0.04], [y, y], color=GRID, lw=0.7)
    yl = y - 0.16; x = x0
    ax.add_patch(Rectangle((x, yl - 0.045), 0.26, 0.09, fc=NAVY, ec=NAVY)); put(ax, x + 0.32, yl, 'dijalankan penuh', 7.4, va='center', color=MUTED); x += 0.32 + tw('dijalankan penuh', 7.4) + 0.25
    ax.add_patch(Rectangle((x, yl - 0.045), 0.26, 0.09, fc='white', ec=NAVY, hatch='////', lw=0.8)); put(ax, x + 0.32, yl, 'bersyarat pada hasil evaluasi', 7.4, va='center', color=MUTED); x += 0.32 + tw('bersyarat pada hasil evaluasi', 7.4) + 0.3
    s = 0.07; ax.add_patch(Polygon([(x, yl + s), (x + s, yl), (x, yl - s), (x - s, yl)], closed=True, fc=ORANGE, ec='none')); put(ax, x + 0.13, yl, 'titik evaluasi akhir 2028 (S = semester)', 7.4, va='center', color=MUTED)
    save(fig, 'roadmap')

# ---------- 11. Dampak: SSSG dan laba dari operasi ----------
def impact():
    H = 1.78; fig, ax0 = canvas(H)
    put(ax0, 0.06 * W, H - 0.15, 'SSSG (%)', 8.2, color=NAVY, fontweight='bold')
    put(ax0, 0.5 * W, H - 0.15, 'Core operating profit, 9 bulan (Rp miliar)', 8.0, color=NAVY, fontweight='bold')
    ax = fig.add_axes([0.05, 0.14, 0.4, 0.7])
    xs = [0, 1, 2]; az = [8.8, -4.2, 2.4]; dy = [5.1, -7.6, -0.2]
    ax.axhline(0, color=MUTED, lw=0.8); ax.plot(xs, az, color=ORANGE, lw=2, marker='o', ms=5, zorder=4); ax.plot(xs, dy, color=NAVY, lw=2, marker='o', ms=5, zorder=4)
    for x, v, yy in zip(xs, az, [9.8, -2.1, 3.4]): atext(ax, x, yy, idn(v), 7.8, ha='center', va='bottom', color=ORANGE, fontweight='bold')
    atext(ax, -0.1, dy[0], idn(dy[0]), 7.8, ha='right', va='center', color=NAVY, fontweight='bold')
    atext(ax, 1, dy[1] - 1.0, idn(dy[1]), 7.8, ha='center', va='top', color=NAVY, fontweight='bold')
    atext(ax, 2.1, dy[2] - 0.7, idn(dy[2]), 7.8, ha='left', va='top', color=NAVY, fontweight='bold')
    for yy, c, nm in ((11.2, ORANGE, 'AZKO'), (8.9, NAVY, 'MR.DIY')):
        ax.plot([1.42, 1.62], [yy, yy], color=c, lw=2, marker='o', ms=4); atext(ax, 1.72, yy, nm, 7.8, ha='left', va='center', color=c, fontweight='bold')
    ax.set_xlim(-0.5, 2.6); ax.set_ylim(-11.5, 12.5); ax.set_xticks(xs); ax.set_xticklabels(['2024', '2025', '9 bulan 2026'], fontsize=7.8, color=INK); ax.set_yticks([])
    for s in ['top', 'right', 'left', 'bottom']: ax.spines[s].set_visible(False)
    ax.tick_params(length=0)
    ax2 = fig.add_axes([0.5, 0.14, 0.48, 0.7]); v = [661.5, 441.3, 499.4]
    ax2.bar(xs, v, 0.56, color=[NAVY, ORANGE, ORANGE], zorder=3)
    for x, val in zip(xs, v): atext(ax2, x, val + 14, idn(val), 7.8, ha='center', va='bottom', color=INK, fontweight='bold')
    ax2.set_xlim(-0.6, 2.6); ax2.set_ylim(0, 790); ax2.set_xticks(xs); ax2.set_xticklabels(['2024\n(Ace Hardware)', '2025\n(AZKO)', '2026\n(AZKO)'], fontsize=7.8, color=INK); ax2.set_yticks([])
    axstyle(ax2); save(fig, 'impact')

ALL = ['bi', 'perf', 'abc', 'pestel', 'forces', 'ilc', 'vrin', 'diamond', 'bridge', 'swot', 'roadmap', 'impact']
for w in (sys.argv[1:] or ALL): globals()[w]()
try: DIM0 = json.load(open('figdim.json'))
except Exception: DIM0 = {}
DIM0.update(DIM); json.dump(DIM0, open('figdim.json', 'w'))
print('tinggi gambar (inci):', DIM)
print('MASALAH:' if PROBLEMS else 'pemeriksaan teks: tidak ada teks keluar kartu atau bertabrakan')
for p in PROBLEMS: print(' -', p)
