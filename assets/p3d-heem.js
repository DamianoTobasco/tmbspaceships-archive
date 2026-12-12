/* Pais 3D scene 2 · Electromagnetic field generator (US 10,135,366 B2), FIG. 1 and 2:
 * the space-based version, a spherical shell 100 with everything housed inside it.
 * The shell and the cruciform strut framework 103 spin; the support tube 101 with the reactor 300,
 * thermoelectric generator 400, motor 500 and the two Pelletron generators 200 rides on bearings 102.
 * uA = (reactor heat, charge, spin, field)  uB.x = shell vibration  uC = (spin angle, chain travel) */
(function () {
  'use strict';
  var P3 = window.Pais3D;
  if (!P3) return;
  var smooth = P3.smooth;
  P3.scenes.heem = {
    title: 'Electromagnetic field generator',
    fig: 'Figures 1 and 2 · Spherical shell proposed for space use',
    cam: { yaw: 0.48, pitch: 0.24, sway: 0.17, yawNarrow: 0.48 },
    fit: { hw: 1.23, hh: 1.185, hwNarrow: 1.21 },
    cutModes: [{ label: 'Quarter cut', cut: 1, qt: 1 }, { label: 'Half section', cut: 1, qt: 0 }, { label: 'Closed shell', cut: 0, qt: 0 }],
    // Part anchors and displacements share scene coordinates. Separation is illustrative.
    assembly: { hw: 2.72, hh: 1.45, mode: 1, groups: [
      {"name": "Outer shell", "move": [-1.36, 0, -0.16], "ref": "100", "members": ["100", "100a", "100b"], "at": [-0.64, 0.76, 0]},
      {"name": "Support & bearings", "move": [0.61, 0, 0], "ref": "101", "members": ["101", "102", "102a"], "at": [-0.193, -0.5, 0]},
      {"name": "Struts", "move": [1.62, -0.65, -0.56], "ref": "103", "members": ["103"]},
      {"name": "Motor & converter", "move": [1.61, 0.025, 0], "ref": "400", "members": ["500", "400", "500a", "400a"]},
      {"name": "Pebble bed", "move": [1.61, 0.22, 0], "ref": "300", "members": ["300", "300a"]},
      {"name": "Charge loops", "move": [0.05, 0, 0], "ref": "200", "members": ["200", "200a", "200b"]}
    ] },
    glsl: [
      '#define FAR 12.0',
      '#define GLOWK 3.0',
      'const float R=1.0; const float TS=0.028;',
      // quarter cut opens the wedge toward the viewer (x>0, z>0); the half section removes the whole front
      'float cutD(vec3 p){ return min(p.z-mix(2.6,0.0,uCut), p.x-mix(-2.6,0.0,uB.w)); }',
      // distance along the Pelletron chain loop (two pulleys 0.4 apart, radius 0.072)
      'float pelU(vec2 l){ const float h=0.2; const float r=0.072;',
      '  if(l.y>h) return h+r*atan(l.y-h,l.x);',
      '  if(l.y<-h) return 3.0*h+r*PI+r*atan(-(l.y+h),-l.x);',
      '  return l.x>0.0 ? l.y : 2.0*h+r*PI-l.y; }',
      'vec2 map(vec3 world){',
      '  vec3 p=placed(world,1.);',
      '  float cz=cutD(p); float r=length(p); float rx=length(p.xz);',
      '  vec3 q=p; q.xz=rot(uC.x)*q.xz;',                                                   // the frame that spins with the shell
      '  float th=atan(q.z,q.x); float la=asin(clamp(q.y/max(r,0.001),-1.0,1.0));',
      '  float vib=uB.x*0.0012*sin(th*40.0+uT*37.0)*sin(la*30.0-uT*23.0);',
      // The ceramic modules have slightly eased edges where they meet the aluminum matrix
      '  vec2 cell=abs(fract(vec2(th,la)*72.0/TAU)-0.5);',
      '  float tile=min(0.004,(0.386-max(cell.x,cell.y))*0.064);',
      '  float skin=max(abs(r-(R-0.5*TS))-0.5*TS-vib,cz);',
      '  float insertL=abs(r-1.0)-max(0.0,tile)*smoothstep(0.02,0.064,0.98-abs(q.y));',
      '  vec2 res=vec2(min(skin,max(insertL,cz)),1.0);',
      '  marked(res,1.); p=placed(world,2.);',
      '  cz=cutD(p);',
      '  float d=max(ann(p,0.178,0.202,-0.949,0.949),cz); if(d<res.x) res=vec2(d,2.0);',
      // Shoulder and upper retaining ring on the lower bearing
      '  d=min(ann(p,0.206,0.282,-0.924,-0.844),ann(p,0.204,0.253,-0.849,-0.823))-0.004;',
      '  d=min(d,ann(p,0.21,0.24,-0.948,-0.919));',
      '  d=max(d,cz); if(d<res.x) res=vec2(d,3.0);',
      // Fold the four composite arms onto a single stepped strut, matching the shoulder in FIG. 1
      '  marked(res,2.); p=placed(world,3.);',
      '  cz=cutD(p); r=length(p); q=p; q.xz=rot(uC.x)*q.xz;',
      '  vec3 a=vec3(max(abs(q.x),abs(q.z)),abs(q.y),min(abs(q.z),abs(q.x)));',
      '  d=sdRBox(a-vec3(0.53,0.0,0.0),vec3(0.323,0.115,0.19),0.016);',
      '  d=min(d,sdRBox(a-vec3(0.901,0.0,0.0),vec3(0.08,0.067,0.185),0.01));',
      '  d=min(d,ann(q,0.21,0.323,-0.123,0.123)-0.005);',
      '  d=max(max(d,r-0.978),cz); if(d<res.x) res=vec2(d,4.0);',
      '  d=cylY(a-vec3(0.795,0.114,0.127),0.024,0.005)-0.003;',
      '  d=max(d,cz); if(d<res.x) res=vec2(d,11.0);',
      // Turned flanges on the motor, generator and pebble bed jacket
      '  marked(res,3.); p=placed(world,4.);',
      '  cz=cutD(p); rx=length(p.xz);',
      '  d=min(ann(p,0.21,0.277,0.13,0.414),ann(vec3(p.x,abs(p.y-0.27),p.z),0.211,0.292,0.111,0.134))-0.004;',
      '  d=max(d,cz); if(d<res.x) res=vec2(d,5.0);',
      '  float ribY=p.y-0.45-0.034*clamp(floor((p.y-0.433)/0.034),0.0,6.0);',
      '  d=min(ann(p,0.206,0.333,0.418,0.676),sdBox2(vec2(rx-0.345,ribY),vec2(0.015,0.005)))-0.003;',
      '  d=max(d,cz); if(d<res.x) res=vec2(d,6.0);',
      '  marked(res,4.); p=placed(world,5.);',
      '  cz=cutD(p);',
      '  d=max(ann(p,0.207,0.32,0.677,0.86)-0.004,-ann(p,0.22,0.307,0.685,0.845));',
      '  d=min(d,ann(p,0.209,0.328,0.833,0.857)-0.003);',
      '  d=max(d,cz); if(d<res.x) res=vec2(d,7.0);',
      '  vec3 c=mod(p+0.029,0.058)-0.029;',
      '  d=max(max(length(c)-0.026,ann(p,0.222,0.305,0.687,0.843)),cz); if(d<res.x) res=vec2(d,8.0);',   // the pebbles
      // electrostatic generators 200 (Pelletron): a chain of metal pellets running round two pulleys
      '  marked(res,5.); p=placed(world,6.);',
      '  vec3 l=vec3(p.x,abs(p.y)-0.56,p.z); vec2 s=l.xy; s.y-=clamp(s.y,-0.2,0.2);',
      '  d=length(vec2(abs(length(s)-0.072),l.z))-0.013; if(d<res.x) res=vec2(d,9.0);',
      '  l.y=abs(l.y)-0.2;',
      '  d=min(cylZ(l,0.056,0.029)-0.003,cylZ(l,0.018,0.042)-0.002); if(d<res.x) res=vec2(d,10.0);',
      '  marked(res,6.);',
      '  return res;',
      '}',
      'float glowStep(vec3 p){ float d=length(p)-R;',
      '  if(d<-0.02||uA.y<0.01) return 9.0;',
      '  return max(d-(uA.w>0.01?1.05:0.15),0.034+0.018*max(d,0.0)); }',
      'vec3 glow(vec3 p){',
      '  vec3 g=vec3(0.0); if(cutD(p)>0.0||uA.y<0.01) return g;',
      '  float r=length(p);',
      '  if(r>R&&r<R+1.0){',
      '    float d=r-R; vec3 q=p; q.xz=rot(uC.x)*q.xz; float th=atan(q.z,q.x);',
      '    float eq=1.0-abs(p.y)/r;',                                                       // strongest round the equator, where the charged skin moves fastest
      '    g+=vec3(0.45,0.55,1.0)*exp(-d*30.0)*(0.3+0.7*vnoise(q*14.0+vec3(0.0,uT*2.0,0.0)))*uA.y*0.55;',   // charge on the skin
      '    float wv=pow(0.5+0.5*sin(d*15.0-uT*7.0+sin(th*3.0)*0.7*smoothstep(0.0,0.4,length(q.xz))),10.0);',                  // the field, directed outward
      '    g+=mix(vec3(0.25,0.8,1.0),vec3(0.7,0.4,1.0),smoothstep(0.0,0.9,d))*wv*exp(-d*2.6)*(1.0-smoothstep(0.7,1.0,d))*(0.25+0.75*eq)*uA.w*0.46;',
      '  }',
      '  return g;',
      '}',
      'vec3 lit(vec3 p, vec3 alb, vec3 n){ if(length(p)>R-TS) return vec3(0.0);',           // the hot pebble bed lights the inside
      '  vec3 v=p-vec3(0.0,0.76,0.0); return alb*vec3(1.0,0.45,0.15)*uA.x*0.24/(1.0+7.0*dot(v,v)); }',
      'void material(float m, vec3 p, vec3 n, out vec3 alb, out float met, out float rgh, out vec3 emi){',
      '  alb=vec3(0.6); met=0.0; rgh=0.5; emi=vec3(0.0);',
      '  bool sect=uCut>0.02&&abs(cutD(p))<0.004&&(n.z>0.9||n.x>0.9);',
      '  float hatch=hatchF(p); float r=length(p);',
      '  vec3 q=p; q.xz=rot(uC.x)*q.xz; float th0=atan(p.z,p.x);',
      '  float rx=length(p.xz);',
      '  if(m<1.5){',
      '    float th=atan(q.z,q.x); float la=asin(clamp(q.y/r,-1.0,1.0));',
      '    alb=vec3(0.56,0.58,0.62); met=1.0; rgh=0.34;',
      '    if(r>R-0.009){',
      '      vec2 g=vec2(th,la)*72.0/TAU; vec2 f=abs(fract(g)-0.5);',
      '      float edge=max(f.x,f.y);',
      '      float tile=(1.0-smoothstep(0.34,0.395,edge))*(1.0-smoothstep(1.23,1.42,abs(la)));',
      '      float id=hash1(vec3(floor(g),1.0));',
      '      float rim=1.0-smoothstep(0.01,0.05,abs(edge-0.4));',
      '      alb=mix(alb,vec3(0.26,0.24,0.2)*(0.82+0.3*id),tile)*(1.0-0.79*rim);',
      '      met=mix(1.0,0.24,tile); rgh=mix(0.38,0.27,tile);',
      '      emi=vec3(0.27,0.68,1.0)*tile*uB.x*(0.01+0.044*pow(0.5+0.5*sin(uT*29.0+id*40.0),4.0));',
      '      if(abs(q.y)<0.012||abs(q.y)>0.962){alb=vec3(0.72,0.74,0.76); met=0.96;}',
      '    } else {',
      '      float vertical=abs(fract(th*16.0/TAU)-0.5)*rx;',
      '      float band=abs(fract(la*3.8197)-0.5);',
      '      alb=vec3(0.195,0.211,0.24)*(0.48+0.52*smoothstep(0.004,0.023,min(vertical,band)));',
      '      met=0.8; rgh=0.44;',
      '    }',
      '  } else if(m<2.5){',
      '    alb=vec3(0.75,0.74,0.7)*(0.6+0.4*smoothstep(0.01,0.032,abs(fract(p.y*5.0)-0.5))); rgh=0.45; met=0.075;',
      '  } else if(m<3.5){',
      '    alb=vec3(0.68,0.69,0.7); met=1.0; rgh=0.23;',
      '    if(abs(p.y+0.887)<0.019) alb=mix(vec3(0.105),vec3(0.75,0.39,0.16),step(0.25,fract(th0*32.0/TAU)));',
      '  } else if(m<4.5){',
      '    vec3 a=vec3(max(abs(q.x),abs(q.z)),abs(q.y),min(abs(q.z),abs(q.x)));',
      '    float weave=sin((a.x+a.z+a.y)*348.0)*sin((a.x-a.z-a.y)*348.0);',
      '    alb=vec3(0.059,0.067,0.08)*(1.0+0.22*weave); met=0.31; rgh=0.36;',
      '    if(a.x>0.826||a.x<0.305) alb*=1.9;',
      '    if(abs(a.x-0.748)<0.005||abs(a.x-0.362)<0.005) alb*=0.21;',
      '    if(sect) alb=vec3(0.155,0.16,0.17)*(1.0-0.12*hatch);',
      '  } else if(m<5.5){',
      '    alb=vec3(0.17,0.19,0.23); met=0.91; rgh=0.3;',
      '    if(abs(p.y-0.27)>0.105) alb=vec3(0.51,0.53,0.59);',
      '    else {',
      '      alb*=0.57+0.43*smoothstep(0.01,0.13,abs(fract(th0*36.0/TAU)-0.5));',
      '      emi=vec3(0.2,0.6,1.0)*uA.z*0.055*step(0.5,fract(th0*1.9099-uC.x*0.6));',
      '      if(sect) alb=vec3(0.79,0.3,0.12)*(0.35+0.65*smoothstep(0.01,0.18,fract(p.y*68.0)));',
      '    }',
      '  } else if(m<6.5){',
      '    alb=rx>0.333?vec3(0.48,0.515,0.56):vec3(0.17,0.18,0.2); met=0.85; rgh=0.36;',
      '    if(sect){',
      '      float foil=abs(fract(p.y*32.0)-0.5);',
      '      alb=mix(vec3(0.44,0.445,0.47),vec3(0.065,0.07,0.076),smoothstep(0.32,0.36,foil));',
      '    }',
      '    emi=vec3(1.0,0.4,0.1)*uA.x*0.024;',
      '  } else if(m<7.5){',
      '    alb=vec3(0.32,0.33,0.34); met=0.93; rgh=0.32;',
      '    if(p.y>0.832) alb*=1.85;',
      '    emi=vec3(1.0,0.35,0.08)*uA.x*0.038;',
      '  }',
      '  else if(m<8.5){ float id=hash1(floor((p+0.029)/0.058)); alb=vec3(0.2,0.19,0.19); rgh=0.6;',
      '    emi=mix(vec3(1.0,0.3,0.04),vec3(1.0,0.72,0.28),id)*uA.x*(0.48+0.32*sin(uT*2.0+id*20.0)); }',
      '  else if(m<9.5){ vec3 l=vec3(p.x,abs(p.y)-0.56,p.z); float u=(pelU(l.xy)+uC.y)/(0.8+TAU*0.072); float pel=step(0.37,fract(u*20.0));',   // metal pellets on insulating links
      '    alb=mix(vec3(0.16,0.135,0.116),vec3(0.86,0.88,0.92),pel); met=pel; rgh=mix(0.6,0.24,pel);',
      '    emi=vec3(0.23,0.69,1.0)*pel*uA.y*(0.13+1.05*pow(0.5+0.5*cos(u*TAU*4.0),6.0)); }',
      '  else if(m<10.5){ vec2 pulley=vec2(p.x,abs(p.y)-0.56); pulley.y-=sign(pulley.y)*0.2;',
      // Both pulleys turn with the chain. Mirror the lower assembly together with its loop.
      '    float rr=length(pulley); float angle=atan(pulley.y,pulley.x)+uC.y/0.072;',
      '    alb=vec3(0.65,0.66,0.68); met=1.0; rgh=0.25;',
      '    if(rr<0.048&&rr>0.021) alb=mix(vec3(0.17,0.09,0.043),alb,smoothstep(0.05,0.29,abs(fract(angle*4.0/TAU)-0.5))); if(rr<0.008) alb*=0.06; }',
      '  else { vec2 u=vec2(max(abs(q.x),abs(q.z))-0.795,min(abs(q.x),abs(q.z))-0.127);',
      '    alb=vec3(0.34,0.36,0.38)*(0.09+0.91*smoothstep(0.009,0.012,length(u))); met=0.31; rgh=0.32; }',
      '  if(sect&&m<3.5){alb=(m==1.0?vec3(0.58,0.41,0.25):vec3(0.54,0.56,0.58))*(1.0-0.13*hatch); met=0.68; rgh=0.42; emi=alb*0.036;}',
      '}',
      'vec3 bg(vec3 rd){ return studioBg(rd,0.0,0.0); }'
    ].join('\n'),
    parts: [
      { n: '100', name: 'Shell', at: [-0.62, 0.45, 0.64], atFull: [-.64, .76, 0], text: 'Pais proposes an epoxy-ceramic composite in aluminum with embedded PZT modules. The panel pattern is inferred. The patent also describes other shell shapes.' },
      { n: '200', name: 'Electrostatic generators (Pelletron)', at: [0.072, 0.62, 0.013], cut: true, text: 'Figure 1 places one generator above the strut framework and the other below it. Each uses a loop of pellets on insulating links to carry charge.' },
      { n: '300', name: 'Pebble bed reactor', at: [0.285, 0.765, 0.0], cut: true, text: 'The proposed helium-cooled reactor forms a ring around the upper generator. The patent gives 1 to 10 megawatts as a design estimate.' },
      { n: '400', name: 'Thermoelectric generator', at: [0.3, 0.535, 0.0], cut: true, text: 'Claim 1 names a thermoelectric generator. The description also mentions a turbine and shaft. The model leaves the internal mechanism open.' },
      { n: '500', name: 'Electric motor', at: [0.245, 0.255, 0.0], cut: true, text: 'The annular motor sits just above the struts. Its shaft would turn the frame and shell. The patent uses 30,000 RPM in an example calculation.' },
      { n: '101', name: 'Support structure', at: [-0.135, -0.5, 0.135], cut: true, text: 'An insulated mount that carries all the subsystems inside the shell.' },
      { n: '102', name: 'Low friction bearings', at: [-0.16, -0.895, 0.16], cut: true, text: 'Couple the support structure to the spinning shell.' },
      { n: '103', name: 'Cruciform strut framework', at: [-0.27, 0.125, -0.045], cut: true, text: 'Four struts connect the motor to the inside of the shell. The patent calls for electrical isolation but gives no measured resistance for the composites it suggests.' }
    ],
    steps: [
      { d: 4, label: 'Reactor on', text: 'The proposed reactor 300 supplies heat to the power converter 400. The filing describes the conversion method inconsistently.' },
      { d: 4, label: 'Charging', text: 'The two Pelletron generators 200 would charge the shell 100. Blue highlights track the linked pellets around each pulley.' },
      { d: 4.5, label: 'Spin', text: 'The motor 500 drives the cruciform struts 103, spinning the charged shell faster and faster.' },
      { d: 4, label: 'Vibration', text: 'Voltage on the PZT crystal modules makes the shell vibrate at high frequency as it spins.' },
      { d: 5, label: 'Field', text: 'The field lines illustrate the outward energy flow claimed by the patent. The animation does not measure field strength.' }
    ],
    levels: function (tt, total) {
      var k = 1 - smooth(total - 0.9, total - 0.1, tt), spin = smooth(8, 12.5, tt) * k, charge = smooth(4, 7, tt) * k;
      return { A: [smooth(0.2, 2.5, tt) * k, charge, spin, smooth(16.5, 19, tt) * k], B: [smooth(12.5, 14.5, tt) * k, 0, 0], rate: [spin * 2.6, charge * 0.62, 0, 0] };
    },
    rest: { A: [1, 1, 1, 1], B: [1, 0, 0], rate: [2.6, 0.62, 0, 0] }
  };
})();
