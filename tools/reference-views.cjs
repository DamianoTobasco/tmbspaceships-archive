/* The renderer and anchors both come from the live scene. Labels remain
   searchable vector type in the PDF. Run from build-references.py. */
const {chromium} = require('playwright');
const path = require('node:path'), fs = require('node:fs');
const dir = process.argv[2], base = process.argv[3] || 'http://127.0.0.1:8392/';
const save = (file, data) => fs.writeFileSync(path.join(dir,file), Buffer.from(data.split(',')[1],'base64'));
(async()=>{
  const browser = await chromium.launch({channel:process.env.PDF_BROWSER || 'chrome',args:['--enable-unsafe-swiftshader']});
  try {
    const p = await browser.newPage({viewport:{width:1536,height:960},deviceScaleFactor:1,reducedMotion:'reduce'});
    p.on('pageerror',err=>console.error(err.message));
    await p.addInitScript(()=>{
      const ctx = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function(k,opts) {
        return ctx.call(this,k,k==='webgl'?{...opts,preserveDrawingBuffer:true}:opts);
      };
    });
    const books=[];
    for(const file of ['index.html','pais.html','advanced.html']){
      if(process.env.GUIDE_PAGE && process.env.GUIDE_PAGE!==file) continue;
      await p.goto(base+file+'?viz=bp&still=1&exhibit='+(file==='index.html'?'reactor':file==='pais.html'?'craft':'volfson'));
      await p.evaluate(()=>document.fonts.ready);
      if(file==='index.html'){
        const reactor=await p.evaluate(()=>document.getElementById('reactor').toDataURL('image/png'));
        save('reactor.png',reactor);
      }
      if(!await p.evaluate(()=>!!window.ResearchData))
        await p.addScriptTag({url:'assets/research-data.js'});
      const docs=await p.evaluate(()=>Object.keys(Pais3D.scenes).map(key=>{
        const x=Hero3D.reference(key), f=x.filing, s=Pais3D.scenes[key];
        return {key,name:x.name,title:x.title,index:x.index,id:x.id,fig:s.fig,claim:s.claim,
          note:EngineeringNotes[key],assembly:s.assembly.groups,research:ResearchData[key],parts:s.parts,steps:s.steps,guide:ComponentData[key],ideas:MaterialIdeas.parts[key],
          original:f?{document:f.gp,study:!!f.study,src:PAIS[f.gp].src,sourcePage:PAIS[f.gp].figs[0],title:PAIS[f.gp].title,library:x.library,inventor:PAIS[f.gp].inventor,sheet:f.sheet,turn:f.turn,figs:PAIS[f.gp].figs.length}:
            x.post?{image:x.post.md[x.image].f,post:x.post.id}:{},sources:MaterialIdeas.sources};
      }));
      for(const doc of docs) {
        const sheets = [{name:'Overview',ids:doc.parts.map(pt=>pt.n)},...doc.guide.groups,
          {name:'Exploded',exploded:true,ids:doc.assembly.map((_,i)=>String.fromCharCode(65+i))}];
        doc.views=[];
        for(const [i,g] of sheets.entries()){
          const view=await p.evaluate(async ({key,g,i})=>{
            const s=Pais3D.scenes[key], pts=ComponentGuide.parts(key,s.parts);
            const container=document.createElement('div');
            container.style.cssText='position:fixed;left:-4000px;top:0;width:920px;height:600px;';
            document.body.appendChild(container);
            const old = ComponentGuide.mount;
            let points;
            // Use scene-projected coordinates, including the phase of moving features.
            ComponentGuide.mount=()=>({
              frame:(w,h,project)=>{points=g.ids.map(n=>{
                const pt=project(g.exploded?g.ids.indexOf(n):pts.findIndex(p=>p.n===n));
                if(!pt)throw Error('Missing point '+key+' / '+n+' in '+g.name);
                return {n,x:pt.x/w,y:pt.y/h};
              });},
              fit:(w,h)=>[.89*w,.89*h], section(){}, select(){}, show(){}
            });
            const modes=s.cutModes, def=s.defaultMode, cam=s.cam;
            let mode=modes.findIndex(m=>m.cut&&!m.qt&&!m.side);
            if(mode===-1)mode=def||0;
            if(key==='tmb-pump'&&i>0)mode=['Inlet','Feed path'].includes(g.name)?4:3;
            if(i>0&&i%2&&modes[def||0].cut&&!modes[mode].side&&!pts.some(p=>g.ids.includes(p.n)&&p.cut==='full'))mode=def||0;
            if(g.exploded)mode=s.assembly.mode;
            s.defaultMode=mode;
            if(i>0&&!g.exploded)s.cam={...cam,yaw:cam.yaw*(i%2?1.38:.61),pitch:cam.pitch*(i%2?.79:1.26)};
            const model=Pais3D.create(container,key,{compact:true,keep:true,labels:true,exploded:g.exploded,spread:100});
            const cv=container.querySelector('canvas');
            cv.style.cssText='display:block;position:absolute;left:0;top:0;width:920px;height:600px;';
            model.start();
            await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
            if(model.failed()||!points)throw Error('No WebGL frame for '+key+' / '+g.name);
            const canvas=document.createElement('canvas');
            canvas.width=1564;canvas.height=1020;
            const c=canvas.getContext('2d');c.fillStyle='#0a1a2a';c.fillRect(0,0,1564,1020);
            c.imageSmoothingQuality='high';c.drawImage(cv,0,0,1564,1020);
            const out={points,mode:modes[mode].label,frame:canvas.toDataURL('image/jpeg',.92)};
            model.destroy();container.remove();ComponentGuide.mount=old;s.defaultMode=def;s.cam=cam;
            return out;
          },{key:doc.key,g,i});
          const asset=doc.key+'-'+i+'.jpg';
          save(asset,view.frame);delete view.frame;
          const record={...view,name:g.name,asset};
          if (g.exploded) doc.exploded=record;
          else doc.views.push(record);
        }
        books.push(doc);
        console.log(doc.key, doc.views.length+1,'illustrations');
      }
    }
    const expected = process.env.GUIDE_PAGE ? (process.env.GUIDE_PAGE==='advanced.html' ? 11 : 5) : 21;
    if(books.length!==expected)throw Error('Incomplete guide set');
    fs.writeFileSync(path.join(dir,'books.json'),JSON.stringify(books,null,2));
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
