import sys; sys.path.append('/usr/local/lib/python3.11/dist-packages')
import pymupdf, json, re
d=pymupdf.open(sys.argv[1]); heads=json.load(open(sys.argv[2]))
# find first body page: the page whose text starts with '1. EXECUTIVE SUMMARY'
first=None
for i,p in enumerate(d):
    if p.get_text().strip().startswith('1. EXECUTIVE SUMMARY'): first=i; break
pages={}; ref_page=None
for h in heads:
    for i in range(first,len(d)):
        txt=d[i].get_text()
        if re.search(r'(^|\n)'+re.escape(h)+r'\s*(\n|$)', txt): pages[h]=str(i-first+1); break
    if h.startswith('7. '): ref_page=int(pages.get(h,0))
json.dump(pages,open('pages.json','w'),ensure_ascii=False,indent=0)
print('total pdf pages',len(d),'| body starts at pdf page',first+1,'| section 7 on body page',ref_page,'| body pages before references:',ref_page-1 if ref_page else '?')
missing=[h for h in heads if h not in pages]; print('missing',missing)
