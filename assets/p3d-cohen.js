/* Princeton Direct Fusion Drive. NASA NIAC Phase II report, NTRS 20190031807.
 * Fig. 1 faces left. Figs. 27 and 60 supply layer order and the open/closed flux
 * topology. The plasma colors and travel times illustrate paths, not predictions. */
(function(){
  'use strict';
  const P=window.Pais3D;
  if(!P)return;
  const smooth=P.smooth;
  P.scenes.cohen={
    title:'Direct Fusion Drive',
    from:'the Princeton team’s NIAC Phase II report',
    fig:'Figure 1 · Gas box at right, magnetic nozzle at left. Wall layers enlarged from Figure 27',
    claim:'The 2019 study proposes using a second, flowing plasma for thrust. The animation shows assumed flow paths. It does not predict fusion output or thrust.',
    partsNote:'archive labels for the NIAC study',
    cam:{yaw:-.514,pitch:.327,sway:.11,yawNarrow:-.69},
    fit:{hw:3.05,hh:1.45,hwNarrow:2.9},
    cutModes:[{label:'Engine cutaway',cut:1,qt:1},{label:'Half section',cut:1,qt:0},{label:'Axial section',side:true,cut:1,qt:0},{label:'Exterior',cut:0,qt:0}],
    assembly:{hw:4.68,hh:3.31,mode:1,groups:[
      {name:'Wall & gas box',ref:'6',move:[.1,.02,0],members:['2','6','6a','6b','6c','10']},
      {name:'Axial magnets',ref:'5',move:[.12,1.53,-.25],members:['5','5a','5b','2a']},
      {name:'Nozzle',ref:'9',move:[-.99,.6,.03],members:['9','9a']},
      {name:'Fuel & antenna',ref:'3',move:[-1.976,-1.32,.14],members:['3','4','4a','4b']},
      {name:'Power & cooling',ref:'11',move:[.835,1.21,-.07],members:['11','11a','12','13','14a']},
      {name:'External lines',ref:'14',move:[1.854,-2.09,-.17],members:['1','1a','10a','12a','12b','14']}
    ]},
    glsl:`
    #define FAR 20.
    #define GLOWK 1.88
    float edge(vec3 p){return min(p.z,p.y+.55*p.z+.09+1.5*(1.-uB.w))-(1.-uCut)*2.;}
    float groove(float x,float period){return abs(mod(x+.5*period,period)-.5*period);}
    float ring(vec2 a,float x,float r,float l,float b){
      return sdBox2(a-vec2(x,r),vec2(l,b)-.009)-.009;
    }
    float jacket(float x){return .255+.155*clamp((.915-abs(x+.48))/.126,0.,1.);}
    float bank(float x,float start,float last){
      return x-(start+.3*clamp(floor((x-start)/.3+.5),0.,last));
    }
    // Large and small coil banks use independent repetitions so that the taper
    // cannot overstep a winding when viewed along the axis.
    float coil(vec2 a,float x,float r){
      return ring(vec2(x,a.y),0.,r,.083,.088);
    }
    float bend(vec3 p,vec3 x,vec3 y,float r){
      vec3 q=p-x,d=y-x;
      return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.))-r;
    }
    vec2 map(vec3 world){
      vec3 p=placed(world,1.);
      vec2 a=vec2(p.x,length(p.yz));
      float wall=max(abs(a.y-jacket(a.x)-.086)-.086,abs(a.x+.50)-1.50)*.625;
      float box=ring(a,1.088,.291,.121,.064);
      float d=min(wall,box);
      d=min(d,ring(a,1.196,.177,.021,.172));
      d=min(d,ring(a,1.086,.354,.032,.018));
      float beam=length(vec2(p.x+.78,p.z));
      d=max(d,min(.034-beam,p.y));
      vec2 h=vec2(max(edge(p),d),a.x>.997?2.:1.);
      marked(h,1.);
      p=placed(world,2.);a=vec2(p.x,length(p.yz));
      float big=coil(a,bank(a.x,-1.23,5.),.67);
      float neck=coil(a,bank(abs(a.x+.48),1.05,1.),.516);
      d=max(min(big,neck),edge(p));
      if(d<h.x)h=vec2(d,3.);
      marked(h,2.);
      p=placed(world,3.);a=vec2(p.x,length(p.yz));
      float nozz=bank(a.x,-2.43,1.);
      d=max(coil(a,nozz,.638),edge(p));
      if(d<h.x)h=vec2(d,4.);
      float t=clamp((a.x+2.45)/.36,0.,1.);
      float tube=max(abs(a.y-.509+.258*t)-.039,abs(a.x+2.275)-.289)*.80;
      float flange=min(ring(a,-2.513,.531,.045,.049),ring(a,-2.048,.244,.047,.088));
      float collar=ring(a,-2.127,.412,.071,.144);
      d=max(min(min(tube,flange),collar),edge(p));
      if(d<h.x)h=vec2(d,5.);
      marked(h,3.);
      p=placed(world,4.);
      a=vec2(p.y,length(vec2(p.x+.78,p.z)));
      float feed=ring(a,.725,.047,.31,.012);
      feed=min(feed,ring(a,.951,.074,.089,.022));
      feed=min(feed,ring(a,1.032,.061,.016,.045));
      feed=min(feed,ring(a,.828,.064,.023,.027));
      d=max(feed,edge(p)-uB.w*.21);
      if(d<h.x)h=vec2(d,6.);
      // Two saddle pairs share the same midplane. The two lobes have opposite polarity.
      vec3 q=abs(p+vec3(.48,0.,0.));
      vec2 b=vec2(max(q.y,q.z),min(q.y,q.z));
      vec2 uv=vec2(abs(q.x-.472),b.y);
      float frame=sdBox2(uv-vec2(0.,.0),vec2(.392,.141))-.039;
      float loop=length(vec2(abs(frame),b.x-.809))-.018;
      d=max(loop,edge(p)-.16*uB.w);
      if(d<h.x)h=vec2(d,7.);
      marked(h,4.);
      p=placed(world,5.);a=vec2(p.x,length(p.yz));
      float service=min(sdBox2(a-vec2(1.637,0.),vec2(.43,.361))-.006,sdBox2(a-vec2(2.32,0.),vec2(.252,.291))-.006);
      float rims=min(ring(a,1.224,.354,.026,.033),ring(a,1.518,.359,.073,.039));
      rims=min(rims,ring(a,1.861,.36,.019,.02));
      rims=min(rims,ring(a,2.046,.345,.031,.031));
      rims=min(rims,ring(a,2.361,.296,.028,.018));
      rims=min(rims,ring(a,2.548,.292,.024,.017));
      float ph=atan(p.z,p.y);
      float nut=length(vec2(a.y-.369,.369*groove(ph,PI/12.)))-.023;
      float bolt=cyl2(vec2(nut,abs(p.x-1.443)-.041));
      d=min(min(service,rims),bolt);
      if(d<h.x)h=vec2(d,bolt<.002?9.:8.);
      marked(h,5.);
      p=placed(world,6.);
      // Paired cryogenic headers with a branch to every coil station.
      q=vec3(p.x,abs(p.y),p.z);
      float span=bank(q.x,-2.43,11.);
      float header=cylX(q-vec3(-.117,.903,-.13),.016,2.358);
      float foot=cylY(vec3(span,q.y-.724,q.z+.13),.011,.182);
      float joint=cylX(vec3(span,q.y-.903,q.z+.13),.027,.022);
      float relay=bend(q,vec3(2.24,.902,-.13),vec3(2.24,.266,-.13),.021);
      d=min(min(header,relay),min(joint,foot));
      if(d<h.x)h=vec2(d,10.);
      float bar=cylX(p-vec3(.04,.867,.103),.021,1.583);
      bar=min(bar,bend(p,vec3(1.62,.867,.103),vec3(1.62,.31,.103),.023));
      bar=min(bar,cylY(vec3(bank(p.x,-1.53,8.),p.y-.72,p.z-.103),.012,.149));
      float wire=bend(p,vec3(1.083,.04,.35),vec3(1.28,.04,.441),.022);
      wire=min(wire,cylX(p-vec3(2.058,.04,.441),.022,.779));
      wire=min(wire,cylX(p-vec3(1.283,.04,.441),.039,.038));
      d=min(bar,wire);
      if(d<h.x)h=vec2(d,bar<wire?11.:12.);
      float elbow=bend(p,vec3(.947,-.32,.206),vec3(1.204,-.493,.206),.028);
      elbow=min(elbow,cylX(p-vec3(1.567,-.493,.206),.028,.364));
      elbow=min(elbow,bend(p,vec3(1.927,-.493,.206),vec3(1.927,-.265,.206),.028));
      d=min(elbow,cylX(p-vec3(1.588,-.493,.206),.043,.046));
      if(d<h.x)h=vec2(d,13.);
      marked(h,6.);
      return h;
    }
    float glowStep(vec3 p){
      if(uA.x<.001)return 10.;
      float r=length(p.yz);
      float a=max(abs(p.x+1.52)-2.77,r-.58);
      float beam=max(length(vec2(p.x+.78,p.z))-.062,abs(p.y-.43)-.58);
      return max(.018,min(a,beam));
    }
    vec3 glow(vec3 p){
      float x=p.x,r=length(p.yz);
      if(uA.x<.001||x>1.218||x< -4.28)return vec3(0.);
      vec3 g=vec3(0.);
      float time=uT,phi=atan(p.z,p.y+.000001);
      if(x< -2.077){
        float s=-x-2.077;
        float spread=.085+.165*s;
        float R=r/spread;
        float fan=1.-smoothstep(.12,1.68,s);
        float flicker=.62+.38*vnoise(vec3(s*4.-time*4.8,p.yz*32.));
        float fall=exp(-1.17*s);
        float jet=exp(-1.47*R*R);
        float strand=pow(.5+.5*cos(7.*phi+R*2.+.76*sin(s*14.-time*5.)),6.);
        float w=pow(.5+.5*cos(s*17.-time*9.),5.);
        g+=(vec3(.085,.418,.97)*jet*4.2+vec3(.16,.94,1.)*exp(-6.*R*R)*3.1)*flicker*(1.+.7*w);
        g+=vec3(.083,.39,1.)*exp(-7.*abs(R-.7))*(.43+1.9*strand);
        return g*fall*fan*uA.w;
      }
      if(edge(p)>.012)return g;
      if(uA.y>.001&&p.y>.03&&p.y<1.018){
        float q=length(vec2(x+.78,p.z));
        float burst=pow(.5+.5*cos(p.y*22.+time*7.),3.);
        g+=vec3(1.,.206,.053)*exp(-q*q*1320.)*uA.y*(8.+burst*28.);
      }
      if(r>.424)return g;
      // The closed flux region occupies the middle of the chamber. Open paths pass
      // outside it and turn back towards the throat at the left.
      float d=x+.48;
      float boundary=.306*sqrt(max(0.,1.-d*d*1.533));
      float layer=.078+.273*(1.-smoothstep(.04,1.,abs(d)*1.14));
      float path=max(layer,boundary+.043);
      float trace=abs(r-path);
      float sweep=pow(.5+.5*cos(24.*x+7.*time+sin(phi*5.)),4.);
      float pump=1.-smoothstep(-.11,.11,1.17-x-3.34*uA.z);
      float aperture=1.-smoothstep(.915,1.19,x);
      vec3 green=vec3(.004,.495,.63);
      g+=green*uA.z*pump*(.97+5.6*sweep)*exp(-53.*trace);
      float axial=1.-smoothstep(.04,.084,r);
      if(x>.45)g+=green*exp(-r*r*46.)*uA.z*(1.-aperture)*(.5+1.1*sweep);
      if(x< -1.24)g+=vec3(.077,.583,1.)*uA.w*axial*(.8+5.*sweep);
      if(abs(d)>1.)return g;
      float b=length(vec2(d*.379,r));
      float F=exp(-60.*abs(b-.306));
      float signD=step(0.,d);
      float rotate=phi+signD*PI-time*2.3;
      g+=vec3(.03,.204,.74)*F*uA.x*(.36+.93*pow(.5+.5*cos(rotate),5.));
      if(uA.y<.002||b>.335)return g;
      float density=vnoise(vec3(d*6.,rot(rotate+2.*d)*p.yz*8.)+vec3(.0,time*.53,.0));
      float shell=1.-smoothstep(.133,.307,b);
      float lobe=length(vec2(d*.297,r-.171));
      float arc=atan(r-.171,d*.297);
      float pulse=pow(.5+.5*cos(arc*4.-time*2.35),6.);
      float torus=exp(-58.*abs(lobe-.1));
      g+=vec3(.33,.042,.93)*shell*(.25+.94*density)*uA.y;
      g+=vec3(1.,.38,.12)*exp(-b*b*85.)*uA.y*(1.32+2.5*density);
      g+=vec3(.82,.335,.106)*torus*uA.y*(.25+1.62*pulse);
      return g;
    }
    vec3 lit(vec3 p,vec3 alb,vec3 n){
      float t=clamp(1.-abs(p.x+.48),0.,1.);
      float facing=max(0.,dot(n,-normalize(vec3(.001,p.yz))));
      return (mix(vec3(.016,.13,.28)*uA.w,vec3(.395,.072,.22)*uA.y,t)+vec3(.03,.096,.31)*uA.x)*facing;
    }
    void material(float m,vec3 p,vec3 n,out vec3 alb,out float met,out float rgh,out vec3 emi){
      float r=length(p.yz),x=p.x,ph=atan(p.z,p.y);
      bool cut=uCut>.05&&abs(edge(p))<.004;
      float seam=groove(ph,PI/8.)*r;
      float hatch=hatchF(p);
      vec3 steel=vec3(.532,.587,.627),slate=vec3(.144,.176,.212),cu=vec3(.892,.38,.119);
      emi=vec3(0.);met=.875;rgh=.318;alb=steel;
      if(m<1.5){
        float depth=r-jacket(x);
        alb=slate*(1.52+.19*cos(4.*x));
        alb*=.53+.47*smoothstep(.0,.009,min(seam,groove(x,.15)));
        if(depth<.007){alb=vec3(.206,.234,.269)*(.34+.66*smoothstep(.001,.007,seam));}
        if(cut){
          alb=vec3(.854,.831,.683);met=.32;rgh=.48;
          if(depth<.097){
            alb=mix(slate,steel,step(.076,depth));met=.88;
            if(depth<.022)alb=steel;
            else if(depth<.038)alb=vec3(.38,.318,.233);
            else if(depth<.075){
              alb=vec3(.071,.203,.244);
              emi=vec3(.16,.632,.84)*uA.w*(.135+.29*pow(.5+.5*cos(17.*x-uT*4.),3.));
            }
          }else if(depth>.155){alb=slate;met=.78;}
          else alb*=.78+.22*step(.006,length(vec2(groove(x,.033),groove(depth,.024))));
          alb*=1.-hatch*.14;
        }
      }else if(m<2.5){
        alb=vec3(.77,.738,.69);if(abs(x-1.085)<.031)alb=cu;
      }else if(m<4.5){
        float u=m>3.5?bank(x,-2.43,1.):(abs(x+.48)>.9?bank(abs(x+.48),1.05,1.):bank(x,-1.23,5.));
        float c=m>3.5?.638:abs(x+.48)>.9?.516:.67;
        float face=max(abs(u),abs(r-c));
        float rim=groove(ph+.014,PI/8.);
        alb=steel*(.53+.3*step(.041,abs(u))+.11*step(.072,abs(u)));
        if(rim<.025)alb=slate;
        if(rim<.01)alb=vec3(.56,.62,.67);
        if(r-c>.083&&abs(u)<.048)alb=mix(slate,cu,.34+.42*smoothstep(.0,.01,groove(u,.014)));
        if(cut){
          alb=steel*(1.-.08*hatch);
          if(face<.072)alb=vec3(.105,.125,.15);
          if(face<.067)alb=vec3(.91,.495,.22);
          if(face<.063)alb=slate*.64;
          if(face<.056)alb=cu*(.67+.33*smoothstep(.0,.004,min(groove(u,.017),groove(r-c,.011))));
        }
        if(abs(u)<.059&&abs(u)>.048)emi=vec3(.078,.617,1.)*uA.x*(.29+.62*pow(.5+.5*cos(6.*ph-2.4*uT),6.));
      }else if(m<5.5){
        alb=steel*(.8+.29*step(.02,seam));if(x> -2.111)alb=slate;
        if(cut)alb=mix(slate,steel,.35+.59*hatch);
      }else if(m<6.5){
        alb=p.y>.88?steel:vec3(.753,.721,.658);
        if(p.y>.891&&groove(p.y,.029)<.008)alb=slate;
        if(p.y>.81&&p.y<.85)alb=cu;
      }else if(m<7.5){
        alb=cu;emi=vec3(.915,.243,.04)*uA.y*(.33+.315*cos(sign(x+.48)*PI*.5+uT*3.5));
      }else if(m<8.5){
        alb=steel*(.8+.2*smoothstep(.003,.014,seam));
        if(x>1.536)alb=slate;
        if(x>1.63&&x<2.05)alb*=1.46+.35*smoothstep(.003,.009,groove(x,.024));
        if(x>2.07)alb=vec3(.127,.382,.382);
        if(x>2.368)alb=vec3(.648,.438,.222)*(.71+.29*smoothstep(.002,.01,groove(x,.022)));
        if((r>.367||r>.305&&x>2.1)||x>2.555)alb=steel;
        if(groove(ph,PI/8.)<.01&&r>.352)alb*=.58;
      }else if(m<9.5){alb=steel*1.31;}
      else if(m<10.5){alb=vec3(.54,.613,.67);if(abs(p.y)>.92)alb=cu;}
      else if(m<11.5){alb=cu;}
      else if(m<12.5){alb=vec3(.532,.634,.648);if(abs(x-1.283)<.034)alb=cu;
        emi=vec3(.014,.314,.47)*uA.z*pow(.5+.5*cos(x*15.+uT*7.),6.);}
      else {alb=vec3(.554,.498,.431);if(abs(x-1.588)<.046)alb=cu;
        emi=vec3(.469,.112,.027)*uA.w*pow(.5+.5*cos(x*16.-uT*4.),6.);}
    }
    vec3 bg(vec3 rd){return vec3(0.);}
    `,
    parts:[
      {n:'1',name:'Propellant feed',at:[2.281,.04,.441],text:'The narrow pipe runs left from the spacecraft side into the gas box. The report identifies deuterium as the propellant in the system diagram.'},
      {n:'2',name:'Gas box',at:[1.061,.225,0],cut:true,text:'The enlarged region just upstream of the core would produce plasma for the open field lines. This flow goes around the hot core.'},
      {n:'3',name:'Fuel injector',at:[-.78,1.01,0],text:'The upper port follows the fuel beam in Figure 1. It represents a separate supply for the central plasma. The injector internals are unspecified.'},
      {n:'4',name:'RF antennas',at:[-.986,.809,.18],text:'Paired rectangular loops represent the external antennas. The rotating field would point in opposite directions at corresponding points across the midplane.'},
      {n:'5',name:'Axial field coils',at:[-.33,.67,0],text:'Rings of superconducting windings would establish an axial field. Their size changes along the chamber in the artist’s view.'},
      {n:'6',name:'Wall & shielding',at:[-.632,.546,0],cut:true,text:'The cut edge shows a thin inner wall, an X-ray absorber and a coolant channel beneath the pale neutron shield. Thicknesses are enlarged.'},
      {n:'7',name:'Closed plasma core',at:[-.48,.021,0],cut:true,text:'Violet marks the hot deuterium and helium-3 plasma. Its own circulating current would reverse the axial field in the core.'},
      {n:'8',name:'Scrape-off layer',at:[-.336,.341,0],cut:true,text:'Turquoise streamlines trace cooler plasma on open field lines. Charged fusion products could transfer energy to this flow without mixing the two bulk plasmas.'},
      {n:'9',name:'Magnetic nozzle',at:[-2.43,.638,0],text:'The two end rings illustrate the field coils near the outlet. The expanding magnetic field would guide the outgoing plasma.'},
      {n:'10',name:'Shield coolant',at:[-.048,.462,0],cut:true,text:'A helium and xenon gas mixture would carry heat out of the shielding. This closed thermal circuit is separate from the exhaust.'},
      {n:'11',name:'Brayton converter',at:[1.82,.22,.29],text:'Figure 1 places a Brayton unit between the power supply and the cryogenic unit. It would supply electricity from recovered heat. The drawing omits its interior.'},
      {n:'12',name:'Cryogenic unit',at:[2.213,.218,.2],text:'The proposed refrigeration system would keep the magnet windings cold while the inner wall runs much hotter.'},
      {n:'13',name:'RF amplifier',at:[2.494,.163,.239],text:'The radio-frequency amplifier would drive the external antennas. The bronze sleeve marks its schematic location at the right end.'},
      {n:'14',name:'Coil power bus',at:[.809,.867,.103],text:'A separate electrical bus runs above the coils from the silver power supply housing. Actual terminals and current returns remain unresolved.'}
    ],
    steps:[
      {d:4,label:'Axial field',text:'Superconducting rings would establish a field along the chamber. Blue markers identify the energized windings. The field geometry is schematic.'},
      {d:4,label:'Core heating',text:'The fuel beam enters from above. The paired antennas create a rotating field that would drive plasma current and heat the core.'},
      {d:5,label:'Propellant flow',text:'Cooler plasma from the gas box at right follows open paths around the core. In the proposal, fast fusion products transfer energy to this stream.'},
      {d:5,label:'Exhaust',text:'The magnetic nozzle would direct the heated flow out to the left. A separate cooling loop would carry wall heat toward the Brayton converter.'}
    ],
    levels(t,total){
      const k=1-smooth(total-.89,total-.03,t);
      return {A:[smooth(.02,1.28,t)*k,smooth(4,5.72,t)*k,smooth(8,10.55,t)*k,smooth(13,14.1,t)*k],B:[0,0,0],rate:[1,1,0,0]};
    },
    rest:{A:[1,1,1,1],B:[0,0,0],rate:[1,1,0,0]}
  };
})();
