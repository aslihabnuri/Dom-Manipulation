# Menyetel delay.json: bila sebuah halaman menyisakan ruang kosong karena gambar terdorong ke halaman berikutnya,
# satu paragraf sesudah gambar itu dinaikkan ke depannya. Diulang sampai tidak ada celah atau batas iterasi.
import sys, json, subprocess, re; sys.path.append('/usr/local/lib/python3.11/dist-packages')
import pymupdf
def state():
    d = pymupdf.open('paper.pdf'); P = json.load(open('pages.json')); ref = int(P['DAFTAR PUSTAKA']); res = []
    for i in range(4, ref - 2):
        p = d[i]; ys = [bl[3] for bl in p.get_text('blocks') if bl[3] < 770] + [im['bbox'][3] for im in p.get_image_info()]
        gap = 770 - max(ys); nxt = sorted(d[i + 1].get_text('blocks'), key=lambda b: b[1])
        first = next((b[4].strip() for b in nxt if b[4].strip() and b[1] > 60), '')
        m = re.match(r'(Gambar \d+)\.', first)
        res.append((i + 1, round(gap), m.group(1) if m else None))
    return ref, res
delay = {}; json.dump(delay, open('delay.json', 'w'))
for it in range(10):
    subprocess.run(['bash', 'run.sh'], capture_output=True)
    ref, res = state(); cand = [(g, f, p) for p, g, f in res if f and g > 40 and delay.get(f, 0) < 2]
    print('iterasi', it, '| DAFTAR PUSTAKA hlm', ref, '| celah:', [(p, g, f) for p, g, f in res if g > 40], '| delay', delay)
    if not cand: break
    g, f, p = cand[0]; delay[f] = delay.get(f, 0) + 1; json.dump(delay, open('delay.json', 'w'))
