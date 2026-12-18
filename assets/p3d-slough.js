/* US9082516B2 • Figs. 16a–d. One-way propagation along +X.
 * In a held active state a new illustrated pulse passes every six seconds.
 * Foil and plasma markers use the same kinematic clock as the shader. */
(function(){
  'use strict';
  const P=window.Pais3D;
  if(!P)return;
  const s=P.smooth;
  const q=(time,lv)=>lv.B[2]?(time/6+.42)%1:lv.A[0];
  const target=(phase,time,lv)=>[-1.704+2.136*s(.14,.707,q(time,lv)),0,0];
  const foil=n=>(phase,time,lv)=>{
    const k=s(.313,.714,Math.min(.714,q(time,lv)));
    return [(-.521+.238*n)*(1-k)+(.432+.088*n)*k,1.003-.896*k,0];
  };
  const jet=(phase,time,lv)=>{
    const a=q(time,lv);
    return [.46+1.61*(a<.7?1:s(.718,.969,a)),.058,0];
  };
  P.scenes.slough={
    title:'Apparatus, systems and methods for fusion based power generation and engine thrust generation',
    fig:'Figs. 16a–d · Axial section of the pulsed propulsion concept with three collapsing foil hoops',
    claim:'One pulse illustrates Slough’s proposal. Dimensions, timing and brightness are schematic. The animation assumes fresh liners for each pulse and establishes no thrust or gain.',
    cam:{yaw:.375,pitch:.256,sway:.147,yawNarrow:.51},
    fit:{hw:2.67,hh:1.53,hwNarrow:2.49},
    cutModes:[{label:'Thruster cutaway',cut:1,qt:1},{label:'Axial section',cut:1,qt:0},{label:'Outer windings',cut:0,qt:0}],
    assembly:{hw:4.15,hh:2.78,mode:1,groups:[
      {name:'Plasma source',move:[-1.22,.182,.37],ref:'1606',members:['1606','1606a','1606b','1606c']},
      {name:'Pulse chamber',move:[-.813,1.37,-.71],ref:'1604',members:['1604','1604a','1604b','1604c']},
      {name:'Driver coils',move:[-.757,-1.349,.38],ref:'708',members:['708','708a','708b','708c']},
      {name:'Metal hoops',move:[1.14,.20,.13],ref:'206',members:['206','206a','206b'],at:[-.521,1.003,0]},
      {name:'Throat coil',move:[.41,-1.24,.17],ref:'1614',members:['1614','1614a']},
      {name:'Nozzle assembly',move:[1.559,-.098,0],ref:'1620',members:['1618','1618a','1618b','1620','1620a']}
    ]},
    glsl:`
    #define FAR 19.
    #define GLOWK 1.677
    float tick(){return uB.z>.5?fract(uT/6.+.42):uA.x;}
    float crush(){return smoothstep(.313,.714,tick());}
    float targetX(){return mix(-1.704,.432,smoothstep(.14,.707,tick()));}
    float gap(float x,float k){return abs(mod(x+.5*k,k)-.5*k);}
    float faceS(vec3 p){return p.z-2.6*(1.-uCut);}
    float cutS(vec3 p){return min(faceS(p),p.y+.39+.133*p.z+2.*(1.-uB.w));}
    vec2 axisS(vec3 p){return vec2(p.x,length(p.yz));}
    float ring(vec2 a,vec2 c,vec2 b){return sdBox2(a-c,b-.006)-.006;}
    float wall(vec2 a,vec2 u,vec2 v){
      vec2 d=v-u,w=a-u;
      return length(w-d*clamp(dot(w,d)/dot(d,d),0.,1.));
    }
    float bolt(vec3 p,float x,float r){
      float b=length(vec2(length(p.yz)-r,r*gap(atan(p.z,p.y),PI/12.)));
      return cyl2(vec2(abs(p.x-x)-.012,b-.023))-.002;
    }
    vec2 cone(vec2 a){return rot(.3932)*(a-vec2(1.195,.706));}
    // Fig. 16a depicts three angled packs outside the chamber.
    vec2 driver(vec2 a){
      float k=clamp(floor((a.x+.521)/.258+.5),-1.,1.);
      return rot(.458-.124*k)*(a-vec2(-.521+.258*k,1.255));
    }
    vec2 map(vec3 world){
      vec3 p=placed(world,1.);
      vec2 a=axisS(p);
      float wind=ring(a,vec2(-1.732,.685),vec2(.388,.071));
      float liner=ring(a,vec2(-1.715,.602),vec2(.512,.025));
      float cap=min(ring(a,vec2(-2.176,.3),vec2(.046,.31)),ring(a,vec2(-1.24,.451),vec2(.037,.177)));
      float lip=min(ring(a,vec2(-2.162,.668),vec2(.035,.148)),ring(a,vec2(-1.315,.65),vec2(.028,.131)));
      float boltS=min(bolt(p,-2.21,.71),bolt(p,-1.277,.716));
      float d=min(min(wind,liner),min(min(cap,lip),boltS));
      vec2 h=vec2(max(d,cutS(p)),wind<.001?1.:liner<.001?2.:boltS<.001?4.:3.);
      marked(h,1.);
      p=placed(world,2.);a=axisS(p);
      float neck=ring(a,vec2(-1.113,.323),vec2(.152,.024));
      float plate=ring(a,vec2(-.978,.730),vec2(.039,.421));
      float flange=ring(a,vec2(-.969,1.142),vec2(.066,.064));
      float tube=ring(a,vec2(-.530,1.123),vec2(.44,.029));
      float taper=wall(a,vec2(-.09,1.123),vec2(.37,.204))-.034;
      float throat=wall(a,vec2(.37,.204),vec2(.447,.178))-.03;
      float support=ring(a,vec2(-.136,1.156),vec2(.028,.062));
      float seam=ring(a,vec2(.317,.34),vec2(.034,.046));
      float wallS=min(min(taper,tube),throat);
      d=min(min(min(neck,plate),min(flange,wallS)),min(seam,support));
      d=max(cutS(p),min(d,bolt(p,-1.049,1.147)));
      if(d<h.x)h=vec2(d,wallS<.001?5.:plate<.001?6.:7.);
      marked(h,2.);
      p=placed(world,3.);a=axisS(p);
      vec2 v=driver(a);
      float coil=ring(v,vec2(0.),vec2(.093,.056));
      float bracket=ring(v,vec2(.018,-.082),vec2(.029,.051));
      d=max(min(coil,bracket),cutS(p));
      if(d<h.x)h=vec2(d,coil<bracket?8.:9.);
      marked(h,3.);
      p=placed(world,4.);a=axisS(p);
      float k=crush();
      if(tick()<.738){
        float x=mix(-.521,.432,k),r=mix(1.003,.107,k);
        float stepX=mix(.238,.088,k);
        float n=clamp(floor((a.x-x)/stepX+.5),-1.,1.);
        vec2 sheet=rot(mix(-.526,-.72*n,k))*vec2(a.x-x-stepX*n,a.y-r+.018*k*abs(n));
        float t=ring(sheet,vec2(0.),vec2(mix(.063,.055,k),mix(.011,.023,k)));
        d=max(t,faceS(p)-.38*uB.w);
        if(d<h.x)h=vec2(d,10.);
      }
      marked(h,4.);
      p=placed(world,5.);a=axisS(p);
      d=max(cutS(p),ring(a,vec2(.434,.315),vec2(.056,.071)));
      if(d<h.x)h=vec2(d,11.);
      marked(h,5.);
      p=placed(world,6.);a=axisS(p);
      vec2 c=cone(a);
      float nozzle=ring(c,vec2(0.),vec2(.722,.035));
      float spine=wall(a,vec2(.427,.177),vec2(.542,.397))-.027;
      float exitLip=ring(c,vec2(.715,0.),vec2(.028,.073));
      float hub=ring(c,vec2(-.714,0.),vec2(.038,.07));
      float ribs=ring(vec2(gap(c.x,.24),c.y),vec2(0.,.046),vec2(.024,.019));
      ribs=max(ribs,abs(c.x)-.602);
      hub=min(hub,ribs);
      float bore=ring(c,vec2(0.,-.061),vec2(.7,.028));
      d=max(cutS(p),min(min(nozzle,hub),min(bore,min(exitLip,spine))));
      if(d<h.x)h=vec2(d,nozzle<.001?12.:bore<.001?13.:14.);
      marked(h,6.);
      return h;
    }
    float glowStep(vec3 p){
      if(uA.w<.001)return 8.;
      return max(.016,max(faceS(p),cylX(p-vec3(.382,0.,0.),1.185,2.78)));
    }
    vec3 glow(vec3 p){
      if(uA.w<.001 || faceS(p)>.012 || p.x< -2.191 || p.x>3.13)return vec3(0.);
      vec2 a=axisS(p);
      if(a.y>1.17)return vec3(0.);
      float q=tick(),k=crush();
      float live=smoothstep(.016,.119,q)*(1.-smoothstep(.733,.792,q));
      float burn=smoothstep(.622,.712,q)*(1.-smoothstep(.737,.854,q));
      vec3 g=vec3(0.);
      if(live>.0){
        float tx=targetX();
        vec2 u=(a-vec2(tx,0.))/vec2(mix(.389,.115,k),mix(.186,.061,k));
        float d=length(u);
        if(d<1.6){
          float n=vnoise(vec3(p.x*11.-uT*.88,rot(2.*uT)*p.yz*18.));
          float shell=exp(-19.*abs(d-.874-.163*n));
          float oval=exp(-16.*abs(length(vec2(u.x*1.3,(u.y-.494)*3.4))-1.));
          float glow=(1.-smoothstep(.12,1.22,d))*(.83+2.5*n);
          vec3 hot=mix(vec3(.122,.256,1.),vec3(1.,.227,.094),k*k);
          g+=live*(1.+k*3.)*(glow*hot*1.51+(shell+oval)*vec3(.115,.767,1.)*4.9);
        }
        float proj=1.-smoothstep(tx,tx+.451,p.x);
        float seed=exp(-a.y*a.y*80.)*proj*smoothstep(-2.159,-1.766,p.x);
        g+=seed*vec3(.078,.473,1.)*live*(.79+.44*cos(24.*p.x-8.*uT));
        float dx=a.x-mix(-.521,.432,k);
        float dr=a.y-mix(1.003,.107,k);
        float path=length(vec2(max(0.,abs(dx)-mix(.264,.103,k)),dr));
        g+=vec3(1.,.147,.011)*live*exp(-32.*path)*k*1.34;
      }
      if(burn>.0){
        float pulse=length(vec2((p.x-.435)*.82,a.y));
        g+=vec3(1.,.61,.263)*burn*(29.*exp(-69.*pulse*pulse)+1.56*exp(-5.*pulse));
      }
      if(p.x>.434){
        // A fresh pulse expands downstream. Keep-on includes the fading tail of the last pulse.
        float x=p.x-.434;
        float age=uB.z>.5 && q<.65?q+.30:q-.70;
        float front=smoothstep(.001,.038,age)*(1.-smoothstep(.43,.763,age))*smoothstep(x-.11,x+.23,age*11.);
        float keep=uB.z>.5?.197:.0;
        float impulse=max(front,keep)*(1.-smoothstep(1.52,2.56,x));
        float rho=a.y/(.102+.386*x);
        if(rho<1.4 && impulse>.0){
          float n=vnoise(vec3(p.x*10.-10.*uT,rot(.92*uT)*p.yz*13.));
          float trail=pow(.5+.5*cos(atan(p.z,p.y)*14.+n*3.+x*4.-13.*uT),4.);
          float wash=1.-smoothstep(.02,1.,rho+.24*(n-.5));
          float core=exp(-abs(rho-.72+.12*n)*13.);
          float knot=.58+.42*cos(21.*x-12.*uT);
          vec3 temp=mix(vec3(1.,.398,.099),vec3(.103,.463,1.),smoothstep(.045,.94,x));
          g+=impulse*temp*(wash*(1.8+2.*knot+2.3*n)+core*(.99+4.35*trail))/(.417+x);
        }
        float guide=exp(-abs(p.z)*52.-abs(a.y-.134-x*.378)*61.);
        g+=guide*vec3(.034,.55,1.)*uA.w*(2.6+8.2*front)*(1.-smoothstep(1.27,1.78,x));
      }
      return g;
    }
    vec3 lit(vec3 p,vec3 alb,vec3 n){
      vec2 u=axisS(p)-vec2(targetX(),0.);
      return alb*(vec3(.08,.18,.75)*uA.w/(.434+dot(u,u)*5.)+
        vec3(1.,.211,.04)*exp(-8.*length(u))*crush());
    }
    void material(float m,vec3 p,vec3 n,out vec3 alb,out float met,out float rgh,out vec3 emi){
      vec2 a=axisS(p);float phi=atan(p.z,p.y);
      vec3 steel=vec3(.507,.557,.632),ink=vec3(.104,.123,.176);
      vec3 cu=vec3(.922,.36,.116);
      vec3 cyan=vec3(.057,.659,1.);
      float seams=min(gap(a.x,.16),a.y*gap(phi,PI/9.));
      bool cut=uCut>.05&&abs(cutS(p))<.004;
      float q=tick();
      float flash=smoothstep(.592,.717,q)*(1.-smoothstep(.735,.842,q));
      met=.878;rgh=.303;emi=vec3(0.);alb=steel;
      if(m<1.5){
        alb=cu*(.43+.57*smoothstep(.0004,.005,gap(p.x,.024)));
        if(cut){if(abs(a.y-.685)>.055)alb=ink;else alb*=.54+.46*smoothstep(.001,.004,gap(a.y,.021));}
        else if(gap(phi,PI/6.)<.046||gap(a.x+.033,.311)<.012)alb=ink;
        emi=cyan*uA.w*(.067+.26*pow(.5+.5*cos(19.*p.x-uT*4.),3.));
      }else if(m<2.5){
        alb=vec3(.606,.693,.739);rgh=.456;met=.09;
      }else if(m<4.5){
        alb=m<3.5?steel*.45:steel*1.51;
        if(a.x< -2.197&&a.y<.601)alb*=.66+.34*smoothstep(.002,.009,gap(a.y,.127));
      }else if(m<5.5){
        alb=steel*(.43+.57*smoothstep(.003,.01,seams));
        if(a.x<-.1 && a.y<1.108)alb*=.512;
        if(cut)alb=mix(ink,steel,step(.009,gap(p.x,.076)));
      }else if(m<6.5){
        alb=steel*(.54+.46*smoothstep(.002,.008,gap(a.y,.141)));
      }else if(m<7.5){alb=ink*1.49;}
      else if(m<8.5){
        vec2 local=driver(a);
        float t=max(abs(local.x)/.093,abs(local.y)/.056);
        alb=steel*1.29*(.61+.39*smoothstep(.001,.004,gap(local.x,.023)));
        if(cut?t>.817:abs(local.x)>.077||gap(phi,PI/10.)<.037)alb=ink;
        if(gap(phi,PI/3.)<.034)alb=cu;
        emi=cyan*uA.w*pow(.5+.5*cos(5.*phi-7.*uT),4.)*(.13+.6*crush());
      }else if(m<9.5){alb=ink*1.51;}
      else if(m<10.5){
        alb=vec3(.774,.808,.849)*(.84+.16*cos(phi*42.));
        rgh=.211;met=.96;
        emi=vec3(1.,.17,.021)*pow(crush(),3.)*1.12;
      }else if(m<11.5){
        alb=cu*(.48+.52*smoothstep(.001,.005,gap(a.x,.018)));
        emi=vec3(1.,.31,.07)*flash*.82;
      }else if(m<12.5){
        vec2 v=cone(a);
        alb=cu*(.4+.6*smoothstep(.001,.007,gap(v.x,.029)));
        if((!cut&&gap(phi,PI/9.)<.027)||gap(v.x,.24)<.018)alb=ink;
        emi=cyan*uA.w*(.06+.29*pow(.5+.5*cos(13.*a.x-uT*4.),4.));
      }else if(m<13.5){
        vec2 c=cone(a);
        alb=vec3(.131,.17,.223)*(.29+.71*smoothstep(.002,.009,min(gap(c.x,.166),a.y*gap(phi,PI/12.))));rgh=.476;met=.68;
        emi=vec3(.104,.244,.54)*(.088+flash*.278)*uA.w;
      }else alb=steel*.85;
      if(cut){met=.675;rgh=.38;alb*=1.-.127*hatchF(p);}
    }
    vec3 bg(vec3 rd){return vec3(0.);}
    `,
    parts:[
      {n:'1606',name:'Plasma driver coils',at:[-1.784,.683,0],text:'The windings outside the inlet chamber create a field that would launch the target plasma toward the right.'},
      {n:'1602',name:'Target plasma',at:[-1.62,0,0],cut:true,track:target,target:[-.673,0,0],zoom:1.36,text:'The blue oval marks a compact plasma carrying its own closed magnetic field. Its path follows the axis toward the throat.'},
      {n:'1604',name:'Thruster chamber',at:[.073,.799,0],text:'The broad chamber provides space for the liner rings to move inward and downstream.'},
      {n:'708',name:'Liner driver coils',at:[-.504,1.25,0],text:'The three inclined coil packs drive the conducting hoops toward a common location. Their angles follow the propulsion schematic.'},
      {n:'206',name:'Foil liners',at:[-.521,1.003,0],cut:true,track:foil(0),target:[-.14,.44,0],zoom:1.48,text:'Three metal hoops start near the chamber wall. The proposal consumes them in each pulse. A fresh set appears at replay.'},
      {n:'1610',name:'Converging segments',at:[.064,.551,0],cut:true,track:foil(1),target:[.176,.427,0],zoom:1.61,text:'These are the same foil hoops farther along their paths. Figure 16b shows the pieces closing around the moving target.'},
      {n:'1608',name:'Thruster throat',at:[.43,-.179,0],cut:true,text:'This constriction is the proposed meeting point for the slowed target plasma and the collapsing metal.'},
      {n:'1614',name:'Throat driver coils',at:[.434,.318,0],text:'Slough places an optional extra field coil around the throat to confine the compressed shell briefly.'},
      {n:'1612',name:'Compressed blanket',at:[.438,.091,0],cut:true,text:'The converging liner material would briefly surround the target. The flash marks the proposed heating event.'},
      {n:'1616',name:'Expanding metal plasma',at:[1.277,.062,0],cut:true,track:jet,target:[1.248,0,0],zoom:1.48,text:'The concept requires the hot liner to become ionized propellant. The plume illustrates the intended expansion after a pulse.'},
      {n:'1618',name:'Divergent field coils',at:[1.124,.674,0],text:'Windings flare out around the exhaust path. The proposed field would guide the expanding plasma downstream.'},
      {n:'1620',name:'Magnetic nozzle',at:[1.836,.979,0],text:'The opening marks the exit from the magnetic nozzle. The field guides the charged exhaust. The drawn support surface is illustrative.'}
    ],
    tracks:{'206a':foil(-1),'206b':foil(1)},
    steps:[
      {d:3,label:'Plasma formation',text:'A field-reversed plasma forms on the left. Three fresh metal hoops wait near the larger chamber wall.'},
      {d:5,label:'Target injection',text:'The field drives the plasma into the wide chamber. The hoops begin to move inward and toward the throat.'},
      {d:3.5,label:'Liner convergence',text:'The metal closes around the target. The proposed fusion pulse would deposit energy in the shell.'},
      {d:4.5,label:'Pulsed exhaust',text:'A proposed pulse sends ionized liner material out of the magnetic nozzle. Keep on repeats the whole pulse with a fresh set of hoops.'}
    ],
    levels(t,total){return {A:[t/total,0,0,s(0,.58,t)*(1-s(total-.64,total,t))],B:[0,0,0],rate:[1,0,0,0]};},
    operating:{A:[.53,0,0,1],B:[0,0,1],rate:[1,0,0,0]},
    rest:{A:[.49,0,0,1],B:[0,0,0],rate:[1,0,0,0]}
  };
})();
