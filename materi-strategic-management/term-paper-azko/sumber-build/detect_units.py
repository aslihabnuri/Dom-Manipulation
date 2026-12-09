import sys, json
sys.path.insert(0, sys.argv[1])
from aidetect.core import analyze_text
units = json.load(open(sys.argv[2]))
res = []
for u in units:
    r = analyze_text(u['text'])
    res.append(dict(id=u['id'], sec=u['sec'], words=r.word_count, score=r.score, verdict=r.verdict,
                    sig={s.name: round(s.value, 2) for s in r.signals}))
# skor per subbab untuk paragraf pendek (<80 kata)
secs = {}
for u in units: secs.setdefault(u['sec'], []).append(u['text'])
secscore = {k: analyze_text('\n'.join(v)) for k, v in secs.items()}
for x in res:
    s = secscore[x['sec']]
    x['sec_score'] = s.score; x['sec_verdict'] = s.verdict
json.dump(res, open(sys.argv[3], 'w'), ensure_ascii=False, indent=1)
for x in res:
    print(f"{x['id']:>4} {x['sec'][:38]:38} w={x['words']:3} skor={x['score']:3} {x['verdict'][:12]:12} subbab={x['sec_score']:3}")
