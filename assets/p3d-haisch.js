/* Haisch and Moddel, US7379286B2. The sealed pumped circuit in Fig. 2
 * carries the bonded-wafer variant in Fig. 4. Distances in the wafer
 * cross section are enlarged independently so flow paths remain visible. */
(function () {
  'use strict';
  const P3=window.Pais3D;
  if(!P3)return;
  const sm=P3.smooth;
  P3.scenes.haisch={
    title:'Quantum vacuum energy extraction',
    fig:'Figures 2 and 4 · Gas enters the top port and flows out through opposite edges',
    claim:'Channels enlarged. Cyan follows gas. Amber marks proposed energy release. Net energy extraction remains unverified.',
    cam:{yaw:.29,pitch:.398,sway:.13,yawNarrow:.51},
    fit:{hw:2.15,hh:1.58,hwNarrow:2.05},
    cutModes:[{label:'Open channels',cut:1,qt:1},{label:'Whole wafers',cut:1,qt:0},{label:'Sealed bath',cut:0,qt:0}],
    assembly:{hw:4.27,hh:2.41,mode:1,groups:[
      {name:'Water jacket',ref:'24',members:['24','24a','24b','24c'],move:[-2.32,-.34,-.25]},
      {name:'Lower wafer',ref:'42',members:['42','42a','43','45'],move:[.13,-.74,0]},
      {name:'Coating & ribs',ref:'48',members:['10','46','46a','48','48a','41'],move:[.13,0,0]},
      {name:'Upper wafer',ref:'44',members:['44','44a','47','49','49a'],move:[.13,.75,0]},
      {name:'Gas circuit',ref:'22',members:['22','22a','22b','28','28a','28b'],move:[3.07,-.26,.3]},
      {name:'Heat transfer',ref:'26',members:['26','26a','26b'],move:[.32,1.03,-.3]}
    ]},
    glsl:`
#define FAR 16.
#define GLOWK 2.0
const vec3 C=vec3(-.43,.24,0.);
const vec3 cold=vec3(.045,.7,1.);
const vec3 warm=vec3(1.,.31,.048);
void consider(inout vec2 res,float d,float m){if(d<res.x)res=vec2(d,m);}
vec3 spot(vec3 p,float n){
  float a=TAU/n;
  float u=mod(atan(p.y,p.x)+a*.5,a)-a*.5;
  return vec3(length(p.xy)*vec2(cos(u),sin(u)),p.z);
}
// Pump outlet travels to the left, then across the enclosure to inlet 49.
float supply(vec2 p){
  vec2 t=abs(p-vec2(-.75,-.39))-vec2(.54,.86);
  float a=length(max(t,0.))+min(max(t.x,t.y),0.)-.21;
  return max(abs(a),min(p.x+.27,-p.y+.414));
}
float exhaust(vec2 p){
  vec2 t=abs(p-vec2(.68,-.915))-vec2(.45,.315);
  float a=length(max(t,0.))+min(max(t.x,t.y),0.)-.23;
  return max(abs(a),-p.x+.23);
}
float lane(float x){return abs(mod(x+.09,.18)-.09);}
float film(float z){return abs(mod(abs(z)-.095,.12)-.06);}
float aperture(vec3 p){return p.z-mix(1.,.025,uCut*uB.w);}
vec2 map(vec3 world){
  vec3 p=placed(world,1.)-C;
  vec2 res=vec2(20.,1.);
  float clip=p.z-mix(1.4,-.29,uCut);
  float r=length(p.xy);
  float d=max(cylZ(p,1.115,.755),-cylZ(p,.985,.66));
  d=min(d,ann(p.xzy,1.105,1.143,-.7,-.586)-.005);
  d=min(d,ann(p.xzy,1.105,1.143,.586,.7)-.005);
  d=min(d,ann(p.xzy,1.095,1.174,-.355,-.285)-.005);
  // Glands for the gas lines. Water is sealed between jacket skins.
  float port=length(p.yz-vec2(p.x<0.?.68:-.37,0.));
  d=max(d,.058-port);
  consider(res,max(clip,d),1.);
  vec3 q=spot(p,28.)-vec3(1.129,0.,-.29);
  d=min(cylZ(q,.028,.022),cylZ(q+vec3(.111,0.,0.),.017,.012));
  consider(res,max(d,clip-.022),2.);
  // The wafer rests on two short rails within the modeled enclosure.
  vec3 shelf=vec3(abs(p.x)-.58,p.y+.291,p.z+.266);
  d=sdRBox(shelf,vec3(.078,.049,.403),.013);
  d=min(d,sdRBox(shelf-vec3(0.,-.038,-.287),vec3(.103,.096,.12),.015));
  consider(res,d,15.);
  marked(res,1.);
  p=placed(world,2.)-C;
  // Lower saw cut stops short of both side faces.
  float groove=sdRBox(p,vec3(.652,.162,.079),.006);
  d=sdRBox(p+vec3(0.,.155,0.),vec3(.72,.087,.72),.009);
  consider(res,max(d,-groove),3.);
  marked(res,2.);
  p=placed(world,3.)-C;
  float wall=lane(p.x);
  float edge=max(abs(p.x)-.719,abs(p.z)-.719);
  d=max(max(wall-.012,abs(p.y)-.068),max(edge,.079-abs(p.z)))-.001;
  consider(res,d,4.);
  d=max(max(film(p.z)-.03,abs(abs(p.y)-.061)-.007),max(.016-wall,max(edge,.105-abs(p.z))));
  consider(res,max(d,min(aperture(p),p.y)),5.);
  marked(res,3.);
  p=placed(world,4.)-C;
  float cut=aperture(p);
  float hole=length(p.xz);
  groove=sdRBox(p,vec3(.652,.162,.079),.006);
  d=sdRBox(p-vec3(0.,.155,0.),vec3(.72,.087,.72),.009);
  consider(res,max(cut,max(max(d,-groove),.086-hole)),3.);
  d=min(ann(p,.086,.176,.249,.284),ann(p,.087,.123,.28,.424));
  d=min(d,ann(p,.086,.144,.37,.416));
  consider(res,max(cut,d-.004),6.);
  consider(res,max(cut,ann(p,.087,.18,.242,.249)),7.);
  marked(res,4.);
  p=placed(world,5.)-C;
  float feed=supply(p.xy);
  float loop=min(feed,exhaust(p.xy));
  d=length(vec2(loop,p.z))-.056;
  consider(res,d,8.);
  // Flare nuts, pump end rings, the recessed rotor and six visible vanes.
  vec3 f=p; f.y+=p.x<0.?-.68:.37; f.x=abs(f.x)-(p.x<0.?.81:1.025);
  d=min(cylX(f,.095,.133),cylX(f-vec3(.108,0.,0.),.116,.041))-.005;
  d=min(d,cylY(p-vec3(0.,.47,0.),.081,.055));
  consider(res,d,9.);
  q=p+vec3(0.,1.46,0.);
  vec3 b=vec3(abs(q.x)-.462,q.yz);
  consider(res,min(cylX(b,.089,.117),cylX(b,.112,.036))-.004,9.);
  d=sdRBox(q,vec3(.403,.239,.24),.06);
  d=min(d,cylZ(q,.222,.258)-.009);
  d=max(d,-cylZ(q-vec3(0.,0.,.26),.183,.083));
  consider(res,d,10.);
  vec3 rotp=q; rotp.xy=rot(uC.y)*rotp.xy;
  vec3 blade=spot(rotp,7.)-vec3(.11,.0,.205);
  blade.xy=rot(.42)*blade.xy;
  d=min(sdRBox(blade,vec3(.062,.011,.026),.005),cylZ(q,.055,.244));
  consider(res,d,11.);
  b=spot(q,8.)-vec3(.203,0.,.267);
  consider(res,cylZ(b,.011,.008),2.);
  marked(res,5.);
  p=placed(world,6.)-C;
  d=min(cylX(p-vec3(1.39,0.,0.),.137,.31),cylX(p-vec3(1.21,0.,0.),.174,.057))-.006;
  consider(res,d,12.);
  q=p-vec3(2.,0.,0.);
  d=sdRBox(q,vec3(.438,.24,.258),.044);
  b=vec3(abs(q.x)-.433,q.yz);
  d=min(d,sdRBox(b,vec3(.042,.34,.35),.024));
  consider(res,d,13.);
  b=vec3(q.x-.065*clamp(floor(q.x/.065+.5),-5.,5.),q.yz);
  d=sdRBox(b,vec3(.012,.359,.373),.01);
  consider(res,d,14.);
  b=vec3(q.x,abs(q.yz)-vec2(.279,.287));
  consider(res,min(cylX(b,.018,.48),cylX(vec3(abs(b.x)-.486,b.yz),.031,.019)),2.);
  marked(res,6.);
  return res;
}
float pulse(float phase){float f=fract(phase)-.5;return exp(-95.*f*f);}
float glowStep(vec3 p){
  p-=C;
  return max(.012,sdBox(p-vec3(0.,.18,0.),vec3(.78,.31,.74)));
}
vec3 glow(vec3 p){
  p-=C;
  float x=abs(p.x),z=abs(p.z),t=uC.x;
  if(x>.735||z>.75)return vec3(0.);
  // The cut opens the upper substrate. Phases branch at the transverse groove.
  float inlet=length(p.xz);
  vec3 g=cold*uA.x*3.6*exp(-790.*inlet*inlet)*pulse(t+p.y*3.)*step(0.,p.y)*step(p.y,.42);
  float y=abs(p.y);
  if(y>.12)return g;
  if(z<.076 && x<.65)g+=cold*uA.y*exp(-550.*(p.y*p.y+z*z))*(.12+3.7*pulse(t-x*2.8));
  float ph=t-2.8*x-3.57*z;
  float stream=exp(-850.*(p.y*p.y+(lane(p.x)-.081)*(lane(p.x)-.081)));
  g+=cold*uA.y*(.075+7.*pulse(ph))*stream;
  g+=warm*uA.z*exp(-940.*(p.y*p.y+film(p.z)*film(p.z)))*pulse(ph-.12)*2.6*step(.11,z);
  vec3 dotp=p-vec3(.09,0.,.148+.56*fract(t*.5));
  g+=cold*uA.y*exp(-1850.*dot(dotp,dotp))*14.;
  return g;
}
vec3 lit(vec3 p,vec3 alb,vec3 n){
  p-=C;
  return cold*uA.y*.08*exp(-4.*abs(p.y))*(1.-smoothstep(.8,1.3,length(p)));
}
void material(float m,vec3 p,vec3 n,out vec3 alb,out float met,out float rgh,out vec3 emi){
  p-=C;
  float r=length(p.xy),a=atan(p.y,p.x);
  float t=uC.x;
  alb=vec3(.46,.51,.56);met=.88;rgh=.285;emi=vec3(0.);
  if(m<1.5){
    bool face=abs(p.z+.29)<.002&&uCut>.5;
    if(face&&r>1.021&&r<1.088){
      alb=vec3(.006,.074,.18);met=.08;rgh=.17;
      emi=cold*.13+uA.w*warm*.24*(.45+.55*sin(a*8.+uT*2.));
    } else if(face){
      if(r<1.006||r>1.106)alb=vec3(.17,.2,.25);
      if(abs(r-1.098)<.005)alb=vec3(.73,.34,.094);
    } else if(r>.98){
      alb*=.82;
      if(r>1.117)alb=vec3(.14,.19,.245);
      if(abs(abs(p.z)-.54)<.009||abs(p.z+.407)<.01)alb*=.16;
      if(r>1.102&&abs(p.z)<.46)alb*=.7+.3*smoothstep(.19,.25,abs(fract(a*16.)-.5));
    }else{
      alb=vec3(.135,.174,.222);
      if(abs(fract(r*12.)-.48)<.026)alb*=.34;
      if(r>.92||r<.21)alb=vec3(.57,.32,.13);
    }
  }else if(m<2.5){alb=vec3(.73,.74,.72);met=.91;rgh=.2;}
  else if(m<3.5){
    alb=vec3(.03,.084,.162);met=.35;rgh=.17;
    if(abs(n.y)>.65)alb*=1.24;
    if(abs(p.z-.025)<.003&&uB.w>.6)alb=vec3(.17,.31,.435)*(1.-.16*hatchF(p));
    if(abs(abs(p.y)-.205)<.009)alb=vec3(.26,.57,.7);
    emi=.07*uA.y*cold*exp(-7.*abs(p.y));
  }else if(m<4.5){alb=vec3(.36,.48,.57);met=.14;rgh=.27;}
  else if(m<5.5){
    alb=vec3(.69,.65,.61);met=.95;rgh=.21;
    float ph=t-abs(p.x)*2.8-abs(p.z)*3.57;
    emi=warm*uA.z*(.12+1.42*pulse(ph-.12));
  }else if(m<6.5){alb=vec3(.84,.43,.136);met=.95;rgh=.236;}
  else if(m<7.5){alb=vec3(.073,.063,.035);met=.0;rgh=.47;}
  else if(m<8.5){
    bool left=p.x<-.09||p.y>.15;
    float path=left ? (p.y>.47?5.14+p.x+(.68-p.y):1.5+p.y+1.46):(-1.46-p.y-p.x);
    if(left && p.y< -1.25)path=-p.x+p.y+1.46;
    alb=vec3(.335,.43,.48);
    emi=cold*uA.x*(.031+.85*pulse(t-path*2.8));
  }else if(m<9.5||abs(m-12.)<.5){
    alb=vec3(.808,.37,.12);met=.92;rgh=.21;
    if(m>11.)emi=warm*uA.w*(.04+.39*pulse(t-p.x*3.));
    if(abs(abs(p.x)-1.17)<.015||abs(abs(p.x)-.5)<.014)alb*=.18;
  }else if(m<10.5){
    alb=vec3(.13,.195,.235);
    vec3 q=p+vec3(0.,1.46,0.);
    if(abs(q.z-.18)<.013)alb*=.14;
    if(abs(q.z)>.221&&abs(q.x)>.251&&abs(q.y)<.14)alb*=.18+.82*step(.53,fract(q.y*23.));
  }else if(m<11.5){alb=vec3(.91,.45,.111);emi=warm*uA.x*.08;}
  else if(m<13.5){alb=vec3(.15,.21,.26);emi=uA.w*warm*.06;}
  else if(m<14.5){alb=vec3(.63,.57,.492);emi=uA.w*warm*(.04+.21*pulse(t-p.x*3.));}
  else{alb=vec3(.253,.291,.326);rgh=.36;}
}
vec3 bg(vec3 rd){return vec3(0.);}
`,
    parts:[
      {n:'10',name:'Casimir channel array',at:[-.34,.24,.148],cut:true,target:[-.43,.24,.42],track:(phase)=>[-.34,.24,.148+.56*((phase[0]*.5)%1)],text:'The sealed gas loop of Figure 2 surrounds a bonded wafer pair as described in Figure 4. The cyan marker tracks one route through an enlarged channel.'},
      {n:'22',name:'Recirculating pump',at:[-.43,-1.22,.25],text:'The pump drives the gas back to the top inlet. The visible rotor is an illustrative mechanism. Pump power belongs in the energy balance.'},
      {n:'24',name:'Water bath',at:[-1.41,.63,-.29],text:'A surrounding water layer would absorb infrared emission. The blue section shows its position in a modeled double-wall jacket.'},
      {n:'26',name:'Heat exchanger',at:[1.58,.48,.34],text:'The patent lists several ways to use captured heat. The model shows a finned exchanger, one interpretation of the box at right.'},
      {n:'28',name:'Gas tubing',at:[-1.93,.19,.055],text:'The left branch feeds the top port. The right branch returns gas from the enclosure. Blue highlights show circulation through this inferred routing.'},
      {n:'42',name:'Lower sapphire substrate',at:[-.18,.07,.72],cut:true,text:'This lower wafer carries the bottom set of platinum stripes. A narrow transverse cut forms half of the feed conduit.'},
      {n:'43',name:'Central conduit',at:[-.04,.21,.026],cut:true,text:'Matching recesses distribute gas from the inlet along the center of the chip. The depth and width are exaggerated.'},
      {n:'44',name:'Upper sapphire substrate',at:[-.92,.481,-.35],cut:true,text:'The upper wafer carries matching stripes and the inlet. The Open channels view removes its near half.'},
      {n:'46',name:'Platinum stripes',at:[-.7,.19,.395],cut:true,text:'Narrow conductive stripes cross each stream. Amber flashes illustrate the proposed energy exchange on entry to a coated region.'},
      {n:'47',name:'Top inlet bore',at:[-.43,.438,.017],cut:true,text:'The central opening through the upper wafer connects the tube to the distribution conduit.'},
      {n:'48',name:'Silica spacers',at:[-.252,.282,.51],cut:true,text:'Ribs keep the wafers apart. Gas travels along the ribs toward two opposite edges.'},
      {n:'49',name:'Connector ring',at:[-.551,.6,0],cut:true,text:'The bonded inlet ring carries the gas line and surrounds the top bore.'},
      {n:'45',name:'Conduit end seal',at:[.249,.215,0],cut:true,text:'Solid margins close the two ends of the channel so gas can enter the narrow paths between the ribs.'},
      {n:'41',name:'South outlet edge',at:[-.343,.24,.72],cut:true,text:'The near openings face south in the top view. Gas leaving this edge and the far edge collects inside the same sealed volume.'}
    ],
    steps:[
      {d:4,label:'Circulation',text:'The pump sends gas up the left branch and down through the connector ring. Blue highlights follow the circuit.'},
      {d:4,label:'Channel flow',text:'Gas spreads along the sealed center groove and splits toward the north and south outlets.'},
      {d:5,label:'Stripe crossings',text:'Each path crosses alternating coated and bare regions. Amber indicates the inventors’ hypothesis of radiation on entry into a coated gap.'},
      {d:6,label:'Heat collection',text:'The surrounding bath would absorb infrared light. Gas returns to the pump. Net useful output after pumping and thermal losses remains unverified.'}
    ],
    levels(t,total){
      const f=1-sm(total-.84,total-.1,t),s=sm(.14,1.1,t)*f;
      return {A:[s,sm(4,5,t)*f,sm(8,9.5,t)*f,sm(13,15,t)*f],B:[0,0,0],rate:[s*.86,s*2.32,0,0]};
    },
    rest:{A:[1,1,1,1],B:[0,0,0],rate:[.86,2.32,0,0]}
  };
})();
