/* Rueda and Haisch, gr-qc/0504061, section on a cavity resonator, pp. 8–10.
   Six planar conductors form a closed, non-cubic resonator. Balance, contacts,
   cut planes, phase display and finish are archive illustrations. */
(function(){
  'use strict';
  const P=window.Pais3D;
  if(!P)return;
  const sm=P.smooth;
  P.scenes.rueda={
    title:'Vacuum inertia test',fig:'Page 9 · Idealized comparison of a cold resonator with its individual walls',
    claim:'The glowing pattern is a mode sketch. The paper supplies no measured mass shift.',
    partsNote:'The archive assigns all identifiers. The paper describes the test in words.',
    cam:{yaw:.49,pitch:.335,sway:.10,yawNarrow:.65},
    fit:{hw:1.97,hh:1.64,hwNarrow:1.9},
    cutModes:[{label:'Cavity cutaway',cut:1,qt:1},{label:'Center plane',cut:1,qt:0},{label:'Closed resonator',cut:0,qt:0}],
    assembly:{hw:3.75,hh:2.96,mode:0,groups:[
      {name:'Lid',ref:'1',members:['1','1a','1b'],move:[0,1.09,-.03]},
      {name:'Rear wall',ref:'2',members:['2','2a'],move:[-1.82,.43,-.89]},
      {name:'End walls',ref:'3',members:['3','3a','3b'],move:[0,.075,0]},
      {name:'Front wall',ref:'4',members:['4','4a','4b'],move:[1.83,.41,1.05]},
      {name:'Floor',ref:'5',members:['5','5a'],move:[0,-.57,0]},
      {name:'Comparator',ref:'7',members:['7','7a','7b','8','8a','9','9a','10','10a','10b'],move:[0,-1.24,0]}
    ]},
    glsl:`
#define FAR 16.
#define GLOWK 1.65
const vec3 blue=vec3(.08,.63,1.);
const vec3 amber=vec3(1.,.34,.063);
void addPart(inout vec2 h,float d,float id){if(d<h.x)h=vec2(d,id);}
float cutFace(vec3 p){
#ifdef EXPLODED
  return -1.;
#else
  float angle=min(p.z-.102,p.y+.117);
  float windowEdge=min(.988-abs(p.x),.91-p.y);
  return mix(-1.1,mix(p.z,min(angle,windowEdge),uB.w),uCut);
#endif
}
float head(vec3 q){
  float d=cylY(q,.049,.013)-.003;
  float r=length(q.xz);
  float key=r*cos(mod(atan(q.z,q.x)+.523599,1.047198)-.523599)-.021;
  return max(d,-max(key,-q.y-.001));
}
float upper(vec3 p){return max(sdRBox(p-vec3(0.,.971,0.),vec3(1.235,.071,.731),.022),cutFace(p));}
vec2 map(vec3 world){
  vec2 h=vec2(9.,1.);
  vec3 p=placed(world,1.);
  addPart(h,upper(p),1.);
  vec3 q=vec3(abs(p.x)-1.167,p.y-1.043,abs(p.z)-.565);
  addPart(h,head(q),2.);
  q.x=abs(abs(p.x)-.632)-.395;q.z=abs(p.z)-.661;
  addPart(h,head(q),2.);
  marked(h,1.);
  p=placed(world,2.);
  addPart(h,sdRBox(p-vec3(0.,.323,-.662),vec3(1.224,.576,.066),.009),3.);
  marked(h,2.);
  p=placed(world,3.);
  q=vec3(abs(p.x)-1.157,p.y-.323,p.z);
#ifdef EXPLODED
  q.x-=uSpread*1.48;
#endif
  addPart(h,max(sdRBox(q,vec3(.066,.576,.595),.009),cutFace(p)),4.);
  marked(h,3.);
  p=placed(world,4.);
  float front=max(sdRBox(p-vec3(0.,.323,.662),vec3(1.224,.576,.066),.009),cutFace(p));
  addPart(h,front,5.);
  q=vec3(abs(p.x)-1.157,p.z-.73,abs(p.y-.323)-.443);
  addPart(h,max(head(q),cutFace(p)),2.);
  marked(h,4.);
  p=placed(world,5.);
  addPart(h,max(sdRBox(p+vec3(0.,.316,0.),vec3(1.232,.063,.731),.016),cutFace(p)),6.);
  marked(h,5.);
  p=placed(world,6.);
  // Ground stone bed, weighing pan, load stem, bezel, isolation feet and level.
  addPart(h,cylY(p+vec3(0.,.414,0.),1.453,.026)-.009,7.);
  addPart(h,cylY(p+vec3(0.,.481,0.),1.421,.024)-.008,8.);
  addPart(h,cylY(p+vec3(0.,.566,0.),.308,.076)-.009,9.);
  addPart(h,cylY(p+vec3(0.,.644,0.),.526,.035)-.013,8.);
  q=vec3(abs(p.x)-1.194,p.y+.684,abs(p.z)-.807);
  addPart(h,head(q),2.);
  addPart(h,sdRBox(p+vec3(0.,.887,0.),vec3(1.421,.204,1.026),.068),10.);
  addPart(h,sdRBox(p+vec3(0.,1.135,0.),vec3(1.45,.065,1.055),.031),11.);
  q.y=p.y+1.267;
  addPart(h,cylY(q,.147,.071)-.006,12.);
  addPart(h,cylY(q,.158,.032)-.004,9.);
  q=p-vec3(-.135,-.88,1.019);
  addPart(h,sdRBox(q,vec3(.765,.144,.051),.032),13.);
  addPart(h,sdRBox(q-vec3(0.,0.,.052),vec3(.712,.097,.008),.007),14.);
  q=p-vec3(.965,-.884,1.039);
  addPart(h,cylZ(q,.132,.054)-.009,15.);
  addPart(h,cylZ(q,.079,.058)-.011,16.);
  addPart(h,cylZ(p-vec3(-1.138,-.889,1.023),.056,.006)-.003,17.);
  marked(h,6.);
  return h;
}
float glowStep(vec3 p){return max(.018,sdBox(p-vec3(0.,.323,0.),vec3(1.088,.573,.59)));}
vec3 glow(vec3 p){
  p-=vec3(0.,.323,0.);
  if(abs(p.x)>1.089||abs(p.y)>.574||abs(p.z)>.595)return vec3(0.);
  float x=p.x/1.09, z=p.z/.596;
  float env=cos(1.5708*x)*cos(1.5708*z);
  float a=sin(uC.x+1.08);
  float sheet=p.y-.426*env*a;
  float strength=abs(a)*env;
  float grid=smoothstep(.397,.47,abs(fract(5.*x)-.5))+.64*smoothstep(.36,.46,abs(fract(4.*z)-.5));
  float line=exp(-1650.*sheet*sheet)*(.66+5.85*grid);
  float col=exp(-48.*p.y*p.y)*env;
  return uA.y*(mix(vec3(.024,.4,1.),vec3(.03,1.,.83),.5+.5*a)*(line*(.46+strength)+.12*col)+blue*.046*env);
}
vec3 lit(vec3 p,vec3 alb,vec3 n){
  return uA.y*mix(blue,vec3(.01,.81,.76),.5+.5*sin(uC.x+1.08))*.14*exp(-.87*dot(p,p));
}
void material(float m,vec3 p,vec3 n,out vec3 alb,out float met,out float rgh,out vec3 emi){
  alb=vec3(.446,.49,.53);met=.88;rgh=.271;emi=vec3(0.);
  float ring=length(p.xz);
  if(m<6.5&&abs(m-2.)>.01){
    alb=vec3(.884,.384,.161);met=.94;rgh=.218;
    if(abs(cutFace(p))<.005){alb=vec3(1.,.681,.374)*(.94-.156*hatchF(p));rgh=.324;}
    else{
      float f=abs(n.y)>.8?p.z:p.y;
      alb*=.965+.023*sin(f*433.)+.014*cos(f*287.);
      if(m<1.5&&p.y>1.04){
        float v=abs(sdBox2(p.xz,vec2(1.07,.576)));
        if(v<.006)alb*=.33;
        if(abs(p.x)<.33&&abs(p.z+.356)<.066)alb*=.84;
      }
      if(m>3.5&&m<4.5&&abs(p.x)>1.22){
        float g=abs(abs(p.z)-.444);
        if(g<.014)alb*=.41;
      }
      if(m>4.5&&m<5.5&&p.z>.722){
        if(abs(abs(p.x)-1.04)<.01||abs(p.y+.173)<.007)alb*=.51;
      }
    }
    float seam=min(abs(p.y-.901),abs(p.y+.253));
    emi=blue*uA.x*.24*exp(-41.*seam)*(.52+.48*sin(5.*p.x-uC.z));
  }else if(m<7.5){
    rgh=.208;
    if(m>6.5){alb*=.94+.04*cos(ring*416.);if(abs(ring-1.399)<.007)alb*=.29;}
  }else if(m<9.5){
    alb=m<8.5?vec3(.052,.083,.097):vec3(.702,.418,.154);
    if(m<8.5&&ring>1.395)emi=blue*(.106+.21*uA.x);
  }else if(m<10.5){
    alb=vec3(.107,.169,.222);met=.74;rgh=.343;
    if(abs(p.x)>1.414&&abs(p.y+.89)<.113&&abs(p.z)<.691)
      alb*=.24+.76*step(.156,fract(17.*p.z));
    if(p.z>1.02&&p.x>.68&&p.x<.75)alb*=.36;
  }else if(m<11.5){
    float grain=fract(sin(dot(floor(p*224.),vec3(11.,29.,53.)))*408.73);
    alb=vec3(.062,.078,.096)*(.66+.66*grain);met=.074;rgh=.461;
  }else if(m<13.5){alb=vec3(.016,.025,.039);met=.16;rgh=.36;}
  else if(m<14.5){
    vec2 q=p.xy+vec2(.135,.88);
    alb=vec3(.004,.013,.022);met=.27;rgh=.168;
    float x=q.x+.49;
    if(abs(x)<.172&&abs(q.y)<.056){
      float f=floor((x+.18)*11.4);
      emi=(f<1.?blue:f<2.?vec3(.25,1.,.69):f<3.?amber:vec3(.8,.66,1.))*
      step(abs(fract((x+.18)*11.4)-.5),.32)*(.081+(f<1.?uA.x:f<2.?uA.y:f<3.?uA.z:uA.w)*.75);
    }else if(abs(q.x-.19)<.437&&abs(q.y)<.066){
      float z=(q.x+.247)/.874;
      float tick=step(.81,fract(26.*z))*step(.032,abs(q.y));
      float cursor=exp(-1790.*pow(abs(z-fract(uC.y)),2.));
      emi=blue*(.35*tick+.63*cursor*uA.z+.15*step(abs(q.y),.004));
    }
  }else if(m<15.5){alb*=.75+.25*step(.5,fract(atan(p.y+.884,p.x-.965)*9.55));}
  else if(m<16.5){alb=vec3(.017,.037,.06);met=.4;}
  else{alb=vec3(.028,.12,.1);emi=vec3(.04,.92,.57)*(.09+.86*uA.x);}
}
vec3 bg(vec3 rd){return vec3(0.);}
`,
    parts:[
      {n:'1',name:'Top conductor',at:[-.51,1.042,-.31],text:'This removable face completes the top boundary. The model uses a copper-colored finish and shows external joints for orientation.'},
      {n:'2',name:'Rear conductor',at:[-.67,.55,-.594],cut:true,text:'The continuous inner face forms the far boundary of the cavity. A section lets you see it past the front wall.'},
      {n:'3',name:'Pair of end walls',at:[1.22,.42,.24],text:'These shorter walls define the internal length. The authors propose a box whose edge lengths share no common unit.'},
      {n:'4',name:'Front conductor',at:[-1.12,.16,.729],text:'The narrow visible rim is the remaining face in this cutaway. Close the section to see the sixth wall.'},
      {n:'5',name:'Floor conductor',at:[.49,-.252,.352],cut:true,text:'The floor defines the last reflecting plane and transfers the weight of the assembly to the pan.'},
      {n:'6',name:'Resonant field pattern',at:[-.06,.387,.21],cut:true,text:'A single standing-wave envelope illustrates a permitted spatial pattern. Color represents phase. The proposal concerns the full mode spectrum.'},
      {n:'7',name:'Weighing pan',at:[-.75,-.41,1.16],text:'The assembled cavity rests on this pan. The proposed second weighing accounts for each piece after disassembly.'},
      {n:'8',name:'Force transfer stem',at:[.25,-.561,.18],text:'A central support transfers load from the pan to a comparator. The instrument design is illustrative.'},
      {n:'9',name:'Comparator body',at:[1.42,-.91,.62],text:'The balance would need to resolve a very small difference while controlling drift, contamination and temperature.'},
      {n:'10',name:'Measurement indicator',at:[.08,-.88,1.08],text:'The four lights track the illustrated sequence. The moving cursor carries no mass scale and gives no result.'}
    ],
    steps:[
      {d:4,label:'Cool the cavity',text:'The proposed comparison takes place at very low temperature. Blue edges indicate a shared thermal state. Cooling hardware is omitted.'},
      {d:5,label:'Closed cavity modes',text:'The colored mesh shows the changing sign of one example field pattern inside the conductor. The real field would be invisible.'},
      {d:4,label:'Weigh the assembly',text:'The pan supports the complete cavity. The moving cursor marks observation time without assigning a mass.'},
      {d:5,label:'Compare the walls',text:'A second measurement would sum the individual pieces at the same temperature. Select Exploded to inspect the parts. No mass difference has been established.'}
    ],
    levels(t,total){const f=1-sm(total-.86,total-.05,t);return {A:[sm(0,2,t)*f,sm(4,5.2,t)*f,sm(9,10,t)*f,sm(13,14,t)*f],B:[0,0,0],rate:[2.82,.29,3.84,0]}},
    rest:{A:[1,1,1,1],B:[0,0,0],rate:[2.82,.29,3.84,0]}
  };
})();
