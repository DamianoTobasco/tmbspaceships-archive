/* White, Vera, Han, Bruccoleri & MacArthur (2021), Fig. 1.
 * Each of three representative cavities has its own horizontal cantilever
 * set. The shown separations, coating and electrical connections are enlarged. */
(function(){
  'use strict';
  const P=window.Pais3D;
  if(!P)return;
  const sm=P.smooth;
  P.scenes.vera={
    title:'Casimir pillar array',
    partsNote:'Numbers are archive labels. The wall spacing and pickup are enlarged. The trace illustrates the proposed transient.',
    fig:'Figure 1 · Parallel cavities with three horizontal pillars per pickup',
    claim:'The paper describes fabrication trials and a predicted pulse. The oscilloscope animation has no measured voltage or time scale.',
    cam:{yaw:.46,pitch:.30,sway:.07,yawNarrow:.58},
    fit:{hw:3.48,hh:1.68,hwNarrow:3.32},
    cutModes:[{label:'Pillar cutaway',cut:1,qt:1},{label:'Face section',cut:1,qt:0,side:true},{label:'Whole array',cut:0,qt:0}],
    assembly:{hw:4.82,hh:3.08,mode:0,groups:[
      {name:'Plate pairs',ref:'1',members:['1','1a','2','2a','3','3a'],move:[-1.04,1.43,0],at:[-1.49,.33,.58]},
      {name:'Pillar pickups',ref:'4',members:['4','4a','4b','5','5a'],move:[-1.04,-.75,.05]},
      {name:'Carrier & return',ref:'6',members:['6','6a','6b','7','7a','7b'],move:[-1.04,-1.49,0]},
      {name:'Measurement links',ref:'8',members:['8','8a','9','9a','9b'],move:[2.34,1.01,-.23],at:[-.42,1.04,-.59]},
      {name:'Instrument',ref:'10',members:['10','10a','10b'],move:[.44,-.94,0]}
    ]},
    glsl:`
#define FAR 24.
#define GLOWK 1.41
const vec3 BASE=vec3(-1.08,0.,0.);
const vec3 PANEL=vec3(2.318,-.011,0.);
const vec3 AQUA=vec3(.063,.53,1.);
const vec3 HONEY=vec3(1.,.34,.043);
void put(inout vec2 h,float distanceToPart,float id){if(distanceToPart<h.x)h=vec2(distanceToPart,id);}
float cell(float x){return x-clamp(floor(x/1.39+.5),-1.,1.)*1.39;}
float pulse(float x){return pow(.5+.5*cos(TAU*x),11.);}
float clipWall(vec3 p){
#ifdef EXPLODED
  return -1.;
#else
  float side=mix(1.,p.x,uB.w);
  return min(min(side,p.y+mix(1.1,.526,uB.w)),p.z-mix(.85,mix(-.03,-.397,uB.w),uCut));
#endif
}
float bowl(vec2 p){return length(max(vec2(0.),p));}
vec2 map(vec3 world){
  vec2 res=vec2(10.,1.);
  vec3 p=placed(world,1.)-BASE;p.x=cell(p.x);
  vec3 edge=vec3(abs(p.x)-.44,p.yz);
  float d=max(clipWall(p),sdRBox(edge,vec3(.049,.75,.75),.008));
  put(res,d,1.);
  put(res,sdRBox(edge+vec3(0.,.752,0.),vec3(.082,.022,.782),.006),2.);
  marked(res,1.);
  p=placed(world,2.)-BASE;p.x=cell(p.x);
  // Three rounded pillars, anchored at the back with their front tips free.
  vec3 rod=vec3(p.x,p.y-.497*clamp(floor(p.y/.497+.5),-1.,1.),p.z-.038);
  d=cylZ(rod,.052,.64)-.007;
  d=min(d,sdRBox(p-vec3(0.,.157,-.607),vec3(.057,.756,.055),.009));
  put(res,d,3.);
  put(res,cylY(p-vec3(0.,.914,-.607),.076,.043)-.004,4.);
  marked(res,2.);
  p=placed(world,3.)-BASE;
  put(res,sdRBox(p+vec3(0.,.838,0.),vec3(2.12,.067,1.004),.024),5.);
  put(res,sdRBox(p+vec3(0.,.955,0.),vec3(2.171,.059,1.039),.027),6.);
  vec3 single=vec3(abs(cell(p.x))-.44,p.y+.775,p.z);
  d=sdRBox(single-vec3(0.,0.,.058),vec3(.081,.011,.825),.004);
  d=min(d,sdRBox(p-vec3(0.,-.774,.864),vec3(2.085,.014,.036),.004));
  d=min(d,sdRBox(p-vec3(2.048,-.774,.414),vec3(.038,.014,.482),.003));
  put(res,d,7.);
  put(res,cylY(p-vec3(2.045,-.753,0.),.064,.031),8.);
  marked(res,3.);
  // Ribbon and signal lead above the walls, reference at carrier level.
  p=placed(world,4.);
  vec3 r=p-BASE;
  put(res,sdRBox(r-vec3(0.,.968,-.607),vec3(1.441,.028,.043),.009),9.);
  put(res,cylX(p-vec3(.383,.971,-.607),.058,.086),4.);
  vec2 q=vec2(p.x-1.041,-p.z-.404);
  float top=max(abs(bowl(q)-.203),max(.37-p.x,p.z+.204));
  // In the yz plane this quarter turn feeds the vertical stem at x=1.244.
  float lead=length(vec2(top,p.y-.971));
  float bend=max(abs(length(vec2(p.y-.767,p.z+.204))-.204),max(.767-p.y,-p.z-.204));
  lead=min(lead,length(vec2(bend,p.x-1.244)));
  lead=min(lead,length(vec3(p.x-1.244,max(abs(p.y-.67)-.098,0.),p.z)));
  float heel=max(abs(bowl(vec2(1.402-p.x,.573-p.y))-.158),max(p.y-.573,p.x-1.548));
  lead=min(lead,length(vec2(heel,p.z)));
  put(res,lead-.033,10.);
  // The reference uses its own jack on the same side of the oscilloscope.
  d=cylX(p-vec3(1.052,-.712,0.),.036,.09);
  float j=max(abs(bowl(vec2(p.x-1.134,-p.y-.588))-.124),max(1.134-p.x,p.y+.588));
  d=min(d,length(vec2(j,p.z))-.036);
  j=max(abs(bowl(vec2(1.391-p.x,p.y+.579))-.133),max(-p.y-.592,p.x-1.53));
  d=min(d,length(vec2(j,p.z))-.036);
  put(res,d,11.);
  marked(res,4.);
  p=placed(world,5.)-PANEL;
  vec3 jack=vec3(p.x+.871,p.y-(p.y>0.?.426:-.435),p.z);
  put(res,min(cylX(jack,.089,.058),cylX(jack,.062,.109))-.008,12.);
  d=sdRBox(p,vec3(.847,.673,.569),.066);
  vec3 corners=vec3(abs(p.x)-.768,p.y,abs(p.z)-.463);
  d=min(d,sdRBox(corners,vec3(.103,.723,.114),.048));
  d=min(d,sdRBox(vec3(abs(p.x)-.652,p.y+.728,abs(p.z)-.359),vec3(.128,.063,.119),.024));
  put(res,d,13.);
  vec3 f=p-vec3(-.172,.057,.576);
  d=max(sdRBox(f,vec3(.544,.523,.068),.039),-sdRBox(f-vec3(0.,0.,.068),vec3(.504,.472,.048),.027));
  put(res,d,14.);
  vec3 dial=p-vec3(.551,.423,.603);
  d=cylZ(dial,.122,.051)-.014;
  d=min(d,cylZ(vec3(abs(p.x-.552)-.08,p.y+.334,p.z-.61),.061,.054)-.006);
  put(res,d,15.);
  vec3 buttons=vec3(abs(p.x-.551)-.082,abs(p.y-.038)-.077,p.z-.581);
  d=sdRBox(buttons,vec3(.055,.045,.041),.015);
  put(res,d,16.);
  marked(res,5.);
  return res;
}
float glowStep(vec3 p){return max(.033,sdBox(p-BASE,vec3(1.8,.746,.744)));}
vec3 glow(vec3 p){
  p-=BASE;
  float w=abs(cell(p.x));
  if(w>.39||abs(p.y)>.745||abs(p.z)>.743)return vec3(0.);
  float rod=min(abs(p.y),abs(abs(p.y)-.497));
  float wave=pulse(p.z*.75+uC.x);
  float layer=exp(-26.*(.398-w));
  float mid=exp(-16.*w-9.*rod);
  return AQUA*uA.x*layer*(.25+.13*wave)+HONEY*uA.y*mid*(.26+.54*wave);
}
vec3 lit(vec3 p,vec3 alb,vec3 n){
  float x=abs(cell(p.x-BASE.x));
  return (AQUA*.075*uA.x+HONEY*.068*uA.y*exp(-5.*x))*(1.-smoothstep(.74,.88,abs(p.z)))*step(p.x,.82)*step(abs(p.y),.73);
}
void material(float m,vec3 p,vec3 n,out vec3 alb,out float met,out float rgh,out vec3 emi){
  alb=vec3(.68,.744,.81);met=.89;rgh=.245;emi=vec3(0.);
  vec3 b=p-BASE;vec3 w=b;w.x=cell(w.x);
  if(m<1.5){
    if(abs(clipWall(w))<.0038&&abs(w.x)>.402&&abs(w.x)<.477){
      alb=vec3(.487,.206,.061)*(1.-.23*hatchF(w));met=.18;rgh=.34;
    }else if(abs(n.x)>.8){
      float border=max(abs(w.y),abs(w.z));
      alb*=.81+.045*sin(w.y*182.)+.099*vnoise(w*93.);
      if(border>.719)alb*=1.23;
      if(abs(w.x)<.44)emi=AQUA*uA.x*(.057+.25*exp(-41.*(.756-border))+.053*pulse(w.z+uC.x));
    }
  }else if(m<4.5){
    alb=m<2.5?vec3(.794,.463,.163):vec3(.897,.618,.371);
    emi=m<2.5?AQUA*uA.x*.214:HONEY*uA.y*(.116+.54*pulse(w.z*.78-w.y*.37+uC.x));
    if(w.z>.668)alb*=.69+.31*step(.29,fract(92.*length(w.xy)));
  }else if(m<6.5){
    alb=vec3(.012,.068,.106);met=.29;rgh=.31;
    if(m>5.5){alb=vec3(.142,.22,.263);met=.77;}
    if(n.y>.9&&m<5.5){
      vec2 grid=abs(fract(b.xz*10.)-.5);
      alb+=.03*step(.462,max(grid.x,grid.y));
      float dotPad=length(abs(b.xz)-vec2(2.045,.921));
      if(dotPad<.051)alb=vec3(.84,.554,.17)*step(.021,dotPad);
    }
    if(n.z>.81&&m>5.5&&abs(b.x)<2.051&&abs(b.y+.956)<.029)alb=vec3(.77,.48,.101)*step(.27,fract(b.x*12.));
  }else if(m<9.5){
    alb=vec3(.811,.463,.125);met=.97;
    emi=(m<8.5?AQUA:HONEY)*uA.z*(.097+.49*pulse(p.x*.85-uC.y));
  }else if(m<11.5){
    bool sense=m<10.5;
    alb=sense?vec3(.636,.088,.021):vec3(.021,.079,.133);met=.18;rgh=.422;
    emi=(sense?HONEY:AQUA)*uA.z*(.09+.78*pulse(p.x-p.z+(sense?-p.y:p.y)-uC.y));
  }else if(m<12.5){
    alb=vec3(.528,.562,.628);if(p.x<1.479)alb*=.47+.53*step(.52,fract(41.*p.x));
  }else{
    vec3 s=p-PANEL;
    if(m<13.5){
      alb=vec3(.22,.264,.315);met=.52;rgh=.374;
      if(abs(s.x)>.673&&abs(s.z)>.359||s.y<-.719){alb=vec3(.019,.038,.059);met=.14;}
      if(abs(s.z)<.266&&abs(s.x)<.65&&s.y>.65)alb*=.16+.84*step(.493,fract(s.x*22.));
      if(abs(s.z)<.204&&abs(s.y)<.36&&s.x>.84)alb*=.13+.87*step(.47,fract(s.y*25.));
      if(abs(s.z+.316)<.011||abs(s.z-.28)<.009)alb*=.264;
      if(s.z>.56&&abs(s.y+.543)<.021&&abs(s.x-.55)<.132)emi=vec3(.061,.898,.496)*uA.w;
    }else if(m<14.5){
      alb=vec3(.021,.042,.069);met=.33;rgh=.32;
      vec2 f=s.xy-vec2(-.172,.057);
      if(sdBox2(f,vec2(.484,.459))<0.&&s.z<.612){
        alb=vec3(.003,.011,.016);rgh=.178;
        vec2 grid=abs(fract(f*11.+.5)-.5);
        emi=AQUA*(.009+.096*step(.48,max(grid.x,grid.y)));
        float sweep=fract((f.x+.484)/.968-uC.z);
        float tr=-.155+.439*exp(-139.*(f.x+.103)*(f.x+.103))*uA.w;
        float line=1.-smoothstep(.004,.014+step(-.25,f.x)*step(f.x,.03)*.011,abs(f.y-tr));
        emi+=vec3(.332,1.,.596)*(.41+1.36*pow(sweep,4.))*line*uA.x;
        if(abs(f.y+.155)<.015&&abs(f.x)>.448)emi=HONEY*.81;
        if(f.y>.396&&f.y<.419&&abs(f.x)<.385)emi=vec3(.091,.47,.74)*step(.22,fract(f.x*31.));
      }
    }else if(m<15.5){
      alb=vec3(.461,.54,.607);
      if(n.z<.82)alb*=.36+.64*step(.44,fract(atan(s.y-.423,s.x-.551)*8.));
      else if(abs(s.x-.551)<.009&&s.y>.458)alb*=.18;
    }else{
      alb=vec3(.041,.078,.095);met=.15;
      if(s.y>.05&&s.x<.551)emi=HONEY*uA.w*.75;
    }
  }
}
vec3 bg(vec3 rd){return vec3(0.);}
`,
    parts:[
      {n:'1',name:'Left cavity wall',at:[-2.862,.633,.258],text:'One grounded plate of a pair. The paper describes square faces about 40 µm on each side.'},
      {n:'2',name:'Right cavity wall',at:[-.642,-.662,.476],text:'The facing plate sets the opposite boundary. Each gap is enlarged here to show the central pickup.'},
      {n:'3',name:'Silver surface',at:[-.64,.749,-.569],text:'The authors describe coating cured polymer with silver in one trial. The cut edge reveals a modeled polymer core.',cut:true},
      {n:'4',name:'Mid-plane pillars',at:[-1.08,.497,.684],text:'Three horizontal cylinders project from each spine. Their free tips face the viewer, unlike the upright legs in White’s later patent drawing.'},
      {n:'5',name:'Pickup spine',at:[.31,.689,-.55],text:'This vertical conductor electrically joins the three pillar bases. The opposite tips stay clear of the grounded walls.'},
      {n:'6',name:'Array carrier',at:[-1.622,-.887,1.007],text:'An illustrative carrier supports the enlarged cavities. The drawing specifies their circuit connections and leaves the package open.'},
      {n:'7',name:'Wall ground rail',at:[-.25,-.755,.864],text:'The blue path joins six grounded electrodes on one reference. The paper draws individual ground symbols.'},
      {n:'8',name:'Common pickup line',at:[-1.805,.993,-.607],text:'The three spines share a signal line. The drawing’s ellipsis leaves the total number of cells open.'},
      {n:'9',name:'Oscilloscope leads',at:[1.243,.764,.007],text:'The upper cable joins the pillar channel to the instrument. The lower return is a modeled path to the wall reference.'},
      {n:'10',name:'High-impedance scope',at:[2.041,.072,.601],text:'The authors predict a brief signal on connection. This repeating trace shows the shape of that hypothesis without a calibrated scale.'}
    ],
    steps:[
      {d:4,label:'Ground the walls',text:'Follow the blue ground rail along the front edge to each plate pair. The visual spacing makes the interior visible.'},
      {d:4,label:'Expose the pillars',text:'Amber highlights the three horizontal pickup rods in each cavity. The glow identifies the authors’ proposed sampling region.'},
      {d:4,label:'Trace the connection',text:'The vertical spines meet a common upper lead. The lower instrument reference returns to the grounded walls.'},
      {d:6,label:'Predicted transient',text:'The proposed signal rises briefly and returns to baseline. Each sweep replays one hypothetical connection. No continuous power output is implied.'}
    ],
    levels(t,total){
      const f=1-sm(total-.7,total-.1,t);
      return {A:[sm(.04,1.2,t)*f,sm(4,5.2,t)*f,sm(8,9.2,t)*f,sm(12,13,t)*f],B:[0,0,0],rate:[.51,.763,.4,0]};
    },
    rest:{A:[1,1,1,1],B:[0,0,0],rate:[.51,.763,.4,0]}
  };
})();
