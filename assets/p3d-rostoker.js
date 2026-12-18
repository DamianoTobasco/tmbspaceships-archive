/* US6891911B2 • Figs. 25, 28, 8. The chamber axis is X. Lines in the
 * section are a topology diagram, not calculated particle trajectories. */
(function(){
  'use strict';
  const P=window.Pais3D;
  if(!P)return;
  const s=P.smooth;
  P.scenes.rostoker={
    title:'Formation of a field reversed configuration for magnetic and electrostatic confinement of plasma',
    fig:'Fig. 25 · Central flux coil, external field coils and a tangential beam feed',
    claim:'The annulus and cyan contours illustrate the proposed field geometry. The patent reports field reversal in a separate experiment. Fusion gain remains unverified.',
    cam:{yaw:.385,pitch:.228,sway:.16,yawNarrow:.53},
    fit:{hw:2.63,hh:1.825,hwNarrow:2.47},
    cutModes:[{label:'Chamber cutaway',cut:1,qt:1},{label:'Axial section',cut:1,qt:0},{label:'Outer assembly',cut:0,qt:0}],
    assembly:{hw:4.55,hh:3.52,mode:1,groups:[
      {name:'Chamber',move:[-1.45,1.58,-.64],ref:'305',members:['305','305a','305b','305c']},
      {name:'Outer coils',move:[-1.86,-1.45,.35],ref:'325',members:['325','325a','325b','330','330a','330b']},
      {name:'Flux coil',move:[1.03,.09,.13],ref:'320',members:['320','320a','320b']},
      {name:'Beam ports',move:[2.46,1.34,-.66],ref:'340',members:['340','340a','340b']},
      {name:'Plasma sources',move:[.82,-1.44,.29],ref:'345',members:['345','345a','345b']}
    ]},
    glsl:`
    #define FAR 19.
    #define GLOWK 1.64
    float span(float x,float cycle){return abs(mod(x+.5*cycle,cycle)-.5*cycle);}
    float planeR(vec3 p){return p.z-(1.-uCut)*2.5;}
    float trimR(vec3 p){return min(planeR(p),p.y+.41+.13*p.z+2.1*(1.-uB.w));}
    float pack(vec2 u,vec2 center,vec2 rad){return sdBox2(u-center,rad-.006)-.006;}
    vec2 axisR(vec3 p){return vec2(abs(p.x),length(p.yz));}
    // The three inlets are parallel to Z, tangent to a cylinder of radius .66.
    vec2 injector(vec3 p){
      vec2 local=vec2(min(abs(p.x),abs(abs(p.x)-1.34)),p.y-.66);
      return vec2(-p.z,length(local));
    }
    // View into the right end. The two visible elevations repeat around the bore.
    vec2 gun(vec3 p){
      float phi=atan(p.z,p.y);
      float a=span(phi,PI*.25);
      return vec2(p.x,length(vec2(length(p.yz)-.678,a*.678)));
    }
    vec2 map(vec3 world){
      vec3 p=placed(world,1.);
      vec2 a=axisR(p);
      float ph=atan(p.z,p.y);
      float shell=pack(a,vec2(0.,.975),vec2(2.157,.027));
      shell=max(shell,min(.113-injector(p).y,-p.z));
      float lip=min(pack(a,vec2(2.126,1.014),vec2(.039,.103)),
                    pack(a,vec2(2.188,1.014),vec2(.019,.102)));
      float cap=pack(a,vec2(2.176,.466),vec2(.014,.483));
      cap=max(cap,.193-a.y);
      cap=max(cap,min(.052-gun(p).y,p.x));
      float fastener=cyl2(vec2(abs(a.x-2.218)-.013,length(vec2(a.y-1.059,1.059*span(ph,PI/16.)))-.024))-.002;
      float d=min(min(shell,lip),min(fastener,cap));
      vec2 h=vec2(max(d,trimR(p)),fastener<.001?3.:(cap<.001?2.:1.));
      marked(h,1.);
      p=placed(world,2.);a=axisR(p);
      // Eight outer packs and two twin end packs from Fig. 25.
      float e=min(abs(a.x-.234),abs(abs(a.x-.825)-.152));
      e=min(e,abs(a.x-.825));
      float end=abs(abs(a.x-1.752)-.076);
      float t=min(e,end);
      float coil=pack(vec2(t,a.y),vec2(0.,1.302),vec2(.071,.143));
      float band=pack(vec2(t,a.y),vec2(0.,1.093),vec2(.052,.092));
      float feet=pack(vec2(t,a.y),vec2(0.,1.009),vec2(.069,.017));
      float clip=trimR(p);
      float phi=atan(p.z,p.y);
      float clamps=pack(vec2(t,a.y),vec2(0.,1.443),vec2(.071,.018));
      clamps=max(clamps,span(phi,PI/6.)-.061);
      band=min(band,clamps);
      d=max(min(coil,min(band,feet)),clip);
      if(d<h.x)h=vec2(d,coil<min(band,feet)?(e<end?4.:5.):6.);
      marked(h,2.);
      p=placed(world,3.);a=axisR(p);
      float bob=pack(a,vec2(0.,.141),vec2(2.19,.024));
      float turn=pack(vec2(span(p.x,.164),a.y),vec2(.0,.189),vec2(.079,.026));
      turn=max(turn,a.x-1.883);
      float flange=min(pack(a,vec2(1.933,.172),vec2(.044,.064)),pack(a,vec2(2.192,.187),vec2(.044,.087)));
      d=max(min(turn,min(flange,bob)),planeR(p)-.35*uB.w);
      if(d<h.x)h=vec2(d,turn<min(flange,bob)?7.:8.);
      marked(h,3.);
      p=placed(world,4.);
      vec2 b=injector(p);
      float pipe=pack(b,vec2(1.013,.093),vec2(.581,.018));
      float collar=min(pack(b,vec2(1.34,.121),vec2(.038,.05)),pack(b,vec2(1.43,.117),vec2(.031,.043)));
      float socket=pack(b,vec2(1.589,.1),vec2(.103,.04));
      d=min(pipe,min(collar,socket));
      if(d<h.x)h=vec2(d,pipe<min(collar,socket)?9.:collar<socket?10.:11.);
      marked(h,4.);
      p=placed(world,5.);b=gun(p);
      float nozzle=pack(b,vec2(1.968,.043),vec2(.293,.012));
      float ins=pack(b,vec2(2.293,.053),vec2(.083,.022));
      float seat=pack(b,vec2(1.748,.052),vec2(.017,.012));
      d=max(min(nozzle,min(ins,seat)),planeR(p)-.18*uB.w);
      if(d<h.x)h=vec2(d,ins<min(nozzle,seat)?13.:12.);
      marked(h,5.);
      return h;
    }
    float glowStep(vec3 p){
      if(uA.x<.001)return 9.;
      return max(.017,max(planeR(p),cylX(p,.938,2.13)));
    }
    vec3 glow(vec3 p){
      vec2 a=axisR(p);
      if(a.x>2.13 || a.y>.95 || planeR(p)>.01 || uA.x<.001)return vec3(0.);
      vec3 g=vec3(0.);
      float ph=atan(p.z,p.y);
      vec2 b=injector(p);
      float seed=uA.y;
      if(seed>.001 && p.x>.65 && p.x<1.71){
        float ray=gun(p).y;
        float plume=.023+.081*(1.69-p.x);
        float pulse=pow(.5+.5*cos(14.*p.x+6.*uT),3.);
        g+=vec3(.25,.65,1.)*seed*exp(-ray*ray/(plume*plume))*smoothstep(.68,1.26,p.x)*(2.+12.*pulse);
      }
      if(uA.z>.001 && b.x>-.036 && b.x<.531 && b.y<.103){
        float packet=pow(.5+.5*cos(9.*uT+15.*b.x),3.);
        g+=vec3(1.,.31,.078)*uA.z*exp(-b.y*b.y*465.)*(2.2+12.4*packet);
      }
      // Layer 335 rotates around X. Speckles and overlaid orbits are separate
      // from the cyan contours, which lie in the longitudinal section.
      float zone=1.-smoothstep(1.15,1.55,a.x);
      if(a.y>.47 && a.y<.836 && zone>.0 && seed>.0){
        float theta=ph-uT*(1.98+uA.z*.41);
        float noise=vnoise(vec3(p.x*8.3,rot(1.89*uT)*p.yz*10.));
        float f=pow(.5+.5*cos(theta*9.+p.x*2.+3.*noise),3.);
        float shape=a.y-.654-.027*sin(4.*theta+p.x*1.4);
        float band=exp(-shape*shape*148.);
        float track=exp(-abs(shape)*88.);
        float axial=exp(-pow(span(p.x,.445)*29.,2.));
        vec3 cold=vec3(.066,.29,1.);
        vec3 hot=vec3(.201,.073,1.);
        g+=zone*seed*band*(.19+.73*noise+.66*f)*mix(cold,hot,uA.w);
        g+=zone*uA.z*(track*.5+axial*band)*vec3(.98,.25,.16)*(.47+3.0*f);
      }
      if(abs(p.z)<.072){
        float mid=exp(-p.z*p.z*1700.);
        float rad=abs(p.y);
        float flow=pow(.5+.5*cos(9.5*p.x+uT*3.4),4.);
        float line=abs(rad-(.886-.119*smoothstep(1.08,1.98,a.x)));
        g+=vec3(.047,.565,.976)*exp(-line*line*6200.)*mid*uA.x*(3.1+18.*flow);
        vec2 uv=vec2(p.x/1.65,(rad-.574)/.242);
        float loop=length(uv);
        float tracer=pow(.5+.5*cos(4.*atan(uv.y,uv.x)-3.6*uT),4.);
        float closed=min(abs(loop-1.),abs(loop-.666));
        g+=vec3(.046,.759,.96)*exp(-closed*closed*412.)*mid*uA.w*(5.9+22.*tracer);
      }
      return g;
    }
    vec3 lit(vec3 p,vec3 alb,vec3 n){
      return alb*(vec3(.04,.094,.322)*uA.y+vec3(.079,.019,.044)*uA.w)*(1.-smoothstep(.85,1.26,length(p.yz)));
    }
    void material(float m,vec3 p,vec3 n,out vec3 alb,out float met,out float rgh,out vec3 emi){
      vec2 a=axisR(p);float ph=atan(p.z,p.y);
      float seams=min(span(p.x,.348),a.y*span(ph,PI/10.));
      vec3 bronze=vec3(.92,.376,.128);
      vec3 steel=vec3(.48,.54,.616);
      vec3 ink=vec3(.102,.131,.19);
      vec3 activeColor=vec3(.046,.66,1.);
      bool cut=uCut>.05 && abs(trimR(p))<.003;
      met=.9;rgh=.277;emi=vec3(0.);alb=steel;
      if(m<1.5){
        alb=(a.y<.967?steel*.55:steel*.78)*(.4+.6*smoothstep(.001,.008,seams));
        if(a.x>2.08){alb=steel*1.2;if(abs(a.x-2.17)<.008)alb=ink;}
      }else if(m<2.5){
        alb=steel*(.56+.39*smoothstep(.001,.006,span(a.y,.124)));rgh=.441;
      }else if(m<3.5){alb=steel*1.26;rgh=.185;}
      else if(m<5.5){
        float x=m<4.5?min(abs(a.x-.234),min(abs(abs(a.x-.825)-.152),abs(a.x-.825))):abs(abs(a.x-1.752)-.076);
        float t=max(x/.071,abs(a.y-1.302)/.143);
        vec3 metal=m<4.5?bronze:vec3(.818,.476,.181);
        float strand=min(span(x,.021),span(a.y,.021));
        alb=metal*(.42+.58*smoothstep(.001,.004,cut?strand:span(x+a.y,.024)));
        if((cut&&t>.85)||(!cut&&(x>.058||span(ph,PI/8.)<.02)))alb=ink;
        emi=activeColor*uA.x*pow(.5+.5*cos(4.*ph+uT*3.),3.)*.19;
      }else if(m<6.5){
        alb=ink*1.43;
        if(a.y<1.03||abs(a.y-1.124)<.007||a.y>1.42)alb=steel;
      }else if(m<7.5){
        float seam=span(p.x-.164/2.+.018*ph,.164);
        alb=mix(ink,bronze,smoothstep(.002,.01,seam));
        alb*=.61+.39*smoothstep(.001,.004,span(seam,.015));
        emi=vec3(1.,.282,.066)*uA.w*pow(.5+.5*cos(10.*p.x-3.6*uT),4.)*.43;
      }else if(m<8.5){alb=steel*.84;}
      else if(m<11.5){
        alb=m<9.5?steel*.93:m<10.5?ink:bronze;
        if(m>10.5&&span(p.z,.037)<.006)alb*=.36;
        if(injector(p).y<.082)emi=vec3(1.,.38,.066)*uA.z*.76;
      }else{
        if(m>12.5){alb=vec3(.86,.835,.76);met=.2;rgh=.48;}
        else if(abs(p.x-1.749)<.019)alb=bronze;
        if(gun(p).y<.039)emi=activeColor*uA.y;
      }
      if(cut&&m<6.5){alb*=1.-.15*hatchF(p);rgh=.41;met=.75;}
    }
    vec3 bg(vec3 rd){return vec3(0.);}
    `,
    parts:[
      {n:'305',name:'Chamber wall',at:[-1.36,.982,0],text:'The cylindrical wall encloses a vacuum. Conductive walls can delay changes in the penetrating field.'},
      {n:'310',name:'Confining chamber',at:[-.76,-.48,0],cut:true,text:'The annular space between the long flux coil and the chamber wall contains the circulating ions.'},
      {n:'315',name:'Chamber axis',at:[2.17,0,0],cut:true,text:'The centerline runs through the bore. Plasma rotates around this line while the hardware stays still.'},
      {n:'320',name:'Betatron flux coil',at:[-.22,.183,.04],cut:true,text:'A change in the axial flux induces an electric field around this coil. The field accelerates charged particles circulating in the chamber.'},
      {n:'325',name:'Outer field coil',at:[.813,1.29,0],text:'The central group of windings sets an approximately axial field inside the chamber, away from the ends.'},
      {n:'330',name:'Mirror coils',at:[-1.815,1.28,0],text:'A pair of coil packs at each end raises the local field. Some approaching ions can turn back. End losses remain possible.'},
      {n:'335',name:'Circulating plasma beam',at:[-.77,.658,-.046],cut:true,text:'Violet traces follow the annular ion current around the flux coil. Its magnetic field opposes the external field on the inside.'},
      {n:'340',name:'Beam injection ports',at:[-1.34,.66,-.44],cut:true,text:'The three side inlets are tangent to the plasma ring. The incoming beam travels across the chamber field.'},
      {n:'345',name:'Background plasma sources',at:[1.68,.68,0],cut:true,text:'Small sources at the right end send a seed plasma toward the middle. The model shows the end-fed arrangement of Figure 25.'},
      {n:'350',name:'Incoming ion beam',at:[0,.66,-.199],cut:true,text:'Amber pulses follow an initially neutralized beam. The patent proposes that it loses its polarization on contact with the plasma.'},
      {n:'80',name:'Open field lines',at:[1.6,.814,0],cut:true,text:'The outer traces run through the ends of the vessel. Particles following these lines can escape confinement.'},
      {n:'82',name:'Closed field lines',at:[-.345,.407,0],cut:true,text:'The cyan loops show magnetic field lines returning inside the chamber. They encircle the annular current in this section.'},
      {n:'84',name:'Separatrix',at:[1.398,.438,0],cut:true,text:'The outermost cyan loop marks the idealized division between the closed flux region and the open lines.'}
    ],
    steps:[
      {d:3.5,label:'Magnetic field',text:'The central outer windings set the field along the chamber. The end coils bend the open field lines inward.'},
      {d:3.5,label:'Plasma feed',text:'End sources form a ring of background plasma. Blue streaks trace the feed toward the middle of the vessel.'},
      {d:4,label:'Tangential injection',text:'Incoming ion packets join the circulation. Their direction follows the ring at the injection point.'},
      {d:5,label:'Field reversal',text:'The changing flux accelerates the ring. Cyan loops illustrate the closed field region expected when its current reverses the field near the axis.'}
    ],
    levels(t,total){
      const k=1-s(total-.94,total-.01,t);
      return {A:[s(0,1.7,t)*k,s(3.5,5,t)*k,s(7,8.5,t)*k,s(11,13,t)*k],B:[0,0,0],rate:[1,1,0,0]};
    },
    rest:{A:[1,1,1,1],B:[0,0,0],rate:[1,1,0,0]}
  };
})();
