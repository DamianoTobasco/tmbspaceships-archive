/* Patent metadata, illustrated reading notes and independent Canvas2D schematics.
   Drawing numbers refer to the selected embodiments. Blueprints are explanatory. */
(function(){
  'use strict';
  const V=window.PaisViz, D=window.PAIS;
  const list=[
    {key:'cohen',gp:'DFD2019',no:'NIAC · 2019',sheet:0,study:true,
      title:'Direct Fusion Drive',short:'Fusion drive',summary:'Samuel Cohen · Princeton field-reversed configuration',status:'study',statusText:'Mission study · 2019',
      fig:'FIG. 1  /  ENGINE SECTION',stamp:'2019',
      plain:'A closed magnetic field would confine the fusion core. A separate stream of propellant travels along the open field lines around it, picks up energy and leaves through a magnetic nozzle.',
      focus:'Start at the feed on the right. Follow the outer plasma layer to the exhaust on the left. The magnetic topology in Figure 60 of the NASA report is drawn in the opposite direction.',
      note:'Princeton’s PFRC machines are plasma experiments. The drive, its performance projections and the proposed Pluto mission belong to the design study.',
      nums:[['Engine','Fig. 1'],['Power flow','Fig. 2'],['Shield','Fig. 27'],['Magnetic field','Fig. 60']]},
    {key:'rostoker',gp:'US6891911B2',no:'US 6,891,911 B2',sheet:14,turn:[16],
      title:'Field-reversed confinement',short:'FRC chamber',summary:'Rostoker, Binderbauer, Garate & Bystritskii · Plasma confinement',status:'lapsed',statusText:'Grant · expired',
      fig:'FIG. 25  /  CONFINEMENT CHAMBER',stamp:'2005',
      plain:'The patent describes a circulating plasma current strong enough to reverse the magnetic field near the axis. The resulting closed field lines form a confinement region inside an evacuated cylinder.',
      focus:'Compare the long coil on the centerline with the outer windings and paired mirror coils. The end guns and tangential ports point in different directions.',
      note:'Figure 25 describes a confinement device. A demonstration of field reversal alone would say little about energy gain or sustained fusion power.',
      nums:[['Chamber','310'],['Betatron coil','320'],['Mirror coils','330'],['Plasma layer','335']]},
    {key:'slough',gp:'US9082516B2',no:'US 9,082,516 B2',sheet:10,turn:[6,8,11],
      title:'Pulsed fusion thruster',short:'Pulse drive',summary:'John Slough · Magnetically compressed plasma',status:'granted',statusText:'US patent · 2015',
      fig:'FIG. 16  /  PULSED THRUST',stamp:'2015',
      plain:'Slough proposes sending a compact plasma target into a chamber where magnetic pulses drive metal bands inward. The compressed liner would heat, expand and provide propellant for the exhaust.',
      focus:'Read Figure 16 from injection to exhaust. Compare the direction of the moving target with the inward motion of the metal bands.',
      note:'The patent contains several configurations. This model follows the single-ended engine. Pulse timing and the luminous exhaust illustrate the proposed sequence.',
      nums:[['Target','1602'],['Chamber','1604'],['Throat','1608'],['Nozzle','1620']]},
    {key:'vera',gp:'EPJC2021',no:'EPJ C · 81, 677',sheet:0,study:true,
      title:'Casimir pillar array',short:'Pillar array',summary:'White, Vera, Han, Bruccoleri & MacArthur · Cavity study',status:'study',statusText:'Numerical study · 2021',
      fig:'FIG. 1  /  PILLAR ARRAY',stamp:'2021',
      plain:'Conducting plates flank a row of small pillars. The team investigated how inserting structures in the gap changes the calculated distribution of vacuum energy around them.',
      focus:'Trace the common leads between the cells and the measuring instrument. Compare the array with White’s separate 2025 power-cell patent.',
      note:'The published work describes a numerical calculation and early fabrication trials. A geometric resemblance to a warp metric does not demonstrate spacetime manipulation.',
      nums:[['Test layout','Fig. 1'],['Fabrication','Fig. 2'],['Method','Worldline numerics'],['Journal','EPJ C']]},
    {key:'davis',gp:'STAIF2006',no:'STAIF · 2006',sheet:0,study:true,
      title:'Squeezed-light experiment',short:'Optical bench',summary:'Eric Davis & Hal Puthoff · Proposed optical experiment',status:'study',statusText:'Laboratory proposal · 2006',
      fig:'FIG. 3  /  OPTICAL LAYOUT',stamp:'2006',
      plain:'A nonlinear crystal in an optical resonator is followed by a rotating mirror array. The authors ask whether a mirror could separate intervals of different field energy density in squeezed light.',
      focus:'Follow the light from the pump to the resonator and the mirror assembly. The split paths show a hypothesis about timing. The colors are explanatory.',
      note:'Optical squeezing is measurable. The authors’ proposed sorting of negative energy remains hypothetical, and the model supplies no experimental evidence for it.',
      nums:[['Setup','Fig. 3'],['Resonator','LiNbO₃'],['Proceedings','AIP 813'],['Pages','1362–1373']]},
    {key:'rueda',gp:'RH2005',no:'RH · 2005',sheet:0,study:true,
      title:'Vacuum inertia test',short:'Cavity balance',summary:'Alfonso Rueda & Bernhard Haisch · Resonator weighing proposal',status:'study',statusText:'Thought experiment · 2005',
      fig:'PAGE 9  /  WEIGHING SEQUENCE',stamp:'2005',
      plain:'Rueda and Haisch ask whether a cold conducting cavity would weigh more as a closed resonator than the sum of its separate walls. Their idealized test compares the two weighings.',
      focus:'Inspect the six faces as a closed volume, then open Exploded to see the pieces that would be weighed separately. A wave pattern illustrates one possible resonant mode.',
      note:'The authors describe the procedure in words. The instrument, mount and proportions are archive interpretations. The balance displays the measurement sequence without inventing a mass difference.',
      nums:[['Resonator','Rectangular'],['Test','Page 9'],['Mode energy','Eq. 15'],['Limits','Page 10']]},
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
    ['Bernhard Haisch, Alfonso Rueda & Hal Puthoff','A 1994 paper asks whether electromagnetic fluctuations in a vacuum could account for inertia. Rueda and Haisch later outlined the cavity weighing test shown here.','Physical Review A','https://pubmed.ncbi.nlm.nih.gov/9910287/'],
    ['Eric Davis & Hal Puthoff','The authors examine possible laboratory tests of negative energy densities and the limits imposed by quantum theory.','Institute for Advanced Studies at Austin','https://www.earthtech.org/publications/davis_STAIF_conference_1.pdf'],
    ['Harold White, Jerry Vera, Arum Han, Alexander Bruccoleri & Jonathan MacArthur','A numerical study of the vacuum around a patterned Casimir cavity compares the computed energy distribution with an Alcubierre metric. No spacecraft flew in this study.','European Physical Journal C','https://link.springer.com/article/10.1140/epjc/s10052-021-09484-z'],
    ['Stephanie Thomas, Michael Paluszek & Samuel Cohen','The Direct Fusion Drive study applies Princeton’s field-reversed configuration to a proposed Pluto mission. The design links a plasma experiment to a spacecraft concept.','NASA Innovative Advanced Concepts','https://ntrs.nasa.gov/citations/20190031807'],
    ['Norman Rostoker, Michl Binderbauer, Eusebio Garate & Vitaly Bystritskii','Their field-reversed configuration uses a plasma current to reverse the field inside the device. Compare its confinement geometry with McGuire’s coil layout.','Google Patents · US 6,891,911','https://patents.google.com/patent/US6891911B2/en'],
    ['John Slough','This proposal connects magnetic compression of plasma with both power generation and a directed exhaust for propulsion.','Google Patents · US 9,082,516','https://patents.google.com/patent/US9082516B2/en']
  ];
  function intro(){
    const timeline=[...list].sort((a,b)=>a.stamp.localeCompare(b.stamp)).map(d=>
      '<li class="pp-tl-'+(d.gp.startsWith('WO')?'n':'g')+'"><span class="pp-tl-d">'+D[d.gp].issued.slice(0,7)+'</span><span class="pp-tl-x">'+d.short+(d.study?' study':d.gp.startsWith('WO')?' application published':' patent granted')+'</span></li>').join('');
    return '<section class="pp-intro panel" id="intro"><div class="pp-intro-txt"><p class="eyebrow">Research library  /  2005–2025</p><h2 class="pp-h">Gravity, vacuum energy and fusion</h2><p>Explore eleven designs through six US patents, one international application and four research publications. Select a component to find its source and see which details the archive reconstructed.</p><p class="pp-small">These animations illustrate proposed operation. In Engineering details, open Research &amp; evidence to see what experiments measured and what remains unknown.</p><nav class="pp-jump" aria-label="Jump to a design">'+list.map((d,i)=>'<a href="#pais-'+d.key+'" data-jump="pais-'+d.key+'"><b>'+String(i+1).padStart(2,'0')+'</b>'+d.short+'</a>').join('')+'</nav></div><ol class="pp-tl" aria-label="Publication timeline">'+timeline+'</ol></section>';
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
    if(key==='cohen'){
      // The flow in Fig. 60 is mirrored here to match the cutaway in Fig. 1.
      for(const sign of [-1,1]){
        c.save();c.scale(1,sign);
        const wall='M-229 51L-187 19H-133L-115 46H25L44 19H93V35H38L20 62H-110L-128 35H-183L-229 65Z';
        curve(wall,white,wash,2);
        curve('M-181 28H-130L-112 54H23L41 28H91',blue);
        trace('M-179 28H-130L-112 54H23L41 28H91',gold,37);
        curve('M-227 101H209V27',blue,null,2);
        for(let j=0;j<12;j++){
          const x=-216+27*j, y=j<2?75:j>3&&j<10?72:45;
          curve('M'+x+' '+(y+10)+'V101',blue);
          coil(x,y,8,10);
        }
        for(let x of [-128,-42])rect(x,86,81,8,gold,wash,2);
        const path='M105 5H57C23 5 23 40 -45 40S-112 5 -147 5H-185L-285 29';
        curve(path,blue);trace(path,ice,89);
        const flux='M-125 0Q-45 68 35 0Z';
        curve(flux,violet,'rgba(182,153,255,.16)');
        oval(-45,15,44,9,violet);
        dot(-45+44*Math.cos(t*2.4),15+9*Math.sin(t*2.4),white,2.4);
        c.restore();
      }
      rect(-78,-119,13,74,white,well);
      trace('M-71 -115V-4',gold,64);
      rect(91,-30,30,60,white,wash,6);
      rect(121,-35,80,70,blue,wash,9);rect(201,-26,52,52,white,wash,7);
      for(let x of [135,141,147,168,174,180,186])curve('M'+x+' -34v68',blue);
      rect(220,-27,9,54,gold,wash,1);
      const pipe='M284 0H103';curve(pipe,white,null,7);curve(pipe,well,null,5);trace(pipe,ice,56);
      trace('M-177 0H-287',white,113);
      curve('M-274 -6L-287 0L-274 6',white);
      pin(-216,-75,'9   Nozzle coils',gold);pin(104,-13,'2   Gas box',ice);
      pin(-59,17,'7   Closed core',violet);pin(4,31,'8   Open flow',ice);
    } else if(key==='rostoker'){
      for(const sign of [1,-1]){
        c.save();c.scale(1,sign);
        curve('M-268 0v109h536V0',white,wash,2);
        for(const x of [-245,-216,-158,-129,-100,-32,32,100,129,158,216,245])coil(x,125,12,13);
        curve('M-195 57C-174 11 174 11 195 57C172 103 -172 103 -195 57Z',ice,'rgba(42,202,255,.15)');
        for(let j=0;j<3;j++){
          const b=14+j*9;
          trace('M-170 57C-131 '+(57-b)+' 131 '+(57-b)+' 170 57C133 '+(57+b)+' -131 '+(57+b)+' -170 57Z',ice,sign*25);
        }
        rect(219,47,72,14,blue,well);trace('M220 54H150',gold,68);
        c.restore();
      }
      rect(-267,-14,535,28,gold,well);
      for(let i=-260;i<265;i+=12)curve('M'+i+' -14l4 28',gold);
      for(const x of [-118,0,118]){oval(x,-82,12,12,white,well);dot(x,-82,gold,5)}
      pin(-128,-128,'325   Windings',gold);pin(231,-126,'330   Mirrors',gold);pin(-116,6,'320   Axial coil',blue);pin(95,64,'335   Plasma',ice);
    } else if(key==='slough'){
      const a=t*.22%1, crush=Math.min(1,Math.max(0,(a-.26)/.33));
      for(const dir of [1,-1]){
        c.save();c.scale(1,dir);
        curve('M-267 0v62h110V32h22v94H33Q78 126 112 16h12L276 85V0',null,wash);
        curve('M-267 0v62h110V32h22v94H33Q78 126 112 16h12L276 85',white,null,3);
        for(let j=0;j<3;j++)coil(-101+j*49,140,16,7);
        for(let j=0;j<4;j++)coil(-249+j*25,70,9,6);
        curve('M129 21L276 90',gold,null,3);
        if(a<.62)for(let j=0;j<3;j++){
          const x=(-93+j*42)*(1-crush)+(102+j*5)*crush,y=118-110*crush;
          curve('M'+x+' '+y+'h'+(28-21*crush),ice,null,5);
        }
        if(a>.59)for(let j=0;j<45;j++){
          const f=(a-.59)*2.45*j/45;
          dot(111+188*f,(8+f*47)*Math.sin(j*19),j%3?gold:white,2);
        }
        c.restore();
      }
      if(a<.63)oval(-223+333*Math.min(1,a/.56),0,30-20*crush,18-11*crush,ice,'#47cddd75');
      pin(-222,-57,'1606   Driver');pin(93,-60,'1608   Throat',ice);pin(-45,137,'708   Coils',gold);pin(219,59,'1620   Nozzle',gold);
    } else if(key==='vera'){
      rect(-52,-147,104,57,white,well);rect(-41,-135,57,33,blue);
      curve('M-38 -113h13q4 -34 9 0H12',ice);dot(-39+(52*t*.4)%52,-113,ice);
      for(let i=0;i<3;i++)dot(26+i*8,-116,white,2);
      curve('M33 -90v20H-191M33 -70H191',gold,null,2);
      for(const x of [-191,0,191]){
        curve('M'+x+' -70v141',gold,null,3);
        for(const dir of [-1,1]){
          const u=x+dir*56;
          rect(u-8,-36,16,128,white,wash);
          curve('M'+u+' 92v27m-14 0h28m-23 6h18m-14 6h10',blue);
        }
        for(const y of [-25,16,57]){
          curve('M'+x+' '+y+'l-25 20',gold,null,6);
          dot(x-25,y+20,white,3);
          for(let j=0;j<7;j++)dot(x+21+7*Math.sin(t*2+j),y-5+j*4,ice,1.3);
        }
      }
      pin(-190,-70,'Pickup bus',gold);pin(17,-114,'Scope',ice);pin(-247,56,'Grounded wall');pin(177,71,'Center pillars',gold);
    } else if(key==='davis'){
      rect(-286,-28,76,56,blue,wash);rect(-213,-12,17,24,gold,well);
      rect(-158,-23,120,46,blue,wash,22);
      curve('M-148 -18q-16 18 0 36M-48 -18q16 18 0 36',white,null,4);
      curve('M-196 0H36',gold,null,2);trace('M-193 0H30',white,72);
      c.save();c.translate(36,0);c.rotate(t*.74);
      for(let j=0;j<8;j++){rect(4,-4,66,8,white,wash);c.rotate(tau/8)}c.restore();
      oval(36,0,11,11,blue,well);
      for(let dir of [-1,1]){
        const col=dir===1?'#ffd866':'#ff806a';
        for(let i=0;i<9;i++){
          const f=(i+t*2.4)%9/9;oval(61+198*f,dir*(16+122*f),6,3,col,col);
        }
        label(dir===1?'−':'＋',270,dir*135,col,20);
      }
      pin(-247,-22,'Pump laser');pin(45,-44,'Mirror array',white);pin(-101,16,'Resonator',gold);pin(216,113,'Proposed path','#ffd866');
    } else if(key==='rueda'){
      const z=12+24*(.5-.5*Math.cos(1.2*t));
      rect(-196,-91,218,156,white,wash);
      rect(-183,-78,192,130,gold,well);
      for(let j=0;j<4;j++){
        let d='M-183 -13';
        for(let x=0;x<=192;x+=2)d+='L'+(x-183)+' '+(-13+54*Math.sin(Math.PI*x/192)*Math.cos(t*1.95+j*1.57));
        curve(d,ice,null,1.7);
      }
      rect(-218,67,261,10,blue,well);rect(-95,77,17,25,white);
      rect(-212,102,251,45,blue,wash);rect(-147,111,119,27,ice,well);label('ASSEMBLED',-88,125,ice,15);
      for(let i=0;i<6;i++)rect(112+(i%2)*10,-109+i*z,146,8,gold,wash);
      curve('M63 -121v236',blue);label('6 ×',184,131,gold,20);
      pin(-189,-42,'Conductor',gold);pin(189,-108,'Loose walls',gold);pin(-178,110,'Balance');pin(-66,-12,'Mode sketch',ice);
    } else if(key==='volfson'){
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
