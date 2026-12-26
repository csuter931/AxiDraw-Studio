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
