/* Pais 3D scene 5 · High frequency gravitational wave generator (US 10,322,827 B2), FIG. 1 and 2:
 * a gas-filled shell 100 (charged outer surface 105 vibrated by microwave emitters 400) holding two
 * wedge-shaped acoustic resonant cavities 300 that counter-spin on parallel, offset axes, driven by
 * sound generators 200. Drawn as a shell of revolution about the spin axes, so the cavities clear it.
 * uA = (charge, first field, second field, gravitational waves)  uB.x = cavity spin  uC.x = spin angle */
(function () {
  'use strict';
  var P3 = window.Pais3D;
  if (!P3) return;
  var smooth = P3.smooth;
  // Invert the shader’s mirrored local frames for labels attached to the rotating wedges.
  function onWedge(side, x, y) {
    return function (phase) {
      return [side * (0.07 + x * Math.cos(phase[0])), side * y, x * Math.sin(phase[0])];
    };
  }
  P3.scenes.hfgw = {
    title: 'High frequency gravitational wave generator',
    fig: 'Figures 1 and 2 · Two counter-rotating cavities inside a gas-filled shell',
    cam: { yaw: 0.23, pitch: 0.15, sway: 0.16, yawNarrow: 0.55 },
    fit: { hw: 1.85, hh: 1.2, hwNarrow: 1.7 },
    cutModes: [{ label: 'Half section', cut: 1, qt: 0 }, { label: 'Closed shell', cut: 0, qt: 0 }],
    // Part anchors and displacements share scene coordinates. Separation is illustrative.
    assembly: { hw: 3.68, hh: 1.55, mode: 0, groups: [
      {"name": "Shell", "move": [-1.82, 0, -0.24], "ref": "100", "members": ["100", "105", "106", "100a"]},
      {"name": "Cavities", "move": [1.31, 0.14, 0], "ref": "300", "members": ["200", "300", "301"]},
      {"name": "End emitters", "move": [1.79, 0, 0], "ref": "400", "members": ["400", "400a"]},
      {"name": "Drive & support", "move": [1.79, 0, 0], "ref": "800", "members": ["600", "800", "800a", "800b", "600a"]},
      {"name": "Wiring & source", "move": [1.79, -0.74, 0], "ref": "500", "members": ["500", "500a", "700", "700a", "700b", "700c"]}
    ] },
    glsl: [
      '#define FAR 14.0',
      '#define GLOWK 2.6',
      'const vec3 EL=vec3(1.6,1.0,1.6); const float TS=0.06; const float AX=0.07;',     // shell semi-axes, wall, axis offset
      'float cutD(vec3 p){ return p.z-mix(2.8,0.0,uCut); }',
      'float ell(vec3 p, vec3 r){ float k0=length(p/r); float k1=length(p/(r*r)); return k0*(k0-1.0)/max(k1,0.0001); }',
      'float sdTri(vec2 p, vec2 p0, vec2 p1, vec2 p2){',
      '  vec2 e0=p1-p0; vec2 e1=p2-p1; vec2 e2=p0-p2; vec2 v0=p-p0; vec2 v1=p-p1; vec2 v2=p-p2;',
      '  vec2 q0=v0-e0*clamp(dot(v0,e0)/dot(e0,e0),0.0,1.0); vec2 q1=v1-e1*clamp(dot(v1,e1)/dot(e1,e1),0.0,1.0); vec2 q2=v2-e2*clamp(dot(v2,e2)/dot(e2,e2),0.0,1.0);',
      '  float s=sign(e0.x*e2.y-e0.y*e2.x);',
      '  vec2 d=min(min(vec2(dot(q0,q0),s*(v0.x*e0.y-v0.y*e0.x)),vec2(dot(q1,q1),s*(v1.x*e1.y-v1.y*e1.x))),vec2(dot(q2,q2),s*(v2.x*e2.y-v2.y*e2.x)));',
      '  return -sqrt(d.x)*sign(d.y); }',
      // one wedge cavity in its own turning frame: q.x out from the spin axis, q.y up, q.z through the wedge
      // len and hgt make the two cavities incongruent, as the patent asks
      'float wedge(vec3 q, float len, float hgt){ float t=sdTri(q.xy,vec2(-0.06,0.24),vec2(len,0.24),vec2(-0.06,0.24+hgt));',
      '  vec2 w=vec2(t,abs(q.z)-0.12); return min(max(w.x,w.y),0.0)+length(max(w,0.0))-0.014; }',
      'float sgens(vec3 q, float len, float hgt){',                                        // sound generators 200 on two faces of a wedge
      '  float d=min(sdRBox(q-vec3(-0.105,0.24+hgt*0.3,0.0),vec3(0.035,0.04,0.055),0.008), sdRBox(q-vec3(-0.105,0.24+hgt*0.72,0.0),vec3(0.035,0.04,0.055),0.008));',
      '  float an=atan(hgt,len+0.06); vec3 h=q-vec3(-0.06,0.24+hgt,0.0); h.xy=rot(-an)*h.xy;',
      '  float L=length(vec2(len+0.06,hgt));',
      '  d=min(d,min(sdRBox(h-vec3(L*0.33,0.045,0.0),vec3(0.05,0.03,0.055),0.008), sdRBox(h-vec3(L*0.68,0.045,0.0),vec3(0.05,0.03,0.055),0.008)));',
      '  return d; }',
      'vec3 frameA(vec3 p){ vec3 q=p-vec3(AX,0.0,0.0); q.xz=rot(uC.x)*q.xz; return q; }',  // upper cavity
      'vec3 frameB(vec3 p){ vec3 q=vec3(-(p.x+AX),-p.y,p.z); q.xz=rot(uC.x)*q.xz; return q; }',   // lower cavity, turning the other way
      'float loom(vec3 p,vec3 a,vec3 b){vec3 v=b-a,w=p-a; return length(w-v*clamp(dot(v,w)/dot(v,v),0.0,1.0))-0.012;}',
      'const vec3 supply=vec3(0.68,-0.36,-0.94);',
      'float gE; float gW;',                                                              // shell and cavity distances at the point just mapped, reused by the glow
      'vec2 map(vec3 world){',
      '  vec3 p=placed(world,1.);',
      '  float cz=cutD(p); float e=ell(p,EL); gE=e;',
      '  float vib=uA.y*0.0014*sin(atan(p.z,p.x)*26.0+uT*31.0)*sin(p.y*30.0-uT*21.0);',
      '  vec2 res=vec2(max(max(e-vib,-(e+TS)),cz),1.0);',                                   // gas-filled shell 100
      '  marked(res,1.); p=placed(world,2.);',
      '  vec3 qa=frameA(p); vec3 qb=frameB(p);',
      '  float d=min(wedge(qa,0.98,0.36),wedge(qb,0.86,0.44)); gW=d; if(d<res.x) res=vec2(d,2.0);',   // acoustic resonant cavities 300
      '  if(d<0.2){ d=min(sgens(qa,0.98,0.36),sgens(qb,0.86,0.44)); if(d<res.x) res=vec2(d,3.0); }',
      // Emitters sit within the rim. Faceplates and concentric shaft shoulders meet the support rails.
      '  marked(res,2.); p=placed(world,3.);',
      '  vec3 m=vec3(abs(p.x)-1.565,p.y,p.z);',
      '  d=(abs(m.x)+abs(m.y)*0.48+abs(m.z)*0.5-0.037)*0.56;',
      '  d=min(d,cylX(m+vec3(0.037,0.0,0.0),0.07,0.01)-0.003);',
      '  if(d<res.x) res=vec2(d,4.0);',
      '  marked(res,3.); p=placed(world,4.);',
      '  vec3 stem=vec3(p.x-sign(p.y)*AX,abs(p.y),p.z);',
      '  d=min(length(p)-0.13,ann(p,0.116,0.136,-0.024,0.024)-0.004);',
      '  d=min(d,cylY(stem-vec3(0.0,0.17,0.0),0.022,0.076));',
      '  d=min(d,cylY(stem-vec3(0.0,0.218,0.0),0.052,0.016)-0.003);',
      '  d=min(d,cylY(stem-vec3(0.0,0.119,0.0),0.038,0.017)-0.002);',
      '  if(d<res.x) res=vec2(d,5.0);',
      '  d=sdRBox(vec3(abs(p.x)-0.83,abs(p.y)-0.036,p.z),vec3(0.71,0.011,0.05),0.004);',
      '  d=min(d,sdRBox(vec3(abs(abs(p.x)-0.8)-0.609,p.y,p.z),vec3(0.027,0.052,0.054),0.006));',
      '  if(d<res.x) res=vec2(d,6.0);',
      // FIG. 1 source and cable route. Set the source back in depth to clear the lower rotating cavity.
      '  marked(res,4.); p=placed(world,5.);',
      '  d=cylX(p,0.012,1.54);',
      '  vec3 a=vec3(0.05,-0.177,-0.082); vec3 b=vec3(supply.x,-0.177,supply.z);',
      '  d=min(d,loom(p,vec3(0.03,-0.065,-0.044),a));',
      '  d=min(d,loom(p,a,b));',
      '  d=min(d,loom(p,b,vec3(supply.x,-0.63,supply.z)));',
      '  d=min(d,cylY(p-vec3(supply.x,-0.602,supply.z),0.036,0.025)-0.004);',
      '  if(d<res.x) res=vec2(d,7.0);',
      '  vec3 box=p-supply;',
      '  d=sdRBox(box,vec3(0.145,0.091,0.105),0.009);',
      '  d=min(d,cylY(vec3(box.x,abs(box.y)-0.104,box.z),0.025,0.014)-0.002);',
      '  if(d<res.x) res=vec2(d,8.0);',
      '  marked(res,5.);',
      '  return res;',
      '}',
      'float glowStep(vec3 p){ float e=gE;',
      '  if(e<0.0) return uA.z>0.01?max(0.035,gW-0.48):9.0;',
      '  return uA.y>0.01?max(e-(uA.w>0.01?1.18:0.35),0.03+0.026*e):9.0; }',
      'vec3 glow(vec3 p){',
      '  vec3 g=vec3(0.0); if(cutD(p)>0.0) return g;',
      '  float e=gE; float az=atan(p.z,p.x);',
      '  if(e>0.0&&e<1.18&&uA.y>0.0){',
      // first electromagnetic field, from the charged vibrating shell
      '    g+=vec3(0.5,0.42,1.0)*(exp(-e*24.0)*(0.4+0.6*vnoise(p*12.0+uT))*0.2+pow(0.5+0.5*sin(e*18.0-uT*8.0),12.0)*exp(-e*6.0)*0.1)*uA.y;',
      // gravitational waves: a quadrupole ripple leaving the machine
      '    g+=vec3(1.0,0.88,0.62)*pow(0.5+0.5*sin(e*10.0-uT*5.0+2.0*az),12.0)*exp(-e*2.1)*(1.0-smoothstep(0.8,1.18,e))*smoothstep(0.0,0.5,length(p.xz))*(0.3+0.7*abs(cos(az+uT*0.6)))*uA.w*0.3;',
      '  } else if(e<-TS){',
      // second field, from the ringing cavity walls; and the gas inside the shell
      '    float dw=gW;',
      '    g+=vec3(1.0,0.55,0.3)*pow(0.5+0.5*sin(dw*44.0-uT*10.0),12.0)*exp(-dw*7.0)*uA.z*0.2;',
      '    g+=vec3(0.3,0.25,0.6)*0.0015*(0.5+vnoise(p*5.0+vec3(0.0,uT*0.3,0.0)))*(0.4+uA.z);',
      '  }',
      '  return g;',
      '}',
      'vec3 lit(vec3 p, vec3 alb, vec3 n){ return ell(p,EL)<-TS*0.5 ? alb*(vec3(1.0,0.55,0.3)*uA.z*0.07+vec3(0.4,0.35,1.0)*uA.y*0.03) : vec3(0.0); }',
      'void material(float m, vec3 p, vec3 n, out vec3 alb, out float met, out float rgh, out vec3 emi){',
      '  alb=vec3(0.6); met=0.0; rgh=0.5; emi=vec3(0.0);',
      '  bool sect=uCut>0.02&&abs(cutD(p))<0.004&&n.z>0.9; float hatch=hatchF(p); float e=ell(p,EL); float az=atan(p.z,p.x);',
      '  if(m<1.5){',
      '    vec2 tile=vec2(az*20.0/TAU,p.y*3.0);',
      '    tile.x+=0.5*mod(floor(tile.y+0.5),2.0);',
      '    vec2 join=abs(fract(tile)-0.5)*vec2(length(p.xz)*0.31416,0.33333);',
      '    float seam=min(join.x,join.y);',
      '    float bolt=length(join-vec2(0.023));',
      '    float panelID=hash1(vec3(floor(tile+0.5),1.0));',
      '    if(e>-0.023){',
      '      alb=vec3(0.43,0.42,0.40); met=0.68; rgh=0.465;',
      '      float md=abs(sin(az*13.0)*sin(p.y*17.0));',
      '      emi=vec3(0.45,0.4,1.0)*md*md*uA.y*0.046*(0.6+0.4*sin(uT*29.0))+vec3(0.4,0.5,1.0)*uA.x*0.018;',
      '    } else { alb=vec3(0.16,0.177,0.205); met=0.56; rgh=0.53; }',
      '    alb*=(0.88+0.24*panelID)*(0.42+0.58*smoothstep(0.001,0.006,min(seam,abs(bolt-0.009))));',
      '    if(seam<0.012||bolt<0.008) rgh-=0.165;',
      '    if(sect){',
      '      alb=(abs(e+0.028)<0.016?vec3(0.46,0.36,0.23):vec3(0.24,0.25,0.27))*(1.0-0.14*hatch);',
      '      rgh=0.35; met=0.79; emi=alb*0.03;',
      '    }',
      '  } else if(m<2.5){',
      // Use the actual wedge profile to locate the inset face and its fasteners
      '    bool top=p.y>0.0;',
      '    vec3 q=top?frameA(p):frameB(p);',
      '    float len=top?0.98:0.86; float h=top?0.36:0.44;',
      '    float slope=h/(len+0.06);',
      '    float seam=min(min(q.x+0.06,q.y-0.24),(0.24+h-(q.x+0.06)*slope-q.y)/sqrt(1.0+slope*slope));',
      '    float x=mod(q.x+0.074,0.15)-0.075;',
      '    float bolt=length(vec2(x,seam-0.013));',
      '    alb=vec3(0.72,0.39,0.178); met=0.98; rgh=0.29;',
      '    if(abs(q.z)>0.121){',
      '      float edge=abs(seam-0.031);',
      '      if(seam>0.03) {alb=vec3(0.285,0.25,0.21); rgh=0.39;}',
      '      alb*=0.17+0.83*smoothstep(0.001,0.005,edge);',
      '      if(bolt<0.012){alb=vec3(0.61,0.625,0.64)*smoothstep(0.004,0.007,bolt); rgh=0.27;}',
      '    } else if(abs(q.z)>0.099) alb=vec3(0.28,0.285,0.295);',
      '    float mode=sin((q.x+0.06)*3.0*PI/(len+0.06))*sin((q.y-0.24)*PI/h);',
      '    float st=mode*mode;',
      '    emi=vec3(1.0,0.5,0.2)*st*uA.z*(0.05+0.16*sin(uT*8.0)*sin(uT*8.0))+vec3(0.5,0.55,1.0)*uA.x*0.015;',
      '  } else if(m<3.5){',
      '    alb=vec3(0.08,0.102,0.134); met=0.7; rgh=0.39;',
      '    vec3 local=p.y>0.0?frameA(p):frameB(p);',
      '    if(abs(local.z)<0.012) alb=vec3(0.47,0.49,0.52);',
      '    emi=vec3(0.3,0.8,1.0)*uA.z*0.13*(0.5+0.5*sin(uT*40.0));',
      '  } else if(m<4.5){',
      '    alb=vec3(0.94,0.47,0.14); met=1.0; rgh=0.29;',
      '    if(abs(p.x)<1.54) alb=vec3(0.23,0.24,0.27);',
      '    emi=vec3(1.0,0.5,0.1)*uA.y*(0.4+0.12*sin(uT*23.0));',
      '  } else if(m<5.5){',
      '    alb=vec3(0.47,0.49,0.51); met=0.96; rgh=0.25;',
      '    if(abs(p.y)<0.025||abs(abs(p.y)-0.218)<0.018) alb=vec3(0.12,0.136,0.16);',
      '    if(abs(abs(p.y)-0.07)<0.008||abs(abs(p.y)-0.128)<0.013) alb=vec3(0.8,0.41,0.12);',
      '  } else if(m<6.5){',
      '    alb=vec3(0.45,0.47,0.52); met=0.94; rgh=0.28;',
      '    float clipX=abs(abs(abs(p.x)-0.8)-0.609);',
      '    if(clipX<0.03){alb=vec3(0.102,0.11,0.117); if(length(vec2(clipX,p.y))<0.012) alb=vec3(0.69);}',
      '  } else if(m<7.5){',
      '    alb=vec3(0.46,0.23,0.1); met=0.73; rgh=0.33;',
      '    float run=abs(p.y)<0.04?1.25+abs(p.x):(p.y< -0.25?abs(p.y-supply.y):0.11+length(p.xz-supply.xz));',
      '    emi=vec3(0.25,0.95,1.0)*uA.x*(0.045+0.52*pow(0.5+0.5*sin(run*19.0-uT*9.0),5.0));',
      '  } else {',
      '    vec3 f=p-supply; alb=vec3(0.16,0.17,0.2); met=0.7; rgh=0.41;',
      '    if(f.z>0.102){',
      '      if(abs(f.x)<0.099&&abs(f.y)<0.054) alb=vec3(0.019,0.021,0.023);',
      '      if(length(abs(f.xy)-vec2(0.12,0.066))<0.01) alb=vec3(0.62);',
      '      float trace=abs(f.y-clamp(f.x*8.0,-0.027,0.027));',
      '      emi=vec3(1.0,0.6,0.18)*uA.x*(1.0-smoothstep(0.004,0.009,trace))*step(abs(f.x),0.077);',
      '    }',
      '  }',
      '}',
      // a faint grid of space behind the machine, shaken by the waves leaving it
      'vec3 bg(vec3 rd){ vec3 c=studioBg(rd,0.0,0.0); vec2 a=vec2(atan(rd.x,rd.z),asin(clamp(rd.y,-1.0,1.0)));',
      '  float l=length(a)+0.001; a+=a/l*uA.w*0.014*sin(l*30.0-uT*5.0);',
      '  vec2 f=abs(fract(a*9.0)-0.5); c+=vec3(0.14,0.24,0.5)*(1.0-smoothstep(0.0,0.01,0.5-max(f.x,f.y)))*(0.048*uA.w); return c; }'
    ].join('\n'),
    parts: [
      { n: '100', name: 'Gas-filled shell', at: [-0.78, 0.84, 0.0], cut: true, text: 'Figure 1 shows a gas-filled enclosure. The patent suggests a ceramic-metal composite. The shell depth and panel seams are inferred.' },
      { n: '105', name: 'Outer shell surface', at: [0.62, 0.85, -0.62], text: 'Electrically charged by the source 500 and vibrated by the microwave emitters, so that it gives off the first electromagnetic field.' },
      { n: '106', name: 'Inner shell surface', at: [-0.95, -0.45, -0.95], cut: true, text: 'The inside of the shell, facing the gas and the two cavities.' },
      { n: '300', name: 'Acoustic resonant cavities', at: [0.33, 0.342, 0.0], track: onWedge(1, 0.26, 0.342), cut: true, text: 'The two unequal wedges turn in opposite directions on parallel axes. The patent allows an offset between the axes. Their depth and the amount of offset are inferred.' },
      { n: '301', name: 'Cavity surface', at: [-0.185, -0.596, 0.0], track: onWedge(-1, 0.115, 0.596), cut: true, text: 'Each cavity has at least one electrically charged surface. Sound makes it vibrate, and the vibrating charge gives off the second electromagnetic field.' },
      { n: '200', name: 'Sound generators', at: [-0.035, 0.348, 0.0], track: onWedge(1, -0.105, 0.348), cut: true, text: 'Figure 1 shows sound generators on two faces of each wedge. Figure 2 shows another possible arrangement.' },
      { n: '400', name: 'Microwave emitters', at: [1.58, 0.06, 0.0], text: 'Figure 1 places these at opposite ends of the shell. The patent assigns them the task of vibrating the charged shell surface.' },
      { n: '500', name: 'Electrical source', at: [0.68, -0.36, -0.835], cut: true, text: 'Charges the shell and cavity surfaces and powers the emitters, the sound generators and the motor.' },
      { n: '600', name: 'Support structure', at: [-0.85, 0.05, 0.05], cut: true, text: 'Mounts everything and carries the two counter-spinning cavities.' },
      { n: '700', name: 'Wiring', at: [0.68, -0.203, -0.94], cut: true, text: 'The patent proposes superconducting wiring. Its Figure 3 shows wire 900 with annular emitters 950. This cutaway shows the cable route only.' },
      { n: '800', name: 'Motor / power plant', at: [0.0, 0.0, 0.13], cut: true, text: 'Turns the two cavities against each other, which the patent says keeps the machine stable.' }
    ],
    steps: [
      { d: 4, label: 'Charging', text: 'The source 500 charges the outer shell surface 105 and the cavity surfaces 301 through the wiring 700.' },
      { d: 5, label: 'First field', text: 'Microwave emitters 400 make the charged shell vibrate. It gives off the first electromagnetic field.' },
      { d: 6, label: 'Second field', text: 'Sound generators 200 set the gas-filled wedge cavities 300 ringing while the motor 800 spins them against each other. The amber patterns illustrate a possible standing wave on the charged walls.' },
      { d: 6, label: 'Gravitational waves', text: 'Pais proposes that high-frequency gravitational waves could form where the second field travels through the first. The ripples illustrate that claim.' }
    ],
    levels: function (tt, total) {
      var k = 1 - smooth(total - 0.9, total - 0.1, tt), spin = smooth(9, 13, tt) * k;
      return { A: [smooth(0.3, 2.5, tt) * k, smooth(4, 6.5, tt) * k, smooth(9.5, 12.5, tt) * k, smooth(15, 18, tt) * k], B: [spin, 0, 0], rate: [spin * 1.5, 0, 0, 0] };
    },
    rest: { A: [1, 1, 1, 1], B: [1, 0, 0], rate: [1.5, 0, 0, 0] }
  };
})();
