/* Davis and Puthoff, pp. 1368–69, Fig. 3. Only the source, resonator,
 * redirector and pulse paths are specified. The bench, mounts, bearing,
 * drive package and color coding are illustrative. */
(function(){
  'use strict';
  const P=window.Pais3D;
  if(!P)return;
  const sm=P.smooth;
  const lift=.268;
  const blade=(radius,offset)=>phase=>{
    const a=(phase[0]||0)+offset;
    return [.879+radius*Math.cos(a),.045+lift+radius*Math.sin(a),.082];
  };
  P.scenes.davis={
    title:'Squeezed-light experiment',
    partsNote:'Archive labels refer to the schematic and its interpretation. The colored rays visualize a hypothesis.',
    fig:'Figure 3 · Laser, lithium niobate resonator and proposed rotating mirrors',
    claim:'The paper proposes separating pulses. The fan, light paths and timing are illustrative. No separated energy is measured.',
    cam:{yaw:.278,pitch:.255,sway:.081,yawNarrow:.46},
    fit:{hw:3.735,hh:2.03,hwNarrow:3.58},
    cutModes:[{label:'Crystal cutaway',cut:1,qt:1},{label:'Axial section',cut:1,qt:0,side:true},{label:'Whole bench',cut:0,qt:0}],
    assembly:{hw:5.09,hh:2.836,mode:0,groups:[
      {name:'Laser head',ref:'1',members:['1','1a','2','2a'],move:[-.97,1.31,.1]},
      {name:'Optical cavity',ref:'3',members:['3','3a','4','4a','5','5a'],move:[-.195,1.31,.07]},
      {name:'Crystal holder',ref:'6',members:['6','6a','6b'],move:[-.26,.165,.18]},
      {name:'Mirror array',ref:'7',members:['7','7a','7b','8','8a'],move:[.645,1.33,.12],at:[.879,.313,.154]},
      {name:'Posts & drive',ref:'9',members:['9','9a','9b'],move:[.14,-.053,0]},
      {name:'Optical bench',ref:'10',members:['10','10a','10b'],move:[0,-.726,0]}
    ]},
    tracks:{'7a':blade(.39,Math.PI*.5),'7b':blade(.682,-Math.PI*.25)},
    glsl:`
#define FAR 26.
#define GLOWK 2.19
const vec3 SOURCE=vec3(-2.957,.045,0.);
const vec3 CELL=vec3(-1.246,.045,0.);
const vec3 ROTOR=vec3(.879,.045,0.);
const vec3 VIOLET=vec3(.368,.188,1.);
const vec3 FLAME=vec3(1.,.151,.045);
const vec3 GOLD=vec3(1.,.741,.052);
const vec3 BEAM=vec3(.032,.69,1.);
void put(inout vec2 h,float dist,float id){if(dist<h.x)h=vec2(dist,id);}
float train(float v){return pow(.5+.5*cos(v*TAU),8.);}
float port(vec3 p){return max(cylX(p,.196,.115),.12-length(p.yz));}
float opening(vec3 p){
#ifdef EXPLODED
  return -1.;
#else
  // A quarter wedge in the crystal and clamps or a flat section at z=0.
  return min(p.z-mix(.857,0.,uCut),p.y+mix(1.,.013,uB.w));
#endif
}
vec2 rotorFace(vec2 p){
  p=rot(uC.x)*p;
  // Fold the 8 identical vanes into one wedge without an atan seam.
  p=abs(p);
  p=vec2(max(p.x,p.y),min(p.x,p.y));
  if(p.y>.41421356*p.x)p=vec2(p.x+p.y,p.x-p.y)*.70710678;
  return p;
}
vec2 map(vec3 world){
  world.y-=.268;
  vec2 res=vec2(10.,1.);
  vec3 p=placed(world,1.)-SOURCE;
  float d=sdRBox(p,vec3(.533,.357,.426),.049);
  d=min(d,sdRBox(p-vec3(0.,-.358,0.),vec3(.574,.055,.474),.017));
  put(res,d,1.);
  vec3 rib=vec3(p.x-.084*clamp(floor(p.x/.084+.5),-5.,5.),p.y-.345,p.z);
  d=sdRBox(rib,vec3(.021,.069,.398),.009);
  d=min(d,sdRBox(vec3(p.x,abs(p.y)-.27,abs(p.z)-.437),vec3(.491,.017,.017),.006));
  put(res,d,2.);
  p.x-=.558;
  put(res,cylX(p,.254,.041)-.006,3.);
  put(res,port(p-vec3(.131,0.,0.))-.004,4.);
  put(res,cylX(p-vec3(.057,0.,0.),.12,.021),5.);
  marked(res,1.);
  p=placed(world,2.)-CELL;
  // Slight spherical sag on both silvered ends of the monolithic cavity.
  float section=opening(p);
  float distanceToFace=length(vec3(abs(p.x)+.319,p.yz))-.996;
  d=max(length(p.yz)-.351,distanceToFace);
  put(res,max(section,d),6.);
  put(res,max(section,max(length(p.yz)-.353,abs(distanceToFace-.006)-.009)),7.);
  marked(res,2.);
  p=placed(world,3.)-CELL;
  section=opening(p);
  vec3 clampBand=vec3(abs(p.x)-.461,p.yz);
  d=max(cylX(clampBand,.426,.067),.353-length(p.yz));
  d=min(d,max(cylX(clampBand,.44,.036),.416-length(p.yz)));
  put(res,max(section,d),8.);
  d=sdRBox(vec3(abs(p.x)-.461,p.y+.484,p.z),vec3(.124,.124,.216),.018);
  d=min(d,sdRBox(p+vec3(0.,.626,0.),vec3(.635,.054,.276),.013));
  put(res,d,9.);
  put(res,cylY(vec3(abs(p.x)-.286,p.y+.565,abs(p.z)-.179),.042,.024)-.003,10.);
  marked(res,3.);
  p=placed(world,4.)-ROTOR;
  vec2 xy=rotorFace(p.xy);
  vec3 wing=vec3(xy.x-.454,xy.y,p.z);
  d=sdRBox(wing,vec3(.274,.071,.054),.012);
  put(res,d,11.);
  d=sdRBox(wing-vec3(0.,0.,.065),vec3(.25,.057,.017),.009);
  d=min(d,sdRBox(vec3(xy.x-.463,abs(xy.y)-.076,p.z),vec3(.251,.009,.046),.004));
  put(res,d,12.);
  d=min(cylZ(p,.209,.094),cylZ(p-vec3(0.,0.,.079),.137,.048));
  put(res,d-.008,13.);
  put(res,cylZ(vec3(xy.x-.175,xy.y,p.z-.106),.021,.015),14.);
  put(res,cylZ(p-vec3(0.,0.,.124),.081,.049)-.003,15.);
  marked(res,4.);
  p=placed(world,5.);
  vec3 q=p-ROTOR;
  // Motor housing and pedestal sit behind the plane of the mirror system.
  put(res,cylZ(q+vec3(0.,0.,.215),.106,.138),16.);
  put(res,cylZ(q+vec3(0.,0.,.483),.29,.238)-.021,17.);
  vec3 leg=vec3(p.x-ROTOR.x,p.y+.82,p.z+.487);
  d=sdRBox(leg,vec3(.129,.617,.147),.019);
  vec3 sourceLeg=vec3(abs(p.x-SOURCE.x)-.327,p.y+.896,p.z);
  d=min(d,cylY(sourceLeg,.121,.535));
  vec3 crystalLeg=vec3(p.x-CELL.x,p.y+1.03,p.z);
  d=min(d,cylY(crystalLeg,.146,.418));
  put(res,d,18.);
  d=cylY(vec3(sourceLeg.x,p.y+1.184,p.z),.151,.257);
  d=min(d,cylY(vec3(crystalLeg.x,p.y+1.217,p.z),.202,.231));
  d=min(d,sdRBox(leg+vec3(0.,.56,0.),vec3(.236,.061,.231),.013));
  d=min(d,sdRBox(vec3(p.x-SOURCE.x,p.y+1.384,p.z),vec3(.56,.062,.31),.014));
  d=min(d,cylY(vec3(crystalLeg.x,p.y+1.387,p.z),.318,.059));
  put(res,d,19.);
  marked(res,5.);
  p=placed(world,6.)+vec3(.142,1.51,0.);
  put(res,sdRBox(p,vec3(3.534,.078,.884),.039),20.);
  put(res,sdRBox(p+vec3(0.,.132,0.),vec3(3.465,.066,.832),.028),21.);
  put(res,cylY(vec3(abs(p.x)-3.09,p.y+.227,abs(p.z)-.594),.11,.045)-.012,22.);
  marked(res,6.);
  return res;
}
float glowStep(vec3 p){
  p.y-=.268;
  vec3 q=p-ROTOR;
  float axis=sdBox(q-vec3(-1.59,0.,.034),vec3(1.636,.171,.21));
  float rays=sdBox(vec3(q.x-1.168,abs(q.y)-.59*q.x,q.z-.074),vec3(1.19,.206,.211))*.755;
  return max(.024,min(axis,rays));
}
vec3 beamPair(float x,float radial){
  float halo=exp(-17.*radial);
  float core=exp(-576.*radial*radial);
  float phi=.968*x-uC.y;
  return mix(FLAME,GOLD,step(.5,fract(.5*phi+.25)))*(.146*halo+(3.2*core+.45*halo)*train(phi));
}
vec3 glow(vec3 p){
  p.y-=.268;
  vec3 q=p-ROTOR;
  if(abs(q.z)>.326)return vec3(0.);
  vec3 col=vec3(0.);
  if(q.x<0.&&q.x>-3.205){
    if(p.x<CELL.x-.676){
      float r=length(q.yz);
      col+=BEAM*uA.x*(.26*exp(-15.*r)+4.1*exp(-1437.*r*r)*(.38+.62*train(q.x*3.-uC.z)));
    }else if(p.x<CELL.x+.69){
      float r=length(q.yz);
      col+=uA.y*(VIOLET*exp(-7.*r)*(.095+.398*train(q.x*1.37-uC.z))+BEAM*2.1*exp(-685.*r*r));
    }else{
      float r=length(q.yz-vec2(0.,.058));
      col+=uA.y*beamPair(4.67*q.x,r);
    }
  }
  if(q.x>=0.&&q.x<2.38){
    vec3 color=q.y<0.?GOLD:FLAME;
    float r=length(vec2(abs(q.y)-.59*q.x,q.z-.088));
    float a=train(q.x*1.36-uC.y*.5+(q.y<0.?.5:0.));
    col+=uA.w*color*(1.-smoothstep(1.954,2.191,q.x))*((.174+.65*a)*exp(-19.*r)+(3.8*a+.072)*exp(-545.*r*r));
  }
  vec3 focal=q-vec3(2.026,-1.195,.088);
  col+=uA.w*GOLD*(.58+1.7*train(uC.y*.5-.018))*exp(-91.*dot(focal,focal));
  return col;
}
vec3 lit(vec3 p,vec3 alb,vec3 n){
  p.y-=.268;
  vec3 q=p-ROTOR;
  return uA.w*GOLD*.244*exp(-4.*length(q-vec3(2.026,-1.195,.088)))+
    BEAM*uA.x*.125*exp(-4.*length(p-CELL))+FLAME*uA.y*.069*exp(-3.6*length(q));
}
void material(float m,vec3 p,vec3 n,out vec3 alb,out float met,out float rgh,out vec3 emi){
  p.y-=.268;
  alb=vec3(.484,.532,.599);met=.88;rgh=.27;emi=vec3(0.);
  vec3 s=p-SOURCE;
  vec3 w=p-CELL;
  vec3 q=p-ROTOR;
  if(m<2.5){
    alb=m<1.5?vec3(.026,.067,.119):vec3(.164,.205,.25);met=.66;rgh=.33;
    if(abs(s.z)>.416&&abs(s.y)<.232&&abs(s.x)<.43){
      if(abs(s.x+.122)<.235&&abs(s.y)<.09)alb=vec3(.36,.382,.409);
      if(abs(s.x+.121)<.21&&abs(s.y)<.068)alb*=.314+.686*step(.42,fract(s.x*28.));
      if(abs(s.x-.298)<.061&&abs(s.y)<.019)emi=BEAM*uA.x*.89;
    }
    if(s.y<-.344)alb=vec3(.276,.293,.311);
  }else if(m<4.5){
    alb=m<3.5?vec3(.863,.479,.126):vec3(.062,.098,.142);
    if(abs(n.x)<.55)alb*=.59+.41*step(.48,fract(s.x*51.));
  }else if(m<5.5){alb=vec3(.023,.092,.228);rgh=.155;emi=BEAM*uA.x*2.4;}
  else if(m<6.5){
    alb=vec3(.189,.18,.483);met=.247;rgh=.165;
    float line=exp(-7.*length(w.yz));
    if(abs(opening(w))<.004)alb=vec3(.168,.328,.529)*(.93+.07*hatchF(w));
    emi=uA.y*(VIOLET*(.071+.139*train(2.03*w.x-uC.z))+BEAM*line*(.48+.377*train(1.53*w.x+uC.z)));
  }else if(m<7.5){
    alb=vec3(.827,.862,.89);met=.969;rgh=.138;
    emi=BEAM*uA.y*exp(-13.*length(w.yz));
  }else if(m<8.5){
    alb=vec3(.843,.388,.103);met=.959;rgh=.244;
    if(abs(abs(w.x)-.461)>.039)alb*=.61;
    if(abs(opening(w))<.004)alb*=1.-.361*hatchF(w);
  }else if(m<10.5){alb=m<9.5?vec3(.095,.134,.17):vec3(.791,.556,.246);}
  else if(m<16.5){
    vec2 xy=rotorFace(q.xy);
    if(m<11.5){alb=vec3(.763,.32,.092);rgh=.23;}
    else if(m<12.5){
      alb=vec3(.706,.832,.926);met=.974;rgh=.145;
      if(q.z>.059&&abs(xy.y)>.034)alb*=.58;
      emi=BEAM*uA.z*exp(-4.*abs(q.y))*.226;
    }else if(m<13.5){
      alb=vec3(.205,.28,.366);rgh=.233;
      if(abs(length(q.xy)-.144)<.009)alb=vec3(.854,.523,.119);
    }else if(m<14.5){alb=vec3(.767,.362,.095);}
    else if(m<15.5){alb=vec3(.87,.518,.137);if(length(q.xy)<.04)alb*=.395;}
  }else if(m<19.5){
    if(m>18.5||m<17.5){alb=vec3(.063,.104,.168);met=.69;rgh=.307;}
    if(m>17.5&&m<18.5&&abs(p.x-ROTOR.x)>.252&&p.y<-.831)alb*=.47+.53*step(.26,fract(p.y*46.));
    if(m>18.5&&(abs(p.y+1.043)<.008||abs(p.y+1.264)<.012))alb=vec3(.74,.374,.109);
  }else if(m<20.5){
    alb=vec3(.29,.341,.391);met=.853;rgh=.322;
    if(n.y>.89){
      vec2 bits=fract((p.xz+vec2(.142,0.))/.236+.5)-.5;
      float r=length(bits);
      alb*=.069+.931*smoothstep(.112,.152,r);
      if(r>.116&&r<.154)alb=vec3(.539,.571,.62);
      if(abs(p.z)>.805)alb*=.471+.529*step(.077,fract(p.x*16.95));
    }else if(abs(p.z)>.86&&abs(p.y+1.512)<.007)alb*=.257;
  }else{
    alb=vec3(.021,.041,.069);met=.463;rgh=.415;
    if(m<21.5&&abs(p.z)>.81&&abs(p.y+1.648)<.026)alb+=.089*step(.53,fract(p.x*16.));
  }
}
vec3 bg(vec3 rd){return vec3(0.);}
`,
    parts:[
      {n:'1',name:'Pulsed laser head',at:[-3.034,0.402,.424],text:'One source represents the array described in the paper. The housing and fins stand in for a laser system outside the scope of Figure 3.'},
      {n:'2',name:'Beam port',at:[-2.264,0.411,.142],text:'A modeled collar marks where the optical axis leaves the laser. The blue line identifies the pump beam.'},
      {n:'3',name:'Lithium niobate crystal',at:[-1.246,0.443,.002],text:'The cylinder is the nonlinear resonator. Its violet tint distinguishes the crystal from its reflective ends.',cut:true},
      {n:'4',name:'Input end coating',at:[-1.906,0.411,-.142],text:'The paper specifies rounded silvered ends. How much pump light could enter through this surface is unresolved.'},
      {n:'5',name:'Output end coating',at:[-.586,0.231,.207],text:'The concept requires part of the lower-frequency field to leave the resonator. A usable optical coating would have to support this coupling.'},
      {n:'6',name:'Resonator cradle',at:[-.785,-0.058,.232],text:'A pair of collars and a common saddle illustrate how the cylinder might be supported. These parts have no dimensions in the paper.'},
      {n:'7',name:'Rotating mirror array',at:[1.441,0.313,.082],track:blade(.562,0),target:[.879,0.313,0],zoom:1.37,text:'Eight vanes depict the mirror sketch. Their slow rotation shows the intended steering motion. No ability to resolve femtosecond pulses is assumed.'},
      {n:'8',name:'Mirror spindle',at:[.879,0.313,.218],text:'The illustrated hub defines the rotation axis. The paper supplies no speed, bearing design or synchronization method.'},
      {n:'9',name:'Optical posts and drive',at:[-1.046,-0.967,0],target:[-1.246,-0.823,0],text:'These supports hold the components at one optical height. The motor case represents an unspecified mirror drive.'},
      {n:'10',name:'Optical table',at:[1.748,-1.227,.88],text:'The model adds a common mounting surface under the diagram. The final glow traces the proposed destination and represents no measured energy.'}
    ],
    steps:[
      {d:4,label:'Pump beam',text:'Blue traces a laser beam approaching the silvered lithium niobate cylinder. Its speed and color serve as a guide.'},
      {d:4,label:'Optical squeezing',text:'The paper proposes generating squeezed light in the resonator. Paired colors illustrate the authors’ interpretation of the outgoing field.'},
      {d:4,label:'Mirror sweep',text:'The array rotates across the beam. Its motion is slowed for study. The drawing leaves pulse timing and steering precision unresolved.'},
      {d:6,label:'Proposed separation',text:'The two paths replay the hypothesis in Figure 3. Red indicates positive and gold negative in that diagram. The colors convey neither real wavelengths nor demonstrated separation.'}
    ],
    levels(t,total){
      const f=1-sm(total-.77,total-.1,t);
      const z=sm(8,9.6,t)*f;
      return {A:[sm(.04,1.26,t)*f,sm(4,5.2,t)*f,z,sm(12,13.2,t)*f],B:[0,0,0],rate:[z*.439,1.84,1.115,0]};
    },
    rest:{A:[1,1,1,1],B:[0,0,0],rate:[.439,1.84,1.115,0]}
  };
})();
