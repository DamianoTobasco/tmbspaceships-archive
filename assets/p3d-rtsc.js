/* Pais 3D scene 3 · Piezoelectricity-induced room temperature superconductor (US 2019/0058105 A1),
 * FIG. 2: a wire 100 with an insulator core 110 and a thin PZT (or aluminum) coating 120, a pulsed
 * current source V(t), and a helical EM coil 200 round it with its own pulsed source V*(t).
 * The application gives a micron-scale example. Thickness is exaggerated for visibility.
 * uA = (current, vibration, coil, supercurrent)  uB = (outside magnetic field, expulsion)  uC = (wire pulses, coil pulses) */
(function () {
  'use strict';
  var P3 = window.Pais3D;
  if (!P3) return;
  var smooth = P3.smooth;
  P3.scenes.rtsc = {
    title: 'Piezoelectricity-induced room temperature superconductor',
    fig: 'Figure 2 · Separate sources for wire and coil. Coating thickness is exaggerated',
    cam: { yaw: 0.43, pitch: 0.255, sway: 0.13, yawNarrow: 0.958 },
    fit: { hw: 2.34, hh: 1.42, hwNarrow: 1.97 },
    cutModes: [{ label: 'Layers peeled', cut: 1, qt: 1 }, { label: 'Whole wire', cut: 0, qt: 0 }],
    // Part anchors and displacements share scene coordinates. Separation is illustrative.
    assembly: { hw: 4.78, hh: 2.08, mode: 0, groups: [
      {"name": "Coating", "move": [2.21, 0.155, 0], "ref": "120", "members": ["120", "120a"]},
      {"name": "Core", "move": [2.16, -0.53, 0], "ref": "110", "members": ["100", "110"]},
      {"name": "Helical coil", "move": [2.18, 1.0, -0.1], "ref": "200", "members": ["200", "200a"]},
      {"name": "Wire terminals", "move": [2.18, -1.13, 0], "ref": "100a", "members": ["100a", "100b", "100c"]},
      {"name": "Leads & supplies", "move": [-2.14, -0.1, 0], "ref": "V", "members": ["V", "V*", "Va", "Vb", "V*a", "V*b"]}
    ] },
    glsl: [
      '#define FAR 14.0',
      '#define GLOWK 2.8',
      'const float HW=1.7; const float RC=0.2; const float RO=0.236; const float RH=0.42; const float PT=0.5;',   // half-length, core radius, coated radius, coil radius, coil pitch
      // the plucked wire: three half-waves that ring down after each strike
      // Zero displacement at both terminals and at each successive pulse.
      'float pluck(float x){',
      '  float wire=fract(uC.x), coil=fract(uC.y);',
      '  float kick=mix(exp(-3.0*wire)*sin(wire*TAU*3.0), exp(-3.0*coil)*sin(coil*TAU*4.0),uA.z);',
      '  return uA.y*0.045*kick*sin((x+HW)*1.5*PI/HW); }',
      'float pulse(float phase){ float f=fract(phase); return smoothstep(0.0,0.08,f)*(1.0-smoothstep(0.15,0.46,f)); }',
      // the peeled quarter: the coating is opened from x0, the core from x1
      'float peel(vec3 p, float x0){ return min(min(p.y,p.z),p.x-mix(3.0,x0,uCut)); }',
      'float helix(vec3 p){ float a=atan(p.z,p.y); float t=p.x-PT*(a/TAU+0.5); t=mod(t+0.5*PT,PT)-0.5*PT;',
      '  float ends=max(abs(p.x)-1.292,min(abs(p.x)-1.14,sign(p.x)*p.z));',
      '  return max(length(vec2(length(p.yz)-RH,t*0.983))-0.029,ends); }',
      'vec2 map(vec3 world){',
      '  vec3 p=placed(world,1.);',
      '  vec3 w=p; w.y-=pluck(p.x); float r=length(w.yz);',
      '  float d=max(max(abs(r-0.5*(RC+RO))-0.5*(RO-RC),abs(w.x)-HW),peel(w,-0.3));',       // coating 120
      '  vec2 res=vec2(d,1.0);',
      '  marked(res,1.); p=placed(world,2.);',
      '  w=p; w.y-=pluck(p.x); r=length(w.yz);',
      '  d=max(max(r-RC,abs(w.x)-HW),peel(w,0.72)); if(d<res.x) res=vec2(d,2.0);',          // insulator core 110
      '  marked(res,2.); p=placed(world,3.);',
      '  d=helix(p); if(d<res.x) res=vec2(d,3.0);',                                         // helical EM coil 200
      // Turned end caps and the crimp at the mouth of each lead
      '  marked(res,3.); p=placed(world,4.);',
      '  vec3 l=vec3(abs(p.x),p.y,p.z);',
      '  float rr=length(l.yz);',
      '  d=sdCone2(vec2(l.x-(HW+0.15),rr),0.15,RO,0.045)-0.004;',
      '  d=min(d,sdBox2(vec2(l.x-1.69,rr-0.231),vec2(0.042,0.02))-0.006);',
      '  d=min(d,cylX(l-vec3(1.985,0.0,0.0),0.067,0.033)-0.004);',
      '  if(d<res.x) res=vec2(d,4.0);',
      // Leads follow the schematic with radiused bends at the corners
      '  marked(res,4.); p=placed(world,5.);',
      '  l=vec3(abs(p.x),p.y,p.z);',
      '  vec2 b=l.xy-vec2(1.92,-0.88); b.y=-b.y;',
      '  float feed=max(abs(length(max(b,vec2(0.0)))-0.1),max(-b.x-1.74,-b.y-0.881));',
      '  vec2 u=l.xy-vec2(1.168,0.918);',
      '  float loop=max(abs(length(max(u,vec2(0.0)))-0.082),max(-u.x-0.952,-u.y-0.505));',
      '  d=length(vec2(min(feed,loop),p.z))-0.024;',
      '  d=min(d,length(l-vec3(2.017,0.0,0.0))-0.027);',
      '  d=min(d,cylY(l-vec3(1.25,0.466,0.0),0.037,0.054)-0.005);',
      '  if(d<res.x) res=vec2(d,5.0);',
      // A common instrument enclosure and coaxial jacks for V and V*
      '  vec3 box=vec3(p.x,p.y-(p.y>0.0?1.0:-0.98),p.z);',
      '  d=sdRBox(box,vec3(0.274,0.142,0.151),0.016);',
      '  d=min(d,sdRBox(box-vec3(0.0,0.0,0.145),vec3(0.264,0.132,0.021),0.011));',
      '  d=max(d,-sdRBox(box-vec3(0.0,0.0,0.177),vec3(0.2,0.096,0.022),0.01));',
      '  if(d<res.x) res=vec2(d,6.0);',
      '  box.x=l.x-0.31;',
      '  d=min(cylX(box,0.058,0.037)-0.005,cylX(box-vec3(0.043,0.0,0.0),0.035,0.06)-0.003);',
      '  if(d<res.x) res=vec2(d,7.0);',
      '  marked(res,5.);',
      '  return res;',
      '}',
      // field lines of an outside magnetic field, drawn in one slice near the left end of the wire
      'float bline(vec3 p){ float rr=dot(p.yz,p.yz); float psi=p.z*(1.0-uB.y*RO*RO/max(rr,RO*RO));',
      '  float u=(p.x+1.47)/0.022; float v=(fract(psi*4.5)-0.5)*18.0;',
      '  return exp(-u*u-v*v)*(1.0-smoothstep(0.66,1.0,abs(p.y)))*(1.0-smoothstep(0.75,0.99,abs(p.z))); }',
      // Bound the narrow field slice before entering it. Large empty-space steps used to skip lines.
      'float glowStep(vec3 p){',
      '  float field=uB.x>0.01?max(0.012,sdBox(p+vec3(1.47,0.0,0.0),vec3(0.065,1.06,1.0))):9.0;',
      '  return uA.z>0.01?min(field,max(0.04,cylX(p,0.46,1.26))):field; }',
      'vec3 glow(vec3 p){',
      '  vec3 g=vec3(0.0); float r=length(p.yz); float a=atan(p.z,p.y);',
      '  vec3 w=p; w.y-=pluck(p.x); float rw=length(w.yz);',
      '  if(rw>RO+0.01&&r<RH-0.03&&abs(p.x)<1.26){',                                         // the coil's changing magnetic field
      '    float bl=pow(0.5+0.5*sin(a*7.0),10.0)*(1.0-smoothstep(1.0,1.26,abs(p.x)));',
      '    g+=vec3(1.0,0.6,0.2)*bl*uA.z*0.25*(0.35+0.65*pow(0.5+0.5*sin(uC.y*TAU),2.0)); }',
      '  if(uB.x>0.0&&rw>RO&&abs(p.x+1.47)<0.07) g+=vec3(0.5,1.0,0.7)*bline(w)*uB.x*6.0;',
      '  if(rw>RC&&rw<RC+0.04&&peel(w,-0.3)>0.0&&peel(w,0.72)<0.0&&abs(p.x)<HW) g+=vec3(0.2,0.9,1.0)*exp(-(rw-RC)*70.0)*uA.w*0.24;',   // the wire once it is said to superconduct
      '  return g;',
      '}',
      'vec3 lit(vec3 p, vec3 alb, vec3 n){ return vec3(0.0); }',
      'void material(float m, vec3 p, vec3 n, out vec3 alb, out float met, out float rgh, out vec3 emi){',
      '  alb=vec3(0.6); met=0.0; rgh=0.5; emi=vec3(0.0);',
      '  vec3 w=p; w.y-=pluck(p.x); float r=length(w.yz); float hatch=hatchF(p);',
      '  float plane=m<1.5?-0.3:0.72;',
      '  bool sect=uCut>0.02&&abs(peel(w,plane))<0.002&&w.z>-0.002&&w.y>-0.002&&abs(w.x)<HW-0.01;',
      '  float edge=1.0-smoothstep(0.003,0.012,abs(r-RC));',                                     // the boundary between coating and core
      '  if(m<1.5){ alb=vec3(0.60,0.62,0.56); met=0.75; rgh=0.38; alb*=0.9+0.2*vnoise(w*vec3(8.0,60.0,60.0));',
      '    float pu=pulse(uC.x-(p.x+HW)*0.18); emi=vec3(0.25,0.8,1.0)*pu*uA.x*(0.098+0.07*uA.w)+vec3(0.2,0.9,1.0)*uA.w*0.05;',
      '    if(sect){ alb=vec3(0.53,0.435,0.296)*(1.0-0.17*hatch); met=0.71; rgh=0.42; emi=alb*0.03+vec3(0.2,0.95,1.0)*edge*(0.25+1.6*uA.w); } }',
      '  else if(m<2.5){ alb=vec3(0.78,0.775,0.71); rgh=0.49;',
      '    float pu=pulse(uC.x-(p.x+HW)*0.18);',
      '    if(sect) { alb=vec3(0.67,0.68,0.664)*(1.0-0.085*hatch); emi=alb*0.022+vec3(0.2,0.95,1.0)*edge*(0.25+1.6*uA.w); }',
      '    else if(r>RC-0.004) emi=vec3(0.2,0.9,1.0)*uA.w*(0.12+0.35*pu); }',                 // the exposed core surface is the boundary itself
      '  else if(m<3.5){',
      '    float travel=(p.x+1.25)/2.5;',
      '    alb=vec3(0.93,0.33,0.12); met=0.95; rgh=0.245;',
      '    emi=vec3(1.0,0.46,0.14)*uA.z*(0.02+0.56*pulse(uC.y-travel));',
      '  } else if(m<4.5){',
      '    float x=abs(p.x); float ang=atan(p.z,p.y);',
      '    alb=vec3(0.92,0.51,0.196); met=1.0; rgh=0.28;',
      '    if(x<1.739||x>1.952){ alb=vec3(0.47,0.49,0.51); rgh=0.265;',
      '      if(abs(x-1.69)<0.023||x>1.966){',
      '        float k=sin(ang*46.0+x*180.0)*sin(ang*46.0-x*180.0);',
      '        alb*=0.63+0.35*k; rgh+=0.14;',
      '      }',
      '    }',
      '    if(abs(x-1.744)<0.008||abs(x-1.931)<0.006){alb*=0.15; rgh=0.46;}',
      '  } else if(m<5.5){',
      '    bool upper=p.y>0.32;',
      '    alb=upper?vec3(0.46,0.082,0.023):vec3(0.024,0.07,0.14); rgh=0.5;',
      '    if(upper&&p.y<0.531){alb=vec3(0.67,0.38,0.142); met=0.92; rgh=0.24;}',
      '    float span=upper?1.25:2.02; float height=upper?1.0:0.98;',
      '    float path=(abs(p.x)+height-abs(p.y))/(span+height-(upper?RH:0.0));',
      '    float t=upper?uC.y:uC.x;',
      '    float signal=pulse(t-(p.x<0.0?path-1.0:1.0-path)*0.53-(p.x>0.0&&!upper?2.0*HW*0.18:0.0));',
      '    emi=(upper?vec3(1.0,0.5,0.15)*uA.z:vec3(0.2,0.7,1.0)*uA.x)*(0.035+signal*0.36);',
      '  } else if(m<6.5){',
      '    bool top=p.y>0.0;',
      '    vec2 f=p.xy-vec2(0.0,top?1.0:-0.98);',
      '    alb=vec3(0.145,0.16,0.18); met=0.82; rgh=0.38;',
      '    if(p.z>0.145){',
      '      float fastener=length(abs(f)-vec2(0.231,0.104));',
      '      if(fastener<0.013) alb=vec3(0.56)*smoothstep(0.003,0.008,fastener);',
      '      if(sdBox2(f,vec2(0.196,0.093))<0.0){',
      '        float lv=top?uA.z:uA.x; float ph=top?uC.y:uC.x;',
      '        float sq=sin(f.x*(top?34.0:22.0)-ph*TAU);',
      '        float ln=min(abs(f.y-sign(sq)*0.042),max(abs(sq)*0.032,abs(f.y)-0.042));',
      '        vec2 grid=abs(fract(f*24.0)-0.5);',
      '        alb=vec3(0.006,0.012,0.018); met=0.28; rgh=0.16;',
      '        emi=(top?vec3(1.0,0.49,0.145):vec3(0.24,0.75,1.0))*(0.022+step(0.45,max(grid.x,grid.y))*0.038+lv*(1.0-smoothstep(0.003,0.006,ln)));',
      '      }',
      '    } else if(abs(p.z-0.113)<0.006||abs(p.z+0.104)<0.006) alb*=0.17;',
      '    else if(abs(f.x)<0.189&&abs(p.z)<0.08&&abs(f.y)>0.119) alb*=0.15+0.85*step(0.5,fract(f.x*37.0));',
      '  } else {',
      '    float x=abs(p.x);',
      '    alb=vec3(0.62,0.63,0.65); met=1.0; rgh=0.27;',
      '    if(x>0.351){alb=vec3(0.028)*mix(1.0,3.0,step(0.5,fract(x*54.0))); met=0.1; rgh=0.58;}',
      '    else if(abs(x-0.315)<0.017) alb=vec3(0.74,0.42,0.136);',
      '  }',
      '}',
      'vec3 bg(vec3 rd){ return studioBg(rd,0.0,0.0); }'
    ].join('\n'),
    parts: [
      { n: '100', name: 'Wire', at: [-1.2, 0.2, 0.13], text: 'The application proposes that pulsed current and vibration could induce superconductivity in the coated wire at room temperature.' },
      { n: '120', name: 'Coating', at: [-0.05, 0.218, 0.0], cut: true, text: 'Figure 2 shows a lead zirconate titanate (PZT) coating. The application gives a micron-scale example and allows thicker films. The model exaggerates this layer.' },
      { n: '110', name: 'Insulator core', at: [1.0, 0.1, 0.0], cut: true, text: 'The proposed core is an insulating polymer such as Teflon. Pais places the hypothetical supercurrent at the interface with the coating.' },
      { n: '200', name: 'Helical EM coil', at: [0.25, 0.42, 0.02], text: 'Wound round the wire and pulsed at a different frequency, to add a strong changing magnetic field and excite non-linear vibration. It can be made of the same wire.' },
      { n: 'V', name: 'Pulsed current source V(t)', at: [0.0, -0.98, 0.17], text: 'Feeds the wire through the lower circuit in Figure 2. The source enclosure and displayed waveform are illustrative.' },
      { n: 'V*', name: 'Pulsed current source V*(t)', at: [0.0, 1.0, 0.16], text: 'Feeds the coil through the upper circuit in Figure 2. The filing specifies a different frequency from the wire, without a fixed ratio.' }
    ],
    steps: [
      { d: 4, label: 'Pulsed current', text: 'The lower source V(t) pulses the wire 100. Blue highlights follow the lower circuit. The motion and pulse timing are illustrative.' },
      { d: 5, label: 'Vibration', text: 'Pais proposes using polarized PZT to vibrate the wire. The animation exaggerates the motion to make it visible.' },
      { d: 5, label: 'Coil', text: 'Amber highlights follow the upper circuit from V*(t) through the winding. The application proposes pulsing the coil independently of the wire.' },
      { d: 7, label: 'Supercurrent', text: 'The glow illustrates the proposed supercurrent along the coating and core interface. The curved field lines illustrate the Meissner effect the application predicts.' }
    ],
    levels: function (tt, total) {
      var k = 1 - smooth(total - 0.9, total - 0.1, tt), cur = smooth(0.3, 2, tt) * k;
      return { A: [cur, smooth(4, 5.5, tt) * k, smooth(9, 11, tt) * k, smooth(15, 17, tt) * k],
               B: [smooth(14.2, 15.2, tt) * k, smooth(16.4, 18.6, tt) * k, 0], rate: [0.25 + cur * 0.9, 0.8, 0, 0] };
    },
    rest: { A: [1, 1, 1, 1], B: [1, 1, 0], rate: [1.15, 0.8, 0, 0] }
  };
})();
