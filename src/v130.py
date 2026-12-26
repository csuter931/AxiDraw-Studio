# 1.3.0: a new picture engine. Full resolution, ink matched to the pen tip, drawn in the background
V='1.3.0'
r("const RELEASES=[\n","""const RELEASES=[
  ['1.3.0','2026-12-26',['Pictures are drawn by a new engine: up to 2,400 pixels instead of 900, with the ink on the paper matched to the tone of the picture','Spacing, loops and shading come from the width of your pen tip','A large preview shows the real drawing at the real line thickness. Zoom in to check it','Set the pen, its tip width and the quality in the picture window. Fine and Best take their time','More control: local contrast, midtones, amount of ink, and more settings for every look','Changing the pen or the size of a picture redraws it for the new tip']],
""")
a=s.index("function tones(p){");b=s.index("function blur(t,W,H,r){");s=s[:a]+s[b:]
a=s.index("/* weighted points spread by darkness */");b=s.index("async function readPhoto(file)",a);s=s[:a]+s[b:]
a=s.index("async function readPhoto(file)");b=s.index("/* ---------- sizes on screen",a);s=s[:a]+"""async function readPhoto(file){let bmp;try{bmp=await createImageBitmap(file)}catch{throw new Error('That picture could not be opened. Save it as JPG or PNG first.')}
  const k=Math.min(1,2400/Math.max(bmp.width,bmp.height)),w=Math.max(2,Math.round(bmp.width*k)),h=Math.max(2,Math.round(bmp.height*k)),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(bmp,0,0,w,h);const id=uid('i');photos.set(id,{w,h,data:x.getImageData(0,0,w,h).data});return id}

"""+s[b:]
a=s.index("const TONE=[");b=s.index("\n",a);s=s[:a]+s[b:]
i=s.index("'use strict';")+len("'use strict';");s=s[:i]+"\nconst{STYLES,LOOKS,TONE}=PIX;"+s[i:]
# recipes, resizing and changes all go through the background worker
r("p.W*=k;p.H*=k;return made({type:'photo',p},photoShapes(photoP(p)),gm,null,n.id)});return ch}","p.W*=k;p.H*=k;pend={id:n.id,p};setTimeout(()=>redraw('photo'),0);return made({type:'photo',p},n.kids.map(q=>({...q.shape,lines:q.shape.lines.map(l=>l.map(v=>[v[0]*k,v[1]*k])),box:q.shape.box.map(v=>v*k)})),gm,null,n.id)});return ch}")
a=s.index("function photoP(p){");b=s.index("\n",a);s=s[:a]+"const nibOf=p=>p.colors>1?.3:p.nib&&!p.pen?p.nib:widthOf(penById(p.pen));\nfunction photoP(p){const o={...p},x=PIX.about(p,nibOf(p));for(const q of STYLES[p.style].p)o[q[0]]=p[p.style+'.'+q[0]]??PIX.startAt(q,x);return o}"+s[b:]
a=s.index("function setPhoto(ch,tag){");b=s.index("\n",a);s=s[:a]+"function setPhoto(ch,tag){const n=onlyMade('photo');if(!n||job)return;const p={...n.gen.p,...ch};if(ch.pen!==undefined)p.color=penById(ch.pen)?.color||'#000000';pend={id:n.id,p};clearTimeout(phT);phT=setTimeout(()=>redraw(tag||'photo'),220)}"+s[b:]
r("$('ppen').onchange=()=>setPhoto({...curPhoto(),pen:$('ppen').value});","$('ppen').onchange=()=>setPhoto({...curPhoto(),pen:$('ppen').value});")
# pictures are saved as JPG unless they have clear parts
r("im.url=c.toDataURL('image/png')}","let clear=false;for(let i=3;i<im.data.length;i+=4)if(im.data[i]<250){clear=true;break}im.url=clear?c.toDataURL('image/png'):c.toDataURL('image/jpeg',.93)}")
r("/^data:image\\/png;base64,/.test(u)","/^data:image\\/(png|jpeg);base64,/.test(u)")
r("clar:0,","clar:25,")if "clar:0," in s else r("bright:0,contrast:10,soft:2,","bright:0,contrast:10,mid:0,clar:25,soft:0,ink:75,q:1,")
# lines on the page are as thick as the tip
r("w=Math.max(.8/V.k,widthOf(penOf(g)))","w=Math.max(.45/V.k,widthOf(penOf(g)))")
r("cx.lineWidth=Math.max(.8,widthOf(penOf(g))*V.k)","cx.lineWidth=Math.max(.45,widthOf(penOf(g))*V.k)")

# pictures start with a black near 0.3 mm, not the finest one in the drawer
r("pen=closest(dark?'#d8d8d8':'#101010');","pen=inkPen(dark);")
r("async function addPhoto(f){","""const inkPen=dark=>{const L=lib.pens.filter(p=>p.have&&p.kind!=='Brush'&&(dark?lab(p.color)[0]>65&&Math.hypot(lab(p.color)[1],lab(p.color)[2])<12:lab(p.color)[0]<34&&Math.hypot(lab(p.color)[1],lab(p.color)[2])<7&&p.kind!=='Paint marker'));L.sort((a,b)=>Math.abs(widthOf(a)-.32)-Math.abs(widthOf(b)-.32));return L.length?L[0].id:closest(dark?'#d8d8d8':'#101010')};
async function addPhoto(f){""")
