/* WO2007082324A1 · Fig. 6 cryostat, radial axes A as in Fig. 3.
   The two bodies stay diametrically opposed. Spin is about a local
   horizontal axis. Phase y carries both assemblies around the vertical. */
(function(){
  'use strict';
  const P=window.Pais3D;if(!P)return;
  const smooth=P.smooth;
  function orbit(x,y,z,rotating){
    return phase=>{
      const spin=rotating?(phase[0]||0)*Math.sign(x):0;
      const a=phase[1]||0, c=Math.cos(a),s=Math.sin(a);
      const u=y-.706,v=z;
      const q=u*Math.sin(spin)+v*Math.cos(spin);
      return [x*c-q*s,.706+u*Math.cos(spin)-v*Math.sin(spin),q*c+x*s];
    };
  }
  function moving(n,name,at,text,rotating){
    return {n,name,at,text,cut:true,track:orbit(...at,rotating),target:[0,.576,0],zoom:1.14};
  }
  P.scenes.tajmar={
    title:'Method for generating a gravitational field and gravitational field generator',
    fig:'Fig. 6 · Superconducting bodies orbit the opening in a cryostat. Support details inferred',
    cam:{yaw:.48,pitch:.33,sway:.14,yawNarrow:.57},
    fit:{hw:1.68,hh:1.86},
    cutModes:[{label:'Half section',cut:1,qt:0},{label:'Sector cut',cut:1,qt:1},{label:'Closed vessel',cut:0,qt:0}],
    assembly:{hw:3.9,hh:2.45,mode:0,groups:[
      {name:'Cryostat',move:[-1.96,.77,-.16],ref:'3',members:['3','3a','3b','3c']},
      {name:'Cryogen volume',move:[-1.81,-1.03,.47],ref:'4',members:['4','4a']},
      {name:'Central well',move:[1.82,.12,0],ref:'6',members:['6','6a','6b']},
      {name:'Drive coils',move:[1.82,.49,.08],ref:'5',members:['5','5a','5b','5c']},
      {name:'Rotors',move:[1.82,-.872,.02],ref:'1',members:['1','1a','1b','1c','1d']},
      {name:'Orbital stage',move:[1.82,-1.712,0],ref:'R',at:[-.892,.136,0],members:['R','Ra']}
    ]},
    glsl:`
#define FAR 18.
#define GLOWK 2.25
float plane(vec3 p){return p.z-uB.w*.72*abs(p.x)-2.7*(1.-uCut);}
void hit(inout vec2 h,float d,float m){if(d<h.x)h=vec2(d,m);}
float band(vec2 q,float r,float y,float w,float t,float b){return sdBox2(q-vec2(r,y),vec2(w,t)-b)-b;}
float bolt(vec2 q,float a,float count,float r,float y){
  float arc=mod(a+PI/count,TAU/count)-PI/count;
  return max(abs(q.y-y)-.022,length(vec2(q.x*cos(arc)-r,q.x*sin(arc)))-.036);
}
vec3 assemblySpace(vec3 world){
  vec3 p=world;
  p.xz=rot(uC.y)*p.xz;
  p.x=abs(p.x)-.921;
  p.y-=.706;
  return p;
}
vec2 map(vec3 world){
  vec3 p=placed(world,1.);
  float c=plane(p), r=length(p.xz),a=atan(p.z,p.x+.0001);
  vec2 q=vec2(r,p.y),k=vec2(r,abs(p.y));
  // Nested skins and a section through the insulation. The section mask
  // stays in the vessel frame so the moving rotors pass through the opening.
  vec2 h=vec2(max(c,band(q,1.495,.0,.043,1.26,.009)),1.);
  hit(h,max(c,band(q,1.393,.0,.022,1.253,.005)),2.);
  hit(h,max(c,band(q,1.433,.0,.02,1.239,.004)),3.);
  hit(h,max(c,band(q,.748,-1.257,.769,.094,.019)),2.);
  hit(h,max(c,band(q,.944,1.286,.541,.061,.007)),1.);
  hit(h,max(c,band(k,1.497,1.244,.126,.062,.012)),2.);
  hit(h,max(c,band(k,1.539,1.147,.031,.019,.005)),4.);
  hit(h,max(c,band(k,1.54,.073,.032,.018,.006)),2.);
  hit(h,max(c,bolt(k,a,32.,1.556,1.318)),5.);
  marked(h,1.);
  p=placed(world,2.);
  // The tinted section indicates inventory, not the actual liquid color.
  c=plane(p);
  hit(h,max(c,cylY(p+vec3(0.,.552,0.),1.368,.606)-.002),6.);
  marked(h,2.);
  p=placed(world,3.);
  q=vec2(length(p.xz),p.y); c=plane(p);
  hit(h,max(c,band(q,.389,.813,.027,.519,.007)),2.);
  hit(h,max(c,band(q,.2,.286,.21,.027,.009)),2.);
  hit(h,max(c,band(q,.406,1.334,.061,.047,.011)),4.);
  hit(h,max(c,band(q,.425,.329,.024,.029,.008)),5.);
  marked(h,3.);
  p=placed(world,4.);
  vec3 t=assemblySpace(p); t.y=abs(t.y)-.404;
  // Each pole pair straddles its rotor. End-cheeks, winding and core.
  hit(h,cylY(t,.129,.049)-.003,7.);
  hit(h,cylY(vec3(t.x,abs(t.y)-.05,t.z),.147,.012)-.004,4.);
  hit(h,cylY(t,.076,.084),5.);
  hit(h,sdRBox(vec3(t.x-.176,t.y-.071,t.z),vec3(.208,.02,.076),.009),2.);
  t=assemblySpace(p);
  hit(h,sdRBox(t-vec3(.345,0.,0.),vec3(.043,.49,.08),.008),5.);
  hit(h,sdRBox(t-vec3(.345,-.482,0.),vec3(.057,.06,.144),.015),4.);
  marked(h,4.);
  p=placed(world,5.);
  t=assemblySpace(p);
  q=vec2(length(t.yz),t.x);
  hit(h,band(q,.231,0.,.073,.064,.008),8.);
  hit(h,band(q,.139,0.,.019,.067,.006),4.);
  hit(h,band(q,.11,0.,.018,.053,.003),2.);
  hit(h,cylX(t,.052,.327)-.004,5.);
  hit(h,cylX(t,.082,.089),2.);
  hit(h,band(q,.095,0.,.023,.034,.005),4.);
  marked(h,5.);
  p=placed(world,6.);
  q=vec2(length(p.xz),p.y);
  hit(h,band(q,.921,.108,.433,.049,.01),5.);
  hit(h,band(q,.924,.158,.418,.028,.008),2.);
  hit(h,band(q,.927,.178,.254,.013,.004),4.);
  t=assemblySpace(p);t.x=abs(t.x)-.329;
  hit(h,cylX(t,.115,.056)-.004,2.);
  hit(h,cylX(t,.083,.063),4.);
  hit(h,sdRBox(t+vec3(0.,.286,0.),vec3(.037,.25,.081),.008),2.);
  hit(h,sdRBox(t+vec3(0.,.492,0.),vec3(.061,.035,.149),.011),5.);
  marked(h,6.);
  return h;
}
float glowStep(vec3 p){
  float r=length(p.xz);
  if(uA.w>.01&&r<.48&&p.y>.24&&p.y<1.76)return .025;
  if(uA.y>.01&&r<1.42&&p.y>.16&&p.y<1.28)return .057;
  return max(.028,max(r-.332,abs(p.y-.96)-.7));
}
vec3 glow(vec3 p){
  vec3 g=vec3(0.);
  float r=length(p.xz);
  if(uA.w>.01&&r<.36&&p.y>.303&&p.y<1.749){

    float angle=atan(p.z,p.x+.000001);
    float a=mod(angle+PI/8.,TAU/8.)-PI/8.;
    float radial=min(r,length(vec2(cos(a)*r-.238,sin(a)*r)));
    float line=exp(-radial*120.);
    float wave=fract((p.y-uC.z)*2.8);
    float tip=abs((.88-wave)*.194-radial);
    float arrow=exp(-tip*164.)*smoothstep(.64,.76,wave)*(1.-smoothstep(.86,.91,wave));
    float weight=smoothstep(.3,.46,p.y)*(1.-smoothstep(1.53,1.745,p.y));
    g+=vec3(.117,.72,1.)*(line*(1.+wave)+arrow*4.)*uA.w*weight;
  }
  if(uA.y>.01&&r>.54&&r<1.33&&p.y>.26&&p.y<1.17){
    vec3 t=assemblySpace(p);
    float a=atan(t.z,t.y+.00001);
    float trace=exp(-abs(length(t.yz)-.313)*71.-abs(t.x)*11.);
    g+=vec3(1.,.38,.063)*trace*(.19+.78*pow(.5+.5*cos(a*3.-uC.x*3.),2.))*uA.y;
  }
  return g;
}
vec3 lit(vec3 p,vec3 alb,vec3 n){return alb*vec3(.025,.148,.244)*uA.x*max(0.,1.-abs(p.y)*2.);}
void material(float m,vec3 p,vec3 n,out vec3 alb,out float met,out float rgh,out vec3 emi){
  float r=length(p.xz), a=atan(p.z,p.x+.00001),y=abs(p.y);
  met=.96; rgh=.27;alb=vec3(.63,.66,.725);emi=vec3(0.);
  if(m==1.){
    float seg=a*18./TAU+.5*step(.0,p.y);
    float seam=abs(fract(seg)-.5)*.48;
    float pid=hash1(vec3(floor(seg+.5),sign(p.y),1.));
    alb=mix(vec3(.184,.283,.37),vec3(.31,.415,.51),pid);
    alb*=.52+.48*smoothstep(.001,.006,seam);
    if(abs(y-1.064)<.019)alb=vec3(.87,.473,.106);
    if(y<.097)alb=vec3(.125,.156,.218);
    rgh=.27+.13*pid;
  }else if(m==2.){
    if(r>1.34&&abs(p.y)<1.212)rgh=.37;
  }else if(m==3.){alb=vec3(.821,.735,.549);met=.13;rgh=.71;alb*=.91+.09*sin(p.y*472.);}
  else if(m==4.){alb=vec3(.81,.477,.175);rgh=.26;
    if(p.y<.22&&p.y>.09&&r>.64&&r<1.23){
      float radialMark=abs(fract(64.*(a-uC.y)/TAU)-.5);
      float circum=abs(r-.927);
      float cutLine=(1.-smoothstep(.027,.071,radialMark))*smoothstep(.115,.124,circum);
      alb=vec3(.491,.333,.176)*(1.-.88*cutLine);
      if(circum<.038)alb=vec3(.115,.164,.22);
    }
  }
  else if(m==5.){alb=vec3(.137,.164,.211);rgh=.245;}
  else if(m==6.){
    float swirl=vnoise(p*vec3(10.,27.,10.)+vec3(0.,-uT*.34,0.));
    alb=mix(vec3(.036,.129,.206),vec3(.043,.337,.492),swirl*uA.x);
    rgh=.215;met=.43;
    float spots=smoothstep(.67,.875,vnoise(p*vec3(34.,24.,43.)-vec3(0.,uT*3.,0.)));
    emi=vec3(.066,.53,.814)*(.052+spots*.233)*uA.x;
    if(p.y>.03)emi+=vec3(.12,.8,1.)*uA.x*.13;
  }else if(m==7.){
    vec3 t=assemblySpace(p);
    alb=vec3(.955,.343,.097)*(.55+.45*smoothstep(.03,.155,abs(fract(t.y*80.)-.5)));
    rgh=.212;emi=vec3(1.,.3,.033)*uA.y*(.28+.186*cos(uT*7.+t.y*14.));
  }else if(m==8.){
    vec3 local=p;local.xz=rot(uC.y)*local.xz;
    vec3 t=assemblySpace(p);
    float angle=atan(t.z,t.y+.00001)-uC.x*sign(local.x);
    float idx=fract(angle*12./TAU);
    alb=vec3(.312,.464,.675)*(.59+.41*smoothstep(.006,.029,abs(idx-.5)));

    float radial=length(t.yz);
    if(radial<.18||radial>.289)alb=vec3(.613,.658,.716)*(.32+.68*smoothstep(.011,.031,abs(idx-.5)));
    if(cos(angle)>.959)alb=vec3(.89,.497,.089);
    emi=vec3(.105,.677,1.)*uA.y*(.061+.12*pow(.5+.5*cos(4.*angle),8.));
    rgh=.199;
  }
  if(m<=4.&&uCut>.9&&abs(plane(p))<.004&&r>.358){alb*=1.-.181*hatchF(p);rgh=.387;}
}
vec3 bg(vec3 rd){return vec3(0.);}
`,
    tracks:{
      '1a':orbit(-.921,.935,0,true),'1b':orbit(.921,.937,0,true),
      '1c':orbit(.921,.706,.135,true),'1d':orbit(-.922,.702,.298,true),
      '5a':orbit(-.921,1.11,.122),'5b':orbit(.921,.3,.113),'5c':orbit(1.262,.961,0.),
      'Ra':orbit(-.597,.501,.076)
    },
    parts:[
      moving('1','Paired superconducting bodies',[.921,.706,.239],'The two rings spin on opposite sides of the vessel. The model follows the ring described in Fig. 1 and the paired arrangement in Fig. 6.',true),
      moving('A','Local spin axis',[.612,.706,0],'Through each ring runs a horizontal axis. This arrangement places the axes along a radius, perpendicular to the orbit axis R.'),
      {n:'R',name:'Orbital axis',at:[0,1.403,0],text:'The vertical centerline is the second axis of rotation. A schematic annular stage carries both sets of hardware around it.'},
      {n:'3',name:'Cryostat',at:[-1.51,-.684,0],text:'A cold enclosure surrounds the assembly. The section shows an illustrative layered jacket, end closures and machined rims.'},
      {n:'4',name:'Evaporating cryogen',at:[-.661,-.585,0],cut:'full',text:'The bath beneath the rotors represents the cooling fluid. Blue shading and speckles identify the liquid and vaporization in section.'},
      moving('5','Rotating-field coils',[-.921,1.109,.122],'The application proposes a rotating magnetic field for spin about A. Each pair of pole pieces follows its own rotor around R.'),
      {n:'6',name:'Central recess',at:[-.39,.877,0],cut:'full',text:'The open well extends down between the two rotors. The bottom separates the central test region from the reservoir.'},
      {n:'g',name:'Proposed gravitational field',at:[.21,1.491,.097],text:'The upward arrows copy the direction in Fig. 6. Their color, spacing and motion carry no measured field data.'}
    ],
    steps:[
      {d:4,label:'Cooling',text:'A tinted section identifies the cryogen reservoir. The authors propose cooling the bodies by evaporation.'},
      {d:5,label:'Local spin',text:'Gold index marks track the rings spinning about their horizontal axes A. Amber traces identify magnetic excitation.'},
      {d:5,label:'Orbital motion',text:'The two assemblies revolve around the central well while the individual bodies continue to spin. Their speeds are illustrative.'},
      {d:6,label:'Field hypothesis',text:'Cyan arrows illustrate the field proposed inside recess 6. The application does not establish that this motion generates a usable gravitational field.'}
    ],
    levels(t,total){
      const k=1-smooth(total-.9,total-.1,t),spin=k*smooth(4,6,t),orbit=k*smooth(9,11,t),field=k*smooth(14,16,t);
      return {A:[k*smooth(.1,1.7,t),spin,orbit,field],B:[0,0,0],rate:[spin*2.1,orbit*.48,field*.366,0]};
    },
    rest:{A:[1,1,1,1],B:[0,0,0],rate:[2.1,.48,.366,0]}
  };
})();
