/* Pais 3D scene 4 · Plasma compression fusion device (US 2019/0295733 A1), FIG. 1:
 * the cross-duct configuration. Two pairs of opposed, counter-spinning cones (dynamic fusors 200)
 * point at the centre of a hollow cross-duct 100; fuel gas runs down their hollow shafts 220 and
 * out of orifices 205 into the vacuum chamber 110, where the plasma core 75 forms.
 * uA = (gas feed, spin, plasma, burn)  uB = (wall charge + vibration, energy gain)  uC = (spin angle, gas flow) */
(function () {
  'use strict';
  var P3 = window.Pais3D;
  if (!P3) return;
  var smooth = P3.smooth;
  // Follow one of the six illustrative openings. Pick an exposed one when the cone is sectioned.
  function outlet(phase, time, levels, fullSection) {
    var a = -phase[0] + Math.PI / 3;
    if (fullSection) a -= Math.round((a + Math.PI / 2) / (Math.PI / 3)) * (Math.PI / 3);
    var radius = 0.05 + 0.17 * 0.4444;
    return [radius * Math.cos(a), 0.47, radius * Math.sin(a)];
  }
  P3.scenes.fusion = {
    title: 'Plasma compression fusion device',
    fig: 'Figure 1 · Cross-duct with the optional grid and coil arrangement detailed in Figure 3',
    cam: { yaw: 0.42, pitch: 0.3, sway: 0.16, yawNarrow: 0.32 },
    fit: { hw: 1.98, hh: 1.93, hwNarrow: 1.94 },
    cutModes: [{ label: 'Duct opened', cut: 1, qt: 1 }, { label: 'Full section', cut: 1, qt: 0 }, { label: 'Closed duct', cut: 0, qt: 0 }],
    // Part anchors and displacements share scene coordinates. Separation is illustrative.
    assembly: { radial: true, hw: 4.02, hh: 4.12, mode: 1, groups: [
      {"name": "Cross-duct", "move": [0, 0, 0], "ref": "100", "members": ["100", "110", "115", "116"]},
      {"name": "Shaft flanges", "move": [0.19, 0, 0], "ref": "100a", "members": ["100a", "100b"], "at": [1.217, 0.28, 0]},
      {"name": "Fusor cones", "move": [1.27, 0, 0], "ref": "200", "members": ["200", "201", "205", "210", "200a"], "at": [0.75, 0.242, 0]},
      {"name": "Grids & coils", "move": [1.93, 0, 0], "ref": "203", "members": ["202", "203", "202a", "203a"]},
      {"name": "Hollow shafts", "move": [2.08, 0, 0], "ref": "220", "members": ["220", "220a", "220b"]}
    ] },
    glsl: [
      '#define FAR 15.0',
      '#define GLOWK 2.3',
      'const float W=0.44; const float LD=1.14; const float TD=0.035;',                      // duct half-width, half-length, wall
      'const float CA=0.30; const float CB=1.02; const float CR=0.37; const float SL=0.4444;', // cone apex, base, base radius, slope
      'float cutDuct(vec3 p){ return p.z-mix(2.6,0.0,uCut); }',
      'float cutCone(vec3 p){ return p.z-mix(2.6,0.0,uCut*(1.0-uB.w)); }',
      // fold any point onto one arm: x = distance along the arm, yz = across it. s = that cone's spin direction
      'vec3 arm(vec3 p, out float s){',
      '  if(abs(p.x)>abs(p.y)){ s=p.x>0.0?1.0:-1.0; return vec3(abs(p.x),p.y,p.z); }',
      '  s=p.y>0.0?-1.0:1.0; return vec3(abs(p.y),p.x,p.z); }',
      'float coneR(float x){ return 0.05+(x-CA)*SL; }',
      'float ductO(vec3 p){ return min(sdBox(p,vec3(LD,W,W)),sdBox(p,vec3(W,LD,W)))-0.012; }',
      'float ductI(vec3 p){ return min(sdBox(p,vec3(LD-TD,W-TD,W-TD)),sdBox(p,vec3(W-TD,LD-TD,W-TD))); }',
      'vec2 map(vec3 world){',
      '  vec3 p=placed(world,1.);',
      '  float s; vec3 a=arm(p,s); float rr=length(a.yz); float cd=cutDuct(p); float cc=cutCone(p);',
      '  float d=max(max(ductO(p),-ductI(p)),-(rr-0.225));',                               // hollow cross-duct 100
      '  vec2 res=vec2(max(d,cd),1.0);',
      // Machined rim on the duct. Use the same collar profile on all four openings.
      '  marked(res,1.); p=placed(world,2.);',
      '  a=arm(world,s); a.x-=length(world-p);',
      '  float bearing=sdBox2(vec2(a.x-1.177,rr-0.266),vec2(0.028,0.048))-0.006;',
      '  bearing=min(bearing,sdBox2(vec2(a.x-1.218,rr-0.232),vec2(0.012,0.011))-0.004);',
      '  d=max(bearing,cc); if(d<res.x) res=vec2(d,6.0);',
      '  float an=atan(a.z,a.y);',
      '  float div=TAU/12.0;',
      '  vec2 lug=vec2(rr-0.28,0.28*(mod(an+div*0.5,div)-div*0.5));',
      '  float hex=max(abs(lug.y),dot(abs(lug),vec2(0.866025,0.5)));',
      '  d=max(cyl2(vec2(hex-0.017,abs(a.x-1.217)-0.009))-0.003,cc);',
      '  if(d<res.x) res=vec2(d,7.0);',
      // dynamic fusor 200: a hollow cone with a smoothly curved apex 201
      '  marked(res,2.); p=placed(world,3.);',
      '  a=arm(world,s); a.x-=length(world-p);',
      '  float cone=sdCone2(vec2(a.x-0.5*(CA+CB),rr),0.5*(CB-CA)-0.03,0.02,CR-0.03)-0.03;',
      '  float sh=max(max(cone,-(cone+0.03)),min(a.x-0.98,0.12-rr));',
      '  float ph=an-s*uC.x; float sc=1.0471976; float pa=mod(ph+0.5*sc,sc)-0.5*sc;',
      '  vec3 h=vec3(a.x-(CA+0.17),rr*cos(pa)-coneR(CA+0.17),rr*sin(pa));',
      '  sh=max(sh,-(length(h)-0.032));',                                                   // orifices 205 near the apex
      '  d=max(sh,cc); if(d<res.x) res=vec2(d,2.0);',
      // inside each cone: electrified grids 202 with a toroidal magnetic coil 203 between them
      '  marked(res,3.); p=placed(world,4.);',
      '  a=arm(world,s); a.x-=length(world-p);',
      '  float g=1e3;',
      '  g=min(g,max(abs(a.x-(CA+0.30))-0.006,rr-(coneR(CA+0.30)-0.034)));',
      '  g=min(g,max(abs(a.x-(CA+0.45))-0.006,rr-(coneR(CA+0.45)-0.034)));',
      '  g=min(g,max(abs(a.x-(CA+0.63))-0.006,rr-(coneR(CA+0.63)-0.034)));',
      '  vec2 lattice=abs(fract((rot(s*uC.x)*a.yz)*20.0)-0.5)/20.0;',
      '  float aperture=min(lattice.x,lattice.y)-0.006;',
      '  g=max(g,min(aperture,coneR(a.x)-0.047-rr));',
      '  d=max(g,cc); if(d<res.x) res=vec2(d,3.0);',
      '  d=max(length(vec2(a.x-(CA+0.54),rr-0.165))-0.037,cc); if(d<res.x) res=vec2(d,4.0);',
      // hollow shaft 220: carries the fuel gas and turns the cone
      '  marked(res,4.); p=placed(world,5.);',
      '  a=arm(world,s); a.x-=length(world-p);',
      '  float shaft=sdBox2(vec2(a.x-1.37,rr-0.165),vec2(0.357,0.041))-0.004;',
      '  float ring=sdBox2(vec2(abs(a.x-1.487)-0.16,rr-0.212),vec2(0.029,0.012))-0.005;',
      '  d=max(min(ring,shaft),cc); if(d<res.x) res=vec2(d,5.0);',
      '  marked(res,5.);',
      '  return res;',
      '}',
      'float glowStep(vec3 p){',
      '  if(uA.x<0.01) return 9.0;',
      '  float s; vec3 a=arm(p,s);',
      '  return max(max(0.022,cutDuct(p)),sdBox(a,vec3(1.74,0.24,0.24))); }',
      'vec3 glow(vec3 p){',
      '  vec3 g=vec3(0.0); if(cutDuct(p)>0.0||uA.x<0.001) return g;',
      '  float s; vec3 a=arm(p,s); float rr=length(a.yz); float r=length(p);',
      '  float ph=atan(a.z,a.y)-s*uC.x;',
      // Schematic flow. The same pulse passes down the exposed bore and fans out at the rotating ports.
      '  float outlet=CA+0.17; float depth=a.x-outlet;',
      '  float cone=sdCone2(vec2(a.x-0.5*(CA+CB),rr),0.5*(CB-CA)-0.03,0.02,CR-0.03)-0.03;',
      '  bool inside=cone<0.0||(a.x>0.98&&rr<0.12);',
      '  if(a.x<1.73&&rr<0.23&&(inside||depth<0.045)){',
      '    float track=inside?1.0-smoothstep(-0.02,0.12,depth):smoothstep(0.0,outlet,a.x);',
      '    float center=coneR(outlet)*track;',
      '    float spread=0.022+0.023*(1.0-track);',
      '    float jet=exp(-pow(abs(rr-center)/spread,2.0));',
      '    float pattern=pow(0.5+0.5*cos(ph*6.0),5.0);',
      '    float wave=pow(0.5+0.5*cos(depth*24.0+uC.y*11.0),4.0);',
      '    float visible=inside?smoothstep(-0.032,0.0,depth):1.0-smoothstep(0.0,0.038,depth);',
      '    float flux=jet*mix(1.0,pattern,track)*(0.44+4.2*wave)*visible;',
      '    g+=vec3(0.12,0.7,1.0)*flux*uA.x*(inside?1.0:1.0-0.38*uA.z);',
      '  }',
      '  if(inside||ductI(p)>0.0) return g;',
      // concentrated magnetic flux from each spinning cone, pointing at the core
      '  float fl=pow(0.5+0.5*sin(ph*4.0+a.x*22.0-uT*6.0),5.0)*exp(-rr*rr/(0.006+0.16*a.x*a.x))*(1.0-smoothstep(0.05,CA+0.2,a.x));',
      '  g+=vec3(0.15,1.0,0.7)*fl*uA.y*uA.z*3.2;',
      // plasma core 75: squeezed smaller and hotter as the flux builds
      '  float rc=mix(0.34,0.19,uA.z)*(1.0+0.03*sin(uT*9.0)); float n=vnoise(vec3(rot(uT*1.4)*p.xy,p.z)*9.0+uT);',
      '  float core=1.0-smoothstep(rc*0.55,rc,r*(0.9+0.2*n));',
      '  g+=mix(vec3(0.8,0.08,0.95),vec3(1.0,0.8,0.6),(1.0-smoothstep(rc*0.25,rc*0.9,r)))*core*(uA.z*(5.0+5.0*uA.w)+uB.y*4.0)*(0.7+0.5*n);',
      '  g+=vec3(1.0,0.3,0.75)*exp(-r*r*16.0)*(uA.z*0.2+uA.w*0.3);',
      // the charged, vibrating duct wall 115 holds the plasma off
      '  g+=vec3(0.55,0.4,1.0)*exp(ductI(p)*34.0)*(0.4+0.6*vnoise(p*16.0+vec3(0.0,0.0,uT*3.0)))*uB.x*0.3;',
      '  return g;',
      '}',
      'vec3 lit(vec3 p, vec3 alb, vec3 n){ if(ductO(p)>0.0) return alb*vec3(1.0,0.5,0.2)*uB.y*0.25*(1.0-smoothstep(0.0,0.2,ductO(p)));',
      '  return alb*vec3(1.0,0.5,0.85)*(uA.z*0.22+uA.w*0.3)/(1.0+5.0*dot(p,p)); }',
      'void material(float m, vec3 p, vec3 n, out vec3 alb, out float met, out float rgh, out vec3 emi){',
      '  alb=vec3(0.6); met=0.0; rgh=0.5; emi=vec3(0.0);',
      '  float s; vec3 a=arm(p,s); float rr=length(a.yz); float ph=atan(a.z,a.y)-s*uC.x;',
      '  bool sd=uCut>0.02&&abs(cutDuct(p))<0.004&&n.z>0.9; bool sc=uCut>0.02&&abs(cutCone(p))<0.004&&n.z>0.9;',
      '  float hatch=hatchF(p);',
      '  if(m<1.5){',
      '    float lip=abs(ductI(p));',
      '    float band=abs(mod(a.x+0.12,0.24)-0.12);',
      '    if(lip<0.012){',
      '      alb=vec3(0.39,0.405,0.438); met=0.95; rgh=0.35;',
      '      alb*=0.52+0.48*smoothstep(0.001,0.006,band);',
      '      emi=vec3(0.5,0.38,1.0)*uB.x*0.064*(0.5+0.5*sin(a.x*60.0+uT*31.0));',
      '    } else {',
      '      alb=vec3(0.15,0.17,0.2); met=0.86; rgh=0.48;',
      '      if(a.x>0.475){',
      '        float edge=min(band,abs(a.x-1.106));',
      '        float rivet=length(vec2(band-0.025,max(abs(a.y),abs(a.z))-0.396));',
      '        float land=1.0-smoothstep(0.013,0.022,edge);',
      '        alb*=1.0+land*0.67; rgh-=0.18*land;',
      '        alb*=0.3+0.7*smoothstep(0.002,0.006,min(edge,abs(rivet-0.012)));',
      '      }',
      '      emi=vec3(1.0,0.35,0.1)*uB.y*0.04;',
      '    }',
      '    if(sd){ alb=mix(vec3(0.28,0.3,0.33),vec3(0.55,0.57,0.59),step(lip,0.013))*(1.0-0.13*hatch); met=0.86; rgh=0.37; }',
      '  }',
      '  else if(m<2.5){ float cone=sdCone2(vec2(a.x-0.5*(CA+CB),rr),0.5*(CB-CA)-0.03,0.02,CR-0.03)-0.03;',
      '    if(cone>-0.012){ alb=vec3(0.34,0.30,0.26); met=1.0; rgh=0.36;',                   // charged outer surface 210, tungsten alloy
      '      float weld=abs(abs(a.x-0.75)-0.19); float edge=abs(a.x-0.981);',
      '      float mark=1.0-smoothstep(0.003,0.009,min(weld,edge));',
      '      alb=mix(vec3(0.47,0.38,0.295),vec3(0.16,0.12,0.084),mark); rgh=0.31+0.06*sin(a.x*250.0);',
      '      if(weld<0.022||edge<0.03){ alb*=vec3(1.46,1.02,0.65); rgh=0.22; }',
      '      if(abs(mod(ph+PI/6.0,PI/3.0)-PI/6.0)<0.056&&a.x>0.885) alb*=0.23;',
      '      emi=vec3(0.45,0.5,1.0)*uA.y*0.07*vnoise(vec3(a.x*30.0,ph*6.0,uT*2.0))+vec3(1.0,0.5,0.3)*uA.w*0.12*(1.0-smoothstep(CA,CA+0.3,a.x)); }',
      '    else { alb=vec3(0.78,0.8,0.78); rgh=0.6; }',                                      // insulating liner
      '    if(sc){ alb=vec3(0.65,0.42,0.22)*(1.0-hatch*0.17); met=0.72; rgh=0.43; emi=alb*0.04; } }',
      '  else if(m<3.5){ alb=vec3(0.88,0.63,0.31); met=0.92; rgh=0.35;',
      '    emi=vec3(0.4,0.7,1.0)*(0.06+0.48*uA.w*(0.6+0.4*sin(uT*14.0+a.x*40.0))); }',
      '  else if(m<4.5){ float w=step(0.5,fract(atan(rr-0.165,a.x-(CA+0.54))*4.0+ph*9.0));',   // toroidal coil windings
      '    alb=mix(vec3(0.95,0.52,0.24),vec3(0.6,0.3,0.12),w); met=1.0; rgh=0.35; emi=vec3(0.2,1.0,0.75)*uA.y*0.12; }',
      '  else if(m<5.5){',
      '    float groove=abs(abs(a.x-1.487)-0.16);',
      '    float seam=abs(groove-0.052);',
      '    alb=vec3(0.595,0.62,0.66); met=1.0; rgh=0.29;',
      '    if(groove<0.036){alb=vec3(0.29,0.31,0.34); rgh=0.25;}',
      '    if(seam<0.006||groove<0.007){ alb*=0.18; rgh=0.45; }',
      '    if(abs(ph)<0.075&&rr>0.206) alb*=vec3(0.94,0.49,0.13);',
      '    if(rr<0.13) { alb=vec3(0.15,0.17,0.19); emi=vec3(0.3,0.55,1.0)*uA.x*0.085; }',
      '    if(sc){ alb=vec3(0.45,0.46,0.49)*(1.0-hatch*0.12); met=0.72; rgh=0.37; }',
      '  } else if(m<6.5){',
      '    alb=rr<0.249?vec3(0.78,0.37,0.11):vec3(0.21,0.23,0.26); met=1.0; rgh=0.29;',
      '    if(abs(a.x-1.173)<0.007||abs(rr-0.303)<0.003) alb*=0.26;',
      '  } else {',
      '    float key=0.28*(mod(atan(a.z,a.y)+PI/12.0,PI/6.0)-PI/12.0);',
      '    alb=vec3(0.62,0.64,0.68)*(0.08+0.92*smoothstep(0.006,0.01,length(vec2(key,rr-0.28)))); met=0.94; rgh=0.29;',
      '  }',
      '}',
      'vec3 bg(vec3 rd){ return studioBg(rd,0.0,0.0); }'
    ].join('\n'),
    parts: [
      { n: '100', name: 'Hollow cross-duct', at: [0.82, 0.45, -0.2], text: 'The cross-shaped housing contains the chamber. The filing also describes optional external shielding and cooling channels, omitted from this section.' },
      { n: '110', name: 'Vacuum chamber', at: [0.3, -0.3, -0.2], cut: true, text: 'The enclosed space surrounding the four cones. The application gives a target vacuum of roughly 10⁻⁵ Torr.' },
      { n: '115', name: 'Inner surface', at: [-0.7, 0.18, -0.405], cut: true, text: 'The application proposes vibrating the charged inner wall to limit contact with the plasma. Embedded PZT films are one option.' },
      { n: '116', name: 'Outer surface', at: [-0.82, 0.45, -0.2], text: 'Heat exchangers flush with this wall would carry the fusion heat to a thermoelectric generator.' },
      { n: '200', name: 'Dynamic fusors', at: [0.75, 0.18, 0.18], cut: true, text: 'Figure 1 shows two opposing pairs of cones. Each pair counter-rotates. Pais proposes that this could direct magnetic flux toward the core.' },
      { n: '201', name: 'Curved apex', at: [-0.32, 0.03, 0.04], cut: true, text: 'Each cone has a smoothly curved head pointing at the centre.' },
      { n: '205', name: 'Orifices', at: [0.06277, 0.47, 0.1087], track: outlet, cut: true, text: 'Openings near the apex through which the fuel gas, preferably deuterium, is injected into the chamber.' },
      { n: '210', name: 'Charged outer surface', at: [0.19, -0.8, 0.19], cut: true, text: 'The application proposes spinning charged cones to generate the magnetic field. The animation does not calculate its strength.' },
      { n: '220', name: 'Hollow shafts', at: [1.45, 0.176, -0.08], text: 'Turn the cones and pressure-feed the fuel gas into them from a reservoir.' },
      { n: '202', name: 'Electrified grids', at: [0.14, 0.75, 0.0], cut: 'full', text: 'Figure 1 shows grids inside the upper cone. Figure 3 details three grids in a flat-ended version. The model adapts that spacing to the curved cones.' },
      { n: '203', name: 'Toroidal magnetic coil', at: [0.165, 0.84, 0.0], cut: 'full', text: 'The ring sits between two grids, perpendicular to the shaft. The application describes its role in guiding charged particles.' },
      { n: '75', name: 'Plasma core', at: [0.0, 0.0, 0.0], cut: true, text: 'The central glow illustrates the roughly spherical plasma described in the application. Its color, size and brightness are illustrative.' }
    ],
    steps: [
      { d: 4, label: 'Fuel in', text: 'In Full section, blue tracers show the proposed path through shafts 220 and ports 205. Their speed and spread are illustrative.' },
      { d: 5, label: 'Spin up', text: 'The charged cones 200 spin up, each one opposite to the cone facing it, faster and faster.' },
      { d: 5, label: 'Compression', text: 'Pais proposes that magnetic flux could compress the gas into a plasma core 75 and electromagnetic radiation could heat it.' },
      { d: 5, label: 'Fusion', text: 'The filing proposes that grids 202 could accelerate particles toward the core and that the vibrating inner wall 115 could limit plasma contact.' },
      { d: 4, label: 'Energy gain', text: 'The filing predicts a net energy gain and proposes extracting heat at the outer wall 116. The glow illustrates the claim.' }
    ],
    levels: function (tt, total) {
      var k = 1 - smooth(total - 0.9, total - 0.1, tt), spin = smooth(4, 9, tt) * k;
      return { A: [smooth(0.3, 2, tt) * k, spin, smooth(9, 12, tt) * k, smooth(14, 17, tt) * k], B: [smooth(14, 16, tt) * k, smooth(19, 21, tt) * k, 0], rate: [spin * 4.5, 1, 0, 0] };
    },
    rest: { A: [1, 1, 1, 1], B: [1, 1, 0], rate: [4.5, 1, 0, 0] }
  };
})();
