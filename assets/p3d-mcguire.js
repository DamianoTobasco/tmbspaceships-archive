/* US 9,947,420 B2, McGuire. The selected coil count and diameters follow Figs. 3A, 3B and 5.
 * The radial sections of Figs. 7 and 8 are magnified. Fields and beams are visual guides.
 * A = field, heating, plasma, central well. B.x = blanket heating. */
(function () {
  'use strict';
  const p3 = window.Pais3D;
  if (!p3) return;
  const s = p3.smooth;
  p3.scenes.mcguire = {
    title:'Magnetic field plasma confinement for compact fusion power',
    fig:'Figures 3A, 3B and 5 · Two suspended coils inside four outer coils and two end mirrors',
    claim:'Light traces the proposed heating and confinement cycle. Field lines, color and timing are illustrative. Net power remains unverified.',
    cam:{yaw:.36, pitch:.24, sway:.15, yawNarrow:.53},
    fit:{hw:2.28, hh:1.68, hwNarrow:2.1},
    cutModes:[{label:'Vessel cutaway',cut:1,qt:1},{label:'Axial section',cut:1,qt:0},{label:'Closed vessel',cut:0,qt:0}],
    assembly:{hw:3.78,hh:2.89,mode:1,groups:[
      {name:'Vessel & blankets',move:[-.36,1.28,-.76],ref:'120',members:['120','120a','120b','810','820','810a','820a']},
      {name:'External coils',move:[2.03,-.61,.03],ref:'130',members:['130','150','150a','150b','160','160a','160b']},
      {name:'Internal coils',move:[-.49,-.63,.18],ref:'140',members:['140','140a','140b','710','720','730','740','750','750a']},
      {name:'Heat injectors',move:[-2.27,-1.04,.32],ref:'170',members:['170','170a','170b'],at:[.34,1.19,0]},
      {name:'Supports',move:[-.21,-1.08,.32],ref:'120c',members:['120c','120d']}
    ]},
    glsl:`
    #define FAR 18.
    #define GLOWK 2.04
    // Body of revolution about the horizontal centerline 115. Distances in schematic units.
    float shell(vec2 a){
      float body=max(max(a.x-2.015,a.y-.995),dot(a-vec2(.91,.995),vec2(.80,.60)));
      float end=max(max(a.x-2.015,a.y-.553),dot(a-vec2(1.7,.553),vec2(.80,.60)));
      return min(body,end)-.012;
    }
    float cavity(vec2 a){
      float saddle=.527+.243*smoothstep(0.,.57,a.x)-.592*smoothstep(.61,1.26,a.x)+.056*smoothstep(1.31,1.69,a.x);
      return max((a.y-saddle)*.626,max(a.x-1.744,dot(a-vec2(1.697,.223),vec2(.927,.375))));
    }
    float face(vec3 p){return p.z-(1.-uCut)*2.;}
    float edge(vec3 p){return min(face(p),p.y+.32*p.z+2.*(1.-uB.w));}
    vec3 beam(vec3 p){return vec3(rot(-.212)*vec2(abs(p.x)-.107,p.y),p.z);}
    float band(vec2 q,vec2 ctr,vec2 size){return sdBox2(q-ctr,size-.009)-.009;}
    vec2 axial(vec3 p){return vec2(abs(p.x),length(p.yz));}
    float stripe(float q,float period){return abs(mod(q+period*.5,period)-period*.5);}
    float lug(vec3 p){
      vec3 a=vec3(abs(p.x)-.486,abs(p.z)-.462,p.y-.89);
      float ear=sdBox(vec3(a.x,max(0.,a.z),a.y),vec3(.065,.035,.023))-.006;
      ear=max(ear,length(vec2(a.x,max(0.,a.z-.029)))-.064);
      return max(max(ear,-a.z-.078),.029-length(vec2(a.x,a.z-.028)));
    }
    float base(vec3 q){
      vec3 p=vec3(abs(q.x),q.y,abs(q.z));
      float d=sdRBox(p-vec3(1.795,-1.187,.685),vec3(.292,.043,.067),.009);
      vec2 leg=rot(-.545)*vec2(p.y+.722,p.z-.417);
      d=min(d,sdBox(vec3(p.x-1.793,leg),vec3(.022,.512,.053))-.004);
      d=min(d,sdRBox(p-vec3(.32,-1.202,0.),vec3(.082,.026,.85),.008));
      d=min(d,sdBox(p-vec3(.32,-.97,.452),vec3(.049,.207,.143))-.006);
      d=min(d,sdRBox(p-vec3(.806,-1.18,.515),vec3(.266,.04,.08),.009));
      d=min(d,sdBox(p-vec3(.806,-.99,.515),vec3(.026,.176,.074))-.005);
      float foot=cylY(p-vec3(1.795,-1.131,.685)-vec3(.199,0.,0.),.031,.015);
      foot=min(foot,cylY(p-vec3(1.595,-1.131,.685),.031,.015));
      foot=min(foot,cylY(p-vec3(.32,-1.163,.752),.031,.016));
      foot=min(foot,cylY(vec3(abs(p.x-.806)-.176,p.y+1.13,p.z-.515),.026,.013));
      return min(d,foot);
    }
    vec2 map(vec3 world){
      vec3 p=placed(world,1.);
      vec2 a=axial(p);
      vec3 b=beam(p);
      float d=max(shell(a),-cavity(a));
      d=max(d,min(.068-length(b.xz),b.y));
      d=max(d,min(1.655-a.x,.038-a.y));
      d=min(d,band(a,vec2(1.666,.573),vec2(.038,.03)));
      d=min(d,band(a,vec2(1.546,.555),vec2(.018,.019)));
      d=min(d,band(a,vec2(.872,1.008),vec2(.024,.014)));
      d=min(d,lug(p));
      vec2 h=vec2(max(d,edge(p)),1.);
      float phase=mod(atan(p.z,p.y)+PI/20.,PI/10.)-PI/20.;
      vec2 bolt=vec2(a.y-.552,.552*phase);
      d=cyl2(vec2(max(abs(bolt.x),dot(abs(bolt),vec2(.5,.866)))-.018,abs(a.x-1.716)-.012))-.003;
      if(max(d,edge(p))<h.x) h=vec2(max(d,edge(p)),2.);
      marked(h,1.);
      p=placed(world,2.);a=axial(p);
      float center=band(a,vec2(0.,1.004),vec2(.062,.076));
      float outer=min(band(a,vec2(.722,1.035),vec2(.049,.052)),band(a,vec2(1.071,.790),vec2(.047,.051)));
      float mirror=band(a,vec2(1.309,.54),vec2(.084,.116));
      d=max(min(center,min(outer,mirror)),edge(p));
      if(d<h.x) h=vec2(d,center<outer&&center<mirror?3.:outer<mirror?4.:5.);
      marked(h,2.);
      p=placed(world,3.);a=axial(p);
      // Fig. 7. Split top poles while keeping the lower arc of the two toroids in the default view.
      float clip=face(p)-1.27*uB.w;
      d=max(length(a-vec2(.577,.474))-.221,clip);
      if(d<h.x) h=vec2(d,6.);
      vec3 st=vec3(a.x-.577,p.y,abs(p.z));
      float brace=max(abs(st.x)-.019,abs(st.y-.808)-.184);
      brace=max(brace,abs(st.z-.061-.292*(st.y-.69))-.02);
      d=max(brace-.004,clip);
      if(d<h.x) h=vec2(d,7.);
      marked(h,3.);
      p=placed(world,4.);b=beam(p);
      a=vec2(b.y,length(b.xz));
      float pipe=band(a,vec2(1.056,.055),vec2(.534,.017));
      float socket=band(a,vec2(1.497,.082),vec2(.109,.039));
      float flange=min(band(a,vec2(1.068,.097),vec2(.034,.05)),band(a,vec2(1.162,.074),vec2(.022,.025)));
      d=max(min(min(pipe,socket),flange),edge(p)-uB.w*1.6);
      if(d<h.x) h=vec2(d,pipe<socket&&pipe<flange?8.:flange<socket?9.:10.);
      marked(h,4.);
      p=placed(world,5.);
      d=max(base(p),edge(p));
      if(d<h.x) h=vec2(d,11.);
      marked(h,5.);
      return h;
    }
    float glowStep(vec3 p){
      if (uA.x<.002) return 8.;
      return max(.018,max(edge(p),cylX(p,.8,1.78)));
    }
    vec3 glow(vec3 p){
      vec2 a=axial(p);
      if(edge(p)>.002 || a.y>.79 || a.x>1.76 || uA.x<.005) return vec3(0.);
      vec3 g=vec3(0.);
      vec3 b=beam(p);
      float q=length(b.xz);
      if(q<.078&&b.y>-.12&&b.y<.555){
        float burst=pow(.5+.5*cos(uC.x*10.+28.*b.y),4.);
        g+=vec3(.028,.68,1.)*uA.y*exp(-q*q*1350.)*(3.+18.*burst)*smoothstep(-.12,.04,b.y);
      }
      // Coaxial wells and the annular return around each toroid. Tracers follow idealized contours.
      float ph=atan(p.z,p.y);
      vec2 arm=a-vec2(.577,.474);
      float rr=length(arm);
      float end=1.-smoothstep(.98,1.71,a.x);
      float skin=.487+.229*smoothstep(.0,.56,a.x)-.587*smoothstep(.61,1.26,a.x);
      float shape=min(skin-a.y,rr-.239);
      float flow=atan(arm.y,arm.x);
      float outline=exp(-74.*abs(shape));
      float ribbon=pow(max(0.,.5+.5*cos(4.*flow-3.*uC.y+sin(ph*5.))),5.);
      g+=vec3(.06,.66,1.)*outline*(.53+3.13*ribbon)*uA.x*end;
      float path=.504-.296*smoothstep(.0,.56,a.x)-.14*smoothstep(.61,1.28,a.x);
      float curve=abs(a.y-path);
      float fl=smoothstep(.1,.59,a.x)*(1.-smoothstep(1.13,1.71,a.x));
      g+=vec3(.19,.52,1.)*uA.x*fl*exp(-88.*curve)*(1.1+sin(a.x*25.-uT*5.));
      if(uA.z<.002 || shape<-.025) return g;
      float n=vnoise(vec3(a.x*9.-uT*.73,rot(uT*.65+p.x*1.8)*p.yz*9.));
      float thread=pow(.5+.5*cos(ph*5.+a.x*7.+2.*n+uC.y*2.1),3.);
      float banding=mix(.38,.46,uA.w)-.06*(1.-n);
      float well=length(vec2(p.x*.97,a.y));
      float core=1.-smoothstep(banding*.24,banding,well);
      float halo=smoothstep(-.019,.055,shape)*end;
      float helix=pow(.5+.5*cos(ph*4.+uT*2.+n*4.+p.x*9.),6.);
      float lobe=exp(-pow(abs(a.x-.796)*3.8,2.)-a.y*a.y*30.);
      float rim=exp(-abs(well-banding*(.75+.13*n))*51.);
      g+=uA.z*halo*(vec3(.29,.026,1.)*(.055+.29*n+.36*thread+.39*helix)+vec3(.95,.079,.42)*rim*(.29+thread+1.3*helix));
      g+=uA.z*(vec3(.34,.027,.723)+vec3(.8,.59,.30)*uA.w)*(core*(1.8+1.6*uA.w)+lobe*1.58)*(.25+.52*n);
      g+=vec3(.4,.3,1.)*uA.w*exp(-a.y*a.y*937.)*smoothstep(.85,1.13,a.x)*(3.14+3.*cos(a.x*26.-9.*uC.y));
      return g;
    }
    vec3 lit(vec3 p,vec3 alb,vec3 n){
      float r=length(p.yz);
      return alb*(vec3(.43,.105,.92)*uA.z+vec3(.04,.22,.47)*uA.x)*max(0.,dot(n,-p))/(.71+2.*r*r);
    }
    void material(float m,vec3 p,vec3 n,out vec3 alb,out float met,out float rgh,out vec3 emi){
      float a=abs(p.x), r=length(p.yz), ph=atan(p.z,p.y);
      float hatch=hatchF(p);
      bool section=uCut>.01 && abs(edge(p))<.0035 && (n.z>.89 || n.y>.91);
      emi=vec3(0.); met=.91; rgh=.305;
      alb=vec3(.448,.475,.538);
      if(m<1.5){
        vec2 a2=vec2(a,r);
        float seam=min(stripe(a,.293),stripe(ph,PI*.125)*r);
        alb=vec3(.347,.389,.445);
        alb*=.49+.51*smoothstep(.002,.008,seam);
        if(a>1.23 && r>.56) alb*=.48;
        if(a>1.695) alb*=.72;
        if(abs(a-1.664)<.041 || abs(a-.87)<.024) alb*=1.52;
        float inner=cavity(a2);
        if(inner<.006){
          alb=vec3(.183,.20,.266)*(.3+.7*smoothstep(.0,.006,min(stripe(a,.157),r*stripe(ph,PI/15.))));
          emi=vec3(.78,.24,.03)*.13*uB.x;
        }
        if(section){
          float depth=max(0.,-shell(a2));
          float t=depth/max(.001,depth+max(0.,inner*1.6));
          float line=abs(fract((t-.125)*3.48)-.5);
          alb=mix(vec3(.52,.56,.61),vec3(.24,.31,.37),step(.125,t));
          if(t>.109 && line>.44) alb=vec3(.88,.59,.236);
          if(t>.95) alb=vec3(.52,.568,.59);
          alb*=(1.-.09*hatch)*(.65+.35*smoothstep(.02,.12,line));
          rgh=.42; met=.65;
          emi=vec3(1.,.28,.015)*uB.x*(.01+.077*pow(.5+.5*cos(t*16.+uT*2.2),2.));
        }
      }else if(m<2.5){
        alb=vec3(.77,.79,.83);
      }else if(m<5.5){
        vec2 c=m<3.5?vec2(0.,1.004):(m<4.5?(a<.9?vec2(.722,1.035):vec2(1.071,.790)):vec2(1.309,.54));
        vec2 size=m<3.5?vec2(.062,.076):m<4.5?vec2(.049,.052):vec2(.084,.116);
        vec2 q=vec2(a,r)-c;
        float t=dot(abs(q)/size,vec2(1.));
        float wires=abs(fract((q.x+q.y)*95.)-.5);
        alb=vec3(.88,.332,.098)*(.64+.36*smoothstep(.0,.16,wires));
        float jacket=step(1.54,t)+step(stripe(ph,PI*.1),.019);
        if(jacket>.5) alb=vec3(.214,.246,.293);
        if(section) alb=mix(vec3(.612,.682,.776),vec3(.88,.36,.093)*(.6+.36*smoothstep(.0,.18,wires)),step(max(abs(q.x)/size.x,abs(q.y)/size.y),.83));
        float k=pow(.5+.5*cos(ph*7.+uC.y*4.),3.);
        emi=vec3(.055,.68,1.)*uA.x*(.054+.68*k)*(jacket<.5?.25:.76);
      }else if(m<6.5){
        vec2 q=vec2(a-.577,r-.474);
        float phi=atan(q.y,q.x);
        alb=vec3(.35,.383,.423);
        alb*=.42+.58*smoothstep(.003,.012,min(stripe(phi,PI/4.),stripe(ph,PI/9.)));
        if(stripe(ph,PI/4.)<.046) alb*=.48;
        if(section){
          float box=sdBox2(q,vec2(.057,.052))-.008;
          alb=vec3(.226,.316,.335);
          if(box<.002) alb=vec3(.097,.113,.152);
          if(box<.012 && box>.002) alb=vec3(.983,.626,.224);
          if(box<.046 && box>.012) alb=vec3(.54,.52,.52);
          if(box<0.) alb=vec3(.87,.338,.103)*(.6+.4*step(.002,min(stripe(q.x,.016),stripe(q.y,.016))));
          alb*=1.-hatch*.095;
          met=.68;rgh=.37;
        }
        emi=vec3(.04,.22,.46)*uA.x*.06*(1.+sin(5.*ph-uT*5.));
      }else if(m<7.5){alb=vec3(.66,.671,.71);}
      else if(m<10.5){
        vec3 b=beam(p);float ri=length(b.xz);
        alb=vec3(.372,.397,.437);
        if(m>8.5) alb=m<9.5?vec3(.152,.186,.23):vec3(.687,.367,.142);
        if(m>9.5&&stripe(b.y,.042)<.009) alb*=.28;
        if(m<8.5&&b.y>.783&&b.y<1.36){alb=vec3(.77,.8,.8);met=.24;}
        if(ri<.045) emi=vec3(.08,.68,1.)*uA.y*(.43+.36*sin(b.y*24.+8.*uC.x));
      }else{alb=vec3(.222,.249,.296); if(p.y< -1.13) alb*=.54; if(n.y>.85&&abs(p.y+1.14)>.003) alb*=2.4;}
    }
    vec3 bg(vec3 rd){return studioBg(rd,0.,0.);}
    `,
    parts:[
      {n:'120', name:'Vacuum enclosure', at:[1.61,.562,0],text:'Stepped shoulders narrow the chamber toward each end. The thick cut face represents the blanket surrounding the vacuum space.'},
      {n:'130', name:'Center coil', at:[0,1.041,0],text:'The central hoop between the injectors acts with the two internal coils to shape the middle magnetic well.'},
      {n:'140', name:'Internal coil pair', at:[-.577,-.357,.528],cut:true,text:'Two suspended toroids sit inside the enclosure. The central openings share the vessel axis. The upper cut shows their shielding.'},
      {n:'150', name:'Encapsulating coils', at:[.722,1.05,0],text:'The four outer rings in Figure 5 surround the two internal coils. McGuire proposes closing field lines around the plasma.'},
      {n:'160', name:'Mirror coils', at:[-1.309,.568,0],text:'These taller rings near the ends produce the proposed magnetic mirrors. Particles traveling close to the axis may still escape.'},
      {n:'170', name:'Heat injectors', at:[.413,1.495,0],text:'The two oblique ports point into the core. The blue pulses illustrate neutral beam heating, one method in the patent.'},
      {n:'310', name:'Confined plasma', at:[0,0,0],cut:true,text:'The central cloud illustrates one of three proposed magnetic wells. The core color and pulsation carry no temperature or power scale.'},
      {n:'510', name:'Magnetized sheath', at:[.15,.526,0],cut:true,text:'The cyan contour marks the recirculating boundary proposed in Figure 5. Its shape follows the drawing and is not a field calculation.'},
      {n:'710', name:'Superconducting winding', at:[-.577,.474,0],cut:'full',text:'In the cut coil, the small grid at the center represents the winding pack. The copper tone is a visual convention.'},
      {n:'720', name:'Inner shield', at:[-.577,.561,0],cut:'full',text:'A structural shield around the winding would help limit radiation exposure. McGuire names tungsten as an option.'},
      {n:'730', name:'Intermediate layer', at:[.577,.544,0],cut:'full',text:'Thin layers marked 730 appear both in the coil shield and in the vessel blanket. Their thickness is exaggerated for legibility.'},
      {n:'740', name:'Outer coil shield', at:[.732,.382,.183],cut:true,text:'The outer toroidal envelope surrounds the inner shield assembly. The patent suggests a fluoride salt mixture.'},
      {n:'750', name:'Coil supports', at:[.577,.817,.097],cut:true,text:'These supports suspend a coil from the chamber. Their specific route through the vessel is inferred from the Figure 7 section.'},
      {n:'810', name:'Inner blanket sections', at:[-.246,.775,0],cut:true,text:'Three bands inside the enclosure represent the blanket portions shown in Figure 8. The patent allows their thickness to vary along the vessel.'},
      {n:'820', name:'Outer blanket', at:[.574,.993,0],text:'The outermost layer of Figure 8 can use a low-activation metal. The gray finish illustrates a steel option.'}
    ],
    steps:[
      {d:4,label:'Coils on',text:'Opposite current directions in the inner and outer coils establish the proposed wells. Blue highlights identify active coils.'},
      {d:4,label:'Beam heating',text:'Cyan pulses trace the neutral beam option through the inclined ports into the chamber. The external beam equipment is omitted.'},
      {d:4,label:'Plasma',text:'The gas would become a plasma. Violet light shows the proposed volume around the internal coils.'},
      {d:5,label:'Confinement',text:'Three brighter regions mark the wells in Figure 6. Faint streaks pick out possible losses at both ends.'},
      {d:4,label:'Heat transfer',text:'Amber bands illustrate heat moving out through the blanket. The patent proposes carrying this heat to a load. Energy gain remains an open question.'}
    ],
    levels(t,total){
      const k=1-s(total-.94,total-.01,t);
      return {A:[s(.05,1.6,t)*k,s(4,5,t)*k,s(8,10,t)*k,s(12,15,t)*k],B:[s(17,19,t)*k,0,0],rate:[1,1,0,0]};
    },
    rest:{A:[1,1,1,1],B:[1,0,0],rate:[1,1,0,0]}
  };
})();
