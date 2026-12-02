import matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle
plt.rcParams.update({'font.family':'Liberation Serif','font.size':10,'axes.spines.top':False,'axes.spines.right':False})
BLUE,ORANGE,INK,MUTED,GRID='#257de0','#f47230','#191919','#666666','#d9d9d9'
def idn(v,d=2): return f'{v:.{d}f}'.replace('.',',')

# Gambar 2.1: penjualan dan laba bersih 2020-2025 (satu sumbu, Rp triliun)
yrs=['2020','2021','2022','2023','2024','2025*']
sales=[42.97,39.54,41.21,38.61,35.14,31.94]; profit=[7.16,5.76,5.36,4.80,3.36,7.64]
fig,ax=plt.subplots(figsize=(5.5,2.9),dpi=220)
x=range(len(yrs)); bw=0.38
b1=ax.bar([i-bw/2-0.01 for i in x],sales,bw,color=BLUE,label='Penjualan bersih')
b2=ax.bar([i+bw/2+0.01 for i in x],profit,bw,color=ORANGE,label='Laba bersih')
for r,v in zip(b1,sales): ax.text(r.get_x()+r.get_width()/2,v+0.6,idn(v,1),ha='center',va='bottom',fontsize=8.5,color=INK)
for r,v in zip(b2,profit): ax.text(r.get_x()+r.get_width()/2,v+0.6,idn(v,1),ha='center',va='bottom',fontsize=8.5,color=INK)
ax.set_xticks(list(x)); ax.set_xticklabels(yrs); ax.set_ylim(0,50); ax.set_ylabel('Rp triliun',color=MUTED)
ax.yaxis.grid(True,color=GRID,lw=0.6); ax.set_axisbelow(True); ax.spines['left'].set_visible(False); ax.tick_params(axis='y',length=0,colors=MUTED); ax.tick_params(axis='x',length=0)
ax.legend(frameon=False,ncol=2,loc='upper right',fontsize=9,handlelength=1.2,borderaxespad=0)
fig.tight_layout(); fig.savefig('fig/fig21.png'); plt.close(fig)

# Gambar 3.1: nine-cell matrix (sumbu X: kekuatan bersaing, kuat di kiri; sumbu Y: daya tarik industri)
fig,ax=plt.subplots(figsize=(5.5,3.6),dpi=220)
t1,t2=3.33,6.67
prio={ (0,2):'#cfcfcf',(1,2):'#cfcfcf',(0,1):'#cfcfcf', (2,2):'#e6e6e6',(1,1):'#e6e6e6',(0,0):'#e6e6e6', (2,1):'#f6f6f6',(1,0):'#f6f6f6',(2,0):'#f6f6f6' }
xs=[10,t2,t1,1]; ys=[1,t1,t2,10]
for ci in range(3):
    for ri in range(3):
        x0=xs[ci+1]; x1=xs[ci]; y0=ys[ri]; y1=ys[ri+1]
        ax.add_patch(Rectangle((x0,y0),x1-x0,y1-y0,facecolor=prio[(ci,ri)],edgecolor='white',lw=2))
ax.set_xlim(10,1); ax.set_ylim(1,10)
units=[('HPC',5.95,6.35,73.7,BLUE),('Foods',7.50,4.75,26.3,ORANGE)]
for name,cx,cy,share,col in units:
    ax.scatter([cx],[cy],s=share*38,color=col,edgecolor='white',linewidth=2,zorder=3)
ax.annotate('HPC\n(5,95; 6,35)',(5.95,6.35),xytext=(4.1,8.6),ha='center',fontsize=9,color=INK,arrowprops=dict(arrowstyle='-',color=MUTED,lw=0.7))
ax.annotate('Foods\n(7,50; 4,75)',(7.50,4.75),xytext=(8.8,2.3),ha='center',fontsize=9,color=INK,arrowprops=dict(arrowstyle='-',color=MUTED,lw=0.7))
ax.set_xticks([10,t2,t1,1]); ax.set_xticklabels(['10','6,67','3,33','1']); ax.set_yticks([1,t1,t2,10]); ax.set_yticklabels(['1','3,33','6,67','10'])
ax.set_xlabel('Kekuatan bersaing (kuat di kiri, lemah di kanan)',color=INK); ax.set_ylabel('Daya tarik industri',color=INK)
for s in ax.spines.values(): s.set_visible(False)
ax.tick_params(length=0,colors=MUTED)
ax.text(9.85,9.75,'Prioritas tinggi',fontsize=8.5,color=MUTED,va='top',ha='left'); ax.text(3.18,9.75,'Prioritas menengah',fontsize=8.5,color=MUTED,va='top',ha='left'); ax.text(3.18,3.18,'Prioritas rendah',fontsize=8.5,color=MUTED,va='top',ha='left')
fig.tight_layout(); fig.savefig('fig/fig31.png'); plt.close(fig)
print('charts ok')
