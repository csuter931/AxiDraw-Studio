/* ================= the shell: Make and Plot, the pen dock and the checklist ================= */
let mode='make',okPaper=null,okPen=null,stuck=false,finLog=null,liveSaid='';
const RM=matchMedia('(prefers-reduced-motion:reduce)');
function setMode(m){if(job&&m!=='plot')return;if(mode!==m){mode=m;document.body.dataset.mode=m;closePops();glide()}$('mmake').setAttribute('aria-selected',m==='make');$('mplot').setAttribute('aria-selected',m==='plot');if(m==='make')hideFin();inspect();flow();soon()}
$('mmake').onclick=()=>setMode('make');$('mplot').onclick=()=>setMode('plot');
tab=t=>setMode(t==='machine'?'plot':'make');
openPanels=()=>{$('empty').hidden=true;hideFin();okPaper=okPen=null};
/* small windows that open from a button */
const POPS=['filepop','penpop','setpop'];
function closePops(){for(const p of POPS)$(p).hidden=true;document.querySelectorAll('[data-pop]').forEach(e=>e.setAttribute('aria-expanded','false'))}
function openPop(id){const was=$(id).hidden;closePops();if(!was)return;$(id).hidden=false;document.querySelectorAll(`[data-pop=${id}]`).forEach(e=>e.setAttribute('aria-expanded','true'));ranges()}
document.querySelectorAll('[data-pop]').forEach(e=>e.onclick=()=>openPop(e.dataset.pop));
addEventListener('pointerdown',e=>{if(!e.target.closest('.pop,[data-pop],.pen,dialog,[data-redo]'))closePops()},true);
addEventListener('keydown',e=>{if(e.key==='Escape'&&POPS.some(p=>!$(p).hidden)){e.stopImmediatePropagation();closePops()}},true);
$('filepop').addEventListener('click',e=>{if(e.target.closest('[role=menuitem]'))closePops()});
/* messages */
let toastT=0;function toast(t,k){const e=$('toast');clearTimeout(toastT);e.hidden=true;e.offsetWidth;e.textContent=t;e.className='glass '+k;e.hidden=false;toastT=setTimeout(()=>e.hidden=true,k==='bad'?9000:4200)}
say=(t,k='',quiet)=>{const e=$('msg');if(e.textContent!==t)e.textContent=t;e.className='sr '+k;liveSaid=t;if(!job&&!quiet)toast(t,k);if(job)live()};
/* sliders fill up to the thumb */
function ranges(){for(const e of document.querySelectorAll('input[type=range]'))e.style.setProperty('--v',(e.value-e.min)/(e.max-e.min)*100+'%')}
addEventListener('input',e=>{if(e.target.type==='range')ranges()});
/* ---- pens ---- */
let gid=0;const penArt=c=>{const g='pg'+gid++;return`<svg viewBox="0 0 20 150" aria-hidden="true"><defs><linearGradient id="${g}"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset=".22" stop-color="#fff" stop-opacity=".55"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></linearGradient></defs><path d="M10 0l1 7H9z" fill="${c}"/><path d="M8.600 7h2.800l2.600 13H6z" fill="#dfe3ea"/><path d="M8.600 7h2.800l2.600 13H6z" fill="url(#${g})"/><rect x="4" y="20" width="12" height="140" rx="1.500" fill="${c}"/><rect x="4" y="20" width="12" height="140" rx="1.500" fill="url(#${g})"/><rect x="4" y="27" width="12" height="1.200" fill="#fff" opacity=".6"/></svg>`};
const usedPens=()=>{const u=new Set(leaves(items).filter(n=>drawn(n)||canFill(n)).map(n=>penKey(n.shape)));return pens.filter(g=>u.has(g.key))};
let dockFor='',dragPen=null;
/* colors that share a pen stand in the tray as one pen */
function trayPens(){const o=[];for(const g of usedPens()){const m=g.pen&&o.find(q=>q.g.pen===g.pen);m?m.all.push(g):o.push({g,all:[g]})}return o}
function dock(){const D=$('dock'),L=art?trayPens():[],now=job&&plan&&plan.pens[job.p]?plan.pens[job.p].g.key:!job&&mode==='plot'&&step()===4&&plan&&plan.pens[0]?plan.pens[0].g.key:'';D.hidden=!L.length;D.classList.toggle('many',L.length>7);
  const key=L.map(({g,all})=>all.map(q=>q.key+q.on).join()+nameOf(g)+inkOf(g)).join('|');if(key!==dockFor){dockFor=key;D.replaceChildren(...L.map(({g,all})=>{const on=all.some(q=>q.on),e=el('button',{class:'pen','aria-label':nameOf(g)+(on?'':', not plotted'),title:nameOf(g)});e.innerHTML=penArt(inkOf(g))+'<span></span>';e.lastChild.textContent=nameOf(g);e.keys=all.map(q=>q.key);e.classList.toggle('off',!on);e.draggable=true;
      e.onclick=()=>openPop('penpop');e.ondragstart=x=>{if(job)return x.preventDefault();dragPen=e.keys;x.dataTransfer.effectAllowed='move';x.dataTransfer.setData('text/plain','pen')};e.ondragend=()=>{dragPen=null;D.querySelectorAll('.drop').forEach(q=>q.classList.remove('drop'))};
      e.ondragover=x=>{if(dragPen&&dragPen!==e.keys){x.preventDefault();x.stopPropagation();e.classList.add('drop')}};e.ondragleave=()=>e.classList.remove('drop');
      e.ondrop=x=>{if(!dragPen)return;x.preventDefault();x.stopPropagation();const m=pens.filter(q=>dragPen.includes(q.key)),a=pens.filter(q=>!m.includes(q));a.splice(a.findIndex(q=>q.key===g.key),0,...m);pens=a;commit();drawPens();update()};return e}));tint(L.filter(q=>q.all.some(g=>g.on)).map(q=>inkOf(q.g)))}
  for(const e of D.children)e.classList.toggle('now',e.keys.includes(now))}
/* the light behind the glass takes its color from the pens */
function tint(L){const soft=c=>{const v=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));return Math.max(...v)-Math.min(...v)<42?'#5a6da8':c},C=[...new Set(L.map(soft))],R=document.documentElement.style,D=['#5b74d8','#7a68c9','#3a9fb5'];const q=[C[0]||D[0],C[2]||C[1]||D[1],C[1]||D[2]];q.forEach((c,i)=>R.setProperty('--i'+(i+1),c));
  const deep=c=>{const v=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),l=.3*v[0]+.59*v[1]+.11*v[2],k=l>120?120/l:1;return`rgb(${v.map(x=>Math.round(x*k)).join()})`};R.setProperty('--l1',deep(q[0]));R.setProperty('--l3',deep(q[2]))}
/* ---- the panel on the right shows only what fits the selection ---- */
function inspect(){const M=mode==='make'&&!!art&&!job;$('side').hidden=!art&&mode==='make';$('make').hidden=!M;$('plot').hidden=mode!=='plot';if(!M)return;
  const P=sel==='page',n=P?0:sel.size,sw=!!art.swatch,t=onlyMade('text'),h=curPhoto(),raw=leaves(items).some(q=>q.shape.kind!=='line'&&!q.shape.white&&!q.fill&&q.shape.closed&&q.shape.layer!=='Text');
  $('nosel').hidden=P||n>0||!items.length;linePen();labelNow();if(!P&&!n){$('what').textContent=items.length?'Nothing selected':'Empty page';$('where').textContent=items.length?'Click something on the page to change it.':'Add text or a photo from the left.'}else $('what').textContent=$('what').textContent.replace(/^Position: /,'');
  for(const e of document.querySelectorAll('.ops button'))e.hidden=P?e.id!=='rot':!n;$('rot').hidden=P?kind()==='full':!n;
  $('textbox').hidden=!t;$('photobox').hidden=!h;$('fillbox').hidden=sw||P||!!h||!(canPick().length&&n||raw);$('fillset').hidden=!$('fpat').value;$('hatchall').hidden=!raw;$('looks').hidden=!canPick().length;$('swbox').hidden=!sw;$('pagebox').hidden=!(P||!n);$('posbox').hidden=!P&&!n||P&&kind()==='full';if(P||!n)cutBox();else $('cutbox').hidden=true;
  document.querySelectorAll('#looks button').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.p===$('fpat').value);b.disabled=$('fpat').disabled});ranges()}
/* ---- the pen behind the selection ---- */
function linePen(){const L=sel==='page'||!sel.size||onlyMade('text')||onlyMade('photo')?[]:leaves(picked()).filter(n=>drawn(n)||canFill(n)),K=new Set(L.map(n=>penKey(n.shape))),g=K.size===1?pens.find(q=>K.has(q.key)):null,e=$('linebox');e.hidden=!g||!!art.swatch;if(!g)return;const many=leaves(items).filter(n=>penKey(n.shape)===g.key).length>L.length;$('linet').textContent=many?`Pen for everything in ${g.name}`:'Pen';penOptions($('linepen'),g.color,g.pen,'No pen from supplies');$('linepen').dataset.k=g.key}
$('linepen').onchange=()=>{const k=$('linepen').dataset.k;pens=pens.map(q=>q.key===k?{...q,pen:$('linepen').value}:q);commit();drawPens();update();hopFor='';hop1()};
let hopFor='';function hop1(){const D=$('dock');if(!art||mode!=='make'||sel==='page'||!sel.size){hopFor='';for(const e of D.children)e.classList.remove('sel');return}const K=new Set(leaves(picked()).map(n=>penKey(n.shape))),has=e=>e.keys.some(k=>K.has(k)),some=[...D.children].some(e=>!has(e)),key=[...sel].join()+[...K].join()+D.children.length;for(const e of D.children){const on=some&&has(e);if(on&&key!==hopFor){e.classList.remove('sel');e.offsetWidth}e.classList.toggle('sel',on)}hopFor=key}
/* ---- the piece's name, drawn on the page ---- */
const labelOf=()=>items.find(n=>n.gen&&n.gen.type==='text'&&n.gen.p.label);
function labelSpot(b,at){const u=usable(pageBox()),q=pageBox(),m=6.35,x0=Math.max(u[0],q[0]+m),x1=Math.min(u[2],q[2]-m),y0=Math.max(u[1],q[1]+m),y1=Math.min(u[3],q[3]-m);return[at[0]==='l'?x0-b[0]:at[0]==='r'?x1-b[2]:(x0+x1-b[0]-b[2])/2,at[1]==='t'?y0-b[1]:y1-b[3]]}
$('label').onchange=()=>{const v=$('label').value,old=labelOf();if(v==='moved')return;let rest=items.filter(n=>n!==old);if(v){const F='line:EMS Readability',f=old&&fontCache.get(old.gen.p.font)||{line:LINE['EMS Readability']};if(!old)fontCache.set(F,f);const g=pens.find(q=>q.on&&q.pen),p={...(old?old.gen.p:{text:'{name}',font:F,fam:'EMS Readability',size:10,track:0,lead:120,look:'outline',pen:g?g.pen:'',color:g?penById(g.pen).color:'#000000',fill:{...FILL}}),label:v,align:{l:'left',c:'center',r:'right'}[v[0]]};
    let n=made({type:'text',p,as:fillIn(p.text)},textShapes(f,p),IDM,lookFill(p,!!f.line));n=xf(n,[1,0,0,1,...labelSpot(boxOf([n])||[0,0,0,0],v)]);rest=[...rest,n]}
  items=rest;if(sel!=='page')sel=new Set([...sel].filter(i=>items.some(n=>n.id===i)));makePens(pens);commit();drawPens();update()};
function labelNow(){const n=labelOf(),e=$('label');if(!n)return e.value='';const d=labelSpot(boxOf([n])||[0,0,0,0],n.gen.p.label);e.value=Math.hypot(...d)<.3?n.gen.p.label:'moved'}
$('looks').onclick=e=>{const b=e.target.closest('button');if(!b)return;$('fpat').value=b.dataset.p;$('fpat').onchange()};
/* ---- text and photo tools ---- */
$('ttext').onclick=async()=>{if(job)return;if(!art){newDoc('Untitled');commit();drawPens();update()}setMode('make');pick(new Set());$('txt').value='Your text';await $('addtext').onclick();$('txt').focus();$('txt').select()};
$('blank').onclick=()=>$('ttext').onclick();
document.querySelector('.chips').onclick=e=>{const k=e.target.dataset.tok;if(!k||!onlyMade('text'))return;const v=$('txt').value;$('txt').value=!v||v==='Your text'?k:v+(/\s$/.test(v)?'':' ')+k;$('txt').oninput()};
$('newp').onclick=()=>{if(job)return;newDoc('Untitled');commit();drawPens();update();setMode('make');pick('page')};$('open3').onclick=browse;
/* ---- the checklist ---- */
const paperKey=()=>[stock,page.w.toFixed(1),page.h.toFixed(1)].join(),penOf1=()=>plan&&plan.pens[0]?plan.pens[0].g:null,penK=()=>{const g=penOf1();return g?g.pen||g.key:''};
const holds=(a,k)=>!!a&&a.src===src&&a.k===k;
function step(){return!b?1:!homed?2:!holds(okPaper,paperKey())?3:!holds(okPen,penK())?4:5}
function flow(){const n=step(),L=!!job,F=!L&&!$('fin').hidden;$('steps').hidden=$('foot').hidden=L||F;$('live').hidden=!L;
  for(let i=1;i<5;i++){const e=$('s'+i);e.classList.toggle('done',i<n);e.classList.toggle('on',i===n);e.querySelector('.bod').inert=i!==n}
  const g=penOf1(),p=paperById(stock),u=per()===1?'mm':'in',T=(i,t)=>$('s'+i).querySelector('h2 span').textContent=t;
  T(1,n>1?(machine==='default'?'AxiDraw':machine)+' connected':'Connect the AxiDraw');T(2,n>2?'Home is set':'Set home');T(3,n>3?p?p.name:'Paper is down':'Put down the paper');T(4,n>4&&g?nameOf(g):'Load the '+(plan&&plan.pens.length>1?'first ':'')+'pen');
  $('papert').textContent=!art?'Add some art first.':`${p?p.name:'Any paper'}${kind()==='full'?'':`, ${show(page.w)} × ${show(page.h)} ${u}`}. Line it up with the back left corner of the plate.`;$('pent').textContent=g?`${g.pen?nameOf(g):'The '+g.name+' pen'}. Lower it, and set it in the holder so the tip just touches the paper.`:'Nothing to plot yet.';
  const on=!!b&&!job&&!working;$('go1').disabled=!!job||working||!('serial'in navigator);$('go1').textContent=working&&!b?'Connecting…':'Connect';$('home2').disabled=$('unlock2').disabled=!on;$('ok3').disabled=!art;$('ok4').disabled=!g;$('bdown').hidden=!penUp;$('bup').hidden=penUp;
  const s=$('start'),go=n===5&&!!g&&!working;s.disabled=!go;s.classList.toggle('lit',go);s.textContent=!art||!items.length?'Add some art to plot':!g?'Nothing to plot on this page':go?'Start plot':'Finish the steps to plot';
  $('link').classList.toggle('ok',!!b&&homed);$('link').classList.toggle('busy',!!job);if(job)$('linkt').textContent='Plotting';else if(b&&homed)$('linkt').textContent=(machine==='default'?'AxiDraw':machine)+' ready';dock();if(L)live()}
function live(){if(!job)return;const J=job,p=plan&&plan.pens[J.p];$('livet').textContent=J.waiting?liveSaid.replace(/, then press.*$|\s*Press Resume.*$/,'').replace(/([^.])$/,'$1.').replace(/^Paused\.$/,'Paused'):J.pause?'Pausing…':p?`Drawing with ${nameOf(p.g)}`:'Plotting';
  const nm=p?inkOf(p.g):'#888';if($('livepen').dataset.c!==nm){$('livepen').dataset.c=nm;$('livepen').innerHTML=penArt(nm)}
  $('lives').textContent=`Pen ${J.p+1} of ${plan?plan.pens.length:1}`+(ed.n>1?`, copy ${J.copy} of ${ed.n}`:'');$('ltime').hidden=J.waiting;$('livehint').textContent=J.waiting?'The button on the AxiDraw continues too.':'The button on the AxiDraw pauses too.';dock()}
$('go1').onclick=()=>$('connect').onclick();$('ok3').onclick=()=>{okPaper={src,k:paperKey()};flow()};$('ok4').onclick=async()=>{if(!penUp)await penBtn(true);okPen={src,k:penK()};flow()};
$('steps').addEventListener('click',e=>{const k=e.target.dataset.redo;if(!k||job)return;if(k==='1')openPop('setpop');else if(k==='2')$('unlock').onclick();else if(k==='3'){okPaper=okPen=null;flow()}else{okPen=null;flow()}});
const ready0=ready,fields0=fields,buttons0=buttons,drawPens0=drawPens,showHistory0=showHistory;
ready=()=>{ready0();flow()};fields=()=>{fields0();inspect();if(!drag)hop1()};buttons=()=>{buttons0();flow()};drawPens=()=>{drawPens0();dock();hop1()};
showHistory=()=>{showHistory0();savedNote()};
/* connecting frees the motors, so the arm can be pushed home right away */
const connect0=connect;connect=async p=>{const had=!!b;await connect0(p);if(b&&!had&&!homed)await $('unlock').onclick()};
/* one press of the real button means the paper and pen are ready */
pressed=()=>{if(document.querySelector('dialog[open]')||drag||panning)return;if(!art||!plan||!plan.pens.length)return say('The AxiDraw button was pressed, but nothing is ready to plot.','bad');if(mode!=='plot'){setMode('plot');return say('Check the steps, then press the AxiDraw button again to start.')}if(!blocked())plot()};
/* ---- after a plot ---- */
function hideFin(){$('fin').hidden=true;finLog=null}
function finish(E,good){okPaper=okPen=null;if(armed||!E){flow();return}finLog=E;if(good)$('toast').hidden=true;$('fint').textContent=good?'Plot finished':E.status==='stopped'?'Plot stopped':'Plot canceled';$('fins').textContent=good?`${clock(E.ms)} of drawing${E.done>1?`, ${E.done} copies`:''}. It is in your notebook.`:'The part that was drawn is in your notebook.';$('finnote').value='';$('fincut').hidden=!cutLeaves().length;$('fin').hidden=false;flow()}
$('finnote').onchange=async()=>{if(!finLog)return;finLog.note=$('finnote').value.trim();try{await put1('log',finLog)}catch{say(NOROOM,'bad')}};$('finok').onclick=()=>{hideFin();flow();setMode('make')};$('finagain').onclick=()=>{hideFin();flow()};
/* ---- saved or not ---- */
let savedAs=null;function savedNote(){const e=$('saved');if(!e)return;e.textContent=!art||!items.length?'':savedAs&&savedAs.items===items&&savedAs.page===page&&savedAs.pens===pens?savedAs.t:src&&src.piece?'Edited':'Not saved yet'}
/* ---- start card ---- */
all('pieces').then(P=>{const L=P.sort((a,b)=>b.at-a.at).slice(0,4);$('recent').replaceChildren(...L.map(p=>{const i=el('img',{src:p.versions[0].thumb,alt:''}),t=el('span',{},p.name);return el('button',{title:p.name,on:async()=>{try{if(await loadDoc(p.versions[0].doc,{piece:p.id})){src.name=$('fname').value=p.name;setMode('make')}}catch(e){say(e.message,'bad')}}},i,t)}))}).catch(()=>{});
/* ---- theme ---- */
const DARK=matchMedia('(prefers-color-scheme:dark)');function theme(){let t='auto';try{t=localStorage.getItem('axistudio:theme')||'auto'}catch{}$('theme').value=t;document.documentElement.dataset.theme=t==='auto'?DARK.matches?'dark':'light':t;render()}
$('theme').onchange=()=>{try{localStorage.setItem('axistudio:theme',$('theme').value)}catch{}theme()};DARK.onchange=theme;
document.body.dataset.mode='make';tint([]);theme();
$('bring').onclick=()=>$('libfile').click();
