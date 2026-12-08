import matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt
plt.rcParams.update({'font.family':'Liberation Serif','font.size':10,'axes.spines.top':False,'axes.spines.right':False})
BLUE,ORANGE,INK,MUTED,GRID='#257de0','#f47230','#191919','#666666','#d9d9d9'
def idn(v,d=2): return f'{v:.{d}f}'.replace('.',',').replace('-','\u2212')

# Gambar 1: penjualan bersih dan laba bersih 2019-2025 (satu sumbu, Rp triliun)
yrs=['2019','2020','2021','2022','2023','2024','2025']
sales=[8.14,7.41,6.54,6.76,7.61,8.58,8.64]; profit=[1.03,0.73,0.69,0.66,0.76,0.89,0.67]
fig,ax=plt.subplots(figsize=(5.9,2.75),dpi=220)
x=range(len(yrs)); bw=0.38
b1=ax.bar([i-bw/2-0.01 for i in x],sales,bw,color=BLUE,label='Penjualan bersih')
b2=ax.bar([i+bw/2+0.01 for i in x],profit,bw,color=ORANGE,label='Laba bersih')
for r,v in zip(b1,sales): ax.text(r.get_x()+r.get_width()/2,v+0.12,idn(v),ha='center',va='bottom',fontsize=8.5,color=INK)
for r,v in zip(b2,profit): ax.text(r.get_x()+r.get_width()/2,v+0.12,idn(v),ha='center',va='bottom',fontsize=8.5,color=INK)
ax.axvline(5.5,color=MUTED,lw=0.8,ls=(0,(4,3)))
ax.text(5.42,10.3,'Ace Hardware',ha='right',va='center',fontsize=8.5,color=MUTED); ax.text(5.58,10.3,'AZKO',ha='left',va='center',fontsize=8.5,color=MUTED)
ax.set_xticks(list(x)); ax.set_xticklabels(yrs); ax.set_ylim(0,11); ax.set_yticks([0,2,4,6,8,10]); ax.set_ylabel('Rp triliun',color=MUTED)
ax.yaxis.grid(True,color=GRID,lw=0.6); ax.set_axisbelow(True); ax.spines['left'].set_visible(False); ax.tick_params(axis='y',length=0,colors=MUTED); ax.tick_params(axis='x',length=0)
ax.legend(frameon=False,ncol=2,loc='upper left',fontsize=9,handlelength=1.2,borderaxespad=0,bbox_to_anchor=(0,1.02))
fig.tight_layout(); fig.savefig('fig/fig1.png'); plt.close(fig)

# Gambar 2: indeks penjualan riil kelompok perlengkapan rumah tangga lainnya, % yoy per triwulan
q=['I','II','III','IV']*3+['I','II','III']
vals=[-9.1,-6.1,-5.1,3.1, 3.1,-3.4,-6.6,-6.8, -6.3,-7.4,-0.2,-2.2, -0.9,0.8,-5.3]
fig,ax=plt.subplots(figsize=(5.9,2.6),dpi=220)
xs=list(range(len(vals)))
bars=ax.bar(xs,vals,0.62,color=BLUE)
for r,v in zip(bars,vals):
    ax.text(r.get_x()+r.get_width()/2, v+(0.35 if v>=0 else -0.35), idn(v,1), ha='center', va='bottom' if v>=0 else 'top', fontsize=8, color=INK)
ax.axhline(0,color=INK,lw=0.7)
ax.axvline(7.5,color=MUTED,lw=0.8,ls=(0,(4,3)))
ax.text(7.7,5.9,'AZKO diluncurkan\n1 Januari 2025',ha='left',va='top',fontsize=8.5,color=MUTED,bbox=dict(facecolor='white',edgecolor='none',pad=1.5),zorder=5)
ax.set_xticks(xs); ax.set_xticklabels(q,fontsize=8.5)
for i,y in enumerate(['2023','2024','2025','2026']):
    c=[1.5,5.5,9.5,13.0][i]; ax.text(c,-13.6,y,ha='center',va='top',fontsize=9,color=INK)
ax.set_ylim(-12,6.2); ax.set_yticks([-10,-5,0,5]); ax.set_yticklabels(['\u221210','\u22125','0','5']); ax.set_ylabel('% yoy',color=MUTED)
ax.yaxis.grid(True,color=GRID,lw=0.6); ax.set_axisbelow(True); ax.spines['left'].set_visible(False); ax.spines['bottom'].set_visible(False); ax.tick_params(axis='y',length=0,colors=MUTED); ax.tick_params(axis='x',length=0,colors=MUTED)
fig.tight_layout(); fig.subplots_adjust(bottom=0.2); fig.savefig('fig/fig2.png'); plt.close(fig)
print('charts ok')
