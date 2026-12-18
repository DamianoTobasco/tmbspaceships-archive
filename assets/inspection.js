/* Original sheets stay independent of the camera. A label on a TMB model can
 * also locate its parent on the original scan using the register's crops. */
(function () {
  'use strict';
  const icon = d => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>';
  const control = (name,path,act) => '<button type="button" title="'+name+'" aria-label="'+name+'" data-sheet="'+act+'">'+icon(path)+'</button>';
  const cap = (v,m) => Math.max(-m,Math.min(v,m));
  function drawing(info) {
    const {key,filing,post} = info;
    const panel=document.createElement('section');
    panel.className='sheet-view';
    panel.setAttribute('aria-label','Source comparison');
    const files = filing ? window.PAIS[filing.gp].figs.map((_,i)=>info.library+'/fig/'+filing.gp+'-'+i+'.png') :
      [post ? 'media/'+post.md[info.image].f : 'assets/models/reactor-drawing.webp'];
    if (!filing && !post) panel.classList.add('archive-art');
    panel.innerHTML = '<div class="sheet-bar"><strong></strong>'+
      (filing ? '<select aria-label="Patent sheet"></select>':'')+
      '<div>'+control('Zoom out of drawing','M5 12h14','out')+
      control('Zoom in on drawing','M5 12h14M12 5v14','in')+
      control('Fit whole drawing','M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6','fit')+
      '<a target="_blank" rel="noopener" title="Open full-size drawing" aria-label="Open full-size drawing">'+icon('M14 4h6v6M20 4 10 14M9 5H4v15h15v-5')+'</a></div></div>'+
      '<div class="paper" tabindex="0" role="group" aria-label="Drawing. Use plus and minus to zoom, arrow keys to pan and Home to reset."><img draggable="false" alt=""></div>'+
      '<div class="sheet-caption"><span></span><output></output></div>';
    const get=s=>panel.querySelector(s);
    const paper=get('.paper'),img=get('img'), picker=get('select');
    const study=filing?.study ? window.PAIS[filing.gp] : null;
    const title=study ? 'Archive diagram' : filing ? 'Patent drawing' : post ? 'Original drawing' : 'Archive illustration';
    get('strong').textContent=title;
    let zoom=1,x=0,y=0,grab,focus,loaded=false;
    function paint() {
      if (!loaded) return;
      const w=paper.clientWidth, h=paper.clientHeight;
      const turn=panel.dataset.rotated==='true';
      const aW=turn?img.naturalHeight:img.naturalWidth, aH=turn?img.naturalWidth:img.naturalHeight;
      const factor=Math.min(w/aW,h/aH);
      const iw=aW*factor, ih=aH*factor;
      if (focus) {
        const [a,b,c,d]=focus.crop, k=iw/1250;
        zoom=Math.min(9,Math.max(1,Math.min(w/(c*k),h/(d*k))*.82));
        x=zoom*(iw/2-(a+c/2)*k);
        y=zoom*(ih/2-(b+d/2)*k);
      }
      x=cap(x,Math.max(0,(iw*zoom-w)/2));
      y=cap(y,Math.max(0,(ih*zoom-h)/2));
      img.style.width=(turn?ih:iw)*zoom+'px';
      img.style.transform='translate(-50%,-50%) translate('+x+'px,'+y+'px)'+(turn?' rotate(90deg)':'');
      paper.classList.toggle('magnified',zoom>1.001);
      get('output').textContent=Math.round(zoom*100)+'%';
      get('[data-sheet=in]').disabled=zoom>=10;
      get('[data-sheet=out]').disabled=zoom<=1;
      get('.sheet-caption span').textContent=focus ? focus.source : (zoom>1 ? 'Drag to pan · Fit to reset' :
        filing ? info.id : post ? info.id+(info.canLocate?' · Select a label to locate its assembly':' · Original scan') : 'Archive schematic · No original sheet available');
    }
    function fit() { focus=null;zoom=1;x=y=0;paint(); }
    function scale(value,cx=0,cy=0) {
      focus=null;
      const next=Math.max(1,Math.min(10,value));
      x=cx+(x-cx)*next/zoom; y=cy+(y-cy)*next/zoom;
      zoom=next;paint();
    }
    function changeSheet(i) {
      loaded=false;
      img.alt=title+' for '+info.title+(filing ? ', '+picker.options[i].text : '');
      img.src=files[i];
      get('a').href=study ? study.figs[i] : files[i];
      if (study) get('a').title=get('a').ariaLabel='Open original source page';
      fit();
    }
    img.onload=()=>{loaded=true;paint();};
    if (filing) {
      if (study) picker.ariaLabel='Study diagram';
      files.forEach((_,i)=>picker.append(new Option(study?study.plates[i]:i?'Sheet '+i:'Front page',i)));
      picker.addEventListener('change',()=>showSheet(picker.selectedIndex));
    }
    function showSheet(i) {
      if (picker) picker.selectedIndex=i;
      const rotation=filing?.turn?.includes(i) ? 90 : 0;
      panel.dataset.rotated=String(rotation!==0);
      changeSheet(i);
    }
    showSheet(filing?.sheet || 0);
    panel.addEventListener('click',event=>{
      const action=event.target.closest('[data-sheet]')?.dataset.sheet;
      if(action==='fit') fit();
      if(action==='in' || action==='out') scale(zoom*(action==='in'?1.5:1/1.5));
    });
    paper.addEventListener('dblclick',event=>{
      const rect=paper.getBoundingClientRect();
      if (zoom>1) fit(); else scale(2.5,event.clientX-rect.left-rect.width/2,event.clientY-rect.top-rect.height/2);
    });
    paper.addEventListener('keydown',e=>{
      if (!['Home','+','=','-','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
      e.preventDefault();e.stopPropagation();focus=null;
      if(e.key==='Home')fit();
      else if(e.key.startsWith('Arrow')) {
        x+= e.key==='ArrowLeft'?40:e.key==='ArrowRight'?-40:0;
        y+= e.key==='ArrowUp'?40:e.key==='ArrowDown'?-40:0;
        paint();
      } else scale(zoom*(e.key==='-'?1/1.5:1.5));
    });
    paper.addEventListener('pointerdown',e=>{
      if(zoom<=1||!e.isPrimary) return;
      grab=[e.clientX-x,e.clientY-y];
      paper.setPointerCapture(e.pointerId);
    });
    paper.addEventListener('pointermove',e=>{
      if(!grab||!e.isPrimary) return;
      focus=null;x=e.clientX-grab[0];y=e.clientY-grab[1];paint();
    });
    paper.addEventListener('lostpointercapture',()=>{grab=null;});
    panel.locate=number=>{
      if (filing && info.library==='advanced') {
        const detail=window.ComponentData[key].extras.find(p=>p.n===number);
        const i=detail?.sheet ?? window.EngineeringNotes[key].parts[detail?.parent || number]?.sheet;
        if (Number.isInteger(i) && files[i] && i!==picker.selectedIndex) showSheet(i);
        return;
      }
      if (!post) return;
      const parent=window.ComponentData[key].extras.find(p=>p.n===number)?.parent || number;
      focus=window.EngineeringNotes[key].parts[parent];
      if (focus?.crop) paint(); else fit();
    };
    if (window.ResizeObserver) {
      const observer=new ResizeObserver(paint);
      observer.observe(paper);
      panel.dispose=()=>observer.disconnect();
    }
    panel.resize=paint;
    return panel;
  }
  function still(host,info,src,restore) {
    host.className='still-model';
    const img=new Image();
    img.alt=info.title+(src.includes('exploded')?' in exploded view':' in section');
    img.src=src;
    const controls=document.createElement('div');
    controls.className='still-tools';
    controls.innerHTML='<span>Static view'+(restore?'':' · WebGL unavailable')+'</span>'+
      '<select aria-label="Read component details"><option value="">Explore components</option></select>';
    const picker=controls.querySelector('select');
    const rows=window.ComponentGuide.parts(info.key,window.Pais3D.scenes[info.key].parts);
    rows.forEach(p=>picker.append(new Option(p.n+' · '+p.name,p.n)));
    picker.addEventListener('change',()=>{
      if(!picker.value) return;
      window.EngineeringReference.show(info,picker.value);
      picker.value='';
    });
    if(restore) {
      const button=document.createElement('button');
      button.type='button';button.textContent='Use 3D';
      button.addEventListener('click',restore);
      controls.append(button);
    }
    host.append(img,controls);
  }
  window.Inspection={drawing,still};
})();
