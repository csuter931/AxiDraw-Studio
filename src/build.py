import re,base64
V='0.6.0'
S=open('base-0.5.5.html').read()
k=S.rindex("<script>\n'use strict';");ot=S[S.index('<script>'):k];s=S[k:]
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:140],s.count(a));s=s.replace(a,b)
def cut(a,b,new):
    global s
    assert s.count(a)==1,(a[:90],s.count(a));i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
r("const RELEASES=[\n","""const RELEASES=[
  ['0.6.0','2026-12-25',['New design: glass panels, light and dark themes, and a background that takes its color from your pens','Make is for the art, and Plot is a checklist that has to be finished before a plot starts','The side panel shows only what fits the thing you clicked','Your pens stand in a tray in plotting order. Drag them to change it','The view fits the page, and zooms with the rulers alongside','Text and photos are added with one click and edited in place']],
""")
# ---- view
cut("function rulers(aw,ah,ink,W,H,bg){","function pen(g,a=1)","""function rulers(aw,ah,ink,W,H){
  const inch=per()!==1,u=inch?25.4:1,S=inch?[[.1,.02,60],[.5,.1,60],[1,.25,34],[2,.5,34],[5,1,34],[10,2,34]]:[[1,.2,50],[5,1,50],[10,2,50],[50,10,34],[100,20,34]],[big,small]=S.find(q=>q[0]*u*V.k>=q[2])||S[S.length-1],n=Math.round(big/small);
  cx.strokeStyle=cx.fillStyle=ink;cx.lineWidth=1;cx.font='500 10.5px IS,system-ui,sans-serif';const pin=[V.x+zero()[0]*V.k<LEFT-1,V.y+zero()[1]*V.k<TOP-1],R=W-VP.r+10,B=H-VP.b+10;
  if(Z){cx.save();cx.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--base');cx.globalAlpha=.82;cx.beginPath();if(pin[1])cx.roundRect(LEFT-6,TOP-28,R-LEFT+6,24,12);if(pin[0])cx.roundRect(LEFT-36,TOP-6,32,B-TOP+6,12);cx.fill();cx.restore()}
  for(const v of[0,1]){const L=v?ah:aw,o=v?V.y:V.x,z0=zero()[v]*V.k,lo=v?TOP:LEFT,hi=v?B:R,base=(v?Math.max(LEFT,V.x+zero()[0]*V.k):Math.max(TOP,V.y+zero()[1]*V.k))-7,st=small*u,z=ruler[v];
    const a=Math.max(0,(lo-o)/V.k,z0/V.k),e=Math.min(L+.01,(hi-o)/V.k);
    for(let i=Math.ceil((a+z)/st-1e-6);i*st-z<=e;i++){const M=i%n===0;if(!M&&st*V.k<5)continue;const p=o+(i*st-z)*V.k,l=M?6:3;cx.globalAlpha=M?.8:.4;
      cx.beginPath();if(v){cx.moveTo(base,p);cx.lineTo(base-l,p)}else{cx.moveTo(p,base);cx.lineTo(p,base-l)}cx.stroke();
      if(M){const t=String(+(i*small).toFixed(2));cx.globalAlpha=1;cx.textAlign=v?'right':'center';cx.textBaseline=v?'middle':'bottom';cx.fillText(t,v?base-9:p,v?p:base-7)}}}
  cx.globalAlpha=1}
/* room left free by the panels */
let VP={l:44,t:82,r:20,b:20},fitBed=false,gl=null,inkT=null;
function freeRoom(W,H){if(W<=860)return{l:42,t:mode==='make'?186:140,r:16,b:art||mode==='plot'?H*.44+26:30};const D=$('dock').hidden?34:124;return mode==='plot'?{l:62,t:88,r:374,b:D}:{l:114,t:88,r:art?334:40,b:D}}
const glide=()=>{if(isFinite(V.k)&&!matchMedia('(prefers-reduced-motion:reduce)').matches)gl={t:performance.now(),V:{...V}}};
/* art draws itself in when it arrives */
function inkin(){const L=leaves(items);if(L.length>1500||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const t0=performance.now(),go=()=>{const t=(performance.now()-t0)/850;if(t>=1||drag||job){inkT=null;soon();return}inkT=1-(1-t)**3;render();requestAnimationFrame(go)};inkT=0;go()}
const spanOf=o=>o.len||(o.len=Math.max(1e-6,...o.lines.map(l=>long(l))));
""")
r("const TOP=30,LEFT=44;","let TOP=30,LEFT=44;")
cut("  fitK=Math.min((r.width-LEFT-12)/aw","  const tn=drag&&drag.turn","""  VP=freeRoom(r.width,r.height);TOP=VP.t;LEFT=VP.l;const fw=Math.max(60,r.width-VP.l-VP.r),fh=Math.max(60,r.height-VP.t-VP.b);fitK=Math.min(fw/aw,fh/ah);
  if(drag&&gl)gl=null;const q=fitBed||!art?[0,0,aw,ah]:pageBox(),T=Z?{k:Z.k,x:VP.l+fw/2-Z.x*Z.k,y:VP.t+fh/2-Z.y*Z.k}:(()=>{const k=Math.min(fw/(q[2]-q[0]),fh/(q[3]-q[1]));return{k,x:VP.l+(fw-(q[2]-q[0])*k)/2-q[0]*k,y:VP.t+(fh-(q[3]-q[1])*k)/2-q[1]*k}})();
  if(gl){const t=(performance.now()-gl.t)/460;if(t>=1){gl=null;V=T}else{const e=1-(1-t)**4,m=(a,b)=>a+(b-a)*e;V={k:m(gl.V.k,T.k),x:m(gl.V.x,T.x),y:m(gl.V.y,T.y)};soon()}}else V=T;
  $('zpct').textContent=Math.round(V.k*2540/96)+'%';
""")
i=s.index("  if(art){const o=mv&&sel==='page'?off:[0,0];");j=s.index("  if(job&&plan)plan.pens.forEach",i)
s=s[:i]+"""  if(art){const o=mv&&sel==='page'?off:[0,0],a=[V.x+(page.x+o[0])*V.k,V.y+(page.y+o[1])*V.k,page.w*V.k,page.h*V.k];cx.save();cx.fillStyle=paperColor();cx.shadowColor=css.getPropertyValue('--drop');cx.shadowBlur=46*d;cx.shadowOffsetY=20*d;cx.fillRect(...a);cx.shadowBlur=5*d;cx.shadowOffsetY=1*d;cx.fillRect(...a);cx.restore();
    /* shade what the pen cannot reach */
    const u=[V.x+edge[0]*V.k,V.y+edge[1]*V.k,(aw-edge[0])*V.k,(ah-edge[1])*V.k];cx.save();cx.beginPath();cx.rect(...a);cx.clip();cx.beginPath();cx.rect(a[0]-1,a[1]-1,a[2]+2,a[3]+2);cx.moveTo(u[0],u[1]);cx.lineTo(u[0],u[1]+u[3]);cx.lineTo(u[0]+u[2],u[1]+u[3]);cx.lineTo(u[0]+u[2],u[1]);cx.closePath();cx.fillStyle='rgba(64,78,120,.10)';cx.fill('evenodd');cx.restore()}
  if(fitBed||!art||Z){cx.setLineDash([5,6]);cx.strokeStyle=css.getPropertyValue('--mute');cx.globalAlpha=.4;cx.lineWidth=1;cx.strokeRect(V.x,V.y,aw*V.k,ah*V.k);cx.setLineDash([]);cx.globalAlpha=1}
"""+s[j:]
r("cx.globalAlpha=1;const G='#0b6b5c',b=selBox();","cx.globalAlpha=1;const G='#2f6bff',b=mode==='make'?selBox():null;")
r("cx.fillStyle=on?G:'#fff';const x=X(b[0]+(b[2]-b[0])*u),y=Y(b[1]+(b[3]-b[1])*v);cx.lineWidth=1;cx.fillRect(x-z,y-z,2*z,2*z);cx.strokeRect(x-z,y-z,2*z,2*z)}}","cx.fillStyle=on?G:'#fff';const x=X(b[0]+(b[2]-b[0])*u),y=Y(b[1]+(b[3]-b[1])*v),y2=z-.5;cx.lineWidth=1.3;cx.beginPath();cx.roundRect(x-y2,y-y2,2*y2,2*y2,2);cx.fill();cx.stroke()}}")
r("rulers(aw,ah,css.getPropertyValue('--mute'),r.width,r.height,css.getPropertyValue('--bg'));","if(!gl&&(art||fitBed))rulers(aw,ah,css.getPropertyValue('--mute'),r.width,r.height);")
r("cx.fillStyle='#0b6b5c';cx.fillRect(x,y,w,24);","cx.fillStyle='#2f6bff';cx.beginPath();cx.roundRect(x,y,w,24,12);cx.fill();")
r("cx.font='600 13px system-ui,sans-serif'","cx.font='600 13px IS,system-ui,sans-serif'")
r("if(Z&&(V.x+pos[0]/STEPS*V.k<LEFT-4||V.y+pos[1]/STEPS*V.k<TOP-4))e.hidden=true;","")
r("const e=$('dot');e.hidden=!homed;","const e=$('dot');e.hidden=!homed||mode!=='plot';")
r("cx.save();if(Z){cx.beginPath();cx.rect(LEFT-3,TOP-3,1e5,1e5);cx.clip()}pen(p.g);","cx.save();pen(p.g);")
r("c.lineWidth=w/Math.hypot(m[0],m[1]);c.stroke(s.p2)}","c.lineWidth=w/Math.hypot(m[0],m[1]);if(inkT!==null)c.setLineDash([spanOf(s)*inkT,1e9]);c.stroke(s.p2);c.setLineDash([])}")
r("c.lineWidth=w;c.stroke(h.p2)}","c.lineWidth=w;if(inkT!==null)c.setLineDash([spanOf(h)*inkT,1e9]);c.stroke(h.p2);c.setLineDash([])}")
r("cv.className=art&&!job||Z?'live':'';","cv.className=art&&!job||Z?'hands':'';")
r("$('where').textContent=b?`${label}: ${show(b[2]-b[0])}","$('where').textContent=b?`${show(b[2]-b[0])}")
# ---- zoom: k is the scale, x and y the bed point in the middle of the free room
i=s.index("const viewNow=()=>");j=s.index("/* keep some of the drawing area",i)
s=s[:i]+"const mid=()=>{const r=cv.getBoundingClientRect();return[(VP.l+r.width-VP.r)/2,(VP.t+r.height-VP.b)/2]},viewNow=()=>{const m=mid();gl=null;return{k:V.k,x:(m[0]-V.x)/V.k,y:(m[1]-V.y)/V.k}};\n"+s[j:]
cut("function zoomAt(k,q){","$('zin').onclick=","""function zoomAt(k,q){const c=mid();q=q||c;if(!Z)Z=viewNow();const m=[(q[0]-V.x)/V.k,(q[1]-V.y)/V.k],n=Math.max(fitK*.3,Math.min(fitK*60,Z.k*k));Z={k:n,x:m[0]+(c[0]-q[0])/n,y:m[1]+(c[1]-q[1])/n};V={k:n,x:c[0]-Z.x*n,y:c[1]-Z.y*n};moved()}
function zoomTo(b){const r=cv.getBoundingClientRect(),k=Math.min((r.width-VP.l-VP.r-50)/Math.max(.5,b[2]-b[0]),(r.height-VP.t-VP.b-50)/Math.max(.5,b[3]-b[1]));glide();Z={k:Math.max(fitK*.3,Math.min(fitK*60,k)),x:(b[0]+b[2])/2,y:(b[1]+b[3])/2};render()}
""")
r("$('zpct').onclick=()=>{Z=null;render()};","$('zpct').onclick=()=>{glide();if(!Z)fitBed=!fitBed;Z=null;render()};")
r("$('zin').onclick=()=>zoomAt(1.5);$('zout').onclick=()=>zoomAt(1/1.5);","$('zin').onclick=()=>{glide();const g=gl;zoomAt(1.4);gl=g};$('zout').onclick=()=>{glide();const g=gl;zoomAt(1/1.4);gl=g};")
r("e.preventDefault();Z=null;render()}}},true);","e.preventDefault();glide();Z=null;render()}}},true);")
r("return{c:o,x:q[0]","return{c:o,x:q[0]")
# ---- Plot is for looking, Make is for changing
r("  if(e.button||!art||job)return;const at=xy(e)","  if(e.button||!art||job||mode==='plot')return;const at=xy(e)")
r("else if(art&&!job&&!e.buttons)cv.style.cursor=","else if(mode==='plot')cv.style.cursor='';else if(art&&!job&&!e.buttons)cv.style.cursor=")
r("if(!art||job||drag||document.querySelector('dialog[open]')||","if(!art||job||drag||mode==='plot'||document.querySelector('dialog[open]')||")
# ---- texts and small wiring
r("function newDoc(name,w,h){","function newDoc(name,w,h){glide();")
s=s.replace("$('link').textContent","$('linkt').textContent")
r("$('homewarn').hidden=!b||homed||!!job;$('unlock2').disabled=$('home2').disabled=!on;","")
r("+=': home not set';","='Home not set';");r("$('linkt').textContent=b?(machine==='default'?'Connected':'Connected to '+machine):'Not connected';","$('linkt').textContent=b?(machine==='default'?'Connected':machine+' connected'):'Not connected';")
r("$('unlock2').onclick=()=>$('unlock').click();$('home2').onclick=()=>$('home').click();","$('unlock2').onclick=()=>$('unlock').onclick();$('home2').onclick=()=>$('home').onclick();")
r("$('start').hidden=!!job;","")
r("  if(!job)say(!art?'Open some artwork to begin.':!items.length?'Add text or a photo on the Create tab.'","  if(!job&&!armed)say(!art?'Open some artwork to begin.':!items.length?'Add text or a photo to begin.'")
i=s.index("then press Start plot or the button on the AxiDraw.`);nextUp();");s=s.replace("then press Start plot or the button on the AxiDraw.`);nextUp();","then press Start plot or the button on the AxiDraw.`,'',true);nextUp();",1)
r("'Then connect the AxiDraw.'}`)}","'Then connect the AxiDraw.'}`,'',true)}")
r("$('toqueue').hidden=$('copybox').hidden=J;","$('toqueue').hidden=$('copybox').hidden=J;")
cut("$('time').textContent=`${ed.n>1?`Copy","About ${clock(plan.total-job.done)} left`","$('ltime').textContent=`")
s=s.replace("$('fname').value=src.name;cur=s","$('fname').value=bare(src.name);cur=s").replace("$('fname').value=s.name;","$('fname').value=bare(s.name);").replace("$('fname').value=name;","$('fname').value=bare(name);").replace("$('fname').value=src.name;openPanels","$('fname').value=bare(src.name);openPanels")
r("Use Hatch all filled shapes under Pens and fills.","Press Hatch all filled shapes to fill them.");r("'Change the pattern, darkness and angle under Pens and fills.'","''");r("'Made in this app. Use Save as SVG to keep a copy.'","''")
r("$('addphoto').textContent=h?'Add another photo':'Add a photo';","");r("$('addtext').className=t?'':'main';","")
r("if(!penUp)await penTo(true);say('Plotting.');buttons();return go==='go';","if(!penUp)await penTo(true);buttons();return go==='go';")
r("say(!b?'Not connected. Press Connect at the top right, then set home.':'Home is not set. Push the carriage to its limits, then press Set home here.','bad')","say(!b?'The AxiDraw is not connected yet.':'Machine home is not set. Push the arm to the back left until it stops, then press Set home here.','bad')")
r("On the Pens tab, press Test swatch","On the Pens tab, press Test swatch")
# leaving and arriving
r("sel=new Set(items.map(n=>n.id));commit();drawPens();update();if(first)tab('layout');\n}","sel=new Set(items.map(n=>n.id));commit();drawPens();update();if(first)tab('layout');if(!again){glide();inkin()}\n}")
r("relabel(ed.from);commit();drawPens();update();return true}","relabel(ed.from);commit();drawPens();update();glide();inkin();return true}")
r("sel=new Set([n.id]);commit();drawPens();update()}\nfunction swap","sel=new Set([n.id]);commit();drawPens();update();inkin()}\nfunction swap")
r("if(!await loadDoc(q.doc,{qid:q.id,ed:q.ed,piece:q.piece}))return;tab('layout');await arm()","if(!await loadDoc(q.doc,{qid:q.id,ed:q.ed,piece:q.piece}))return;await arm();setMode('plot')")
r("update();shut();tab('layout');if(q)await toQueue();","update();shut();setMode('plot');if(q)await toQueue();")
r("src.piece=p.id;navigator","src.piece=p.id;savedAs={items,page,pens,t:'Version '+p.versions.length};savedNote();navigator")
r("await rec;await afterPlot(J,good);","const E=await rec;await afterPlot(J,good);finish(E,good);")
r("linkErr=null;let lock=null,good=false,state='canceled',msg=['',''];","linkErr=null;let lock=null,good=false,state='canceled',msg=['',''];setMode('plot');")
r("tab('create');busy(()=>put(made({type:'photo'","tab('create');busy(()=>put(made({type:'photo'")
r("$('blank').onclick=()=>{newDoc('Untitled');commit();drawPens();update();tab('create');$('txt').focus()};\n","")
r("$('open').onclick=$('open2').onclick=browse;","$('open').onclick=$('open2').onclick=browse;")
r("addEventListener('resize',render);","addEventListener('resize',()=>{gl=null;render()});")
r("loadSet();stockList();syncMade();ready();render();\nif(",open('shell.js').read()+"\nloadSet();stockList();syncMade();ready();render();document.fonts.ready.then(render);\nif(")
# ---- moving between addresses: a backup carries the machine settings too
r("JSON.stringify({supplies:lib,photos:P,jobs:W})","JSON.stringify({supplies:lib,photos:P,jobs:W,settings:Object.fromEntries(Object.keys(localStorage).filter(k=>k.startsWith('axistudio:')&&k!=='axistudio:supplies').map(k=>[k,localStorage.getItem(k)]))})")
r("if(j.jobs)await jobsIn(j.jobs);","if(j.jobs)await jobsIn(j.jobs);for(const[k,v]of Object.entries(j.settings||{}))if(k.startsWith('axistudio:')&&typeof v==='string')localStorage.setItem(k,v);if(!art){saveLibSoon=true}")
r("lib=migrate({v:s.v,pens:s.pens","let saveLibSoon=false;lib=migrate({v:s.v,pens:s.pens")
r("libChanged();supplies()}catch{$('supbody')","libChanged();if(saveLibSoon)return location.reload();supplies()}catch{if(!$('supdlg').open)return say('That file is not a backup from this app.','bad');$('supbody')")
exec(open('v100.py').read())
exec(open('v110.py').read())
exec(open('v120.py').read())
exec(open('v130.py').read())
exec(open('v140.py').read())
css="@font-face{font-family:IS;src:url(data:font/woff2;base64,"+base64.b64encode(open('font.woff2','rb').read()).decode()+") format('woff2');font-weight:400 700}\n"+open('base.css').read()+open('app.css').read()
files=''.join(re.findall(r'<input type="file"[^>]*>',S[:k]));dl=re.findall(r'<dialog.*?</dialog>',S[:k],re.S)
out=f'''<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>AxiDraw studio</title>
<script>try{{const t=localStorage.getItem('axistudio:theme');document.documentElement.dataset.theme=t&&t!=='auto'?t:matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'}}catch{{}}</script>
<style>{css}</style></head>
<body data-mode="make">
{open('shell.html').read()}{chr(10).join(dl)}{open('gang.html').read()}{open('pics.html').read()}
{files}
{ot}<script id="engine">
{open('delaunator.js').read()}
{open('engine.js').read()}</script>
{s}'''
out=out.replace('class="wide"','').replace('</style></head>','''</style>
<script>if(/^http/.test(location.protocol)){document.head.insertAdjacentHTML('beforeend','<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icon-192.png"><link rel="apple-touch-icon" href="icon-192.png">');if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{})}</script></head>''')
open('../index.html','w').write(out)
print(len(out)//1024,'KB')
ids=re.findall(r'\bid="(\w+)"',out[:out.index("<script>\n'use strict';")]);assert len(ids)==len(set(ids)),[i for i in ids if ids.count(i)>1]
print('missing',{i for i in re.findall(r"\$\('(\w+)'\)",s)}-set(ids))
