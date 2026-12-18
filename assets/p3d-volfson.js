/* US6960975B1, Fig 1. Body-fixed view. Upper and lower carriers have
   independent phases. Three latitude bands of 12 + 22 + 28 coils on each
   side realize the text's 124-coil example. All dimensions are illustrative. */
(function(){
  'use strict';
  const P=window.Pais3D;
  if(!P)return;
  const smooth=P.smooth;
  // Track the nearest intact winding in a row at a cutaway inspection station.
  function winding(row,side,left,offset=0){
    const [r,y,n]=[[.5,1.013,12],[1.14,.82,22],[1.654,.382,28]][row];
    const pitch=2*Math.PI/n;
    return phase=>{
      const a=phase[side>0?0:1]||0;
      const st=left?-Math.PI+pitch*.81:-pitch*.81;
      const ang=a+pitch*Math.round((st-a)/pitch);
      return [(r+offset)*Math.cos(ang),y*side,(r+offset)*Math.sin(ang)];
    };
  }
  P.scenes.volfson={
    title:'Space vehicle propelled by the pressure of inflationary vacuum state',
    fig:'Fig. 1 · Two coil carriers inside a superconducting shell. Row layout and finishes inferred',
    cam:{yaw:.22,pitch:.205,sway:.115,yawNarrow:.42},
    fit:{hw:2.05,hh:1.39},
    cutModes:[{label:'Half section',cut:1,qt:0},{label:'Sector cut',cut:1,qt:1},{label:'Closed shield',cut:0,qt:0}],
    assembly:{hw:4.52,hh:3.03,mode:0,groups:[
      {name:'Outer shield',ref:'1',move:[-2.23,1.506,-.15],members:['1','1a']},
      {name:'Upper carrier',ref:'8',move:[2.13,1.365,0],members:['5','6','8','8a','8b']},
      {name:'Lower carrier',ref:'9',move:[2.13,-1.3,0],members:['7','9','9a']},
      {name:'Thermal shell',ref:'2',move:[-2.24,-1.69,0],members:['2','3','4','3a','4a']},
      {name:'Drive & deck',ref:'5a',at:[0,.43,.1],move:[2.43,0,.15],members:['5a','5b','5c','13','13a','14','14a']},
      {name:'Utilities',ref:'11',move:[-.56,.344,.68],members:['11','11a','12','12a','12b']}
    ]},
    glsl:`
#define FAR 18.
#define GLOWK 2.1
float slice(vec3 p){return p.z-2.7*(1.-uCut)-abs(p.x)*uB.w*.63;}
float oval(float r,float y,vec2 size){return (length(vec2(r,y)/size)-1.)*size.y;}
void hit(inout vec2 h,float d,float m){if(d<h.x) h=vec2(d,m);}
// Local coordinates of one radial solenoid. Angle measured from the vertical.
vec3 cell(float r,float y,float a,float count,vec2 loc,vec2 dir){
  a=mod(a+PI/count,TAU/count)-PI/count;
  vec2 q=vec2(r*cos(a),y)-loc;
  return vec3(q.x*dir.y-q.y*dir.x,dot(q,dir),r*sin(a));
}
void coil(inout vec2 h,vec3 q,float c){
  float r=length(q.xz);
  float y=abs(q.y);
  hit(h,max(c,sdBox2(vec2(r-.084,y),vec2(.028,.074))-.004),4.);
  hit(h,max(c,length(vec2(r-.085,y-.078))-.013),5.);
  hit(h,max(c,max(r-.118,abs(y-.084)-.009)),3.);
  hit(h,max(c,max(r-.035,y-.12)),6.);
}
void rotor(inout vec2 h,vec3 p,float dir,float phase){
  float c=max(slice(p),.021-p.y*dir);
  float r=length(p.xz), y=p.y*dir, a=atan(p.z,p.x+.00001)-phase;
  float d=oval(r,y,vec2(1.8,1.06));
  hit(h,max(c,abs(d)-.014),2.);
  hit(h,max(c,sdBox2(vec2(r-1.777,y-.065),vec2(.039,.029))-.006),3.);
  if(abs(d)<.34 && c<.35){
    coil(h,cell(r,y,a,12.,vec2(.5,1.013),vec2(.172,.985)),c);
    coil(h,cell(r,y,a,22.,vec2(1.14,.82),vec2(.437,.899)),c);
    coil(h,cell(r,y,a,28.,vec2(1.654,.382),vec2(.829,.559)),c);
  }
}
vec2 map(vec3 world){
  vec3 p=placed(world,1.);
  float c=slice(p),r=length(p.xz),y=abs(p.y);
  float d=oval(r,y,vec2(2.,1.245));
  vec2 h=vec2(max(c,abs(d)-.021),1.);
  hit(h,max(c,sdBox2(vec2(r-2.002,y),vec2(.035,.048))-.005),3.);
  hit(h,max(c,sdBox2(vec2(r-.192,y-1.235),vec2(.048,.022))-.005),3.);
  marked(h,1.);
  p=placed(world,2.);
  rotor(h,p,1.,uC.x);
  marked(h,2.);
  p=placed(world,3.);
  rotor(h,p,-1.,uC.y);
  marked(h,3.);
  p=placed(world,4.);
  c=slice(p);r=length(p.xz);y=abs(p.y);
  d=oval(r,y,vec2(1.604,.813));
  hit(h,max(c,abs(d)-.022),7.);
  hit(h,max(c,sdBox2(vec2(r-1.59,y-.059),vec2(.038,.029))-.004),8.);
  marked(h,4.);
  p=placed(world,5.);
  r=length(p.xz);y=abs(p.y);
  // Upper and lower motor housings on the axis with paired drives.
  hit(h,max(slice(p),sdBox2(vec2(r-.882,y),vec2(.717,.056))-.006),3.);
  hit(h,max(slice(p),ann(p,.194,.294,-.19,.19)),8.);
  hit(h,cylY(p,.021,1.052),3.);
  hit(h,cylY(vec3(p.x,y-.413,p.z),.13,.205)-.013,9.);
  hit(h,sdCone2(vec2(y-.149,r),.059,.072,.138)-.003,3.);
  hit(h,sdCone2(vec2(.672-y,r),.055,.076,.136)-.004,3.);
  hit(h,cylY(vec3(p.x,y-.763,p.z),.081,.039)-.005,6.);
  // Two stations with head restraints, input surfaces and display backs.
  vec3 q=vec3(abs(p.x),p.y,p.z);
  vec2 sl=rot(.19)*(q.xy-vec2(.782,.436));
  hit(h,sdRBox(vec3(sl,q.z),vec3(.043,.177,.124),.023),10.);
  hit(h,sdRBox(q-vec3(.662,.27,0.),vec3(.151,.043,.131),.024),10.);
  hit(h,sdRBox(q-vec3(.699,.162,0.),vec3(.069,.118,.09),.011),3.);
  hit(h,sdRBox(q-vec3(.381,.412,0.),vec3(.088,.035,.17),.011),11.);
  sl=rot(-.205)*(q.xy-vec2(.314,.522));
  hit(h,sdRBox(vec3(sl,q.z),vec3(.013,.111,.155),.006),11.);
  hit(h,sdRBox(q-vec3(.382,.256,-.09),vec3(.024,.134,.029),.009),3.);
  marked(h,5.);
  p=placed(world,6.);
  hit(h,sdRBox(p-vec3(.564,-.523,0.),vec3(.264,.124,.151),.02),12.);
  float f=clamp(floor((p.x-.408)/.052+.5),0.,6.);
  hit(h,cylY(p-vec3(.408+.052*f,-.262,0.),.018,.15),3.);
  hit(h,sdRBox(p-vec3(.559,-.387,0.),vec3(.231,.028,.087),.009),8.);
  f=clamp(floor((-p.x-.361)/.081+.5),0.,4.);
  hit(h,cylY(p-vec3(-.361-.081*f,-.5,0.),.023,.145)-.013,13.);
  hit(h,sdRBox(p-vec3(-.524,-.317,0.),vec3(.21,.018,.092),.006),3.);
  f=clamp(floor((-p.y-.215)/.077+.5),0.,3.);
  hit(h,sdRBox(p-vec3(-.955,-.215-.077*f,0.),vec3(.188,.034,.111),.007),14.);
  hit(h,sdRBox(p-vec3(-.744,-.194,-.085),vec3(.454,.143,.016),.007),3.);
  hit(h,sdRBox(p-vec3(.566,-.244,-.084),vec3(.238,.197,.021),.007),3.);
  marked(h,6.);
  return h;
}
float glowStep(vec3 p){
  float d=oval(length(p.xz),p.y,vec2(2.0,1.245));
  if(uA.z+uA.w<.01) return 10.;
  return max(.026,abs(d+.052)-.259);
}
vec3 glow(vec3 p){
  float r=length(p.xz), y=abs(p.y);
  float d=oval(r,y,vec2(2.,1.245));
  vec3 g=vec3(0.);
  float a=atan(p.z,p.x+.00001), phase=p.y>0.?uC.x:uC.y;
  if(uA.z>.01&&abs(d+.15)<.31&&slice(p)<.031){
    float row=y>.922?12.:y>.57?22.:28.;
    float w=pow(.5+.5*cos((a-phase)*row),3.);
    float flux=exp(-abs(d+.156)*22.)*(.18+.82*w);
    g+=vec3(.024,.13,.24)*uA.z*flux*(1.+.36*cos(uT*6.+a*4.));
  }
  if(uA.w>.01&&d>.025&&d<.32){
    // Schematic contour family from the two lobes of Fig 6.
    float arc=.081+.058*y*y+.012*sin(8.*r-uT*2.);
    float line=abs(d-arc);
    float w=.5+.5*cos(25.*r-sign(p.y)*uT*2.5);
    g+=(p.y>0.?vec3(.14,.65,1.):vec3(1.,.39,.085))*exp(-line*56.)*w*w*uA.w*.155*y;
  }
  return g;
}
vec3 lit(vec3 p,vec3 alb,vec3 n){return alb*vec3(.03,.085,.15)*uA.z*max(.0,abs(p.y)-.4);}
void material(float m,vec3 p,vec3 n,out vec3 alb,out float met,out float rgh,out vec3 emi){
  float r=length(p.xz),y=abs(p.y),a=atan(p.z,p.x+.00001);
  float phase=p.y>0.?uC.x:uC.y;
  alb=vec3(.58,.61,.65);met=.93;rgh=.255;emi=vec3(0.);
  if(m==1.||m==2.||m==7.){
    float lat=atan(y*1.66,r+.0001)*5.6;
    float ring=floor(lat);
    float seg=(a-(m==2.?phase:0.))*(ring>6.?12.:32.)/TAU+.5*mod(ring,2.);
    float edge=min(abs(fract(lat+.5)-.5)*.3,abs(fract(seg+.5)-.5)*r*.20);
    float panel=hash1(vec3(ring,floor(seg),sign(p.y)));
    float seam=1.-smoothstep(.001,.004,edge);
    float bevel=smoothstep(.002,.007,edge)*(1.-smoothstep(.007,.011,edge));
    alb=m==1.?mix(vec3(.123,.176,.249),vec3(.264,.302,.36),panel):m==2.?vec3(.106,.128,.166):vec3(.652,.642,.60);
    met=m==7.?.09:.86;rgh=m==7.?.56:.3+panel*.13;
    if(m==7.)seam*=.3;
    alb=alb*(1.-.8*seam)+vec3(.153)*bevel;
    if(m==1.&&y<.099){alb=vec3(.38,.207,.082);rgh=.25;}
    if(uCut>.9&&abs(slice(p))<.007){alb=m==7.?vec3(.92,.865,.70):vec3(.78,.576,.326);rgh=.44;met=.47;alb*=1.-.13*hatchF(p);}
  }else if(m==4.){
    float row=y>.922?.5:y>.57?1.14:1.654;
    float groove=abs(fract((r-row+y*1.2)*73.)-.5);
    alb=vec3(.92,.346,.111)*(.52+.48*smoothstep(.0,.17,groove));rgh=.26;
    emi=vec3(.95,.285,.045)*uA.z*(.14+.103*sin(5.*uT+8.*(a-phase)));
  }else if(m==5.||m==8.){alb=vec3(.75,.43,.148);rgh=.284;}
  else if(m==6.){alb=vec3(.098,.171,.219);rgh=.216;}
  else if(m==9.){
    float stripe=smoothstep(.09,.23,abs(fract(18.*(a-phase)/TAU)-.5));
    alb=vec3(.185,.223,.274)*(.32+.76*stripe);
    if(abs(y-.51)<.016||abs(y-.277)<.018){alb=vec3(.85,.48,.16);emi=vec3(1.,.33,.05)*uA.x*.2;}
  }else if(m==10.){alb=vec3(.042,.071,.104);rgh=.66;met=.08;}
  else if(m==11.){
    alb=vec3(.026,.047,.075);
    vec2 st=vec2(fract(p.z*24.+.5),fract(p.y*44.));
    float line=step(.28,st.y)*step(.08,st.x);
    emi=vec3(.11,.61,1.)*line*(.39+.36*sin(p.z*25.+uT))*uA.x;
  }else if(m==12.){alb=vec3(.276,.345,.4);if(abs(fract(p.x*21.)-.5)<.082)alb*=.36;}
  else if(m==13.){alb=vec3(.58,.714,.807);if(abs(y-.585)<.015||abs(y-.412)<.014)alb=vec3(.044,.154,.26);}
  else if(m==14.){alb=vec3(.92,.485,.119);met=.58;rgh=.44; if(abs(p.x+.94)<.047)alb=vec3(.18,.18,.162);}
}
vec3 bg(vec3 rd){return vec3(0.);}
`,
    tracks:{'8a':winding(0,1,true),'8b':winding(2,1,false),'9a':winding(0,-1,true)},
    parts:[
      {n:'1',name:'Hollow superconducting shield',at:[-1.927,.33,-.04],text:'The shell surrounds both rotors. Volfson proposes a high-temperature superconductor held cold. Surface tiles illustrate the curvature.'},
      {n:'2',name:'Inner insulating shield',at:[-1.552,.211,0],cut:'full',text:'An insulating envelope separates the cabin and machinery from the rotating equipment.'},
      {n:'3',name:'Upper cabin shell',at:[.716,.732,0],cut:'full',text:'The upper half of shield 2 surrounds the two crew stations and control electronics.'},
      {n:'4',name:'Lower equipment shell',at:[-.804,-.702,0],cut:'full',text:'The lower half encloses the power and life-support equipment.'},
      {n:'5',name:'Concentric support structure',at:[1.78,.064,0],cut:'full',text:'Two independent carriers fit between the shields. The deck and axial motors provide a frame of reference for their motion.'},
      {n:'6',name:'Upper rotating element',at:[-1.49,.591,0],cut:'full',text:'The upper carrier rotates about the motor axis. The cabin and exterior shell are held fixed in this view.'},
      {n:'7',name:'Lower rotating element',at:[1.578,-.507,0],cut:'full',text:'A separate rotor carries the lower set of coils. The animation shows the opposite sense of rotation from above.'},
      {n:'8',name:'Upper field generators',at:[1.099,.82,-.301],cut:'full',track:winding(1,1,false),target:[1.11,.8,-.24],text:'Solenoids move with the upper carrier. The three rows shown here allocate 62 of the patent’s example 124 coils to this half.'},
      {n:'9',name:'Lower field generators',at:[-1.099,-.82,-.301],cut:'full',track:winding(1,-1,true),target:[-1.11,-.8,-.24],text:'The other 62 coils turn with the lower carrier. Warm winding highlights indicate excitation, with no implied temperature scale.'},
      {n:'10',name:'Electromagnetic flux',at:[-.479,1.133,-.12],cut:'full',text:'Blue traces stand for flux through the shield. Figs. 2A–B propose further effects which have yet to be established.'},
      {n:'11',name:'Power source',at:[.565,-.524,.15],cut:true,text:'The power module feeds the drive motors, coil arrays and controller. Its internal workings are omitted.'},
      {n:'12',name:'Life-support equipment',at:[-.539,-.465,.035],cut:true,text:'Five cylinders and a rack of stores occupy the left side below the cabin, as drawn in Figure 1.'},
      {n:'13',name:'Flux modulation controller',at:[-.384,.415,.137],cut:true,text:'The consoles stand for a controller coordinating coil excitation, motor motion and the power source.'},
      {n:'14',name:'Crew positions',at:[.706,.344,.056],cut:'full',text:'Two empty workstations indicate the crew positions in Fig. 1. Occupants are omitted to expose the command equipment.'}
    ],
    steps:[
      {d:4,label:'Power distribution',text:'Source 11 supplies both axial motors and the control stations. The cabin and outer shield stay fixed in the model.'},
      {d:5,label:'Carriers turn',text:'Upper and lower carriers move oppositely around the vertical axis. This illustrates the relative rotation in the proposal at reduced speeds.'},
      {d:5,label:'Flux modulation',text:'Copper highlights show the energized coils. Moving blue patches indicate magnetic coupling to the surrounding shell.'},
      {d:6,label:'Pressure hypothesis',text:'Blue and amber contours represent proposed regions of lower and higher vacuum pressure. The patent does not demonstrate thrust.'}
    ],
    levels(t,total){
      const k=1-smooth(total-.9,total-.1,t),turn=k*smooth(4,6,t);
      return {A:[k*smooth(.1,1.4,t),turn,k*smooth(9,10.8,t),k*smooth(14,16,t)],B:[0,0,0],rate:[turn*.55,-turn*.48,0,0]};
    },
    rest:{A:[1,1,1,1],B:[0,0,0],rate:[.55,-.48,0,0]}
  };
})();
