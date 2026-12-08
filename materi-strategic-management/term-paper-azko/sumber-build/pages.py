import sys; sys.path.append('/usr/local/lib/python3.11/dist-packages')
import pymupdf, json
d=pymupdf.open(sys.argv[1]); H=json.load(open(sys.argv[2])); heads,caps=H['heads'],H['caps']
def lines(p):
    out=[]
    for b in p.get_text('dict')['blocks']:
        if b['type']!=0: continue
        for l in b['lines']:
            t=''.join(s['text'] for s in l['spans']).strip()
            if t: out.append((t,l['spans'][0]['font'],round(l['spans'][0]['size'],1)))
    return out
L=[lines(p) for p in d]
norm=lambda s:' '.join(s.split())
first=next(i for i,ls in enumerate(L) if any(norm(t).startswith('I. COMPANY') and 'Bold' in f for t,f,s in ls) and not any(norm(t)=='DAFTAR ISI' for t,f,s in ls))
pages={}
for h in heads:
    rng=range(1,len(d)) if h=='RINGKASAN EKSEKUTIF' else range(first,len(d))
    key=norm(h)[:38]
    for i in rng:
        if any(norm(t).startswith(key) and 'Bold' in f for t,f,s in L[i]): pages[h]=str(i+1); break
for c in caps:
    for i in range(first,len(d)):
        if any(norm(t).startswith(c+'.') and s<=9.5 for t,f,s in L[i]): pages[c]=str(i+1); break
json.dump(pages,open('pages.json','w'),ensure_ascii=False,indent=0)
ref=int(pages.get('DAFTAR PUSTAKA',0))
print('total pdf pages',len(d),'| body starts at page',first+1,'| DAFTAR PUSTAKA on page',ref,'| body pages (I to V):',ref-first-1+1 if ref else '?')
print('missing',[h for h in heads+caps if h not in pages])
