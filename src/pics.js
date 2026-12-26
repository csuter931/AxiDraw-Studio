/* ================= pictures: crop, prepare, and pick a look by eye ================= */
/* clear a plain background: everything reachable from the frame that looks like the frame */
const picLab=im=>{if(im.lab)return im.lab;const N=im.w*im.h,L=new Float32Array(N*3);for(let i=0;i<N;i++){const c=labOf(im.data[4*i],im.data[4*i+1],im.data[4*i+2]);L[3*i]=c[0];L[3*i+1]=c[1];L[3*i+2]=c[2]}return im.lab=L};
function backMask(im,tol){if(im.mt===tol)return im.mask;const W=im.w,H=im.h,N=W*H,L=picLab(im);if(!im.far){const S=[];for(let i=0;i<W;i+=2)S.push(i,(H-1)*W+i);for(let j=0;j<H;j+=2)S.push(j*W,j*W+W-1);const C=[0,1,2,3].map(i=>{const q=S[Math.floor((i+.5)/4*S.length)];return[L[3*q],L[3*q+1],L[3*q+2]]}),dd=(q,c)=>(L[3*q]-c[0])**2+(L[3*q+1]-c[1])**2+(L[3*q+2]-c[2])**2;for(let it=0;it<8;it++){const A=C.map(()=>[0,0,0,0]);for(const q of S){let b=0,bd=1e9;C.forEach((c,i)=>{const d=dd(q,c);if(d<bd){bd=d;b=i}});const a=A[b];a[0]+=L[3*q];a[1]+=L[3*q+1];a[2]+=L[3*q+2];a[3]++}A.forEach((a,i)=>{if(a[3])C[i]=[a[0]/a[3],a[1]/a[3],a[2]/a[3]]})}
    im.far=new Float32Array(N);for(let q=0;q<N;q++){let m=1e9;for(const c of C)m=Math.min(m,dd(q,c));im.far[q]=Math.sqrt(m)}}
  const F=im.far,M=new Float32Array(N).fill(1),lim=4+tol*.42,step=3+tol*.13,st=[],hit=q=>{if(M[q]&&F[q]<lim){M[q]=0;st.push(q)}};for(let i=0;i<W;i++){hit(i);hit((H-1)*W+i)}for(let j=0;j<H;j++){hit(j*W);hit(j*W+W-1)}
  const near=(a,b)=>Math.abs(L[3*a]-L[3*b])+Math.abs(L[3*a+1]-L[3*b+1])+Math.abs(L[3*a+2]-L[3*b+2])<step*2;while(st.length){const q=st.pop(),x=q%W;if(x&&near(q,q-1))hit(q-1);if(x<W-1&&near(q,q+1))hit(q+1);if(q>=W&&near(q,q-W))hit(q-W);if(q<N-W&&near(q,q+W))hit(q+W)}
  im.mt=tol;return im.mask=blur(M,W,H,1)}
TONE.push(['bare','Leave light areas blank',0,60,2],['clear','Clear the background',0,100,2]);
const lookInfo=k=>LOOKS.flatMap(g=>g[1]).find(q=>q[0]===k);
/* a small, true drawing of one look, with a guess at the full plot time */
function lookThumb(k,p){const W0=p.W,H0=p.H,s=Math.min(1,124/Math.max(W0,H0)),W=W0*s,H=H0*s,real=photoP({...p,style:k}),q={...real,W,H},full=q.n;for(const o of STYLES[k].p)if(o[6])q[o[0]]=real[o[0]]/roomy(o,p);q.quick=90;if(full)q.n=Math.max(120,Math.round(full*Math.min(1,s*1.05)**1.1));const wide=q.sp?real.sp/q.sp:k==='bubbles'?real.small/q.small:1;if(q.high)q.high=Math.min(q.high,H/4);const S=photoShapes(q),v=speedOf(penById(p.pen));
  let up=0,ink=0;for(const x of S)for(const l of x.lines){up+=penMs(false)+penMs(true)+18;ink+=dur(motion(l,v,ACC_D))}const a0=1/s/s,a=a0/wide/wide,n=full?full/q.n:1,few=k==='outline'||k==='contour';
  return{W,H,S,ms:k==='stipple'||k==='strokes'?(up+ink)*n:k==='patch'?up*Math.sqrt(n*a)+ink*a:full?up*(k==='mesh'?Math.sqrt(n):n)+ink*Math.sqrt(n*a):few?up*Math.sqrt(a)*.8+ink*Math.sqrt(a):up*(k==='squiggle'||k==='spiral'||k==='ridge'?Math.sqrt(a):k==='cross'||k==='engrave'||k==='sketch'?a**.72:a)+(k==='cross'?ink*.9:ink)*(k==='halftone'||k==='bubbles'||k==='words'?a0/wide:a)}}
const roughly=ms=>{const m=ms/6e4;return m<1.5?'about 1 min':m<10?`about ${Math.round(m)} min`:m<57?`about ${Math.round(m/5)*5} min`:`about ${Math.floor(Math.round(m/15)/4)} hr${Math.round(m/15)%4?` ${Math.round(m/15)%4*15} min`:''}`};
function drawLook(c,t){const d=devicePixelRatio||1,w=c.clientWidth||160,h=c.clientHeight||110;c.width=w*d;c.height=h*d;const x=c.getContext('2d'),s=Math.min(c.width/t.W,c.height/t.H)*.93;x.fillStyle=paperColor();x.fillRect(0,0,c.width,c.height);x.translate((c.width-t.W*s)/2,(c.height-t.H*s)/2);x.scale(s,s);x.lineCap=x.lineJoin='round';x.lineWidth=Math.max(.26,.62*d/s);const nib=x.lineWidth;
  for(const q of t.S){const P=penById(q.penId);x.strokeStyle=(P&&P.color)||(q.penId?q.color:q.color==='#000000'&&darkPaper()?'#e8e8e8':q.color);x.lineWidth=Math.max(nib,widthOf(P));x.beginPath();for(const l of q.lines){x.moveTo(...l[0]);for(let i=1;i<l.length;i++)x.lineTo(l[i][0],l[i][1])}x.stroke()}}
/* big pictures get bigger marks to start with, so they do not take all day */
const roomy=(q,p)=>q[6]?Math.max(1,Math.sqrt(p.W*p.H/30000)*q[6]):1,startAt=(q,p)=>q[6]||q[7]?Math.min(q[3],+(Math.round(q[5]*roomy(q,p)*wideNib(q,p)/q[4])*q[4]).toFixed(3)):q[5];
/* wide pens start with wider spacing, so the lines stay separate */
const wideNib=(q,p)=>q[7]?Math.max(1,widthOf(p.colors>1?null:penById(p.pen))/.35)**q[7]:1;
for(const[k,L]of Object.entries({cross:[0],engrave:[0],flow:[0],squiggle:[0,1],spiral:[0,1],ridge:[0],halftone:[0,1],patch:[1],words:[0],bubbles:[0],scribble:[2]}))for(const i of L){const q=STYLES[k].p[i];q[6]=q[6]||0;q[7]=1}for(const k of['strokes','scribble','stipple','mesh','cells','single'])STYLES[k].p[0][7]=-1.2;
/* a plain background that would soak up ink starts out cleared */
function plainBack(id,invert){const im=photos.get(id),L=picLab(im),S=[];for(let i=0;i<im.w;i+=3)S.push(i,(im.h-1)*im.w+i);for(let j=0;j<im.h;j+=3)S.push(j*im.w,(j+1)*im.w-1);const m=[0,1,2].map(c=>S.reduce((a,q)=>a+L[3*q+c],0)/S.length),off=S.filter(q=>Math.abs(L[3*q]-m[0])+Math.abs(L[3*q+1]-m[1])+Math.abs(L[3*q+2]-m[2])>9).length/S.length,ink=invert?m[0]/100:1-m[0]/100;return off<.12&&ink>.3}
let PD=null,pdRun=0,pdT=0;
/* size on the page. A new picture fills the page. One already placed keeps its scale */
function pdFit(){const p=PD.p,im=photos.get(p.img),c=p.crop||[0,0,1,1],w=c[2]*im.w,h=c[3]*im.h;let k=PD.k;if(!k){const u=usable(pageBox()),m=6.35;k=Math.min((u[2]-u[0]-2*m)/w,(u[3]-u[1]-2*m)/h)}p.W=w*k;p.H=h*k}
function openLooks(p,id,blank){if(job)return;const im=photos.get(p.img);if(!im)return;const c=p.crop||[0,0,1,1];if(!id&&plainBack(p.img,p.invert))p={...p,clear:24};PD={blank,p:{...p},id,was:p,k:id?p.W/(c[2]*im.w):0};pdFit();pdBuild();$('picdlg').showModal();pdView();pdDraw()}
function pdBuild(){const p=PD.p;$('plooks').replaceChildren(...LOOKS.flatMap(([t,L])=>[el('h3',{},t),el('div',{class:'lg'},...L.map(([k,n,d])=>{const b=el('button',{class:'look',title:d,on:()=>pdPick(k)},el('canvas',{'aria-hidden':'true'}),el('b',{},n),el('small',{},d),el('i',{}));b.dataset.k=k;b.ondblclick=()=>pdGo();return b}))]));
  $('pprep').replaceChildren(...TONE.map(q=>slider(q,p[q[0]]||0,v=>{PD.p[q[0]]=v;pdLater()})));$('pflip').checked=!!p.invert;$('pflip').parentElement.hidden=p.colors>1;pdPick(p.style,true);ranges()}
function pdPick(k,quiet){PD.p.style=k;for(const b of $('plooks').querySelectorAll('.look'))b.setAttribute('aria-pressed',b.dataset.k===k);$('pgo').textContent=(PD.id?'Use ':'Draw it as ')+lookInfo(k)[1].toLowerCase();if(!quiet)pdNote()}
function pdNote(){const p=PD.p,u=per()===1?'mm':'in';$('pnote').textContent=`${show(p.W)} × ${show(p.H)} ${u} on the page. Times are rough guesses.`}
const pdLater=()=>{pdView();clearTimeout(pdT);pdT=setTimeout(pdDraw,160)};
async function pdDraw(){const run=++pdRun,p={...PD.p};pdNote();const B=[...$('plooks').querySelectorAll('.look')];B.sort((a,b)=>(b.dataset.k===p.style)-(a.dataset.k===p.style));for(const b of B){await new Promise(y=>setTimeout(y,4));if(run!==pdRun||!$('picdlg').open)return;try{const t=lookThumb(b.dataset.k,p);drawLook(b.firstChild,t);b.lastChild.textContent=t.S.length?roughly(t.ms):'Nothing to draw';b.classList.add('on')}catch(e){console.error(e)}}}
/* the picture as the plotter will see it, with the crop on top */
function pdBox(){const im=photos.get(PD.p.img),r=$('pcv').getBoundingClientRect(),k=Math.min((r.width-18)/im.w,(r.height-18)/im.h);return{im,r,k,x:(r.width-im.w*k)/2,y:(r.height-im.h*k)/2}}
function pdView(){if(!PD)return;const{im,r,k,x,y}=pdBox(),d=devicePixelRatio||1,c=$('pcv'),p=PD.p;c.width=r.width*d;c.height=r.height*d;const g=c.getContext('2d');const o=document.createElement('canvas');o.width=im.w;o.height=im.h;const I=new ImageData(im.w,im.h);if(p.colors>1)I.data.set(im.data);else{const t=tones({...p,crop:null})[0].t,pc=lab(paperColor())[0]<40,D=I.data;for(let i=0;i<t.length;i++){const v=(pc?t[i]:1-t[i])*235+(pc?18:16);D[4*i]=D[4*i+1]=D[4*i+2]=v;D[4*i+3]=255}}o.getContext('2d').putImageData(I,0,0);
  g.scale(d,d);g.imageSmoothingQuality='high';g.drawImage(o,x,y,im.w*k,im.h*k);const q=p.crop||[0,0,1,1],X=x+q[0]*im.w*k,Y=y+q[1]*im.h*k,w=q[2]*im.w*k,h=q[3]*im.h*k;g.fillStyle='rgba(120,128,146,.62)';g.beginPath();g.rect(x,y,im.w*k,im.h*k);g.rect(X,Y,w,h);g.fill('evenodd');g.strokeStyle='#fff';g.lineWidth=1.5;g.strokeRect(X,Y,w,h);for(const[a,b]of[[X,Y],[X+w,Y],[X+w,Y+h],[X,Y+h]]){g.beginPath();g.arc(a,b,6,0,7);g.fillStyle='#fff';g.shadowColor='rgba(0,0,0,.4)';g.shadowBlur=5;g.fill();g.shadowBlur=0;g.strokeStyle='#2f6bff';g.lineWidth=2;g.stroke()}
  $('pwhole').hidden=!p.crop}
let cropAt=null;const cropHit=e=>{const{im,r,k,x,y}=pdBox(),q=PD.p.crop||[0,0,1,1],u=(e.clientX-r.left-x)/im.w/k,v=(e.clientY-r.top-y)/im.h/k,rx=14/im.w/k,ry=14/im.h/k,L=Math.abs(u-q[0])<rx,R=Math.abs(u-q[0]-q[2])<rx,T=Math.abs(v-q[1])<ry,B=Math.abs(v-q[1]-q[3])<ry,inX=u>q[0]-rx&&u<q[0]+q[2]+rx,inY=v>q[1]-ry&&v<q[1]+q[3]+ry;return{u,v,q:[...q],h:inX&&inY?[L?-1:R?1:0,T?-1:B?1:0]:null,mid:u>q[0]&&u<q[0]+q[2]&&v>q[1]&&v<q[1]+q[3]}};
$('pcv').onpointerdown=e=>{const c=cropHit(e);if(!c.h&&!c.mid)return;cropAt=c;$('pcv').setPointerCapture(e.pointerId)};
$('pcv').onpointermove=e=>{const n=cropHit(e);if(!cropAt){const h=n.h;$('pcv').style.cursor=h&&h[0]&&h[1]?h[0]===h[1]?'nwse-resize':'nesw-resize':h&&h[0]?'ew-resize':h&&h[1]?'ns-resize':n.mid&&PD.p.crop?'move':'';return}
  const{q,h}=cropAt,du=n.u-cropAt.u,dv=n.v-cropAt.v,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),o=[...q];if(h&&(h[0]||h[1])){if(h[0]<0){const x=cl(q[0]+du,0,q[0]+q[2]-.05);o[2]=q[0]+q[2]-x;o[0]=x}else if(h[0]>0)o[2]=cl(q[2]+du,.05,1-q[0]);if(h[1]<0){const y=cl(q[1]+dv,0,q[1]+q[3]-.05);o[3]=q[1]+q[3]-y;o[1]=y}else if(h[1]>0)o[3]=cl(q[3]+dv,.05,1-q[1])}else{o[0]=cl(q[0]+du,0,1-q[2]);o[1]=cl(q[1]+dv,0,1-q[3])}
  PD.p.crop=o[2]>.999&&o[3]>.999?null:o.map(v=>+v.toFixed(4));pdFit();pdLater()};
$('pcv').onpointerup=$('pcv').onpointercancel=()=>cropAt=null;$('pwhole').onclick=()=>{PD.p.crop=null;pdFit();pdLater()};$('pflip').onchange=()=>{PD.p.invert=$('pflip').checked;pdLater()};
addEventListener('resize',()=>{if($('picdlg').open){pdView();pdLater()}});
$('pcancel').onclick=()=>$('picdlg').close();$('picdlg').addEventListener('close',()=>{pdRun++;cropAt=null;if(PD&&PD.blank&&!PD.go){art=null;src=null;items=[];pens=[];plan=null;sel=new Set();$('fname').value='';$('empty').hidden=false;drawPens();fields();ready();render()}});
function pdGo(){if(!PD||!$('picdlg').open)return;PD.go=true;const{p,id,was,k}=PD;for(const q of STYLES[p.style].p)if((q[6]||q[7])&&p[p.style+'.'+q[0]]===undefined)p[p.style+'.'+q[0]]=startAt(q,p);$('picdlg').close();const q=id&&items.find(n=>n.id===id);if(!q)return busy(()=>put(made({type:'photo',p},photoShapes(photoP(p)),IDM,null)));
  const im=photos.get(p.img),a=was.crop||[0,0],b=p.crop||[0,0];pend=null;busy(()=>swap(made({type:'photo',p},photoShapes(photoP(p)),mul(q.gm,[1,0,0,1,(b[0]-a[0])*im.w*k,(b[1]-a[1])*im.h*k]),null,id),'look'))}
$('pgo').onclick=pdGo;$('lookbtn').onclick=()=>{const n=onlyMade('photo');if(n)openLooks(curPhoto(),n.id)};
/* ---- sliders ---- */
function slider(q,v,on){const b=el('b',{},v),e=el('input',{type:'range',min:q[2],max:q[3],step:q[4]});e.value=v;e.dataset.k=q[0];e.oninput=()=>{b.textContent=e.value;on(+e.value)};return el('label',{class:'f'},el('span',{class:'lr'},q[1],b),e)}
let lookKey='';
function photoSliders(p){const st=STYLES[p.style],own=q=>slider(q,p[p.style+'.'+q[0]]??startAt(q,p),v=>setPhoto({...curPhoto(),[p.style+'.'+q[0]]:v})),tone=q=>slider(q,p[q[0]]||0,v=>setPhoto({...curPhoto(),[q[0]]:v}));
  if(slFor===p.style){for(const e of $('photoset').querySelectorAll('input[type=range]'))if(document.activeElement!==e){const k=e.dataset.k,o=st.p.find(q=>q[0]===k);e.value=o?p[p.style+'.'+k]??startAt(o,p):p[k]||0;e.previousElementSibling.lastElementChild.textContent=e.value}}
  else{slFor=p.style;$('psl').replaceChildren(...st.p.slice(0,2).map(own),tone(TONE[0]));$('pslm').replaceChildren(...st.p.slice(2).map(own),...TONE.slice(1).map(tone))}
  $('pedge').checked=!!p.edge;$('pedge').parentElement.hidden=p.style==='outline';$('psaybox').hidden=!st.text;if(st.text&&document.activeElement!==$('psay'))$('psay').value=p.words??'ink on paper';$('lookname').textContent=st.name;ranges();
  const key=[p.img,p.style,p.crop,p.colors,p.color,p.pen,p.invert,p.edge,stock].join();if(key!==lookKey){lookKey=key;setTimeout(()=>{try{drawLook($('lookpic'),lookThumb(p.style,p))}catch{}},20)}}
$('pedge').onchange=()=>setPhoto({...curPhoto(),edge:$('pedge').checked});let sayT=0;$('psay').oninput=()=>{clearTimeout(sayT);sayT=setTimeout(()=>setPhoto({...curPhoto(),words:$('psay').value}),300)};
/* ================= start with an idea: a prompt to edit, no key needed ================= */
const FEEL={Botanical:'botanical illustration, with fine stems and veins',Geometric:'geometric, built from repeated shapes with exact symmetry',Topographic:'like a topographic map, with nested contour lines',Engraved:'like a banknote engraving, with curved hatching for shade','One line':'minimal, drawn with as few continuous lines as possible',Folk:'folk art pattern, bold and balanced',Architectural:'architectural drawing, with clean perspective and light construction lines',Blueprint:'technical blueprint, with precise outlines',Playful:'playful and simple, with rounded shapes'};
const LINEFEEL=['Topographic','Engraved','One line','Blueprint'],ID={what:'',kind:'lines',feel:[],pens:'2',time:'medium',text:null};try{Object.assign(ID,JSON.parse(localStorage.getItem('axistudio:idea')||'{}'))}catch{}
const inch=v=>+(v/25.4).toFixed(2);
function ideaPrompt(){const pb=art?page:null,[aw,ah]=area(),w=Math.round(pb?pb.w:aw),h=Math.round(pb?pb.h:ah),a=paperById(stock),dark=darkPaper(),what=ID.what.trim().replace(/[.\s]+$/,'').replace(/^(An?|The|Some|Two|Three) /,m=>m.toLowerCase())||'[describe what you want to see]',feel=ID.feel.map(f=>FEEL[f]).filter(Boolean).join('; '),P=lib.pens.filter(p=>p.have&&p.kind!=='Brush'&&(dark?lab(p.color)[0]>45:p.kind!=='Paint marker')),sets=new Map();
  for(const p of P){const k=`${p.brand}, ${p.width} mm`,v=`${p.name} ${p.color}`,L=sets.get(k)||sets.set(k,[]).get(k);if(!L.includes(v))L.push(v)}
  const on=`${inch(w)} × ${inch(h)} in${a?` on ${a.name}`:''}${dark?', which is dark paper, so the ink is the light part':''}`;
  if(ID.kind==='image')return`Create an image of ${what}.${feel?`\nFeel: ${feel}.`:''}

It will be redrawn as pen lines by a plotter, ${on}, so make it easy to turn into lines:
- One clear subject that fills most of the frame.
- Strong light from one side, with a full range from white to black.
- ${dark?'A plain black':'A plain white'} background with nothing in it.
- Large, simple areas of tone. No fine texture, grain, text or border.
- ${w>=h?'Landscape':'Portrait'}, close to a ${(Math.max(w,h)/Math.min(w,h)).toFixed(2)} to 1 shape, at least 1500 pixels on the long side.`;
  const T={quick:'Keep it light: under about 8 meters of line and 300 separate strokes.',medium:'Aim for about 15 to 30 meters of line and under 1,500 separate strokes.',long:'It can be dense: up to about 80 meters of line and 5,000 separate strokes.'}[ID.time];
  return`Draw ${what} as line art for a pen plotter, and give it to me as an SVG file.${feel?`\nFeel: ${feel}.`:''}

The page is ${on}.
- Set width="${w}mm" height="${h}mm" viewBox="0 0 ${w} ${h}", so 1 unit is 1 mm. Keep everything at least 7 mm inside the edges.
- Use strokes only, with fill="none". A real pen draws every line, so no gradients, text elements, images, masks, clip paths, filters or opacity.
- Shade with hatching, contour lines or closer spacing. Keep lines at least 0.5 mm apart so the ink does not pool.
- Where one shape is in front of another, stop the back lines at its edge.
- Use long continuous paths where you can. Each separate stroke lifts the pen.
- ${T}
- ${ID.pens==='1'?'Use one pen.':`Use up to ${ID.pens} pens, chosen from the list.`} Put each pen in its own <g> with the brand and pen name as the id and its color as the stroke.

Pens I have:
${[...sets].map(([k,L])=>`- ${k}: ${L.join(', ')}`).join('\n')||'- Any black 0.3 mm pen: #111111'}

Write a script to work out the paths if that gives a better drawing. Look at a preview before you finish, and fix anything that is tangled, crooked or empty.`}
function ideaShow(){for(const b of document.querySelectorAll('[data-kind]'))b.setAttribute('aria-pressed',b.dataset.kind===ID.kind);const im=ID.kind==='image';if(im)ID.feel=ID.feel.filter(f=>!LINEFEEL.includes(f));for(const b of $('ifeel').children){b.hidden=im&&LINEFEEL.includes(b.textContent);b.setAttribute('aria-pressed',ID.feel.includes(b.textContent))}$('ipensbox').hidden=$('itime').parentElement.hidden=ID.kind==='image';$('ipens').value=ID.pens;$('itime').value=ID.time;if(document.activeElement!==$('iwhat'))$('iwhat').value=ID.what;$('iprompt').value=ID.text??ideaPrompt();$('ireset').hidden=ID.text===null;try{localStorage.setItem('axistudio:idea',JSON.stringify(ID))}catch{}}
function ideaOpen(){if(job)return;$('imsg').textContent='';ID.text=null;ideaShow();$('ideadlg').showModal();$('iwhat').focus()}
$('ifeel').replaceChildren(...Object.keys(FEEL).map(f=>el('button',{on:()=>{ID.feel=ID.feel.includes(f)?ID.feel.filter(q=>q!==f):[...ID.feel,f].slice(-2);ID.text=null;ideaShow()}},f)));
for(const b of document.querySelectorAll('[data-kind]'))b.onclick=()=>{ID.kind=b.dataset.kind;ID.text=null;ideaShow()};
$('iwhat').oninput=()=>{ID.what=$('iwhat').value;ID.text=null;ideaShow()};$('ipens').onchange=()=>{ID.pens=$('ipens').value;ID.text=null;ideaShow()};$('itime').onchange=()=>{ID.time=$('itime').value;ID.text=null;ideaShow()};
$('iprompt').oninput=()=>{ID.text=$('iprompt').value;$('ireset').hidden=false};$('ireset').onclick=()=>{ID.text=null;ideaShow()};$('iclose').onclick=()=>$('ideadlg').close();$('idea').onclick=$('idea2').onclick=ideaOpen;
$('icopy').onclick=async()=>{try{await navigator.clipboard.writeText($('iprompt').value);$('imsg').textContent=ID.kind==='image'?'Copied. Paste it into an image generator.':'Copied. Paste it into Claude.'}catch{$('iprompt').select();$('imsg').textContent='The browser blocked copying. The prompt is selected, so press Command-C.'}};
/* SVG code or an image from the clipboard becomes a file */
const svgIn=t=>{const m=/<svg[\s\S]*<\/svg>/i.exec(t||'');return m&&m[0]};
async function takePaste(t,img){const s=svgIn(t),n=(ID.what.trim().split(/\s+/).slice(0,5).join(' ')||'Pasted art').replace(/[\/\\:*?"<>|]/g,' ');if(s){await take(new File([s],n+'.svg',{type:'image/svg+xml'}));return true}if(img){await take(new File([img],n+'.png',{type:img.type||'image/png'}));return true}return false}
$('ipaste').onclick=async()=>{try{let t='',img=null;for(const i of await navigator.clipboard.read()){for(const k of i.types)if(/^image\/(png|jpeg|webp)/.test(k))img=await i.getType(k);if(i.types.includes('text/plain'))t+=await(await i.getType('text/plain')).text()}if(!svgIn(t)&&!img){$('imsg').textContent='There is no SVG code or image on the clipboard yet.';return}$('ideadlg').close();await takePaste(t,img)}catch(e){$('imsg').textContent='The browser blocked pasting. Close this window and press Command-V instead.'}};
addEventListener('paste',e=>{if(typing()||job||document.querySelector('dialog[open]'))return;const d=e.clipboardData,t=d.getData('text/plain'),f=[...d.files].find(f=>/^image\//.test(f.type));if(!svgIn(t)&&!f)return;e.preventDefault();takePaste(t,f)});
