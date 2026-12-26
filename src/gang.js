/* ================= sheets: several pieces on one sheet, with laser marks and cut lines ================= */
const isCut=n=>n.shape.kind==='cut',cutLeaves=()=>leaves(items).filter(isCut);
const moveLine=(l,m)=>l.map(p=>[m[0]*p[0]+m[2]*p[1]+m[4],m[1]*p[0]+m[3]*p[1]+m[5]]);
const kin=n=>n.kids&&n.tag?items.filter(q=>q.tag===n.tag).map(q=>q.id):[n.id];
/* every line of the open piece as plain strokes by pen, measured from the corner of its page */
function bake(full){const pm=penMap(),b=full?boxOf(items)||[0,0,1,1]:pageBox(),G=new Map(),own=[],at=l=>l.map(p=>[p[0]-b[0],p[1]-b[1]]);
  for(const n of leaves(items)){if(isCut(n)){own.push(...n.shape.lines.map(l=>at(moveLine(l,n.m))));continue}const g=pm.get(penKey(n.shape));if(!drawn(n)||!g||!g.on)continue;const L=[];for(const l of linesOf(n))clip(l,b,L);if(!L.length)continue;
    const k=(g.pen||g.key)+'|'+(n.speed||0);(G.get(k)||G.set(k,{pen:g.pen||'',color:g.color,ink:inkOf(g),name:g.name,speed:n.speed||0,lines:[]}).get(k)).lines.push(...L.map(at))}
  const o=[...G.values()],a=[1e9,1e9,-1e9,-1e9];for(const g of o)for(const l of g.lines)for(const p of l){a[0]=Math.min(a[0],p[0]);a[1]=Math.min(a[1],p[1]);a[2]=Math.max(a[2],p[0]);a[3]=Math.max(a[3],p[1])}
  return{full,w:b[2]-b[0],h:b[3]-b[1],art:a[2]>a[0]||a[3]>a[1]?a:[0,0,b[2]-b[0],b[3]-b[1]],groups:o,own}}
/* bake a saved piece without opening it. Pieces with {n} in their text get one version for each copy */
async function bakeDoc(text,count){const j=JSON.parse(text);if(j.app!=='axidraw-studio')throw new Error('That piece could not be read.');const sh=j.shapes.map(({l,...o})=>({...o,lines:l.map(a=>{const p=[];for(let i=0;i<a.length;i+=2)p.push([a[i],a[i+1]]);return p})})),go=({k,s,...o})=>k?{...o,id:nid++,kids:k.map(go)}:{...o,id:nid++,shape:sh[s]},tree=j.tree.map(go);
  let num=false;const F=new Set();every(tree,n=>{if(marked(n)){F.add(n.gen.p.font);num=num||/\{n\}/.test(n.gen.p.text)}});for(const f of F)await getFont(f).catch(()=>{});
  const was={src,items,page,pens,ed,copyNo,by:$('by').value},out=[];try{src={name:j.src.name};page=j.page;pens=j.pens;$('by').value=j.by;for(let i=1;i<=(num?count:1);i++){items=tree;ed={n:count,from:1};relabel(i);out.push(bake(j.paper===PAPERS[1][0]))}}finally{({src,items,page,pens,ed,copyNo}=was);$('by').value=was.by}
  return{v:out,name:bare(j.src.name),marks:j.tree.some(n=>n.mark)}}
/* ---- cut shapes ---- */
function roundRect(x,y,w,h,r){r=Math.min(r,w/2,h/2);if(r<.05)return[[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]];const o=[],n=Math.max(4,Math.ceil(r*2.5));for(const[cx,cy,a]of[[x+w-r,y+r,-90],[x+w-r,y+h-r,0],[x+r,y+h-r,90],[x+r,y+r,180]])for(let i=0;i<=n;i++){const t=(a+90*i/n)*Math.PI/180;o.push([cx+r*Math.cos(t),cy+r*Math.sin(t)])}o.push([...o[0]]);return o}
/* an even border around the art, traced from a picture of it */
function halo(groups,art,m){const pad=m+1.5,w=art[2]-art[0]+2*pad,h=art[3]-art[1]+2*pad,s=Math.min(6,1800/Math.max(w,h)),W=Math.ceil(w*s)+2,H=Math.ceil(h*s)+2,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d',{willReadFrequently:true});x.setTransform(s,0,0,s,(pad-art[0])*s+1,(pad-art[1])*s+1);x.lineJoin=x.lineCap='round';x.lineWidth=2*m;
  for(const g of groups){x.beginPath();for(const l of g.lines){x.moveTo(...l[0]);for(let i=1;i<l.length;i++)x.lineTo(l[i][0],l[i][1])}x.stroke()}
  const D=x.getImageData(0,0,W,H).data,A=new Float32Array(W*H);for(let i=0;i<A.length;i++)A[i]=D[4*i+3];
  /* holes inside the border are closed up */
  const O=new Uint8Array(W*H),Q=[0];O[0]=1;while(Q.length){const i=Q.pop(),X=i%W;for(const k of[X?i-1:-1,X<W-1?i+1:-1,i-W,i+W])if(k>=0&&k<O.length&&!O[k]&&A[k]<128){O[k]=1;Q.push(k)}}
  for(let i=0;i<A.length;i++)if(!O[i]&&A[i]<128)A[i]=255;
  const S=new Map(),V=(i,j)=>A[j*W+i],e=(a,b)=>(128-a)/(b-a||1);for(let j=0;j<H-1;j++)for(let i=0;i<W-1;i++){const a=V(i,j),b=V(i+1,j),d=V(i,j+1),f=V(i+1,j+1),k=(a>=128)|(b>=128)<<1|(f>=128)<<2|(d>=128)<<3;if(!k||k===15)continue;
    const T=[2*(j*W+i),[i+e(a,b),j]],R=[2*(j*W+i+1)+1,[i+1,j+e(b,f)]],B=[2*((j+1)*W+i),[i+e(d,f),j+1]],L=[2*(j*W+i)+1,[i,j+e(a,d)]];
    for(const[p,q]of{1:[[L,T]],2:[[T,R]],3:[[L,R]],4:[[R,B]],5:[[L,T],[R,B]],6:[[T,B]],7:[[L,B]],8:[[B,L]],9:[[B,T]],10:[[T,R],[B,L]],11:[[B,R]],12:[[R,L]],13:[[R,T]],14:[[T,L]]}[k])S.set(p[0],[q[0],p[1]])}
  const out=[];while(S.size){const[k0]=S.keys();let k=k0;const l=[];while(S.has(k)){const[n,p]=S.get(k);S.delete(k);l.push([(p[0]-1+.5)/s-pad+art[0],(p[1]-1+.5)/s-pad+art[1]]);k=n}if(l.length>8){l.push([...l[0]]);out.push(simplify(l,.04))}}return out}
function cutOf(b,o){const a=b.art,m=o.edge;if(b.own.length)return b.own;if(o.cut==='page'&&!b.full)return[roundRect(0,0,b.w,b.h,o.radius)];if(o.cut!=='line')return[roundRect(a[0]-m,a[1]-m,a[2]-a[0]+2*m,a[3]-a[1]+2*m,o.radius)];return halo(b.groups,a,Math.max(.4,m))}
/* ---- packing: the best of a few tries ---- */
function pack(L,W,H,blocks,turn){let best=null;const fits=(f,w,h)=>w<=f[2]+1e-6&&h<=f[3]+1e-6;
  const orders=[(a,b)=>b.h-a.h||b.w-a.w,(a,b)=>b.w*b.h-a.w*a.h,(a,b)=>Math.max(b.w,b.h)-Math.max(a.w,a.h),(a,b)=>b.w-a.w||b.h-a.h];
  for(const sort of orders)for(const rule of[0,1]){let left=L.slice().sort(sort);const sheets=[];while(left.length){let F=[[0,0,W,H]];const put=[],rest=[],cutF=r=>{F=F.flatMap(f=>{if(r[0]>=f[0]+f[2]-1e-6||r[0]+r[2]<=f[0]+1e-6||r[1]>=f[1]+f[3]-1e-6||r[1]+r[3]<=f[1]+1e-6)return[f];const o=[];if(r[0]>f[0])o.push([f[0],f[1],r[0]-f[0],f[3]]);if(r[0]+r[2]<f[0]+f[2])o.push([r[0]+r[2],f[1],f[0]+f[2]-r[0]-r[2],f[3]]);if(r[1]>f[1])o.push([f[0],f[1],f[2],r[1]-f[1]]);if(r[1]+r[3]<f[1]+f[3])o.push([f[0],r[1]+r[3],f[2],f[1]+f[3]-r[1]-r[3]]);return o});F=F.filter((a,i)=>!F.some((b,j)=>j!==i&&b[0]<=a[0]+1e-6&&b[1]<=a[1]+1e-6&&b[0]+b[2]>=a[0]+a[2]-1e-6&&b[1]+b[3]>=a[1]+a[3]-1e-6&&(j<i||b[2]*b[3]>a[2]*a[3]+1e-6)))};
        for(const b of blocks)cutF(b);
        for(const q of left){let k=null;for(const f of F)for(const t of turn&&Math.abs(q.w-q.h)>.1?[0,1]:[0]){const w=t?q.h:q.w,h=t?q.w:q.h;if(!fits(f,w,h))continue;const sc=rule?[Math.min(f[2]-w,f[3]-h),f[1]]:[f[1]+h,f[0]];if(!k||sc[0]<k.sc[0]-1e-6||Math.abs(sc[0]-k.sc[0])<1e-6&&sc[1]<k.sc[1])k={sc,x:f[0],y:f[1],t,w,h}}
          if(!k){rest.push(q);continue}put.push({q,x:k.x,y:k.y,t:k.t});cutF([k.x,k.y,k.w,k.h])}
        if(!put.length)break;sheets.push(put);left=rest}
      const low=sheets.length?Math.max(...sheets[sheets.length-1].map(p=>p.y+(p.t?p.q.w:p.q.h))):0,score=left.length*1e9+sheets.length*1e6+low;if(!best||score<best.score-1e-6)best={score,sheets,left}}return best||{sheets:[],left:L}}
/* plain rows, clear of the dots: tidier, so they win whenever they need no more sheets */
function rowsOf(L,W,H,inset){const sheets=[];let put=null,x=0,y=0,rh=0;for(const q of L.slice().sort((a,b)=>b.h-a.h||b.w-a.w||L.indexOf(a)-L.indexOf(b))){if(q.w>W-2*inset+1e-6||q.h>H+1e-6)return null;if(put&&x+q.w>W-inset+1e-6){x=inset;y+=rh;rh=0}if(!put||y+q.h>H+1e-6){sheets.push(put=[]);x=inset;y=rh=0}put.push({q,x,y,t:0});x+=q.w;rh=Math.max(rh,q.h)}return{sheets,left:[]}}
/* ---- registration marks: a solid dot, 0.25 in across once the ink is counted ---- */
const DOT=3.175;
function dotLines(w){const r=DOT-w/2,o=[],g=w*.62,n=48;const c=[];for(let i=0;i<=n;i++)c.push([r*Math.cos(i/n*2*Math.PI),r*Math.sin(i/n*2*Math.PI)]);c[n]=[...c[0]];for(const a of[Math.PI/4,-Math.PI/4]){const u=[Math.cos(a),Math.sin(a)],v=[-u[1],u[0]],l=[];let f=1;for(let d=-r+g/2;d<r;d+=g){const h=Math.sqrt(Math.max(0,r*r-d*d));for(const s of[-f,f])l.push([v[0]*d+u[0]*h*s,v[1]*d+u[1]*h*s]);f=-f}o.push(l)}o.push(c);return o}
const markPens=()=>{const L=lib.pens.filter(p=>p.have).map(p=>[gap('#000000',p.color),p]).sort((a,b)=>a[0]-b[0]);return L.filter(([d])=>d<Math.max(30,L[0]?L[0][0]+1:0)).map(q=>q[1])};
/* ---- the sheet window ---- */
const SHEETS=[['Whole machine area',0,0],['11 × 8.5 in',279.4,215.9],['12 × 9 in',304.8,228.6],['12 × 12 in',304.8,304.8],['17 × 11 in',431.8,279.4],['18 × 12 in',457.2,304.8],['24 × 18 in',609.6,457.2],['34 × 22 in',863.6,558.8],['A3',420,297],['A2',594,420],['Custom size',0,0]];
let GO={size:0,w:304.8,h:304.8,cut:'page',edge:3.175,radius:0,gap:6.35,marks:true,mpen:'',names:'',turn:true};try{GO={...GO,...JSON.parse(localStorage.getItem('axistudio:sheet')||'{}')}}catch{}
let gangSrc=[],gangN=new Map(),gangBake=new Map(),gangPlan=null,gangRun=0;
async function gangOpen(){if(job)return;gangBake.clear();gangSrc=[];const P=(await all('pieces').catch(()=>[])).sort((a,b)=>b.at-a.at);if(art&&items.length&&!items.some(n=>n.mark||n.tag)){const p=src.piece&&P.find(q=>q.id===src.piece);gangSrc.push({id:'now',name:bare(src.name),thumb:thumb(),text:packDoc()});if(p)P.splice(P.indexOf(p),1)}
  for(const p of P)gangSrc.push({id:p.id,name:p.name,thumb:p.versions[0].thumb,doc:p.versions[0].doc});gangN=new Map(gangSrc.map(s=>[s.id,s.id==='now'?1:0]));$('gname').value='';$('gangdlg').showModal();gangForm();gangList();gangLay()}
function gangForm(){const S=(i,v)=>{$(i).value=v};$('gsize').replaceChildren(...SHEETS.map((s,i)=>new Option(s[0],i)));S('gsize',GO.size);$('gcustom').hidden=+GO.size!==SHEETS.length-1;S('gw',show(GO.w));S('gh',show(GO.h));S('gcut',GO.cut);S('gedge',show(GO.edge));S('gradius',show(GO.radius));S('ggap',show(GO.gap));$('gmarks').checked=GO.marks;$('gturn').checked=GO.turn;S('gnames',GO.names);const L=markPens();$('gmpen').replaceChildren(...L.map(p=>new Option(penName(p)+', '+p.width+' mm',p.id)));if(!L.some(p=>p.id===GO.mpen)){const used=L.slice().sort((a,b)=>Math.abs(a.width-.4)-Math.abs(b.width-.4));GO.mpen=used[0]?used[0].id:''}S('gmpen',GO.mpen);$('gmpenbox').hidden=!GO.marks;$('gedgebox').hidden=GO.cut==='page';$('gradiusbox').hidden=GO.cut==='line'}
function gangList(){$('glist').replaceChildren(...gangSrc.map(s=>{const n=gangN.get(s.id),i=el('input',{type:'number',min:0,max:500,value:n,'aria-label':'How many of '+s.name}),set=v=>{gangN.set(s.id,Math.max(0,Math.min(500,Math.round(v)||0)));i.value=gangN.get(s.id);r.classList.toggle('none',!gangN.get(s.id));gangLay()};i.onchange=()=>set(+i.value);
    const r=el('div',{class:'grow'+(n?'':' none')},el('img',{src:s.thumb,alt:''}),el('b',{},s.name),el('div',{class:'cnt'},el('button',{'aria-label':'One fewer '+s.name,on:()=>set(gangN.get(s.id)-1)},'−'),i,el('button',{'aria-label':'One more '+s.name,on:()=>set(gangN.get(s.id)+1)},'+')));return r}));if(!gangSrc.length)$('glist').append(el('p',{class:'mute'},'Save a piece first, or open one. Then come back here.'))}
/* the sheet: its size, the part to fill, and the four mark centers. All measured from the paper corner */
function sheetSize(){const[aw,ah]=area(),i=+GO.size;let w=SHEETS[i][1],h=SHEETS[i][2];if(i===SHEETS.length-1){w=GO.w;h=GO.h}else if(!w){w=aw+ruler[0];h=ah+ruler[1]}
  const here=w<=aw+20&&h<=ah+20,p=i?6.35:0,x0=want[0],y0=want[1],X1=Math.max(x0+20,Math.min(w-p,here?aw+ruler[0]:1e9)),Y1=Math.max(y0+20,Math.min(h-p,here?ah+ruler[1]:1e9)),r=DOT+.3;
  return{w,h,fits:here,box:GO.marks?[x0+r,y0+r,X1-r,Y1-r]:[x0,y0,X1,Y1],dots:GO.marks?[[x0+r,y0+r],[X1-r,y0+r],[X1-r,Y1-r],[x0+r,Y1-r]]:[]}}
async function gangLay(){const run=++gangRun,L=[];$('gmsg').textContent='Working…';$('ggo').disabled=true;
  try{for(const s of gangSrc){const n=gangN.get(s.id);if(!n)continue;const key=s.id+'|'+n;let B=gangBake.get(key)||[...gangBake].find(([k,v])=>k.startsWith(s.id+'|')&&v.v.length===1)?.[1];if(!B){const t=s.text||await unzip((await get('docs',s.doc)).gz);if(run!==gangRun)return;B=await bakeDoc(t,n);if(run!==gangRun)return;gangBake.set(key,B)}
      if(B.marks)throw new Error(`${s.name} is already a sheet. Pick single pieces.`);const C=B.v.map(b=>{const k=[GO.cut,GO.edge,GO.radius].join();if(b.ck!==k){b.ck=k;b.cut=cutOf(b,GO);b.cb=boxLines(b.cut)}return b});
      const extra=GO.names==='under'?5.2:0;for(let i=0;i<n;i++){const b=C[Math.min(i,C.length-1)];L.push({s,b,name:s.name,cw:b.cb[2]-b.cb[0],ch:b.cb[3]-b.cb[1],w:b.cb[2]-b.cb[0]+GO.gap,h:b.cb[3]-b.cb[1]+extra+GO.gap,extra})}}
  }catch(e){if(run===gangRun){console.error(e);$('gmsg').textContent=e.message||'A piece could not be read.';gangPlan=null;gangDraw()}return}
  const S=sheetSize(),g=GO.gap,W=S.box[2]-S.box[0]+g,H=S.box[3]-S.box[1]+g,r=DOT+.3+Math.max(g,1.5),blocks=S.dots.length?[[0,0,r,r],[W-g-r,0,r+g,r],[W-g-r,H-g-r,r+g,r+g],[0,H-g-r,r,r+g]]:[];
  let P=pack(L,W,H,blocks,false);if(GO.turn&&(P.left.length||P.sheets.length>1)){const T=pack(L,W,H,blocks,true);if(T.score<P.score)P=T}
  const R=rowsOf(L,W,H,blocks.length?r:0);if(R&&!P.left.length&&R.sheets.length<=P.sheets.length)P=R;
  gangPlan={S,P,L};const m=P.sheets.length,left=P.left.length,placed=L.length-left;
  $('gmsg').textContent=!L.length?'Choose how many of each piece you want.':left?`${left===L.length?'None of the pieces fit':left+' of '+L.length+' do not fit'} on this sheet, even alone. Try a larger sheet or a smaller gap.`:`${placed} piece${placed>1?'s':''} on ${m} sheet${m>1?'s':''}.`+(m>1?` ${P.sheets.map(q=>q.length).join(', ')}.`:'')+(S.fits?'':' This sheet is larger than the AxiDraw chosen now, so plot it on a bigger one.');
  $('ggo').disabled=!placed||!!left;$('ggo').textContent=m>1?`Make ${m} sheets`:'Make the sheet';gangDraw()}
function gangDraw(){const c=$('gprev'),d=devicePixelRatio||1,r=c.getBoundingClientRect();c.width=r.width*d;c.height=r.height*d;const x=c.getContext('2d');if(!gangPlan)return;const{S,P}=gangPlan,k=Math.min((r.width-20)/S.w,(r.height-20)/S.h)*d,ox=(c.width-S.w*k)/2,oy=(c.height-S.h*k)/2,css=getComputedStyle(document.documentElement);x.shadowColor=css.getPropertyValue('--drop');x.shadowBlur=18*d;x.shadowOffsetY=6*d;x.fillStyle=paperColor();x.fillRect(ox,oy,S.w*k,S.h*k);x.shadowColor='transparent';x.lineJoin='round';
  for(const p of P.sheets[0]||[]){const m=placeOf(p,S);x.setTransform(k*m[0],k*m[1],k*m[2],k*m[3],ox+k*m[4],oy+k*m[5]);const line=(L,s,w)=>{x.strokeStyle=s;x.lineWidth=w/k;x.beginPath();for(const l of L){x.moveTo(...l[0]);for(let i=1;i<l.length;i++)x.lineTo(l[i][0],l[i][1])}x.stroke()};for(const g of p.q.b.groups)line(g.lines,g.ink,.6*d);line(p.q.b.cut,'#e5007a',1.2*d)}
  x.setTransform(1,0,0,1,0,0);x.fillStyle='#111';for(const q of S.dots){x.beginPath();x.arc(ox+q[0]*k,oy+q[1]*k,DOT*k,0,7);x.fill()}}
/* where a packed piece goes: piece coordinates to sheet coordinates */
function placeOf(p,S){const c=p.q.b.cb,x=S.box[0]+p.x,y=S.box[1]+p.y;return p.t?[0,1,-1,0,x+c[3]+p.q.extra,y-c[0]]:[1,0,0,1,x-c[0],y-c[1]]}
const NAMEFONT='line:EMS Readability';
function gangItems(put,S){const z=zero(),out=[],memo=new Map(),f={line:LINE['EMS Readability']};fontCache.set(NAMEFONT,f);
  put.forEach((p,i)=>{const m=mul([1,0,0,1,...z],placeOf(p,S)),b=p.q.b;let A=memo.get(b);if(!A)memo.set(b,A=[...b.groups.map(g=>[mkShape(g.lines,{color:g.color,penId:g.pen,layer:g.name,closed:false,big:true}),g.speed]),[mkShape(b.cut,{color:'#e5007a',layer:'Cut',kind:'cut',closed:false,big:true}),0]]);
    const tag='t'+Date.now().toString(36)+i;out.push({id:nid++,tag,name:p.q.name,kids:A.map(([s,v])=>({id:nid++,shape:s,m,...(v?{speed:v}:{})}))});
    if(GO.names){const v=GO.names,g=b.groups[0],pn=GO.marks&&GO.mpen||g&&g.pen||'',P={text:p.q.name.replace(/[{}]/g,''),font:NAMEFONT,fam:'EMS Readability',size:8,track:0,lead:120,look:'outline',pen:pn,color:penById(pn)?.color||'#000000',fill:{...FILL},align:v==='under'?'left':{l:'left',c:'center',r:'right'}[v[0]]};
      let n=made({type:'text',p:P},textShapes(f,P),IDM,null);const q=boxOf([n]);if(q){const c=b.cb,e=2.5,X=v==='under'||v[0]==='l'?c[0]+(v==='under'?0:e)-q[0]:v[0]==='r'?c[2]-e-q[2]:(c[0]+c[2]-q[0]-q[2])/2,Y=v==='under'?c[3]+1.4-q[1]:v[1]==='t'?c[1]+e-q[1]:c[3]-e-q[3];n=xf(xf(n,[1,0,0,1,X,Y]),m);n.tag=tag;out.push(n)}}});
  const mp=penById(GO.mpen);if(S.dots.length){const L=dotLines(widthOf(mp)),s=mkShape(L,{color:'#000000',penId:mp?mp.id:'',layer:'Laser marks',closed:false,big:true});for(const q of S.dots)out.push({id:nid++,mark:true,kids:[{id:nid++,shape:s,m:[1,0,0,1,q[0]+z[0],q[1]+z[1]]}]})}
  return out}
$('ggo').onclick=async()=>{const G=gangPlan;if(!G||job)return;const name=$('gname').value.trim()||(new Set(G.L.map(q=>q.name)).size===1?G.L[0].name+' sheet':'Gang sheet'),m=G.P.sheets.length;$('gangdlg').close();
  for(let i=m-1;i>=0;i--){newDoc(m>1?`${name}, ${i+1} of ${m}`:name,G.S.w,G.S.h);src.named=true;items=gangItems(G.P.sheets[i],G.S);$('by').value='color';makePens([]);sel=new Set();commit();drawPens();update();if(m>1)await savePiece()}
  setMode('make');glide();inkin();say(m>1?`Made ${m} sheets and saved them under Pieces. Sheet 1 is open.`:'The sheet is ready. Drag anything to move it.','ok')};
const gSave=()=>{try{localStorage.setItem('axistudio:sheet',JSON.stringify(GO))}catch{}gangForm();gangLay()};
for(const[i,k]of[['gw','w'],['gh','h'],['gedge','edge'],['gradius','radius'],['ggap','gap']])$(i).onchange=()=>{const v=parseFloat($(i).value);if(isFinite(v)&&v>=0)GO[k]=k==='w'||k==='h'?Math.max(40,v*per()):v*per();gSave()};
for(const[i,k]of[['gsize','size'],['gcut','cut'],['gmpen','mpen'],['gnames','names']])$(i).onchange=()=>{GO[k]=$(i).value;gSave()};$('gmarks').onchange=()=>{GO.marks=$('gmarks').checked;gSave()};$('gturn').onchange=()=>{GO.turn=$('gturn').checked;gSave()};
$('sheet').onclick=gangOpen;$('gclose').onclick=()=>$('gangdlg').close();
/* ---- the cut file ---- */
const cutBox=()=>{const C=art?cutLeaves():[];$('cutbox').hidden=!C.length;if(!C.length)return;let v='pro';try{v=localStorage.getItem('axistudio:laser')||'pro'}catch{}$('laser').value=v;const D=items.filter(n=>n.mark).length;$('laserhint').textContent=v==='helix'?'The file starts at the middle of the back left dot. Put the red pointer on that dot, set it as home, and the cuts line up.':D>1?'The file has the dots and the cut lines on their own layers. The camera uses the dots to line up the cuts.':'This sheet has no dots for the camera to find.'};
$('laser').onchange=()=>{try{localStorage.setItem('axistudio:laser',$('laser').value)}catch{}cutBox()};
function cutFile(kind){const D=items.filter(n=>n.mark).map(n=>{const b=boxOf([n]);return[(b[0]+b[2])/2,(b[1]+b[3])/2]}),o0=kind==='helix'&&D.length?D.reduce((a,b)=>b[0]+b[1]<a[0]+a[1]?b:a):[page.x,page.y],k=72/25.4,f=v=>+(v*k).toFixed(3),P=q=>f(q[0]-o0[0])+' '+f(q[1]-o0[1]),W=f(page.x+page.w-o0[0]),H=f(page.y+page.h-o0[1]);
  const cuts=cutLeaves().flatMap(n=>n.shape.lines.map(l=>moveLine(l,n.m))).map(l=>{const c=closedLine(l);return`<path d="M${(c?l.slice(0,-1):l).map(P).join('L')}${c?'Z':''}"/>`});
  return`<svg xmlns="http://www.w3.org/2000/svg" width="${W}pt" height="${H}pt" viewBox="0 0 ${W} ${H}">\n`+(kind==='helix'||!D.length?'':`<g id="Marks" fill="#000000">\n${D.map(q=>`<circle cx="${f(q[0]-o0[0])}" cy="${f(q[1]-o0[1])}" r="9"/>`).join('\n')}\n</g>\n`)+`<g id="Cut" fill="none" stroke="#ff0000" stroke-width="0.072">\n${cuts.join('\n')}\n</g>\n</svg>`}
function saveCut(){const v=$('laser').value;save(bare(src.name).replace(/[\/\\:*?"<>|]/g,' ')+(v==='helix'?' cut Helix':' cut Fusion Pro')+'.svg',cutFile(v),'image/svg+xml')}
$('savecut').onclick=saveCut;$('fincut').onclick=saveCut;
