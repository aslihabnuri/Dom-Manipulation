import sys; sys.path.append('/usr/local/lib/python3.11/dist-packages')
import pymupdf
d = pymupdf.open('paper.pdf'); a, b = int(sys.argv[1]), int(sys.argv[2])
for i in range(a - 1, b):
    p = d[i]; ys = [bl[3] for bl in p.get_text('blocks') if bl[3] < 770]
    ims = [im['bbox'][3] for im in p.get_image_info()]
    last = max(ys + ims) if ys + ims else 0
    first = p.get_text('blocks')[0][4][:50].replace('\n', ' ') if p.get_text('blocks') else ''
    print(i + 1, 'terisi sampai', round(last), '/ 770 | kosong', round(770 - last), '|', first)
