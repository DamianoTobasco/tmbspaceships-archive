/* Pais 3D scene 1 · Craft using an inertial mass reduction device (US 10,144,532 B2).
 * FIG. 2 embodiment: the trailing portion mirrors the leading portion and the resonant cavity
 * shroud 156 (outer wall 100, xenon-filled cavity 150, insulated inner wall 200) wraps the craft.
 * uA = (emitters, plasma + wall vibration, polarized vacuum, -)  uB = (steer up, -, speed)  uC.x = travel */
(function () {
  'use strict';
  var P3 = window.Pais3D;
  if (!P3) return;
  var smooth = P3.smooth;
  P3.scenes.craft = {
    title: 'Craft using an inertial mass reduction device',
    fig: 'After FIG. 2: the cavity shroud 156 wraps the whole craft',
    cam: { yaw: 0.39, pitch: 0.36, sway: 0.155, yawNarrow: 0.78 },
    fit: { hw: 2.08, hh: 1.04, hwNarrow: 1.94 },
    cutModes: [{ label: 'Quarter cut', cut: 1, qt: 1 }, { label: 'Half section', cut: 1, qt: 0 }, { label: 'Closed hull', cut: 0, qt: 0 }],
    glsl: [
      '#define FAR 14.0',
      '#define GLOWK 2.35',
      'const float HL=1.9; const float HR=0.85; const float TW=0.024; const float GAP=0.07; const float TI=0.02;',
      'const float FX=1.52; const float EX=1.686; const float SLOPE=0.42066;',     // atan(HR/HL)
      'float cutD(vec3 p){ return min(p.z-mix(2.6,0.0,uCut), p.y-mix(-2.6,0.0,uB.w)); }',
      'float hull(vec3 p){ return sdRhombus(vec2(p.x,length(p.yz)),vec2(HL,HR))-0.015; }',
      'float topMask(vec3 p){ return mix(1.0, smoothstep(-0.15,0.35,p.y)*1.5+0.1, uB.x); }',
      // Rolled edge frames on the shielding mesh. The two enclosures have different aspect ratios in FIG. 2.
      'float frame(vec3 p, vec3 b){',
      '  vec3 q=abs(p)-b;',
      '  return max(min(length(q.xy),min(length(q.yz),length(q.xz)))-0.009,max(q.x,max(q.y,q.z))-0.006); }',
      'vec2 map(vec3 p){',
      '  float cz=cutD(p); float d0=hull(p); float ang=atan(p.z,p.y);',
      '  float ax=abs(p.x); float r=length(p.yz);',
      '  float vib=uA.y*0.00055*sin(p.x*64.0+uT*33.0)*sin(ang*9.0-uT*19.0)*topMask(p);',
      // Recessed transverse joints with a small bevel and a deeper seat at the rotating tips
      '  float seam=abs(mod(ax+0.19,0.38)-0.19);',
      '  float slot=min(seam-0.006,abs(ax-FX)-0.014);',
      '  float w1=max(d0-vib,-(d0+TW));',
      '  w1=max(w1,min(FX-ax+0.02,(d0-slot)*0.68));',
      '  float w2=abs(d0+TW+GAP+TI*0.5)-TI*0.5;',
      '  vec2 res=vec2(max(w1,cz),ax>FX?7.0:1.0);',
      '  float d=max(w2,cz); if(d<res.x) res=vec2(d,2.0);',
      // A thin polished return on each inner panel follows the wall
      '  d=max(sdBox2(vec2(seam,d0+0.114),vec2(0.012,0.005))-0.004,cz);',
      '  if(d<res.x) res=vec2(d,10.0);',
      // The emitters are in the taper of the xenon cavity at both ends
      '  float sec=PI*0.25; float a=mod(ang+0.5*sec,sec)-0.5*sec;',
      '  float er=HR*(1.0-EX/HL)-(TW+GAP*0.5-0.015)*1.095;',
      '  vec3 e=vec3(ax-EX,r*cos(a)-er,r*sin(a)); e.xy=rot(-SLOPE)*e.xy;',
      '  d=min(sdRBox(e,vec3(0.032,0.021,0.014),0.004),cylX(e+vec3(0.061,0.0,0.0),0.007,0.03));',
      '  d=max(d,cz); if(d<res.x) res=vec2(d,3.0);',
      // FIG. 2, left to right, power plant 56 and crew compartment 55 with lower left cargo bay 57
      '  vec3 pp=p-vec3(-0.72,0.0,0.0); vec3 cp=p-vec3(-0.04,0.116,0.0);',
      '  d=sdRBox(cp,vec3(0.326,0.095,0.178),0.023); if(d<res.x) res=vec2(d,4.0);',
      '  d=sdRBox(cp+vec3(0.229,0.049,0.0),vec3(0.093,0.045,0.184),0.008); if(d<res.x) res=vec2(d,5.0);',
      '  d=min(sdRBox(pp,vec3(0.192,0.07,0.15),0.016),cylZ(pp,0.056,0.168)-0.004); if(d<res.x) res=vec2(d,6.0);',
      '  vec3 cb=vec3(0.37,0.14,0.21); vec3 pb=vec3(0.242,0.114,0.192);',
      '  d=min(cage(cp,cb,16.0,0.0022),cage(pp,pb,16.0,0.0022)); if(d<res.x) res=vec2(d,8.0);',
      '  d=min(frame(cp,cb),frame(pp,pb)); if(d<res.x) res=vec2(d,10.0);',
      '  d=cylX(p,0.009,1.65); if(d<res.x) res=vec2(d,9.0);',
      '  return res;',
      '}',
      'float glowStep(vec3 p){ float d0=hull(p); return (d0>-0.02&&d0<0.34&&uA.z>0.01)?0.03:(d0<0.0&&d0>-(TW+GAP+0.02))?0.04:9.0; }',
      'vec3 glow(vec3 p){',
      '  vec3 g=vec3(0.0); if(cutD(p)>0.0) return g;',
      '  float d0=hull(p);',
      '  float band=smoothstep(GAP*0.5,GAP*0.22,abs(d0+TW+GAP*0.5));',                    // xenon 155 in the cavity 150
      '  if(band>0.0){',
      '    float s=HL-abs(p.x); float wav=0.5+0.5*sin(s*30.0-uT*10.0); float n=vnoise(p*9.0+vec3(0.0,uT*0.8,0.0));',
      '    vec3 xe=mix(vec3(0.32,0.22,1.0),vec3(0.78,0.62,1.0),n);',
      '    g+=band*(xe*(0.4+0.9*n)*uA.y*1.9*topMask(p)+vec3(1.0,0.55,0.14)*wav*wav*uA.x*exp(-s*1.5)*2.4+vec3(0.08,0.07,0.26)*0.3);',
      '  }',
      '  if(d0>0.0&&uA.z>0.0){',                                                           // local polarized vacuum 60
      '    float ang=atan(p.z,p.y); float w=0.5*sin(p.x*9.0+uT*2.3)+0.5*sin(ang*7.0-uT*1.7);',
      '    float q=(d0-0.14-0.03*w)/0.02; float fil=0.55+0.45*sin(p.x*38.0-uT*4.0+ang*3.0)*sin(ang*16.0+uT*2.0);',
      '    g+=(vec3(0.3,0.9,1.0)*exp(-q*q)*0.6*fil*fil+vec3(0.14,0.4,1.0)*exp(-d0*9.0)*0.1)*uA.z*topMask(p);',
      '  }',
      '  return g;',
      '}',
      'vec3 lit(vec3 p, vec3 alb, vec3 n){ float d0=hull(p);',                             // plasma light on everything inside
      '  return d0<-TW ? alb*vec3(0.42,0.32,1.0)*uA.y*0.092 : vec3(0.0); }',
      'void material(float m, vec3 p, vec3 n, out vec3 alb, out float met, out float rgh, out vec3 emi){',
      '  alb=vec3(0.6); met=0.0; rgh=0.5; emi=vec3(0.0);',
      '  float d0=hull(p); float ax=abs(p.x); float ang=atan(p.z,p.y);',
      '  float r=length(p.yz); float hatch=hatchF(p);',
      '  bool sect=uCut>0.02&&abs(cutD(p))<0.005&&(n.z>0.96||n.y>0.96);',
      '  if(m<1.5){',
      // The aluminum skin uses rolled panels, flush fasteners and unpainted machined lands
      '    float strip=floor(ax/0.38); float edge=abs(mod(ax+0.19,0.38)-0.19);',
      '    float count=strip<2.0?16.0:8.0;',
      '    float seg=ang*count/TAU+0.5*mod(strip,2.0);',
      '    float az=abs(fract(seg)-0.5)*TAU*r/count;',
      '    float pid=hash1(vec3(strip,floor(seg+0.5),sign(p.x)));',
      '    float line=1.0-smoothstep(0.002,0.006,min(edge,az));',
      '    float bevel=1.0-smoothstep(0.004,0.009,abs(min(edge,az)-0.011));',
      '    float land=1.0-smoothstep(0.021,0.028,edge);',
      '    float bolt=length(vec2(edge-0.019,abs(fract(seg*4.0)-0.5)*TAU*r/(count*4.0)));',
      '    float rim=1.0-smoothstep(0.001,0.003,abs(bolt-0.007));',
      '    alb=mix(vec3(0.38,0.41,0.46),vec3(0.67,0.69,0.7),pid)*(1.0-0.78*line)*(1.0-0.67*rim);',
      '    met=1.0; rgh=0.35+0.12*pid-0.11*land-0.12*bevel;',
      '    if(ax<0.044||abs(ax-FX)<0.04){ alb*=vec3(0.45,0.48,0.51); rgh=0.24; }',
      '    if(d0<-0.016) { alb=vec3(0.49,0.22,0.095); rgh=0.31; }',
      '    float mode=abs(sin(p.x*21.0)*sin(ang*6.0));',
      '    emi=vec3(0.2,0.7,1.0)*uA.y*0.026*mode*mode*(0.6+0.4*sin(uT*31.0))*topMask(p);',
      '  } else if(m<2.5){',
      // Matte electrical insulation and narrow, staggered joints on the inside of the shroud
      '    float seg=ang*16.0/TAU+0.5*floor(ax/0.38);',
      '    float seam=abs(fract(seg)-0.5)*TAU*r/16.0;',
      '    alb=vec3(0.13,0.155,0.19)*(0.75+0.28*hash1(vec3(floor(seg+0.5),floor(ax/0.38),sign(p.x))));',
      '    alb*=0.43+0.57*smoothstep(0.001,0.008,seam);',
      '    met=0.19; rgh=0.58;',
      '  } else if(m<3.5){ alb=vec3(0.95,0.5,0.18); met=1.0; rgh=0.24; emi=vec3(1.0,0.5,0.08)*uA.x*(0.55+0.16*sin(uT*23.0)); }',
      '  else if(m<4.5){',
      '    alb=vec3(0.73,0.75,0.74); rgh=0.43; met=0.12;',
      '    float win=1.0-smoothstep(0.0,0.004,sdBox2(vec2(mod(p.x+0.049,0.098)-0.049,p.y-0.135),vec2(0.03,0.012))-0.006);',
      '    win*=step(0.165,abs(p.z))*step(-0.32,p.x)*step(p.x,0.25);',
      '    alb=mix(alb,vec3(0.018,0.032,0.04),win); emi=vec3(1.0,0.75,0.45)*win*0.35;',
      '    alb*=1.0-0.56*(1.0-smoothstep(0.003,0.007,abs(p.y-0.071)));',
      '  } else if(m<5.5){ alb=vec3(0.72,0.32,0.066)*(0.5+0.5*smoothstep(0.08,0.15,fract(p.x*28.0))); rgh=0.42; met=0.4; }',
      '  else if(m<6.5){ float rr=length(p.xy+vec2(0.72,0.0)); alb=vec3(0.22,0.235,0.26); met=0.85; rgh=0.31;',
      '    float ring=1.0-smoothstep(0.003,0.008,abs(rr-0.04)); emi=vec3(0.22,0.75,1.0)*ring*0.68;',
      '    if(rr>0.064) alb*=0.48+0.52*smoothstep(0.05,0.18,fract(p.x*32.0));',
      '  } else if(m<7.5){ alb=vec3(0.39,0.41,0.45); met=1.0; rgh=0.24;',
      '    float st=1.0-smoothstep(0.008,0.045,abs(fract((ang+uT*1.6*sign(p.x))*12.0/TAU)-0.5));',
      '    alb*=1.0-0.58*st; if(ax<FX+0.055||ax>1.81) alb=vec3(0.82,0.4,0.14);',
      '  } else if(m<8.5){ alb=vec3(0.6,0.29,0.13); met=0.95; rgh=0.35; }',
      '  else if(m<9.5){ alb=vec3(0.28,0.31,0.36); met=0.9; rgh=0.23; }',
      '  else { alb=vec3(0.53,0.55,0.59); met=0.93; rgh=0.34; }',
      '  if(sect&&(m<2.5||m==7.0)){',
      '    alb=(m==2.0?vec3(0.32,0.4,0.48):vec3(0.8,0.51,0.23))*(1.0-0.13*hatch);',
      '    met=0.74; rgh=0.38; emi=alb*0.034;',
      '  }',
      '}',
      'vec3 bg(vec3 rd){ return studioBg(rd,uC.x,uB.z); }'
    ].join('\n'),
    parts: [
      { n: '100', name: 'Outer resonant cavity wall', at: [0.78, 0.494, -0.1], text: 'The charged outer skin. Microwaves in the cavity make it vibrate in an “accelerated mode”. Ordinary aluminum or copper, or cryogenically cooled superconductor (YBCO or niobium).' },
      { n: '150', name: 'Resonant cavity, filled with xenon 155', at: [-0.95, 0.377, 0], cut: true, text: 'The gap between the two walls, an annular duct that wraps the whole craft as the resonant cavity shroud 156. A noble gas fills it; xenon is the patent’s choice, for its plasma phase transition.' },
      { n: '200', name: 'Inner resonant cavity wall', at: [-0.32, 0.607, 0], cut: true, text: 'Electrically insulated so that it does not vibrate. Only the outer wall moves.' },
      { n: '300', name: 'Microwave emitters', at: [1.686, 0.048, 0], cut: true, text: 'Antennas inside the cavity, 300 MHz to 300 GHz. They fill the cavity with high-frequency electromagnetic waves 50. The patent’s preferred emitter is Pais’s own field generator.' },
      { n: '25', name: 'Frustum, rotates on axis 26', at: [1.7, 0.085, -0.02], text: 'A cone on the leading portion that can rotate about its own axis. In this embodiment the trailing portion mirrors the leading one.' },
      { n: '55', name: 'Crew compartment', at: [0.107, 0.14, 0.178], cut: true, text: 'Surrounded by the cavity and shielded by a Faraday cage.' },
      { n: '57', name: 'Cargo bay', at: [-0.269, 0.067, 0.184], cut: true, text: 'Shown inside the same shielded module as the crew compartment.' },
      { n: '56', name: 'Power plant system', at: [-0.72, 0.0, 0.172], cut: true, text: 'Feeds the emitters. The patent does not say what kind; Pais’s compact fusion device was filed two years later.' },
      { n: '58', name: 'Faraday-type cage', at: [-0.4, 0.24, 0.21], cut: true, text: 'Guards the crew, power plant and cargo “against all EM radiation effects”.' },
      { n: '60', name: 'Local polarized vacuum', at: [-0.25, 0.88, -0.05], text: 'The claimed effect: a sheath of polarized vacuum just outside the vibrating wall that lowers the craft’s inertial mass and pushes air or water aside.' }
    ],
    steps: [
      { d: 5, label: 'Emitters on', text: 'The microwave emitters 300 at each tip fill the cavity with high-frequency electromagnetic waves.' },
      { d: 5, label: 'Wall vibrates', text: 'The xenon in the cavity turns to plasma and the charged outer wall 100 vibrates in an accelerated mode. The insulated inner wall stays still.' },
      { d: 5, label: 'Polarized vacuum', text: 'The patent says this creates a local polarized vacuum 60 just outside the hull, reducing the craft’s inertial mass.' },
      { d: 6, label: 'Steering', text: 'To climb, only the top sections of the shroud (121 and 222) are vibrated, and the polarized vacuum moves the craft upward.' }
    ],
    levels: function (tt, total) {
      var k = 1 - smooth(total - 0.9, total - 0.1, tt), steer = smooth(15, 16.6, tt) * k;
      return { A: [smooth(0.2, 1.6, tt) * k, smooth(5, 7.4, tt) * k, smooth(10, 12.4, tt) * k, 0], B: [steer, 0, steer], rate: [steer * 0.9, 0, 0, 0] };
    },
    rest: { A: [1, 1, 1, 0], B: [0, 0, 0], rate: [0, 0, 0, 0] }
  };
})();
