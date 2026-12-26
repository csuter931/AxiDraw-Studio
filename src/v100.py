# 1.0.0
V='1.0.0'
r("const RELEASES=[\n","""const RELEASES=[
  ['1.0.0','2026-12-26',['Drag a corner of the selection to resize it. Text keeps its shape and updates its point size','Select a line and its pen hops in the tray. Change that pen right in the panel','Filled shapes open with a line hatch','Name on the piece: off, or in one of six spots, and you can drag it anywhere','Fewer notes on screen']],
""")
r("return b&&drag&&drag.move?[b[0]+drag.d[0]","if(b&&drag&&drag.size)return drag.sb;return b&&drag&&drag.move?[b[0]+drag.d[0]")
# resize by the corners
r("if(e.button||!art||job||mode==='plot')return;const at=xy(e),g=grip(at),p=mmAt(e);","if(e.button||!art||job||mode==='plot')return;const at=xy(e),pc=pull(at),g=pc?null:grip(at),p=mmAt(e);if(pc){const b=selBox(),on=new Set(picked().map(n=>n.id));cv.setPointerCapture(e.pointerId);drag={p,size:1,at,d:[0,0],b0:b,sb:b,o:[b[pc[2]?0:2],b[pc[3]?1:3]],c:[b[pc[2]?2:0],b[pc[3]?3:1]],pt:onlyMade('text')?.gen.p.size,rest:layer(items.filter(n=>!on.has(n.id))),held:layer(picked(),b)};soon();return}")
r("cv.style.cursor=(turnAt=grip(xy(e)))?TURN[turnAt[2]]:","{const q=pull(xy(e));cv.style.cursor=q?(q[2]===q[3]?'nwse-resize':'nesw-resize'):(turnAt=grip(xy(e)))?TURN[turnAt[2]]:")
r("inside(selBox(),p)||hit(p)?'grab':'';return}","inside(selBox(),p)||hit(p)?'grab':''}return}")
r("  if(drag.turn!==undefined){drag.at=xy(e);","  if(drag.size){const o=drag.o,w=[drag.c[0]-o[0],drag.c[1]-o[1]],q=[p[0]-drag.p[0]+drag.c[0]-o[0],p[1]-drag.p[1]+drag.c[1]-o[1]],l=w[0]*w[0]+w[1]*w[1],k=Math.max(1.5/Math.sqrt(l),(q[0]*w[0]+q[1]*w[1])/l);drag.at=xy(e);drag.size=k;const b=drag.b0,f=(v,i)=>o[i%2]+(v-o[i%2])*k;drag.sb=b.map(f);fields();soon();return}\n  if(drag.turn!==undefined){drag.at=xy(e);")
r("  if(g.turn!==undefined){turnBy(g.turn);done();return}","  if(g.size){const k=g.size,o=g.o;if(Math.abs(k-1)>1e-4)apply([k,0,0,k,o[0]*(1-k),o[1]*(1-k)]);done();return}\n  if(g.turn!==undefined){turnBy(g.turn);done();return}")
r("mv=drag&&(drag.move||tn)","sz=drag&&!!drag.size,mv=drag&&(drag.move||tn||sz)")
r("else lay(drag.held,off[0]*V.k,off[1]*V.k)}","else if(sz){const x=V.x+drag.o[0]*V.k,y=V.y+drag.o[1]*V.k;cx.save();cx.translate(x,y);cx.scale(drag.size,drag.size);cx.translate(-x,-y);lay(drag.held);cx.restore()}else lay(drag.held,off[0]*V.k,off[1]*V.k)}")
r("  if(tn&&drag.at){const t=`${+norm(drag.turn).toFixed(1)}°`;","  if((tn||sz)&&drag.at){const t=tn?`${+norm(drag.turn).toFixed(1)}°`:drag.pt?`${(drag.pt*drag.size).toFixed(1)} pt`:`${show(drag.sb[2]-drag.sb[0])} × ${show(drag.sb[3]-drag.sb[1])}`;")
r("const grip=q=>{","/* a corner dot, to drag for size: x, y, then whether it is the right and the bottom one */\nconst pull=q=>{if(sel==='page'||job||mode!=='make')return null;const b=selBox();if(!b)return null;return[[b[0],b[1],0,0],[b[2],b[1],1,0],[b[2],b[3],1,1],[b[0],b[3],0,1]].find(c=>Math.hypot(V.x+c[0]*V.k-q[0],V.y+c[1]*V.k-q[1])<8)||null};\nconst grip=q=>{")
# corner dots a little larger than the others, since they can be dragged
r("z=on?5:3;","z=on?5:u!==.5&&v!==.5&&sel!=='page'?4.5:3;")
# filled shapes open hatched
r("  const same=old&&Math.abs(old.art.w-a.w)<.5","  {const k=n=>n.shape.color+n.shape.layer+n.shape.kind,was=new Set(again&&old?leaves(old.items).filter(n=>!n.gen).map(k):[]),go=n=>n.kids?{...n,kids:n.kids.map(go)}:n.shape.kind!=='line'&&!n.shape.white&&n.shape.closed&&!n.fill&&!was.has(k(n))?{...n,fill:{...FILL}}:n;items=items.map(go)}\n  const same=old&&Math.abs(old.art.w-a.w)<.5")
# quieter notes
i=s.index("  $('hint').textContent=");s=s[:i]+s[s.index("\n",i)+1:]
r("const notes=[...art.notes],raw=leaves(items).filter(n=>n.shape.kind!=='line'&&!n.shape.white&&!n.fill&&n.shape.layer!=='Text').length;if(raw)notes.unshift(`${raw} filled ${raw===1?'shape is':'shapes are'} not hatched. Press Hatch all filled shapes to fill them.`);","const full=kind()==='full',notes=art.notes.filter(t=>!(full&&/^The artboard/.test(t)));if(full)$('size').textContent='';")
r("or press Scale to fit.","or press Fit to page.")
r("if(typeof","if(typeof") if False else None

r("async function pieceTab(B){","async function pieceTab(B){B.append(el('p',{class:'jobnote'},'Artwork you can open and keep changing. Each save keeps the earlier versions.'));")
r("async function logTab(B){","async function logTab(B){if(!openLog)B.append(el('p',{class:'jobnote'},'A record of every plot: the pens, paper, settings and time, with your notes and photos. Plot again repeats one exactly.'));")
r("return B.append(el('p',{},'No plots yet. Every plot is written down here with its pens, paper, settings and time, so you can plot it again.'))","return B.append(el('p',{},'No plots yet. They are added here by themselves.'))")
r("return B.append(el('p',{},'No saved pieces yet. Save one here or with Command-S. Each save keeps the earlier versions.'))","return B.append(el('p',{},'No saved pieces yet. Save one here or with Command-S.'))")
r("if(ed.n>1?'{n}","if(ed.n>1?'{n}") if False else None
