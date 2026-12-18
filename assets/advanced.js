/* Patent metadata, illustrated reading notes and independent Canvas2D schematics.
   Drawing numbers refer to the selected embodiments. Blueprints are explanatory. */
(function(){
  'use strict';
  const V=window.PaisViz, D=window.PAIS;
  const list=[
    {key:'volfson',gp:'US6960975B1',no:'US 6,960,975 B1',sheet:1,turn:[1,6],
      title:'Vacuum-pressure craft',short:'Vacuum craft',summary:'Boris Volfson · Counter-rotating field generators',status:'lapsed',statusText:'Grant · expired',
      fig:'FIG. 1  /  HULL SECTION',stamp:'2005',
      plain:'Volfson places two rotating assemblies between a superconducting outer shield and an insulated cabin. He proposes varying their magnetic flux to create a pressure difference across the craft.',
      focus:'Follow the two rotors around the central axis. The upper shell contains the crew stations. Power and life support sit below the deck.',
      note:'The section locates the machinery. The proposed change in vacuum pressure and the resulting thrust remain unverified.',
      nums:[['Hull section','Fig. 1'],['Rotation','Figs. 2A–B'],['Crew positions','14'],['Power source','11']]},
    {key:'haisch',gp:'US7379286B2',no:'US 7,379,286 B2',sheet:1,
      title:'Quantum vacuum loop',short:'Vacuum loop',summary:'Bernhard Haisch & Garret Moddel · Casimir channels',status:'lapsed',statusText:'Grant · expired',
      fig:'FIGS. 2 & 4  /  GAS CIRCUIT',stamp:'2008',
      plain:'A pump recirculates gas through narrow channels between bonded wafers. The inventors propose collecting radiation as the atoms enter the gaps and transferring the heat to an external load.',
      focus:'Trace the return tubing to the pump and look inside the array. The wafer detail is enlarged so the platinum bands and gas channels are visible.',
      note:'The gas loop requires pumping. Testing net energy production would require measuring that input, heat exchange with the surroundings and the usable output. The grant spells Haisch’s first name Bernard.',
      nums:[['Flow loop','Fig. 2'],['Wafer sections','Fig. 4'],['Circulator','22'],['Collector','24']]},
    {key:'tajmar',gp:'WO2007082324A1',no:'WO 2007/082324 A1',sheet:6,
      title:'Gravity field generator',short:'Gravity rotor',summary:'Martin Tajmar & Clovis de Matos · Dual rotation',status:'abandoned',statusText:'PCT application · ceased',
      fig:'FIG. 6  /  CRYOSTAT SECTION',stamp:'2007',
      plain:'A pair of superconducting bodies spins about horizontal axes while orbiting a common vertical axis. The authors propose that combining the motions would generate a gravitational field in the central recess.',
      focus:'The two rotation axes have different jobs. Watch the rim of each rotor turn as the pair travels around the recess above the coolant.',
      note:'A related experiment reported no anomalous signal above its detection threshold. The original international publication is in German. The reader provides a machine translation.',
      nums:[['Rotor axis','A'],['Orbital axis','R'],['Cryostat','3'],['Recess','6']]},
    {key:'white',gp:'US12302769B2',no:'US 12,302,769 B2',sheet:1,turn:[3,9,11,12,13,14],
      title:'Casimir power cell',short:'Casimir cell',summary:'Harold “Sonny” White · Limitless Space Institute',status:'granted',statusText:'US patent · 2025',
      fig:'FIGS. 1–2  /  PROBE AND CELL',stamp:'2025',
      plain:'Two conductive walls share a ground connection. An antenna between them connects to a measuring instrument. White proposes that the Casimir effect produces a voltage difference between the antenna and the walls.',
      focus:'Compare the schematic in Figure 1 with the scanning electron micrograph in Figure 2. The contacts, gaps and substrate become easier to distinguish at high magnification.',
      note:'A voltage reading alone cannot establish the energy source or the net power available to a load. The model illustrates the measurement arrangement.',
      nums:[['Conductors','102 / 104'],['Antenna','106'],['Cavity gap','108'],['Cell arrays','Figs. 6–7']]},
    {key:'mcguire',gp:'US9947420B2',no:'US 9,947,420 B2',sheet:10,turn:[1,2,3,4,5,6,7,8,9,10,11,12,13],
      title:'Compact fusion reactor',short:'Compact fusion',summary:'Thomas McGuire · Lockheed Martin magnetic confinement',status:'granted',statusText:'US patent · 2018',
      fig:'FIGS. 5–6  /  MAGNETIC CONFINEMENT',stamp:'2018',
      plain:'Internal coils and external windings shape a magnetic field around hot plasma. Heat injectors enter through the enclosure. McGuire proposes carrying heat out through a surrounding blanket to a power system.',
      focus:'Compare the plasma boundary in Figure 5 to the field lines in Figure 6. Look for the two rings inside the vacuum vessel and the mirror coils at the ends.',
      note:'This design requires fusion fuel and input power. A useful reactor would need measured confinement, heat recovery and a complete energy balance.',
      nums:[['Plasma','310'],['Mirror coils','160'],['Coil shields','Fig. 7'],['Enclosure','Fig. 8']]}
  ];
  const reading=[
    ['Bernhard Haisch, Alfonso Rueda & Hal Puthoff','A 1994 paper asks whether electromagnetic fluctuations in a vacuum could account for inertia. This is the research connection behind Haisch’s work.','Physical Review A','https://pubmed.ncbi.nlm.nih.gov/9910287/'],
    ['Eric Davis & Hal Puthoff','The authors examine possible laboratory tests of negative energy densities and the limits imposed by quantum theory.','Institute for Advanced Studies at Austin','https://www.earthtech.org/publications/davis_STAIF_conference_1.pdf'],
    ['Harold White, Jerry Vera, Arum Han, Alexander Bruccoleri & Jonathan MacArthur','A numerical study of the vacuum around a patterned Casimir cavity compares the computed energy distribution with an Alcubierre metric. No spacecraft flew in this study.','European Physical Journal C','https://link.springer.com/article/10.1140/epjc/s10052-021-09484-z'],
    ['Stephanie Thomas, Michael Paluszek & Samuel Cohen','The Direct Fusion Drive study applies Princeton’s field-reversed configuration to a proposed Pluto mission. The design links a plasma experiment to a spacecraft concept.','NASA Innovative Advanced Concepts','https://ntrs.nasa.gov/citations/20190031807'],
    ['Norman Rostoker, Michl Binderbauer, Eusebio Garate & Vitaly Bystritskii','Their field-reversed configuration uses a plasma current to reverse the field inside the device. Compare its confinement geometry with McGuire’s coil layout.','Google Patents · US 6,891,911','https://patents.google.com/patent/US6891911B2/en'],
    ['John Slough','This proposal connects magnetic compression of plasma with both power generation and a directed exhaust for propulsion.','Google Patents · US 9,082,516','https://patents.google.com/patent/US9082516B2/en']
  ];
  function intro(){
    const timeline=[...list].sort((a,b)=>a.stamp.localeCompare(b.stamp)).map(d=>
      '<li class="pp-tl-'+(d.gp.startsWith('WO')?'n':'g')+'"><span class="pp-tl-d">'+D[d.gp].issued.slice(0,7)+'</span><span class="pp-tl-x">'+d.short+(d.gp.startsWith('WO')?' application published':' patent granted')+'</span></li>').join('');
    return '<section class="pp-intro panel" id="intro"><div class="pp-intro-txt"><p class="eyebrow">Patent library  /  2005–2025</p><h2 class="pp-h">Gravity, vacuum energy and fusion</h2><p>Four US patents and one international application describe five ways to manipulate fields, matter and energy. Explore the machines, then follow a numbered component back to its drawing and the inventor’s description.</p><p class="pp-small">These animations illustrate proposed operation. In Engineering details, open Research &amp; evidence to see what experiments measured and what remains unknown.</p><nav class="pp-jump" aria-label="Jump to a filing">'+list.map((d,i)=>'<a href="#pais-'+d.key+'" data-jump="pais-'+d.key+'"><b>0'+(i+1)+'</b>'+d.short+'</a>').join('')+'</nav></div><ol class="pp-tl" aria-label="Publication timeline">'+timeline+'</ol></section>';
  }
  function researchers(){
    return '<section class="panel pp-section" id="researchers"><div class="panel-head"><h2><span class="ph-k">Related research</span><span class="ph-sub">Papers, studies and patents</span></h2></div><div class="ap-reading">'+reading.map(([name,desc,title,url])=>'<a target="_blank" rel="noopener" href="'+url+'"><b>'+V.esc(name)+'</b><p>'+V.esc(desc)+'</p><small>'+V.esc(title)+' ↗</small></a>').join('')+'</div></section>';
  }
  for(const item of list){
    const {short,fig,no,stamp,key}=item;
    item.viz={hand:short,no,stamp,fig,figShort:fig.split('  /')[0],layout(){},draw:(ctx,s,t)=>draw(ctx,s,t,key)};
  }
  V.list=list;
  window.AdvancedPhysics={intro,researchers,labels:Object.fromEntries(list.map(d=>[d.key,[d.title,d.summary,d.short]]))};

  // All drawings share a plan area in diagram coordinates. Leaders reflow on narrow screens.
  function draw(c,s,t,key){
    const narrow=s.W<640, tau=2*Math.PI, sx=Math.min((s.W-24)/(narrow?642:1070),(s.H-65)/(narrow?448:330));
    const blue='#89d3ff',white='#e9f6ff', ice='#5cf3de',gold='#ffb46d',violet='#c5b4ff',well='#0d2860',wash='rgba(109,202,255,.12)';
    c.save();c.translate(s.W/2,s.H/2+6);c.scale(sx,sx);
    c.lineCap='round';c.lineJoin='round';
    function shape(stroke,fill,width=1.6){
      if(fill){c.fillStyle=fill;c.fill()}
      if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke()}
    }
    function curve(d,col,fill,width){c.beginPath();const p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p)}if(col){c.lineWidth=width||1.5;c.strokeStyle=col;c.stroke(p)}}
    function oval(x,y,w,h,col,fill,width){c.beginPath();c.ellipse(x,y,w,h,0,0,tau);shape(col,fill,width)}
    function rect(x,y,w,h,col,fill,r=3){c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);shape(col,fill)}
    function dot(x,y,color,r=3){oval(x,y,r,r,null,color)}
    function trace(d,col,rate=27){c.save();c.setLineDash([5,12]);c.lineDashOffset=-t*rate;curve(d,col,null,2.6);c.restore()}
    function label(str,x,y,col=white,sz=13,align='center'){
      c.textAlign=align;c.textBaseline='middle';c.font=V.mono(sz);c.fillStyle=col;c.fillText(str,x,y);
    }
    function coil(x,y,rx,ry){
      rect(x-rx,y-ry,rx*2,ry*2,gold,'#542e37',4);
      for(let i=-rx+4;i<rx;i+=4)curve('M'+(x+i)+' '+(y-ry+2)+'v'+(2*ry-4),gold);
    }
    const labels=[];
    const pin=(x,y,caption,col=blue)=>labels.push({x,y,caption,col});
    if(key==='volfson'){
      for(const [rx,ry,color] of [[280,145,white],[273,139,blue],[261,130,blue],[222,105,white],[212,96,blue]])oval(0,0,rx,ry,color,rx===280?wash:null,2);
      for(const dir of [-1,1]){
        c.save();c.scale(1,dir);
        for(let k=0;k<30;k++){
          const a=.065+((k+t*dir*1.6+3000)%30)/30*(Math.PI-.13);
          const x=243*Math.cos(a),y=117*Math.sin(a);
          c.save();c.translate(x,y);c.rotate(Math.atan2(117*Math.cos(a),-243*Math.sin(a)));coil(0,0,6,10);c.restore();
        }
        curve('M-212 0 Q-200 65 -105 82 M212 0 Q200 65 105 82',blue);
        rect(-20,19,40,57,white,well,12);rect(-7,75,14,35,white,well);
        for(let j=0;j<5;j++)curve('M-18 '+(34+6*j)+'h36',blue);
        trace('M-257 0 A257 128 0 0 0 257 0',ice,dir*54);
        c.restore();
      }
      rect(-218,-6,436,12,white,well);
      for(const a of [-1,1]){
        c.save();c.scale(a,1);curve('M74 -9v-19h29l10 -25h7l-9 33H87v11 M52 -6v-39l16 9v5H54',ice,null,3);
        rect(51,18,67,40,blue,well);for(let j=0;j<7;j++)rect(56+j*8,22,4,32,ice);c.restore();
      }
      pin(-202,-100,'1   Outer shield');pin(85,-29,'14   Crew deck',ice);pin(-95,109,'7   Lower rotor',gold);pin(89,41,'11   Power unit');
    } else if(key==='haisch'){
      // Gas travels into the manifold and returns from both exposed wafer edges.
      oval(0,-21,172,117,blue,wash,3);oval(0,-21,165,111,blue);
      rect(-116,-75,232,114,white,well);
      for(let j=-9;j<=9;j++){
        const x=11.5*j;
        rect(x-2.5,-74,5,112,blue,wash,0);
        for(let k=-2;k<=2;k++)rect(x+3,-19+21*k,5,8,null,gold,0);
        for(let dir of [-1,1])dot(x+5.5,-20+dir*((t*34+j*3+200)%52),ice,1.7);
      }
      rect(-101,-26,202,13,white,well);
      const route='M-60 124H-207Q-231 124 -231 97V-123Q-231 -151 -204 -151H-25Q0 -151 0 -126V-20';
      const out='M0 40V65H194Q223 65 223 96Q223 124 196 124H60';
      for(const d of [route,out]){curve(d,blue,null,10);curve(d,well,null,7);trace(d,ice,75)}
      trace('M0 -20H-99M0 -20H102',ice);
      oval(0,-20,14,14,gold,well,3);dot(0,-20,ice,6);
      rect(-60,104,120,40,white,well,12);
      c.save();c.translate(0,124);c.rotate(-t*2.8);
      for(let j=0;j<6;j++){curve('M0 0Q8 -7 15 0',ice,null,3);c.rotate(tau/6)}c.restore();
      curve('M165 -46H285 M165 -3H285',gold,null,4);
      for(let i=0;i<9;i++)rect(198+i*10,-65,5,80,gold,wash);
      pin(-103,-68,'10   Channel array');pin(225,-49,'26   Heat exchanger',gold);pin(-39,124,'22   Circulator',ice);pin(138,30,'24   Water bath');
    } else if(key==='tajmar'){
      rect(-209,-109,418,246,white,wash,8);rect(-198,-98,396,224,blue,well,4);
      rect(-193,26,386,96,blue,wash);
      for(let k=0;k<34;k++){const x=-185+((k*37)%374),y=106-((t*14+k*21)%113);oval(x,y,2,2,blue)}
      curve('M-46 -109V1H46V-109',white,null,3);
      curve('M0 -153V149','#799dcc');trace('M0 0V-96',violet,18);
      oval(0,-132,83,12,blue,null,2);dot(83*Math.cos(t),-132+12*Math.sin(t),ice,5);
      for(let sign of [-1,1]){
        c.save();c.scale(sign,1);
        rect(92,-81,64,83,blue,wash,6);
        coil(123,-81,33,8);coil(123,2,33,8);
        for(let j=-1;j<2;j++)oval(124+j*4,-39,12,31,ice,well,2.5);
        for(let j=0;j<9;j++){
          const a=j*tau/9+t*2.75*sign;dot(128+12*Math.cos(a),-39+31*Math.sin(a),white,2.4);
        }
        curve('M63 -39h128',white);c.restore();
      }
      pin(-133,-39,'1   Rotor',ice);pin(124,-81,'5   Drive coils',gold);pin(-152,81,'4   Coolant');pin(44,-2,'6   Recess',violet);
    } else if(key==='white'){
      // Side projection of the three antenna posts between two walls, following Figs. 1–2.
      const ground=x=>curve('M'+x+' 81v41m-17 0h34m-28 7h22m-16 7h10',white,null,2.1);
      for(const x of [-156,156]){
        rect(x-17,-89,34,174,blue,wash);ground(x);
        for(let j=0;j<13;j++)curve('M'+(x-15)+' '+(-70+j*12)+'l30 -14',blue);
      }
      for(let i=-1;i<=1;i++)rect(i*48-5,-83,10,160,gold,'#553739',1);
      curve('M-48 -84H48 M0 -84V-140H185V-86H201',gold,null,3);
      rect(202,-114,95,89,white,well);rect(214,-101,71,48,blue);
      curve('M220 -75h57',blue);dot(220+56*(t*.4%1),-75,ice);
      for(const x of [218,237,256])oval(x,-39,4,4,white);
      curve('M284 -25v28m-10 0h20m-15 5h10',white);
      for(let x of [-95,95]){
        for(let i=0;i<9;i++)for(let j=0;j<9;j++)dot(x+(j-4)*8,-55+i*14,ice,1.25+.7*Math.sin(t*2+i*.7+j*.4));
      }
      curve('M-138 89v9h276v-9',violet);label('108',0,112,violet,14);
      pin(-154,-60,'102   Ground');pin(246,-106,'Probe',ice);pin(-45,39,'106   Antenna',gold);pin(159,52,'104   Ground');
    } else {
      for(let sign of [-1,1]){
        c.save();c.scale(1,sign);
        curve('M-272 0l22 45h-44v25h81l43 47h340l43 -47h81V45h-44l22 -45',blue,wash,2);
        curve('M-258 0l20 34h48l49 65h282l49 -65h48l20 -34',white,null,2);
        for(const x of [-204,-128,-58,0,58,128,204])coil(x,Math.abs(x)>190?72:119,13,8);
        for(let dx of [-76,76]){
          oval(dx,59,29,29,blue,well,2.5);oval(dx,59,21,21,white);coil(dx,59,12,12);
        }
        for(let k=0;k<5;k++){
          const dy=2+k*4;
          curve('M-252 '+dy+' Q-200 '+(8+dy)+' -144 '+dy+' Q-75 '+(26+dy)+' -29 '+dy+' Q0 '+(dy+5)+' 29 '+dy+' Q75 '+(26+dy)+' 144 '+dy+' Q200 '+(dy+8)+' 252 '+dy,violet);
        }
        c.restore();
      }
      for(let side of [-1,1]){
        c.save();c.scale(side,1);curve('M39 -148L16 -40',white,null,10);curve('M39 -148L16 -40',well,null,6);trace('M39 -148L5 -6',ice,66);c.restore();
      }
      const contour='M-254 0Q-192 -25 -136 -8Q-60 -6 0 -60Q60 -6 136 -8Q192 -25 254 0Q192 25 136 8Q60 6 0 60Q-60 6 -136 8Q-192 25 -254 0Z';
      curve(contour,ice,'rgba(104,246,239,.19)',2);trace(contour,white,62);
      for(let i=0;i<95;i++){const f=i*43+.33*t;dot(Math.cos(f)*128,Math.sin(i*43+t*1.5)*21*Math.pow(1-Math.abs(Math.cos(f)),1.2),white,1.6)}
      pin(-77,-59,'140   Inner coils',gold);pin(38,-132,'170   Injector',ice);pin(-202,72,'160   Mirror coils',gold);pin(7,28,'310   Plasma',ice);
    }
    labels.forEach(({x,y,caption,col},i)=>{
      const side=i%2?1:-1,up=i<2?-1:1;
      let tx=side*(narrow?165:332),ty=up*(narrow?192:110);
      c.lineWidth=1.3;
      if(narrow)curve('M'+x+' '+y+' L'+tx+' '+(ty-up*17),col);
      else curve('M'+x+' '+y+'L'+side*310+' '+ty+'H'+(tx-side*10),col);
      dot(x,y,col,3.4);
      label(caption,tx,ty,col,narrow?19:Math.min(16,Math.max(12,12/sx)),narrow?'center':side===1?'left':'right');
    });
    c.restore();
  }
})();
