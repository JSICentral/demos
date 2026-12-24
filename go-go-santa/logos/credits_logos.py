import numpy as np, math
from PIL import Image,ImageDraw,ImageFont
from scipy.ndimage import binary_dilation as dil, shift as _s
T='fonts/titan-one.woff';L='fonts/lobster.woff'
RED=[(255,176,170),(255,98,98),(232,48,58),(178,20,42),(112,6,30)]
GRN=[(150,255,150),(60,214,84),(18,164,58),(6,112,44),(0,66,34)]
GOLD=[(255,250,190),(255,222,110),(240,176,60),(196,122,30),(130,70,16)]
S=6
def disk(r):
    y,x=np.mgrid[-r:r+1,-r:r+1];return x*x+y*y<=r*r+r*.6
def sh(m,dx,dy):
    o=np.zeros_like(m);h,w=m.shape
    o[max(0,dy):h+min(0,dy),max(0,dx):w+min(0,dx)]=m[max(0,-dy):h+min(0,-dy),max(0,-dx):w+min(0,-dx)];return o
class Pic:
    def __init__(s,w,h): s.w,s.h=w,h;s.a=np.zeros((h,w,4),np.uint8)
    def paint(s,m,c): s.a[m]=(*c,255)
    def mask(s,fn):
        im=Image.new('L',(s.w*S,s.h*S),0);fn(ImageDraw.Draw(im),im);return np.asarray(im.resize((s.w,s.h),Image.BOX))>127
    def text(s,ch,font,size,cx,base,rot=0):
        f=ImageFont.truetype(font,size*S)
        def fn(d,im):
            t=Image.new('L',im.size,0);ImageDraw.Draw(t).text((cx*S,base*S),ch,font=f,fill=255,anchor='ms')
            im.paste(t.rotate(rot,center=(cx*S,base*S),resample=Image.BICUBIC))
        return s.mask(fn)
    def shaded(s,m,pal,out=2,ink=(24,2,14),drop=2,bev=1):
        o=dil(m,disk(out));s.paint(o|sh(o,0,drop),ink)
        ys=np.where(m.any(1))[0];y0,y1=ys[0],ys[-1];yy,xx=np.mgrid[0:s.h,0:s.w]
        v=1+2*(yy-y0)/(y1-y0+1);b=np.array([[0,.5],[.75,.25]])[yy%2,xx%2];k=np.clip(np.floor(v+b*.99),0,3).astype(int)
        for i in range(5): s.paint(m&(k==i),pal[i])
        s.paint(m&~sh(m,-bev,-bev),pal[4]);s.paint(m&~sh(m,bev,bev),pal[0])
    def snow(s,m,seed=0,th=4,ink=(24,2,14)):
        sn=np.zeros_like(m);lo=sn.copy();cols=np.where(m.any(0))[0];H=np.where(m.any(1))[0];lim=H[0]+(H[-1]-H[0])*.55
        for x in cols:
            y=np.where(m[:,x])[0][0]
            if y>lim: continue
            q=[np.where(m[:,xx])[0][0] for xx in range(max(cols[0],x-5),min(cols[-1],x+5)+1) if m[:,xx].any()]
            if y-min(q)>9: continue
            t=th+1.6*math.sin(x*.55+seed)+2.4*max(0,math.sin(x*.9+seed*2.3))**3
            a=max(0,y-3);z=int(y+t);sn[a:z,x]=1;lo[max(a,z-2):z,x]=1
        sn=dil(sn,np.ones((1,3)))&(sn|dil(m,disk(2)))
        s.paint(dil(sn,disk(1))&~dil(m,disk(0)),ink);s.paint(sn,(255,255,255));s.paint(sn&lo,(150,204,240))
        s.paint(sn&~lo&sh(lo,0,-1),(214,238,255))
    def hat(s,x,y,k=1.,rot=0,flip=1):
        def P(pts):
            c,q=math.cos(math.radians(rot)),math.sin(math.radians(rot))
            return [((x+(px*flip*c-py*q)*k)*S,(y+(px*flip*q+py*c)*k)*S) for px,py in pts]
        def bez(p0,p1,p2,p3,n=14):
            return [tuple((1-t)**3*a+3*(1-t)**2*t*b+3*(1-t)*t*t*c+t**3*d for a,b,c,d in zip(p0,p1,p2,p3)) for t in np.linspace(0,1,n)]
        body=bez((-9,0),(-9,-10),(-3,-19),(6,-18))+bez((6,-18),(13,-17),(17,-11),(17,-5))+bez((17,-5),(13,-9),(9,-9),(9,0))
        el=lambda cx,cy,rx,ry:[(cx+rx*math.cos(a),cy+ry*math.sin(a)) for a in np.linspace(0,6.28,26)]
        M=lambda p:s.mask(lambda d,i:d.polygon(P(p),fill=255))
        b=M(body);br=M(el(-9,1,3.6,3.6))|M(el(9,1,3.6,3.6))|M([(-9,-2.6),(9,-2.6),(9,4.6),(-9,4.6)]);pp=M(el(17,-4,4.2,4.2))
        s.paint(dil(b|br|pp,disk(1)),(24,2,14));s.paint(b,(220,30,44))
        s.paint(b&sh(b,-3,-1)&~sh(b,2,2),(255,104,104));s.paint(b&~sh(b,-2,-2),(140,10,34))
        s.paint(b&M(bez((3,-2),(6,-8),(8,-12),(15,-9))+bez((15,-9),(9,-11),(8,-7),(5,-2))),(140,10,34))
        for m in(br,pp): s.paint(m,(255,255,255));s.paint(m&~sh(m,-1,-2),(160,200,232));s.paint(m&~sh(m,0,-1),(110,150,200))
    def holly(s,x,y,k=1.):
        for sg in(-1,1):
            def leaf(d,i):
                pts=[]
                for t in np.linspace(0,1,9): pts.append((t*12,-(4.2 if round(t*8)%2 else 2.2)*math.sin(math.pi*min(1,t*1.0+.02))**.5-t*4))
                for t in np.linspace(1,0,9): pts.append((t*12,(4.2 if round(t*8)%2 else 2.2)*math.sin(math.pi*min(1,t+.02))**.5-t*4))
                d.polygon([((x+sg*a*k)*S,(y+b*k)*S) for a,b in pts],fill=255)
            m=s.mask(leaf);s.paint(dil(m,disk(1)),(4,24,12));s.paint(m,(22,150,58));s.paint(m&~sh(m,1,1),(96,226,104))
        for dx,dy in((-2.4,0),(2.4,0),(0,-3.4)): s.ball(x+dx*k,y+dy*k,2.3*k)
    def ball(s,x,y,r,c=((255,190,190),(230,34,48),(130,8,30))):
        yy,xx=np.mgrid[0:s.h,0:s.w];d=np.hypot(xx-x,yy-y);s.paint(d<r+1,(24,2,14));s.paint(d<r,c[1])
        s.paint((d<r)&(np.hypot(xx-x+r*.4,yy-y+r*.4)>r*.98),c[2]);s.paint(np.hypot(xx-x+r*.35,yy-y+r*.4)<max(.8,r*.34),c[0])
    def ribbon(s,x0,x1,y,h):
        cr,dk,mi=(250,232,190),(150,104,62),(222,190,138);cx=(x0+x1)/2;W=(x1-x0)/2
        bow=lambda x:5*((x-cx)/W)**2
        for sg in(-1,1):
            e=cx+sg*W;t=[(e-sg*14,y+7),(e+sg*20,y+4),(e+sg*13,y+4+h/2),(e+sg*21,y+4+h),(e-sg*14,y+h+7)]
            m=s.mask(lambda d,i:d.polygon([(a*S,b*S) for a,b in t],fill=255));s.paint(dil(m,disk(1)),(40,18,10));s.paint(m,mi);s.paint(m&~sh(m,0,-2),dk)
            f=s.mask(lambda d,i:d.polygon([(a*S,b*S) for a,b in[(e,y+h+4),(e-sg*14,y+h+4),(e-sg*14,y+h+9)]],fill=255));s.paint(f,(96,58,34))
        xs=np.linspace(x0,x1,40);p=[(x,y+bow(x)) for x in xs]+[(x,y+h+bow(x)) for x in xs[::-1]]
        m=s.mask(lambda d,i:d.polygon([(a*S,b*S) for a,b in p],fill=255));s.paint(dil(m,disk(1)),(40,18,10));s.paint(m,cr)
        s.paint(m&~sh(m,0,-3),mi);s.paint(m&~sh(m,0,-1),dk);s.paint(m&~sh(m,0,1),(255,250,226))
    def word(s,w,font,size,cx,base,pal,gap=0,wob=(),bow=0):
        f=ImageFont.truetype(font,size*S);ws=[f.getlength(c)/S+gap for c in w];x=cx-sum(ws)/2;out=[]
        for i,c in enumerate(w):
            mx=x+ws[i]/2;r,dy=wob[i%len(wob)] if wob else (0,0);out.append((s.text(c,font,size,mx,base+dy,r),mx));x+=ws[i]
        return out
def top(m,x,w=3):
    c=m[:,int(x)-w:int(x)+w+1].any(1);return int(np.where(c)[0][0])
# ---- 1: JSi wishes you a
a=Pic(260,132);a.ribbon(40,220,80,38)
f=[a.text('J',T,66,86,60,3),a.text('S',T,74,128,79,-2),a.text('I',T,74,167,78,2)]
f[0]=sh(f[0],0,79-np.where(f[0].any(1))[0][-1]);f[0]|=a.mask(lambda d,i:[d.line([(q[0]*S,q[1]*S) for q in((86,58),(85,66),(81,70),(75,70),(71,66))],fill=255,width=16*S,joint='curve')]+[d.ellipse([(71-8)*S,(65-8)*S,(71+8)*S,(65+8)*S],fill=255)])
ex=[np.where(m.any(0))[0][[0,-1]] for m in f];wd=[e[1]-e[0]+1 for e in ex];x=130-(sum(wd)+2*8)/2;g=[]
for m,e,q in zip(f,ex,wd): g.append(sh(m,int(round(x-e[0])),0));x+=q+8
f=g;I=np.where(f[2].any(0))[0];Jt=np.where(f[0][30:50].any(0))[0];ls=list(zip(f,(int(Jt.mean()),130,int(I.mean()))))
for i,(m,x) in enumerate(ls): a.shaded(m,RED,2,bev=2)
for i,(m,x) in enumerate(ls): a.snow(m,i*2+1,5)
for q,dx,k,r,f in((0,0,1.05,-8,-1),(2,1,1.0,8,1)): m,x=ls[q];a.hat(x+dx,top(m,x+dx)+1,k,r,f)
a.holly(52,85,1.0);a.holly(208,85,1.0)
t=a.text('wishes you a',L,29,130,107,0);a.shaded(t,GOLD,2,(60,20,8),1)
# ---- 2: Merry Christmas
b=Pic(300,116)
W=[(3,0),(-2,1),(2,0),(-3,1),(3,0),(-2,0),(2,1)]
A=b.word('MERRY',T,44,158,54,GRN,1,W);C=b.word('CHRISTMAS',T,46,150,102,RED,1,W)
for m,x in A: b.shaded(m,GRN)
for i,(m,x) in enumerate(A): b.snow(m,i*1.7+.5,4)
for i,d,r,f in((0,-12,-10,-1),(4,8,12,1)): m,x=A[i];b.hat(x+d,top(m,x+d)+1,.8,r,f)
for m,x in C: b.shaded(m,RED)
for i,(m,x) in enumerate(C): b.snow(m,i*1.9+1,4)
for i,d,r,f in((0,0,-12,-1),(8,1,10,1)): m,x=C[i];b.hat(x+d,top(m,x+d)+1,.85,r,f)
b.holly(62,53,.9);b.holly(247,53,.9)
def crop(p):
    ys=np.where(p.a[...,3].any(1))[0];xs=np.where(p.a[...,3].any(0))[0];return Image.fromarray(p.a[ys[0]:ys[-1]+1,xs[0]:xs[-1]+1])
ims=[crop(a),crop(b)]
for n,i in zip(('logo1','logo2'),ims): i.save(''+n+'.png');print(n,i.size)
v=Image.new('RGB',(320,262),(0,36,4));y=4
for i in ims: v.paste(i,((320-i.width)//2,y),i);y+=134
v.resize((1280,1048),0).save('credits_preview.png')
