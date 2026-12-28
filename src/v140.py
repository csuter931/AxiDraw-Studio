# 1.4.0: pictures you can plot in an evening: mixed pens, a time limit, joined strokes, small lifts
V='1.4.0'
r("const RELEASES=[\n","""const RELEASES=[
  ['1.4.0','2026-12-28',['Color pictures mix your real pens. The darkest pen draws detail through the whole picture, and the others add color over it','Choose the pens yourself, or let Studio pick the ones that mix closest','A time limit for pictures. The drawing opens up evenly until it fits','Strokes that end next to each other are joined, so the pen lifts far less often','New look: Dashes','More detail where the picture is busy, like faces','Small lifts for short hops, under Speed. Off until you turn it on']],
""")
r("bright:0,contrast:10,mid:0,clar:25,soft:0,ink:75,q:1,","bright:0,contrast:10,mid:0,clar:25,soft:0,ink:75,q:1,time:120,")
# ---- small lifts
r("const penMs=up=>Math.round(50+Math.abs(num('up')-num('down'))*(up?4.5:6)+num('settle')+(up?0:penWait));","""const LOW=10,HOP=6,lowHops=()=>$('lowhop').checked;
/* a small lift goes a tenth of the servo's range above the paper, never higher than the full lift */
const lowAt=()=>{const u=num('up'),d=num('down');return d+Math.sign(u-d)*Math.min(Math.abs(u-d),LOW)};
const penMs=(up,low)=>Math.round(50+Math.min(Math.abs(num('up')-num('down')),low?LOW:999)*(up?4.5:6)+num('settle')+(up?0:penWait));""")
r("const ms=strokes.map(l=>{const t=hop(pos,l[0])+penMs(false)+dur(motion(l,v,ACC_D))+penMs(true);pos=l[l.length-1];return t});","const near=i=>lowHops()&&i>=0&&i+1<strokes.length&&Math.hypot(strokes[i][strokes[i].length-1][0]-strokes[i+1][0][0],strokes[i][strokes[i].length-1][1]-strokes[i+1][0][1])<HOP,low=strokes.map((l,i)=>near(i)),ms=strokes.map((l,i)=>{const t=hop(pos,l[0])+penMs(false,low[i-1])+dur(motion(l,v,ACC_D))+penMs(true,low[i]);pos=l[l.length-1];return t});")
r("prev={g,strokes,ms,back:0,","prev={g,strokes,ms,low,back:0,")
r("async function lift(up){push(`SP,${up?1:0},${penMs(up)}`,penMs(up));penUp=up;await room()}","""let atLow=false;
async function lift(up,low=false){if(up){if(low!==atLow){push('SC,4,'+Math.round(9855+179.76*(low?lowAt():num('up'))),0);atLow=low}push(`SP,1,${penMs(true,low)}`,penMs(true,low))}else push(`SP,0,${penMs(false,atLow)}`,penMs(false,atLow));penUp=up;await room()}""")
r("await b.cmd('SC,12,1079');\n","await b.cmd('SC,12,1079');atLow=false;\n")
r("rest=await run(motion(rest,p.v,ACC_D),true);await lift(true);if(!rest)break}","rest=await run(motion(rest,p.v,ACC_D),true);await lift(true,!rest&&!job.pause&&p.low[si]);if(!rest)break}\n            else if(atLow){await drain();await penTo(true)}")
r("'down','open2','travel'])$(k).disabled=!!job;","'down','open2','travel','lowhop'])$(k).disabled=!!job;")
