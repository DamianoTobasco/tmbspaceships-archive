/* Harold White, US12302769B2. The three-leg pickup and reference wiring
 * follow Fig. 1. The upright support uses the substrate from Fig. 2.
 * The die, pads and instrument are drawn at different magnifications. */
(function(){
  'use strict';
  const P3=window.Pais3D;
  if(!P3)return;
  const sm=P3.smooth;
  P3.scenes.white={
    title:'Casimir power cell',
    partsNote:'Numbers follow the patent. G, IN, REF and V are archive labels.',
    fig:'Figure 1 · Three antenna pillars between two grounded walls',
    claim:'Cell enlarged relative to scope. The voltage trace is illustrative. It cannot establish the source of energy.',
    cam:{yaw:.47,pitch:.33,sway:.115,yawNarrow:.73},
    fit:{hw:2.14,hh:1.22,hwNarrow:1.9},
    cutModes:[{label:'Wall cutaway',cut:1,qt:1},{label:'Gap section',cut:1,qt:0},{label:'Whole cell',cut:0,qt:0}],
    assembly:{hw:3.66,hh:2.38,mode:1,groups:[
      {name:'First wall',ref:'102',members:['102','102a','102b'],move:[-1.68,.13,-.21]},
      {name:'Second wall',ref:'104',members:['104','104a','104b'],move:[.32,.13,.27],at:[-.53,-.41,.29]},
      {name:'Antenna',ref:'106',members:['106','106a','106b','106c'],move:[-.68,.56,0]},
      {name:'Substrate & bus',ref:'208',members:['208','208a','208b','G','Ga'],move:[-.7,-.84,0]},
      {name:'Test leads',ref:'IN',members:['IN','INa','REF','REFa'],move:[1.46,.55,-.15]},
      {name:'Oscilloscope',ref:'V',members:['V','Va','Vb'],move:[1.62,-.71,0]}
    ]},
    glsl:`
#define FAR 16.
#define GLOWK 1.96
const vec3 O=vec3(-1.02,0.,0.);
const vec3 S=vec3(1.215,.036,0.);
const vec3 pos=vec3(.16,.69,1.);
const vec3 neg=vec3(1.,.37,.056);
void consider(inout vec2 res,float d,float m){if(d<res.x)res=vec2(d,m);}
float fanout(vec2 p){return length(max(p,vec2(0.)));}
float inset(vec3 p){
  #ifdef EXPLODED
  return -1.;
  #else
  return min(p.y-mix(.99,-.406,uCut),p.z-mix(.99,mix(-.49,.02,uB.w),uCut));
  #endif
}
float socket(vec3 p){return min(cylX(p,.068,.044),cylX(p,.043,.095))-.004;}
vec2 map(vec3 world){
  vec3 p=placed(world,1.)-O;
  vec2 res=vec2(10.,1.);
  // Two parallel walls with separate contact strips along their feet.
  float d=sdRBox(p+vec3(.49,0.,0.),vec3(.044,.68,.68),.007);
  d=min(d,sdRBox(p+vec3(.49,.65,0.),vec3(.065,.033,.69),.006));
  consider(res,d,1.);
  marked(res,1.);
  p=placed(world,2.)-O;
  d=max(inset(p),sdRBox(p-vec3(.49,0.,0.),vec3(.044,.68,.68),.007));
  d=min(d,sdRBox(p-vec3(.49,-.65,0.),vec3(.065,.033,.69),.006));
  consider(res,d,2.);
  marked(res,2.);
  p=placed(world,3.)-O;
  // The rectangular pillars of Fig. 1 are joined only at the upper bridge.
  vec3 fork=vec3(p.xy,min(abs(p.z),abs(abs(p.z)-.518)));
  d=sdRBox(fork,vec3(.036,.669,.044),.008);
  d=min(d,sdRBox(p-vec3(0.,.639,0.),vec3(.037,.041,.562),.007));
  d=min(d,cylY(p-vec3(0.,.685,0.),.069,.014)-.003);
  consider(res,d,3.);
  marked(res,3.);
  p=placed(world,4.)-O;
  consider(res,sdRBox(p+vec3(0.,.733,0.),vec3(.733,.065,.815),.015),4.);
  consider(res,sdRBox(p+vec3(0.,.818,0.),vec3(.76,.041,.833),.013),5.);
  vec3 rail=vec3(abs(p.x)-.49,p.y+.68,p.z);
  d=sdRBox(rail,vec3(.078,.011,.76),.005);
  d=min(d,sdRBox(p-vec3(0.,-.679,.733),vec3(.532,.013,.035),.004));
  d=min(d,sdRBox(p-vec3(.563,-.679,0.),vec3(.148,.012,.04),.005));
  consider(res,d,6.);
  // Landing pads below the antenna remain insulated from the reference bus.
  consider(res,sdRBox(fork+vec3(0.,.675,0.),vec3(.058,.009,.069),.006),7.);
  marked(res,4.);
  p=placed(world,5.);
  // Orthogonal cable routes with constant radius bends in the schematic plane.
  vec2 q=vec2(abs(p.x+.453)-.428,p.y-.858);
  float arc=fanout(q)-.139;
  float lead=max(abs(arc), (p.x<-.45?.701:.356)-p.y);
  q=vec2(.253-p.x,.356-p.y);
  float second=max(abs(fanout(q)-.139),max(p.y-.356,p.x-.46));
  d=length(vec2(min(second,lead),p.z))-.024;
  consider(res,d,8.);
  q=vec2(.269-p.x,p.y+.544);
  float upper=max(abs(fanout(q)-.142),max(p.x-.46,-p.y-.544));
  q=vec2(p.x+.015,-p.y-.544);
  float low=max(abs(fanout(q)-.142),max(p.y+.544,-p.x-.337));
  d=length(vec2(min(low,upper),p.z))-.028;
  consider(res,d,9.);
  consider(res,cylY(p-vec3(-1.02,.733,0.),.041,.035)-.002,10.);
  vec3 end=vec3(p.x-.385,p.y-(p.y>.0?.217:-.402),p.z);
  consider(res,cylX(end,.046,.063)-.004,10.);
  marked(res,5.);
  // Instrument head. Screen bezel, recessed glass, controls and cooling slots.
  p=placed(world,6.)-S;
  vec3 jack=vec3(p.x+.755,p.y-(p.y>0.?.181:-.438),p.z);
  consider(res,socket(jack),11.);
  d=sdRBox(p,vec3(.72,.55,.445),.066);
  vec3 side=vec3(p.x,abs(p.y)-.535,p.z);
  d=min(d,sdRBox(side,vec3(.68,.033,.358),.025));
  vec3 edge=vec3(abs(p.x)-.661,p.y,abs(p.z)-.353);
  d=min(d,sdRBox(edge,vec3(.077,.585,.074),.042));
  consider(res,d,12.);
  vec3 screen=p-vec3(-.156,.019,.446);
  d=sdRBox(screen,vec3(.484,.43,.056),.045);
  d=max(d,-sdRBox(screen-vec3(0.,0.,.064),vec3(.433,.377,.043),.03));
  consider(res,d,13.);
  vec3 ctrl=vec3(p.x-.482,p.y-.282,p.z-.457);
  d=min(cylZ(ctrl,.097,.053)-.01,cylZ(ctrl,.068,.065));
  vec3 lower=vec3(abs(p.x-.49)-.076,p.y+.013,p.z-.472);
  d=min(d,cylZ(lower,.05,.045)-.006);
  consider(res,d,14.);
  lower=vec3(abs(p.x-.49)-.076,abs(p.y+.291)-.07,p.z-.453);
  consider(res,sdRBox(lower,vec3(.052,.039,.032),.016),15.);
  marked(res,6.);
  return res;
}
float train(float f){return pow(.5+.5*cos(TAU*f),11.);}
float glowStep(vec3 p){return max(.031,sdBox(p-O,vec3(.45,.69,.64)));}
vec3 glow(vec3 p){
  p-=O;
  float x=abs(p.x),z=abs(p.z);
  if(x>.444||abs(p.y)>.671||z>.65)return vec3(0.);
  float dist=min(z,abs(z-.518));
  float f=exp(-290.*dist*dist);
  float layer=exp(-29.*abs(x-.432));
  float crossLine=pow(.5+.5*cos(p.y*26.),14.);
  return (pos*layer*(.06+.075*train(p.z-uC.y))*uA.x+
       mix(neg,pos,x*2.2)*f*crossLine*(.17+.48*train(uC.y-2.*x))*uA.y)*.91;
}
vec3 lit(vec3 p,vec3 alb,vec3 n){
  p-=O;
  return uA.y*(.048*pos+.037*neg*exp(-6.*abs(p.x)))*exp(-.87*dot(p,p));
}
void material(float m,vec3 p,vec3 n,out vec3 alb,out float met,out float rgh,out vec3 emi){
  alb=vec3(.45,.51,.565);met=.87;rgh=.285;emi=vec3(0.);
  vec3 w=p-O;
  if(m<2.5){
    alb=vec3(.344,.399,.483);met=.84;rgh=.247;
    if(abs(n.x)>.8){
      alb*=.965+.035*cos(247.*p.y);
      if(abs(w.z)>.66||p.y>.659||p.y<-.612)alb*=1.35;
      if(abs(w.x)<.49){
        float bar=exp(-28.*min(.68-abs(w.z),.68-abs(w.y)));
        emi=pos*uA.x*(.027+bar*.24+.053*train(w.y*1.3-uC.y));
      }
    } else if(abs(inset(w))<.0035&&m>1.5)alb=vec3(.586,.51,.354)*(1.-.135*hatchF(w));
    if(p.y<-.61){alb=vec3(.82,.49,.19);met=.96;}
  } else if(m<3.5){
    alb=vec3(.947,.562,.196);met=.96;rgh=.225;
    emi=neg*uA.y*(.068+.29*train(.84*p.y-uC.y));
  } else if(m<5.5){
    bool ins=m<4.5;
    alb=ins?vec3(.035,.092,.114):vec3(.107,.152,.192);met=ins?.18:.67;rgh=.261;
    if(abs(p.y+.728)<.005)alb=vec3(.27,.38,.405);
    if(n.y>.92&&ins){
      vec2 q=abs(w.xz);
      vec2 f=abs(fract(q*16.)-.5);
      float line=step(.456,max(f.x,f.y))*.036;
      alb+=line;
      float target=length(q-vec2(.657,.746));
      if(target<.037)alb=vec3(.88,.49,.162)*step(.016,target);
      if(q.x>.591&&q.y<.556&&q.x<.683)alb=vec3(.425,.263,.096)*step(.44,fract(q.y*26.));
    }
  } else if(m<7.5){
    alb=vec3(.767,.417,.106);met=.97;rgh=.233;
    emi=(m<6.5?pos*uA.x:neg*uA.y)*.116;
  } else if(m<9.5){
    bool pickup=m<8.5;
    float path=pickup?p.x+abs(p.y-.997)*sign(p.x+.48):p.x+p.y;
    alb=pickup?vec3(.548,.134,.026):vec3(.014,.067,.12);met=.16;rgh=.43;
    emi=(pickup?neg:pos)*uA.z*(.04+.81*train(path*1.8-uC.x));
  } else if(m<11.5){
    alb=m<10.5?vec3(.207,.245,.283):vec3(.871,.472,.185);rgh=.231;
    if(m<10.5&&p.x>.32)alb*=.33+.67*step(.41,fract(p.x*47.));
  } else {
    vec3 q=p-S;
    if(m<12.5){
      alb=vec3(.214,.25,.288);rgh=.392;
      if(abs(q.z)>.279&&abs(q.x)>.585) { alb=vec3(.021,.032,.049);met=.18;rgh=.62; }
      else if(abs(q.z-.207)<.009||abs(q.z+.255)<.01)alb*=.16;
      else if(abs(q.z)<.198&&abs(q.x)<.48&&abs(q.y)>.54)alb*=.15+.85*step(.491,fract(q.x*25.));
      if(q.z>.434){
        alb=vec3(.123,.147,.172);
        if(abs(q.x-.489)<.106&&abs(q.y-.139)<.012)emi=pos*.84*uA.w;
        if(abs(q.x-.49)<.135&&abs(q.y+.135)<.0035)alb=vec3(.72);
      }
    } else if(m<13.5){
      vec2 f=q.xy-vec2(-.156,.019);
      alb=vec3(.034,.047,.068);met=.44;rgh=.44;
      if(sdBox2(f,vec2(.421,.365))<.0&&q.z<.471){
        alb=vec3(.004,.009,.016);rgh=.226;met=.33;
        vec2 cell=abs(fract(f*11.+.5)-.5);
        float grid=step(.475,max(cell.x,cell.y))+.52*step(.48,max(fract(f.x*55.),fract(f.y*55.)))*step(min(abs(f.y),abs(f.x)),.008);
        float scan=fract((f.x+.421)/.842-uC.z);
        float level=-.103*uA.z;
        float trace=1.-smoothstep(.003,.009,abs(f.y-level));
        emi=pos*(.009+.062*grid);
        emi+=vec3(.31,1.,.71)*(.46+.84*pow(scan,4.))*trace*(.52*uA.x+.48*uA.w);
        if(abs(f.y-level)<.02&&abs(f.x)>.392)emi=neg*.71;
        if(abs(f.y-.324)<.008&&abs(f.x)<.337)emi=pos*.22;
      }
    } else if(m<14.5){
      alb=vec3(.52,.55,.58);rgh=.25;
      if(n.z<.82)alb*=.53+.47*step(.45,fract(atan(q.y-.282,q.x-.482)*6.));
      else if(q.x>.477&&q.x<.488&&q.y>.308)alb*=.13;
    } else {
      alb=vec3(.08,.143,.185);met=.14;
      if(q.y>-.291&&q.x<.48)emi=vec3(.16,.73,.48)*uA.w*.58;
    }
  }
}
vec3 bg(vec3 rd){return vec3(0.);}
`,
    parts:[
      {n:'102',name:'First conductive wall',at:[-1.471,.48,.32],text:'This face and wall 104 share one reference potential. The blue edge tint identifies their electrical connection.'},
      {n:'104',name:'Second conductive wall',at:[-.484,-.486,.32],text:'The facing electrode defines the opposite edge of the gap. Open the cutaway to expose the central pickup.'},
      {n:'106',name:'Three-pillar antenna',at:[-.982,.196,0],text:'The middle electrode is electrically separate from the walls. Its three parallel legs join under the signal contact.'},
      {n:'108',name:'Cavity gap',at:[-.804,.237,.52],cut:true,text:'Reference 108 spans the entire distance between wall faces. The blue and amber lines only illustrate the proposed potential contrast.'},
      {n:'208',name:'Insulated substrate',at:[-1.346,-.741,.814],text:'The support follows the vertical cell arrangement in Figure 2. Its thickness, contact pads and trace layout are schematic.'},
      {n:'G',name:'Common ground',at:[-.942,-.665,.73],text:'The bottom track connects the two wall electrodes across the front of the die. Its routing represents the two ground symbols in Figure 1.'},
      {n:'IN',name:'Antenna lead',at:[-.482,.997,0],target:[-.42,.856,0],track:(phase)=>[(-1.5+(phase[0]+.5)%1)/1.8,.997,0],text:'One oscilloscope input connects to the pillar bridge. A moving orange highlight identifies the path, with no physical speed implied.'},
      {n:'REF',name:'Reference lead',at:[.127,-.556,0],text:'The second instrument terminal samples the same reference potential as the walls.'},
      {n:'V',name:'Oscilloscope',at:[1.07,-.043,.468],text:'The display illustrates a possible offset relative to ground. Its moving sweep has no voltage scale. The patent reports measurements on separate test structures.'}
    ],
    steps:[
      {d:4,label:'Common reference',text:'A shared track joins the two conductive walls. Blue highlights identify this reference node.'},
      {d:4,label:'Isolated antenna',text:'The three legs share an upper bridge while their bases stay electrically isolated from the wall bus.'},
      {d:4,label:'Potential difference',text:'Gold and blue highlight the voltage comparison proposed by White. The animation exaggerates the gap and traces the connections.'},
      {d:6,label:'Scope sweep',text:'An illustrative trace sweeps along the screen at an offset from ground. Identifying any power source would require separate controlled measurements under load.'}
    ],
    levels(t,total){
      const f=1-sm(total-.8,total-.1,t);
      return {A:[sm(.1,1.4,t)*f,sm(4,5.4,t)*f,sm(8,9.3,t)*f,sm(12,13,t)*f],B:[0,0,0],rate:[.89,.47,.52,0]};
    },
    rest:{A:[1,1,1,1],B:[0,0,0],rate:[.89,.47,.52,0]}
  };
})();
