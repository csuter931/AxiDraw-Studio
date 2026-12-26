# 1.1.0: gang sheets
V='1.1.0'
r("const RELEASES=[\n","""const RELEASES=[
  ['1.1.0','2026-12-26',['Sheets: put many pieces on one sheet, packed for you, with quantities, gaps and turned pieces','Cut lines along the page, in a box, or following the outline of the art. A layer named Cut in your SVG is used as the cut line','Solid black 0.25 in dots in the corners for the laser','Cut files for the Fusion Pro camera and for the Helix red pointer','Names on or under each piece, off by default']],
""")
r("const outlineOn=n=>n.fill?","const outlineOn=n=>n.shape.kind==='cut'?false:n.fill?")
r("  for(const n of leaves(items)){const s=n.shape,k=penKey(s);let g=m.get(k);","  for(const n of leaves(items)){const s=n.shape,k=penKey(s);if(s.kind==='cut')continue;let g=m.get(k);")
r("  const d=devicePixelRatio||1,pm=penMap(),L=leaves(list).filter(n=>drawn(n)&&pm.get(penKey(n.shape))?.on);if(!L.length)return;","  const d=devicePixelRatio||1,pm=penMap();{const C=leaves(list).filter(isCut);if(C.length){c.save();c.strokeStyle='#e5007a';c.setLineDash([]);c.lineJoin='round';for(const n of C){const m=n.m,k=d*V.k,s=n.shape;if(!s.p2){s.p2=new Path2D();for(const l of s.lines){s.p2.moveTo(...l[0]);for(let i=1;i<l.length;i++)s.p2.lineTo(l[i][0],l[i][1])}}c.setTransform(k*m[0],k*m[1],k*m[2],k*m[3],d*V.x+k*m[4],d*V.y+k*m[5]);c.lineWidth=1.1/V.k/Math.hypot(m[0],m[1]);c.stroke(s.p2)}c.restore()}}\n  const L=leaves(list).filter(n=>drawn(n)&&pm.get(penKey(n.shape))?.on);if(!L.length)return;")
r("const made=(gen,shapes,gm,fill,id)=>({id:id||nid++,gen,gm,kids:flat(shapes,gm,fill)});","const made=(gen,shapes,gm,fill,id)=>{const o={id:id||nid++,gen,gm,kids:flat(shapes,gm,fill)},was=id&&items.find(q=>q.id===id);if(was&&was.tag)o.tag=was.tag;return o};")
# clicking a piece on a sheet takes its name along
r("pick(new Set([h.id]))}else drag.box=[p,p]});","pick(new Set(kin(h)))}else drag.box=[p,p]});")
r("pick(g.h==='page'?'page':g.h?new Set([g.h.id]):new Set())}","pick(g.h==='page'?'page':g.h?new Set(kin(g.h)):new Set())}")
# a layer named Cut is a cut line, not a drawing
r("{...n,fill:{...FILL}}:n;items=items.map(go)}","{...n,fill:{...FILL}}:n;const cl=n=>n.kids?{...n,kids:n.kids.map(cl)}:/^\\s*cut\\b/i.test(n.shape.layer.replace(/[_-]+/g,' '))?{id:n.id,m:n.m,shape:{...n.shape,kind:'cut',closed:false,p2:null}}:n;items=items.map(cl).map(go)}")
r("""  save((src.name.replace(/\\.[^.]+$/,'')||'plot')+'-lines.svg',""","""  {const C=cutLeaves();if(C.length)o+=`<g id="Cut" inkscape:groupmode="layer" inkscape:label="Cut" stroke="#e5007a" stroke-width="0.1">\\n${C.flatMap(n=>n.shape.lines.map(l=>moveLine(l,n.m))).map(l=>`<path d="M${l.map(q=>f(q[0]-x)+' '+f(q[1]-y)).join('L')}"/>`).join('\\n')}\\n</g>\\n`}
  save((src.name.replace(/\\.[^.]+$/,'')||'plot')+'-lines.svg',""")
r("['Artboard from the file']","['Artboard']")
r("/* ================= the shell: Make and Plot",open('gang.js').read()+"\n/* ================= the shell: Make and Plot")
