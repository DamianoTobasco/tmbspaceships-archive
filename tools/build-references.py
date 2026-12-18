#!/usr/bin/env python3
"""Build one illustrated reference for each of the archive's 3D exhibits.

Use Python 3.10+, Node, Chrome and the Playwright Node package. Install
reportlab, pillow, pypdf and fonttools[woff] in a Python environment.
Serve the checkout locally and run this from its root, for example:

    python3 -m http.server 8392 --bind 127.0.0.1
    python3 tools/build-references.py

The builder reads the actual viewer's part labels and projected WebGL
coordinates. Reuse an explicit --cache directory and --reuse to iterate on
typography without re-rendering the views. Omit --reuse after scene changes.
"""
import argparse
import io
import os
import json
import math
from pathlib import Path
import subprocess
import tempfile
from urllib.parse import urlencode

from fontTools.ttLib import TTFont as VariableFont
from fontTools.varLib.instancer import instantiateVariableFont
from PIL import Image
from pypdf import PdfReader
from reportlab.lib import colors
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas

ROOT = Path(__file__).resolve().parents[1]
WEB = 'https://damianotobasco.github.io/tmbspaceships-archive/'
W, H, M = 612, 842, 36
NAVY, INK, BLUE, GRAY, RULE = '#0a1a2a', '#10263a', '#006783', '#455b70', '#c9d5df'
ICE, WARM, ORANGE, WHITE = '#94e6ff', '#ffb376', '#93410d', '#ffffff'
REG, BOLD, MONO = 'Plex', 'PlexSemibold', 'JetBrains'
SUBTITLES = {
    'cohen':'Samuel Cohen, Stephanie Thomas and Michael Paluszek  /  Princeton DFD',
    'rostoker':'Rostoker, Binderbauer, Garate and Bystritskii  /  Confinement chamber',
    'slough':'John Thomas Slough  /  Magnetic liner compression and propulsion',
    'vera':'White, Vera, Han, Bruccoleri and MacArthur  /  Patterned Casimir cavities',
    'davis':'Eric Davis and Hal Puthoff  /  Proposed optical separation experiment',
    'rueda':'Alfonso Rueda and Bernhard Haisch  /  Proposed cavity mass comparison',
    'volfson':'Boris Volfson  /  Rotating field generators inside a shielded hull',
    'haisch':'Bernhard Haisch and Garret Moddel  /  Casimir channel array',
    'tajmar':'Martin Tajmar and Clovis de Matos  /  Dual rotation in a cryostat',
    'white':'Harold “Sonny” White  /  Conductive walls and a sensing antenna',
    'mcguire':'Thomas John McGuire  /  Lockheed Martin magnetic confinement',
    'tmb-pump':'Closed-cycle plasma alternator',
    'tmb-craft':'Field propulsion spacecraft',
    'tmb-bubble':'Buoyancy and steering concept',
    'tmb-mod':'Antenna and diaphragm assembly',
    'tmb-reactor':'Proton-boron fusion concept',
    'craft':'Craft with a resonant cavity shroud',
    'heem':'High-energy electromagnetic field generator',
    'rtsc':'Piezoelectric wire and helical coil',
    'fusion':'Fusion device with counter-rotating fusors',
    'hfgw':'High-frequency gravitational wave generator',
}
STATUS = {'unknown':'Unspecified','effect':'Feature or effect','named':'Named in source','option':'Source option'}
ORIGIN = {'drawing':'Source detail', 'model':'Model interpretation', 'effect':'Illustrated effect'}

def register_fonts(cache):
    for name, file, weight in [
        (REG,'ibmplexsans-ce701178b7',400),
        (BOLD,'ibmplexsans-ce701178b7',600),
        (MONO,'jetbrainsmono-47a23798cd',500),
    ]:
        var=VariableFont(ROOT/'assets/fonts'/(file+'.woff2'))
        out=cache/(name+'.ttf')
        font=instantiateVariableFont(var,{'wght':weight})
        font.flavor=None
        font['name'].setName(name,6,3,1,1033)
        font.save(str(out))
        pdfmetrics.registerFont(TTFont(name,str(out)))

def uncross(slots,points):
    """Swap intersecting leaders. Each swap shortens total line length."""
    def side(a,b,c):
        return (b[1]-a[1])*(c[0]-a[0])-(b[0]-a[0])*(c[1]-a[1])
    while True:
        changed=False
        for i,a in enumerate(slots):
            for j in range(i):
                b,c,d=points[i],slots[j],points[j]
                if side(a,b,c)*side(a,b,d)<0 and side(c,d,a)*side(c,d,b)<0:
                    points[i],points[j]=points[j],points[i]
                    changed=True
        if not changed:
            return points

def clean(s):
    return str(s).replace('–','-').replace('—','-').replace('‑','-').replace('₆','6').replace('10⁻⁵','10^-5')

def width(s,font,size):
    return pdfmetrics.stringWidth(clean(s),font,size)

def lines(s,w,font,size):
    rows=[]
    for word in clean(s).split():
        if not rows or width(rows[-1]+' '+word,font,size)>w:
            rows.append(word)
        else:
            rows[-1]+=' '+word
    return rows

def balanced(seq,maximum):
    n=math.ceil(len(seq)/maximum)
    return [seq[round(len(seq)*i/n):round(len(seq)*(i+1)/n)] for i in range(n)]

class Reference:
    def __init__(self,doc,cache):
        self.d=doc
        self.cache=cache
        self.key=doc['key']
        self.title=doc['title']
        self.orig=doc['original']
        self.pat=self.orig.get('document')
        self.library=self.orig.get('library','pais')
        self.url=WEB+(self.library+'.html' if self.pat else '')
        self.dest=ROOT/'engineering'/(self.key+'.pdf')
        self.main={p['n']:p for p in doc['parts']}
        self.extra={p['n']:p for p in doc['guide']['extras']}
        self.all={**self.main,**self.extra}
        self.source=WEB+self.library+'/pdf/'+self.pat+'.pdf' if self.pat else (
            WEB+'media/'+self.orig['image'] if self.orig else self.href(viz='bp'))
        self.source_type=('Published application' if self.pat.endswith('A1') else 'Issued patent') if self.pat else (
            'Archive illustration' if not self.orig else 'Original poster' if self.key=='tmb-craft' else 'Original sketch')
        self.source_label='Open filing' if self.pat else 'Open illustration' if not self.orig else 'Open full drawing'
        self.study=self.orig.get('study',False)
        if self.study:
            self.source=self.orig['sourcePage']
            self.source_type='Study · Archive diagram'
            self.source_label='Source page'
        self.pics={}
        self.plans=[('Assembly map',self.cover,None),('Source and limits',self.source_page,None),
                    ('Exploded view',self.exploded,None)]
        self.plan('Parts and materials',self.register,balanced(list(self.main),3 if self.library=='advanced' else 4))
        self.plan('Component views',self.details,doc['views'][1:])
        self.plan('Material suggestions',self.candidates,balanced([n for n in self.main if n in doc['ideas']],3))
        self.plans.append(('Research evidence',self.research,None))
        self.sections=list(dict.fromkeys(title for title,_,_ in self.plans))
        self.first={title:next(k+1 for k,p in enumerate(self.plans) if p[0]==title) for title in self.sections}
        # Prefer reproducible metadata based on the locally archived sources.
        os.environ.setdefault('SOURCE_DATE_EPOCH',str(int((ROOT/'assets/research-data.js').stat().st_mtime)))
        self.c=canvas.Canvas(str(self.dest),pagesize=(612,792),pageCompression=1,invariant=1)
        self.c.setTitle(self.title+' | Engineering reference')
        self.c.setAuthor('TMB Archive')
        self.c.setSubject('Illustrated concept, sources, component details and materials under consideration')
        self.c.setCreator('TMB Archive')
        self.c.setViewerPreference('DisplayDocTitle','true')

    def plan(self,name,fn,chunks):
        self.plans.extend((name,fn,value) for value in chunks)

    def href(self,**params):
        return self.url+'?'+urlencode(dict(exhibit=self.d['name'],**params))

    def model(self,n):
        return self.href(viz='3d',keep='on',part=n)

    def rect(self,x,y,w,h,color):
        self.c.setFillColor(colors.HexColor(color))
        self.c.rect(x,H-y-h,w,h,stroke=0,fill=1)

    def line(self,x,y,x1,y1,color=RULE,weight=.55):
        self.c.setStrokeColor(colors.HexColor(color))
        self.c.setLineWidth(weight)
        self.c.line(x,H-y,x1,H-y1)

    def dot(self,x,y,r,color):
        self.c.setFillColor(colors.HexColor(color))
        self.c.circle(x,H-y,r,fill=1,stroke=0)

    def link(self,target,x,y,w,h):
        box=(x,H-y-h,x+w,H-y)
        if target.startswith('#'):
            self.c.linkRect('',target[1:],box,relative=1,thickness=0)
        else:
            self.c.linkURL(target,box,relative=1,thickness=0)

    def text(self,x,y,s,size=11,font=REG,color=INK,maxw=None,align='left'):
        s=clean(s)
        if maxw and width(s,font,size)>maxw:
            size*=maxw/width(s,font,size)
        if size<7.3:
            raise ValueError(('text too small',self.key,self.page,s,size))
        self.c.setFillColor(colors.HexColor(color))
        self.c.setFont(font,size)
        draw={'left':self.c.drawString,'right':self.c.drawRightString,'center':self.c.drawCentredString}[align]
        draw(x,H-y,s)

    def para(self,x,y,s,w,size=11,leading=14.4,color=INK,font=REG):
        for text in lines(s,w,font,size):
            assert width(text,font,size)<=w+.1,(self.key,text)
            self.text(x,y,text,size,font,color)
            y+=leading
        return y

    def action(self,x,y,name,target,size=10.5,color=BLUE,maxw=240):
        w=width(name,BOLD,size)
        if w>maxw-12:
            size*=(maxw-12)/w
            w=width(name,BOLD,size)
        self.text(x,y,name,size,BOLD,color)
        t=x+w+5
        self.line(t,y-1,t+5,y-6,color,.92)
        self.line(t,y-6,t+5,y-6,color,.92)
        self.line(t+5,y-6,t+5,y-1,color,.92)
        self.link(target,x-1,y-size-2,w+14,size+6)

    def picture(self,file):
        if file in self.pics:return self.pics[file]
        if str(file).endswith('.jpg') and file.parent==self.cache:
            im=ImageReader(str(file))
        else:
            image=Image.open(file)
            if file.name=='reactor.png':
                base=Image.new('RGB',image.size,NAVY)
                base.paste(image,(0,0),image.getchannel('A'))
                image=base
            if file.parent.name=='fig' and not self.study:
                # Keep fine black line art intact when zooming in.
                im=ImageReader(image.convert('L'))
            else:
                image=image.convert('RGB')
                image.thumbnail((2600,2200),Image.Resampling.LANCZOS)
                buf=io.BytesIO()
                image.save(buf,format='JPEG',quality=89,optimize=True,subsampling=0)
                buf.seek(0)
                im=ImageReader(buf)
        self.pics[file]=im
        return im

    def image(self,file,x,y,w,h,crop=None):
        im=self.picture(file)
        iw,ih=im.getSize()
        if not crop:
            ratio=min(w/iw,h/ih)
            ww,hh=iw*ratio,ih*ratio
            self.c.drawImage(im,x+(w-ww)/2,H-y-(h+hh)/2,ww,hh)
        else:
            # Normalized viewport on a reused source sheet or model render.
            cx,cy,cw,ch=crop
            self.c.saveState()
            path=self.c.beginPath()
            path.rect(x,H-y-h,w,h)
            self.c.clipPath(path,stroke=0)
            self.c.drawImage(im,x-w*cx/cw,H-y+h*cy/ch-h/ch,w/cw,h/ch)
            self.c.restoreState()

    def header(self,label,sub=None):
        self.text(M,34,'TMB  /  ARCHIVE',9,MONO,BLUE)
        self.text(M+109,34,self.title,10,BOLD,INK,245)
        self.text(W-M,34,self.d['id'],9,MONO,GRAY,160,'right')
        self.line(M,46,W-M,46)
        self.text(M,81,label,26,BOLD,INK,402)
        self.action(W-M-121,79,'Open 3D model',self.href(viz='3d',keep='on',labels='on'),10)
        if sub:self.text(M,104,sub,11,REG,GRAY,W-2*M)

    def footer(self):
        self.line(M,802,W-M,802)
        self.text(M,822,'Concept reference  /  No fabrication scale',9,REG,GRAY)
        self.text(365,822,'Contents',9.3,BOLD,BLUE)
        self.link('#p1',364,810,44,16)
        self.text(W-M,822,f'{self.page:02}   /   {len(self.plans):02}',9,MONO,INK,80,'right')

    def figure(self,v,y):
        w,h=368,240
        x=(W-w)/2
        self.rect(0,y,W,h,NAVY)
        self.image(self.cache/v['asset'],x,y,w,h)
        pts=[(x+p['x']*w,y+p['y']*h,p['n']) for p in v['points']]
        pts.sort()
        k=math.ceil(len(pts)/2)
        if v['name']=='Inlet':
            pts.sort(key=lambda p:p[2] not in ('9a','9b','9c','9d'))
            k=4
        for side,half in enumerate((pts[:k],pts[k:])):
            aim=489 if side else 123
            slots=[(aim,y+4+232*(i+.5)/len(half)) for i in range(len(half))]
            ordered=uncross(slots,sorted(half,key=lambda p:p[1]))
            for i,(px,py,n) in enumerate(ordered):
                group=self.d['assembly'][ord(n)-65] if v['name']=='Exploded' else None
                label=group['name'] if group else self.d['guide']['short'].get(n) or self.extra[n]['short']
                mid=slots[i][1]
                tx=22 if not side else W-22
                end=115 if not side else W-115
                self.line(end,mid,aim,mid,'#6e9bb7',.65)
                # Dark keyline prevents the leader from disappearing on metal.
                self.line(aim,mid,px,py,'#102535',1.55)
                self.line(aim,mid,px,py,'#a8d5eb',.72)
                self.dot(px,py,2.8,NAVY)
                self.dot(px,py,1.78,WARM if n in self.extra else ICE)
                align='right' if side else 'left'
                self.text(tx,mid-3,n,8.9,MONO,WARM if n in self.extra else ICE,82,align)
                self.text(tx,mid+9,label,9.5,BOLD,WHITE,88,align)
                self.link(self.model(group['ref'] if group else n),tx-91 if side else tx,mid-14,91,28)
        self.text(M,y+h+17,v['mode'].upper(),8.8,MONO,ICE)
        self.text(W-M,y+h+17,'Select a label to inspect it in 3D',9.5,REG,WHITE,240,'right')

    def cover(self,_):
        self.rect(-24,0,W+48,407,NAVY)
        self.text(M,34,'TMB   /   ENGINEERING REFERENCE',10,MONO,ICE)
        self.text(W-M,34,self.d['id'],10,MONO,WARM,205,'right')
        self.line(M,49,W-M,49,'#32475e')
        self.text(M,92,self.title,35,BOLD,WHITE,540)
        self.text(M,116,SUBTITLES[self.key],14,REG,'#c6ddeb',540)
        self.figure(self.d['views'][0],131)
        self.rect(-24,407,W+48,2,'#d56d2c')
        self.text(M,450,'Proposed operation',18,BOLD)
        yy=self.para(M,476,self.d['note']['overview'],300,12,16.6)
        self.action(M,yy+12,'Watch the animation',self.href(viz='3d',keep='on'),11)
        self.action(M+145,yy+12,self.source_label,self.source,11)
        self.text(371,450,'Contents',18,BOLD)
        for i,title in enumerate(self.sections):
            cy=475+i*23.5
            self.text(371,cy,title,11.2,BOLD,BLUE)
            self.text(W-M,cy,str(self.first[title]).zfill(2),10,MONO,INK,60,'right')
            self.line(371,cy+8,W-M,cy+8)
            self.link('#p'+str(self.first[title]),370,cy-14,207,22)
        self.rect(M,646,540,129,'#eff5f7')
        self.text(M+16,671,'How to read this reference',13.7,BOLD)
        kind='the filing’s reference marks' if self.pat else 'numbers assigned by the archive'
        if self.study:kind='archive IDs for the apparatus and explanatory features'
        if self.key=='white':kind='patent numbers and archive IDs for the test circuit'
        if self.key=='haisch':kind='the illustrated loop and array references'
        body=f'The {len(self.main)} main entries use {kind}. The archive adds {len(self.extra)} lettered labels for details. These labels distinguish what the source shows from the model’s interpretations and visual effects.'
        yy=self.para(M+16,691,body,505,10.9,14,GRAY)
        self.para(M+16,yy+5,'The illustration has no fabrication scale. The drawings, animations and material candidates do not establish safe operating limits or verify the proposed performance.',505,10.9,14,INK)

    def source_page(self,_):
        title=self.orig.get('title') or (self.d['id']+'  /  '+self.title if self.orig else 'Fusion Drive  /  Archive illustration')
        self.header('Source and limits',title)
        origin=self.source_type.upper()
        if self.key=='vera':origin+='   /   WHITE, VERA, HAN, BRUCCOLERI AND MACARTHUR'
        elif self.pat:origin+='   /   '+self.orig.get('inventor','Salvatore Cezar Pais').upper()
        elif self.orig:origin+='   /   @TMBSPACESHIPS'
        self.text(M,131,origin,9,MONO,BLUE,406)
        self.action(W-M-121,131,self.source_label,self.source,10)
        if self.pat:
            indices=[self.orig['sheet']] if self.orig.get('sheet') is not None else range(1,self.orig['figs'])
            files=[ROOT/self.library/'fig'/(self.pat+'-'+str(i)+'.png') for i in indices]
        elif self.orig:files=[ROOT/'media'/self.orig['image']]
        else:files=[self.cache/'reactor.png']
        for i,f in enumerate(files):
            w=540/len(files)
            if self.orig.get('sheet') in (self.orig.get('turn') or []):
                self.c.saveState()
                self.c.translate(M+i*w+w/2,H-345)
                self.c.rotate(-90)
                self.image(f,-201,H-w/2,402,w)
                self.c.restoreState()
            else:self.image(f,M+i*w,144,w,402)
            self.link(self.source,M+i*w,144,w,402)
        self.line(M,556,W-M,556)
        self.text(M,583,'Reading the drawing',15,BOLD)
        yy=self.para(M,606,self.d['note']['reading'],239,11,14.5)
        if self.pat:
            self.action(M,yy+9,'View publication record',self.orig.get('src') or 'https://patents.google.com/patent/'+self.pat+'/en')
        elif self.orig:
            self.action(M,yy+9,'View original post','https://x.com/TMBSPACESHIPS/status/'+self.orig['post'])
        self.action(M,774,'Compare drawing and model',self.href(viz='compare'))
        self.text(301,583,'Missing engineering evidence',15,BOLD)
        yy=606
        for j,gap in enumerate(self.d['note']['gaps']):
            self.text(301,yy,str(j+1).zfill(2),9,MONO,ORANGE)
            yy=self.para(323,yy,gap,253,10.8,14)+8
        assert yy<810,(self.key,'gaps',yy)

    def thumbnail(self,n,y):
        r=self.d['note']['parts'][n]
        x,w,h=434,142,84
        if 'crop' in r:
            file=ROOT/'media'/self.orig['image']
            iw,ih=self.picture(file).getSize()
            dx,dy,sx,sy=r['crop']
            cx,cy=(dx+sx/2)/1250,(dy+sy/2)/1250*iw/ih
            cw=max(sx,sy*w/h)/1250
            ch=cw*iw/ih*h/w
            label='SOURCE DETAIL'
        else:
            v=self.d['views'][0]
            file=self.cache/v['asset']
            p=next(p for p in v['points'] if p['n']==n)
            cx,cy=p['x'],p['y']
            cw=.42
            ch=cw*368/240*h/w
            label='MODEL DETAIL'
        lx=min(1-cw,max(0,cx-cw/2))
        ly=min(1-ch,max(0,cy-ch/2))
        self.image(file,x,y,w,h,(lx,ly,cw,ch))
        if 'crop' not in r:
            tx=x+w*(cx-lx)/cw
            ty=y+h*(cy-ly)/ch
            self.dot(tx,ty,3,NAVY)
            self.dot(tx,ty,2,WARM)
        self.text(x,y+h+13,label,8.2,MONO,GRAY)
        self.link(self.source if 'crop' in r else self.model(n),x,y,w,h+15)

    def register(self,ids):
        self.header('Parts and materials','Open a part name in 3D or follow its source location to the engineering record.')
        step=652/len(ids)
        for i,n in enumerate(ids):
            y=128+step*i
            p=self.main[n]
            r=self.d['note']['parts'][n]
            self.line(M,y,W-M,y)
            self.text(M,y+24,n,11,MONO,BLUE)
            self.action(M+35,y+24,p['name'],self.model(n),14.6,BLUE,349)
            self.thumbnail(n,y+19)
            status=STATUS[r['basis']]
            material='Source leaves the material open' if r['material']=='Not specified' else r['material']
            if r['basis']=='unknown':
                desc=material+'   /   See suggestions'
                self.link('#p'+str(next(j+1 for j,(t,_,v) in enumerate(self.plans) if t=='Material suggestions' and n in v)),M,y+31,377,17)
            else:desc=status+'   /   '+material
            self.text(M,y+44,desc,10.4,BOLD,ORANGE if r['basis'] in ['option','unknown'] else INK,382)
            yy=self.para(M,y+66,r['role'],379,11.1,14.3)
            yy=self.para(M,yy+4,r['limit'],379,10.6,13.5,GRAY)
            by=max(yy+3,y+step-15)
            assert by<y+step-4,(self.key,n,'register',by,y+step)
            if len(ids)<4:
                related=[k for k,extra in self.extra.items() if extra['parent']==n]
                if related:
                    self.text(M,by-23,'Related details',9.8,BOLD,GRAY)
                    xx=M+80
                    for code in related:
                        self.text(xx,by-23,code,9.5,MONO,BLUE)
                        self.link(self.model(code),xx-2,by-34,31,15)
                        xx+=35
                else:
                    self.action(M,by-23,'View on the assembly map','#p1',9.8)
            self.action(M,by,r['source'],self.href(details=n),9.3,BLUE,378)

    def details(self,v):
        self.header(v['name'],'Component views   /   Lettered labels identify details added to the archive register.')
        self.rect(-24,120,W+48,268,NAVY)
        self.figure(v,121)
        ids=[pt['n'] for pt in v['points']]
        rows=[n for n in ids if n in self.extra and not (self.key=='tmb-pump' and n=='2a' and v['name']=='Feed path')]
        if len(rows)<4:
            rows.extend(n for n in ids if n in self.main)
        pitch=386/len(rows)
        for j,n in enumerate(rows):
            rec=self.all[n]
            y=398+j*pitch
            if j:self.line(M,y,W-M,y)
            self.text(M,y+17,n,10,MONO,ORANGE if n in self.extra else BLUE)
            self.action(M+42,y+17,rec['name'],self.model(n),12.2,BLUE,242)
            if n in self.extra:
                src=ORIGIN[rec['basis']]+'  /  '+rec['source']
                body=rec['text']
            else:
                note=self.d['note']['parts'][n]
                src='Main entry  /  '+note['source']
                body=note['role']
            self.text(W-M,y+17,src,8.85,REG,GRAY,253,'right')
            self.link(self.href(details=n),330,y+6,246,15)
            sz=10.5 if len(rows)==6 else 11.1
            end=self.para(M+42,y+34,body,498,sz,13.3 if sz<11 else 14,INK)
            assert end-9<y+pitch,(self.key,n,'detail',end,y+pitch)

    def candidates(self,ids):
        self.header('Material suggestions')
        self.para(M,104,'These comparisons address parts whose source material is unspecified. The linked studies and data sheets describe properties in other settings. Suitability for this design remains unverified.',540,11,14.2,GRAY)
        step=642/len(ids)
        for row,n in enumerate(ids):
            y=145+step*row
            self.rect(M,y,540,29,NAVY)
            self.text(M+11,y+19,n,10,MONO,ICE)
            self.action(M+47,y+19,self.main[n]['name'],self.model(n),12,WHITE,450)
            offset=84 if len(ids)<3 else 0
            if offset:
                r=self.d['note']['parts'][n]
                self.rect(M,y+29,540,offset,'#f1f6f9')
                yy=self.para(M+12,y+49,r['role'],510,10.7,13)
                yy=self.para(M+12,yy+4,r['limit'],510,10.4,13,GRAY)
                assert yy<y+offset+35,(self.key,n,'materials introduction')
            self.line(306,y+43+offset,306,y+step-24)
            for j,idea in enumerate(self.d['ideas'][n]):
                x=M+285*j
                self.text(x,y+56+offset,idea['name'],12.5,BOLD,INK,254)
                yy=self.para(x,y+78+offset,idea['reason'],253,10.8,13.5)
                yy=self.para(x,yy+5,idea['limit'],253,10.45,13.5,GRAY)
                ref=self.d['sources'][idea['source']]
                by=min(y+step-24,y+201+offset)
                assert yy<by+2,(self.key,n,'idea',yy,by)
                self.action(x,by,ref['label'],ref['url'],9.65,BLUE,250)

    def exploded(self,_):
        self.header('Exploded view','The archive separates the groups for visibility. Their spacing and order are illustrative.')
        self.rect(-24,120,W+48,268,NAVY)
        self.figure(self.d['exploded'],121)
        groups=self.d['assembly']
        mapped=[n for g in groups for n in g['members']]
        # The modulator's gas feed zone and all illustrated effects stay out
        # of the mechanical separation, but remain in the parts register.
        required={n for n,r in self.d['note']['parts'].items() if r['basis']!='effect'}
        required.update(n for n,r in self.extra.items() if r['basis']!='effect')
        if self.key=='tmb-mod': required.discard('7')
        if self.key=='white': required.discard('108')  # space between the walls
        if self.key=='mcguire': required.discard('310')  # plasma, outside hardware register
        # Plasma and ejected material can have material entries but no separable hardware.
        media={'cohen':{'7','8'},'rostoker':{'335','350'},'slough':{'1610','1612','1616'}}
        required.difference_update(media.get(self.key,set()))
        assert required<=set(mapped),(self.key,'unmapped hardware',required-set(mapped))
        assert len(set(mapped))==len(mapped),(self.key,'duplicate hardware')
        self.text(M,418,'Assembly groups',15,BOLD)
        self.action(429,417,'Adjust separation',self.href(viz='exploded',spread=100),10.4)
        self.text(M,439,'Select a component below to inspect it in the assembled model.',10.6,REG,GRAY)
        pitch=min(94,343/len(groups))
        for i,g in enumerate(groups):
            y=451+i*pitch
            self.line(M,y,W-M,y)
            self.text(M,y+21,chr(65+i),10.5,MONO,ORANGE)
            self.text(M+23,y+21,g['name'],11.6,BOLD,INK,123)
            x=194
            yy=y+20
            for n in g['members']:
                item=self.d['guide']['short'].get(n) or self.extra[n]['short']
                tag=n+'  '+item
                w=width(tag,REG,9.55)
                if x+w>W-M:
                    x=194
                    yy+=14
                self.text(x,yy,tag,9.55,REG,BLUE)
                self.link(self.model(n),x-1,yy-10,w+2,13)
                x+=w+13
            assert yy<y+pitch-1,(self.key,g['name'],'exploded list',yy,y+pitch)

    def research(self,_):
        d=self.d['research']
        self.header('Research evidence','The studies below concern related physical systems. They do not verify this device.')
        self.rect(M,128,540,68,NAVY)
        self.text(M+16,152,'OPEN QUESTION',9.4,MONO,ICE)
        self.text(M+16,179,d['question'],16,BOLD,WHITE,508)
        y=232
        for field,title in [('established','Physical principles'),('experimental','Related experiments')]:
            self.text(M,y,title,15,BOLD)
            self.line(M,y+12,W-M,y+12)
            y+=35
            for item in d[field]:
                y=self.para(M,y,item['text'],530,11.8,15.5)
                self.action(M,y+4,item['source'],item['url'],10,BLUE,508)
                y+=32
            y+=7
        assert y<584,(self.key,'research',y)
        self.rect(M,588,540,189,'#eff5f7')
        y=614
        for field,title in [('conjecture','What the design proposes'),('evidence','What would resolve the question')]:
            self.text(M+15,y,title,13,BOLD)
            y=self.para(M+15,y+21,d[field],505,11.1,14.5,GRAY)+20
        assert y<807,(self.key,'evidence',y)
        for field in ('established','experimental'):
            assert all(item['url'].startswith('https://') for item in d[field])

    def export(self):
        for i,(title,func,items) in enumerate(self.plans):
            # Map the drawing coordinates and all link targets to US Letter.
            scale=792/H
            self.c.translate((612-W*scale)/2,0)
            self.c.scale(scale,scale)
            self.page=i+1
            dest='p'+str(self.page)
            self.c.bookmarkPage(dest)
            if self.first[title]==self.page:
                self.c.addOutlineEntry(title,dest,0)
            if title=='Component views':
                self.c.addOutlineEntry(items['name'],dest,1)
            func(items)
            self.footer()
            self.c.showPage()
        self.c.save()
        reader=PdfReader(self.dest)
        assert len(reader.pages)==len(self.plans)
        links={entry.get_object()['/A']['/URI'] for page in reader.pages for entry in page.get('/Annots',[]) if '/A' in entry.get_object()}
        assert all(self.model(n) in links for n in self.all),(self.key,'part link missing')
        assert all(self.href(details=n) in links for n in self.all),(self.key,'record link missing')
        assert self.source in links
        assert self.href(viz='exploded',spread=100) in links
        assert self.href(viz='compare') in links
        assert all(item['url'] in links for key in ('established','experimental') for item in self.d['research'][key])
        assert all(self.d['sources'][a['source']]['url'] in links for row in self.d['ideas'].values() for a in row)
        assert all(link.startswith('https://') and 'localhost' not in link for link in links)
        stripped=''.join(''.join(page.extract_text().split()) for page in reader.pages)
        for s in [p['name'] for p in self.all.values()]+[v['name'] for row in self.d['ideas'].values() for v in row]:
            assert ''.join(clean(s).split()) in stripped,(self.key,'missing text',s)
        # Link rectangles must remain inside the printed page, even after scaling.
        for page in reader.pages:
            areas=[]
            for entry in page.get('/Annots',[]):
                left,bottom,right,top=entry.get_object()['/Rect']
                assert 0<=left<right<=612 and 0<=bottom<top<=792
                for a,b,c,d in areas:
                    assert min(right,c)-max(left,a)<1 or min(top,d)-max(bottom,b)<1
                areas.append((left,bottom,right,top))
        print(f'{self.key}   {len(reader.pages)} pages   {len(links)} unique URLs   {self.dest.stat().st_size//1024} KiB')

def main():
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--server',default='http://127.0.0.1:8392/')
    cli.add_argument('--cache',type=Path)
    cli.add_argument('--reuse',action='store_true')
    cli.add_argument('keys',nargs='*')
    args=cli.parse_args()
    if args.reuse and not args.cache:
        cli.error('--reuse requires --cache')
    (ROOT/'engineering').mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory() as scratch:
        cache=(args.cache or Path(scratch)).resolve()
        cache.mkdir(exist_ok=True,parents=True)
        register_fonts(cache)
        if not args.reuse:
            subprocess.run(['node',str(ROOT/'tools/reference-views.cjs'),str(cache),args.server.rstrip('/')+'/'],check=True)
        for doc in json.loads((cache/'books.json').read_text(encoding='utf-8')):
            if args.keys and doc['key'] not in args.keys:continue
            Reference(doc,cache).export()

if __name__=='__main__':
    main()
