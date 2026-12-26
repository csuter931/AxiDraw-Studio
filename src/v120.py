# 1.2.0: pictures drawn in 19 looks, picked by eye, and a starter for making art with Claude
# ---- crop, and paper left bare in the lights
r("  const im=photos.get(p.img),paper=paperColor(),key=[p.img,p.colors,p.bright,p.contrast,p.soft,p.invert,p.color,paper].join();","  const im=picOf(p),paper=paperColor(),key=[p.img,p.colors,p.bright,p.contrast,p.soft,p.invert,p.color,p.bare||0,p.clear||0,paper].join();")
r("if(p.soft>0)for(const l of L)l.t=blur(l.t,W,H,p.soft*W/900);","if(p.soft>0)for(const l of L)l.t=blur(l.t,W,H,p.soft*W/900);if(p.bare>0){const c=p.bare/100;for(const l of L)l.t=l.t.map(v=>v<c?0:Math.min(1,(v-c)/(1-c)*.92+.08))}if(p.clear>0){const M=backMask(im,p.clear);for(const l of L)l.t=l.t.map((v,i)=>v*M[i])}")
r("function photoShapes(p){const im=photos.get(p.img),L=tones(p)","""/* the part of the picture that is used */
const cropped=new Map();function picOf(p){const im=photos.get(p.img),c=p.crop;if(!im||!c)return im;const k=p.img+c.join();if(cropped.has(k))return cropped.get(k);const x=Math.round(c[0]*im.w),y=Math.round(c[1]*im.h),w=Math.max(8,Math.min(im.w-x,Math.round(c[2]*im.w))),h=Math.max(8,Math.min(im.h-y,Math.round(c[3]*im.h))),data=new Uint8ClampedArray(w*h*4);for(let j=0;j<h;j++)data.set(im.data.subarray(((y+j)*im.w+x)*4,((y+j)*im.w+x+w)*4),j*w*4);if(cropped.size>4)cropped.clear();const o={w,h,data};cropped.set(k,o);return o}
function photoShapes(p){const im=picOf(p),L=tones(p)""")
r("const lines=st.make(T,W,H,p,k,sums[k]/(all||1)).filter(q=>q.length>1);","const lines=st.make(T,W,H,p,k,sums[k]/(all||1)).filter(q=>q.length>1);if(p.edge&&p.style!=='outline')lines.push(...edgeLines(T,W,H,6,3));")
# ---- the looks
r("function photoShapes(p){",open('delaunator.js').read().replace('!function(t,i)','!function(t,i)',1)+"\n"+open('looks.js').read()+"\nfunction photoShapes(p){")
r("function tour(P,ms){if(P.length<3)return P;","function tour0(P,ms){if(P.length<3)return P;")
r("v=v<.03?0:v**1.4;","v=v<.03?0:v**1.9;")

V='1.2.0'
r("const RELEASES=[\n","""const RELEASES=[
  ['1.2.0','2026-12-26',['Pictures: 19 looks, shown on your own picture so you can pick by eye, with a rough plot time for each','Crop a picture, clear its background, or leave the light areas blank','Any look can have ink outlines on top','Idea: build a prompt, edit it, and take it to Claude or an image generator. Then drop the file on the page or paste it','Paste SVG code or an image straight onto the page','The one-line look finds a much cleaner path']],
""")
# ---- adding a picture opens the picker first
r("tab('create');busy(()=>put(made({type:'photo',p},photoShapes(photoP(p)),IDM,null)))}","openLooks(p,null,blank)}")
r("if(!art)newDoc(f.name);const im=photos.get(id)","const blank=!art;if(!art)newDoc(f.name);const im=photos.get(id)")
r("function photoP(p){const o={...p};for(const q of STYLES[p.style].p)o[q[0]]=p[p.style+'.'+q[0]]??q[5];return o}","function photoP(p){const o={...p};for(const q of STYLES[p.style].p)o[q[0]]=p[p.style+'.'+q[0]]??startAt(q,p);return o}")
r("bright:0,contrast:10,soft:2,invert:dark,pen,","bright:0,contrast:10,soft:2,bare:0,clear:0,crop:null,edge:false,invert:dark,pen,")
a=s.index("let slFor='';\nfunction photoSliders(p){");b=s.index("/* ================= fills =================",a);s=s[:a]+"let slFor='';\n\n"+s[b:]
r("(picked()[0].gen.type==='text'?'Text':'Photo')","(picked()[0].gen.type==='text'?'Text':'Picture')")
r("'Photo to lines: '+h.name:'Photo to lines';$('addphoto').textContent=h?'Add another photo':'Add a photo';","h.name:'';")if "$('photohead').textContent=h?'Photo to lines: '+h.name:'Photo to lines';$('addphoto').textContent=h?'Add another photo':'Add a photo';" in s else None
r("/* ================= the shell: Make and Plot",open('pics.js').read()+"\n/* ================= the shell: Make and Plot")
r("Add text or a photo from the left.","Add text, a picture or an idea from the left.")
