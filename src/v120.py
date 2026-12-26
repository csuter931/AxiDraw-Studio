# 1.2.0: pictures drawn in 19 looks, picked by eye, and a starter for making art with Claude
V='1.2.0'
r("const RELEASES=[\n","""const RELEASES=[
  ['1.2.0','2026-12-26',['Pictures: 19 looks, shown on your own picture so you can pick by eye, with a rough plot time for each','Crop a picture, clear its background, or leave the light areas blank','Any look can have ink outlines on top','Idea: build a prompt, edit it, and take it to Claude or an image generator. Then drop the file on the page or paste it','Paste SVG code or an image straight onto the page','The one-line look finds a much cleaner path']],
""")
# ---- adding a picture opens the picker first
r("tab('create');busy(()=>put(made({type:'photo',p},photoShapes(photoP(p)),IDM,null)))}","openLooks(p,null,blank)}")
r("if(!art)newDoc(f.name);const im=photos.get(id)","const blank=!art;if(!art)newDoc(f.name);const im=photos.get(id)")
r("bright:0,contrast:10,soft:2,invert:dark,pen,","bright:0,contrast:10,soft:2,bare:0,clear:0,crop:null,edge:false,invert:dark,pen,")
a=s.index("let slFor='';\nfunction photoSliders(p){");b=s.index("/* ================= fills =================",a);s=s[:a]+"let slFor='';\n\n"+s[b:]
r("(picked()[0].gen.type==='text'?'Text':'Photo')","(picked()[0].gen.type==='text'?'Text':'Picture')")
r("'Photo to lines: '+h.name:'Photo to lines';$('addphoto').textContent=h?'Add another photo':'Add a photo';","h.name:'';")if "$('photohead').textContent=h?'Photo to lines: '+h.name:'Photo to lines';$('addphoto').textContent=h?'Add another photo':'Add a photo';" in s else None
r("/* ================= the shell: Make and Plot",open('pics.js').read()+open('idea.js').read()+"\n/* ================= the shell: Make and Plot")
r("Add text or a photo from the left.","Add text, a picture or an idea from the left.")
