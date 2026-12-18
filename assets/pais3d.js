/* Interactive reconstructions of the Pais filings and TMB drawings.
 *
 * No libraries and no downloads: every model is a signed-distance scene ray-marched in one
 * WebGL fragment shader (metal, ceramic, plasma glow, soft shadows), so it works offline and
 * inside the hosted copy alike. The scene, parts list and step sequence interpret each source.
 * Individual scenes identify the reference marks or archive labels used.
 * What is shown is the machine as claimed. None of the effects has been demonstrated.
 *
 * This file is the engine. The scenes register themselves from p3d-<key>.js (key as in patents.js):
 *   Pais3D.scenes.craft = { title, fig, cam, fit, glsl, parts, steps, levels, rest, cutModes }
 *
 *   window.Pais3D.ok                 WebGL is available
 *   window.Pais3D.create(host, key, { compact })  mounts the viewer in host; returns { start, stop, resize, destroy }
 *                                    compact: no parts list beside it (for the page header)
 * Viewing: drag turns the model · pinch, Ctrl/⌘ + scroll, double-click or the + − buttons zoom toward that
 *          spot · Shift-drag, right-drag or two fingers pan · clicking a part zooms in on it
 *   ?p3d=time,yaw,pitch,cutMode      freezes every model in that state (for checking a view)
 *
 * A scene's GLSL defines FAR and GLOWK and these functions:
 *   vec2  map(vec3 p)                       distance, material id (> 0)
 *   vec3  glow(vec3 p)                      light given off by gas, plasma and fields at p
 *   float glowStep(vec3 p)                  longest step allowed at p (small inside glowing volumes)
 *   vec3  lit(vec3 p, vec3 alb, vec3 n)     extra light on a surface (plasma light and the like)
 *   void  material(float m, vec3 p, vec3 n, out vec3 alb, out float met, out float rgh, out vec3 emi)
 *   vec3  bg(vec3 rd)
 * Uniforms: uT time · uCut 0 closed … 1 cut open · uA, uB.xyz levels from scene.levels(t) ·
 *           uB.w 1 while the first cut mode's second plane is in · uC running phases (∫ rate dt)
 */
(function () {
  'use strict';
  var still = /[?&]still=1\b/.test(location.search);
  var reduce = still || !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function smooth(e0, e1, x) { var k = clamp((x - e0) / (e1 - e0), 0, 1); return k * k * (3 - 2 * k); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* ════════════ shader: shared head, per-scene body, shared ray-marcher ════════════ */
  var HEAD = [
    'precision highp float;',
    'uniform vec2 uRes; uniform float uT; uniform vec3 uRo, uRi, uUp, uFw; uniform float uFl; uniform float uOrtho;',
    'uniform float uCut; uniform vec4 uA; uniform vec4 uB; uniform vec4 uC; uniform float uFar;',
    'const float PI=3.14159265; const float TAU=6.2831853;',
    'float hash1(vec3 p){ p=fract(p*0.3183099+0.1); p*=17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }',
    'float vnoise(vec3 x){ vec3 i=floor(x); vec3 f=fract(x); f=f*f*(3.0-2.0*f);',
    '  return mix(mix(mix(hash1(i),hash1(i+vec3(1,0,0)),f.x), mix(hash1(i+vec3(0,1,0)),hash1(i+vec3(1,1,0)),f.x),f.y),',
    '             mix(mix(hash1(i+vec3(0,0,1)),hash1(i+vec3(1,0,1)),f.x), mix(hash1(i+vec3(0,1,1)),hash1(i+vec3(1,1,1)),f.x),f.y),f.z); }',
    'mat2 rot(float a){ float c=cos(a), s=sin(a); return mat2(c,-s,s,c); }',
    'float sdBox(vec3 p, vec3 b){ vec3 q=abs(p)-b; return length(max(q,0.0))+min(max(q.x,max(q.y,q.z)),0.0); }',
    'float sdRBox(vec3 p, vec3 b, float r){ return sdBox(p,b-r)-r; }',
    'float sdBox2(vec2 p, vec2 b){ vec2 q=abs(p)-b; return length(max(q,0.0))+min(max(q.x,q.y),0.0); }',
    'float ndot(vec2 a, vec2 b){ return a.x*b.x-a.y*b.y; }',
    'float sdRhombus(vec2 p, vec2 b){ p=abs(p); float h=clamp(ndot(b-2.0*p,b)/dot(b,b),-1.0,1.0);',
    '  float d=length(p-0.5*b*vec2(1.0-h,1.0+h)); return d*sign(p.x*b.y+p.y*b.x-b.x*b.y); }',
    // ring with a rectangular section, around the y axis: radius r0..r1, height y0..y1
    'float ann(vec3 p, float r0, float r1, float y0, float y1){ return sdBox2(vec2(length(p.xz)-0.5*(r0+r1), p.y-0.5*(y0+y1)), vec2(0.5*(r1-r0),0.5*(y1-y0))); }',
    // cylinder along x: radius r, half-length h
    'float cyl2(vec2 d){ return min(max(d.x,d.y),0.0)+length(max(d,0.0)); }',
    'float cylX(vec3 p, float r, float h){ return cyl2(vec2(length(p.yz)-r, abs(p.x)-h)); }',
    'float cylY(vec3 p, float r, float h){ return cyl2(vec2(length(p.xz)-r, abs(p.y)-h)); }',
    'float cylZ(vec3 p, float r, float h){ return cyl2(vec2(length(p.xy)-r, abs(p.z)-h)); }',
    // cone frustum in (along-axis, radius) space: radius r1 at a=-h, r2 at a=+h
    'float sdCone2(vec2 q, float h, float r1, float r2){ vec2 k1=vec2(r2,h); vec2 k2=vec2(r2-r1,2.0*h);',
    '  vec2 ca=vec2(q.y-min(q.y,(q.x<0.0)?r1:r2), abs(q.x)-h); vec2 cb=vec2(q.y,q.x)-k1+k2*clamp(dot(k1-vec2(q.y,q.x),k2)/dot(k2,k2),0.0,1.0);',
    '  float s=(cb.x<0.0&&ca.y<0.0)?-1.0:1.0; return s*sqrt(min(dot(ca,ca),dot(cb,cb))); }',
    'float sdTorus2(vec2 q, float R, float r){ return length(q-vec2(0.0,R))-r; }',
    // a wire-mesh box: the faces sit half a cell away from the grid planes, so each face is a mesh
    'float cage(vec3 p, vec3 b, float n, float w){ float s=abs(sdBox(p,b))-w; vec3 f=(floor(b*n)+0.5)/b;',
    '  vec3 g=abs(fract(p*f+0.5)-0.5)/f; return max(s, min(min(g.x,g.y),g.z)-w); }',
    'float hatchF(vec3 p){ return smoothstep(0.35,0.5,abs(fract((p.x+p.y+p.z)*42.0)-0.5)); }',
    // Travelling specks and grid distortion belong to the claimed effects, not the studio.
    `vec3 studioBg(vec3 rd, float travel, float speed) {
      if (speed<.01) return vec3(0.);
      vec2 q=vec2(atan(rd.x,rd.z)*12.,rd.y*25.+travel);
      float h=hash1(vec3(floor(q),3.));
      vec2 f=fract(q)-vec2(h,fract(h*7.3));
      f.y/=1.+speed*9.;
      return vec3(.3,.55,.8)*(1.-smoothstep(.0,.016,length(f)))*step(.76,h)*.15*speed;
    }`
  ].join('\n');

  // A studio rig in world space. Roughness widens the softboxes and reflections
  // rotate over the surfaces as the viewer moves. Work in linear light until output.
  var MAIN = `
    vec3 calcNormal(vec3 p) {
      const vec2 e=vec2(1.,-1.)*.00065;
      return normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x);
    }
    float softShadow(vec3 p,vec3 l){
      float visibility=1., t=.006;
      for(int i=0;i<23;i++){
        float d=map(p+l*t).x;
        visibility=min(visibility,7.*d/t);
        t+=clamp(d,.005,.24);
        if(visibility<.01||t>3.)break;
      }
      return smoothstep(.0,1.,visibility);
    }
    float calcAO(vec3 p, vec3 n) {
      float o=0., h=.009;
      for(int i=0;i<5;i++){
        o+=clamp(1.-map(p+n*h).x/h,0.,1.);
        h*=2.6;
      }
      return exp(-o*.49);
    }
    float panel(vec3 r, vec3 dir, vec3 across, vec2 extent, float b){
      float facing=dot(r,dir);
      vec2 q=abs(vec2(dot(r,across),dot(r,cross(dir,across))));
      vec2 f=1.-smoothstep(extent-b,extent+b,q);
      return f.x*f.y*smoothstep(0.,.33,facing);
    }
    vec3 studio(vec3 r, float rough) {
      float b=.026+rough*rough*.54;
      vec3 c=mix(vec3(.026,.031,.04),vec3(.21,.255,.31),smoothstep(-.08,.8,r.y));
      c+=vec3(.105,.11,.13)*(1.-smoothstep(-.78,-.26,r.y));
      c+=vec3(1.,.965,.89)*panel(r,vec3(0.,.882,.471),vec3(1.,0.,0.),vec2(.88,.245),b)*3.25;
      c+=vec3(.86,.94,1.)*panel(r,vec3(-.94,0.,.342),vec3(0.,1.,0.),vec2(.74,.2),b)*2.45;
      c+=vec3(1.,.84,.65)*panel(r,vec3(.94,0.,.342),vec3(0.,1.,0.),vec2(.72,.125),b)*1.55;
      c+=vec3(.68,.815,1.)*panel(r,vec3(0.,.46,-.888),vec3(1.,0.,0.),vec2(.93,.17),b)*4.;
      c+=vec3(.83,.9,1.)*panel(r,vec3(0.,-.48,.877),vec3(1.,0.,0.),vec2(.85,.052),b)*1.12;
      return mix(c,vec3(.29,.31,.35),rough*rough*.67);
    }
    // Cone trace visibility along the reflection. The cone broadens with the finish,
    // keeping walls of recesses from reflecting the full studio through other parts.
    float glossVisibility(vec3 p, vec3 r, float rough){
      float visibility=1., t=.012;
      for(int i=0; i<9; i++){
        float h=map(p+r*t).x;
        float cone=.002+(.12+rough*.77)*t;
        visibility=min(visibility,h/cone);
        if(visibility<.04 || t>.83)break;
        t+=clamp(h,.012,.25);
      }
      return smoothstep(.01,1.,visibility);
    }
    // Grain is anchored in part coordinates. Blend lathe lines on turned
    // surfaces with a finer abrasive finish on end faces and milled panels.
    void finish(vec3 p, float m, float footprint, inout vec3 n, inout vec3 base, inout float rough,float metal){
      float axisWeight=abs(n.x);
      vec3 q=p+vec3(.6,.1,.8)*m;
      vec3 tangent=normalize(mix(vec3(1.,0.,0.),vec3(0.,1.,0.),smoothstep(.66,.96,axisWeight)));
      tangent=normalize(tangent-dot(n,tangent)*n);
      vec3 bitangent=cross(n,tangent);
      float along=mix(p.x,length(p.yz),smoothstep(.75,.96,axisWeight));
      float amp=1.-smoothstep(.003,.018,footprint);
      float turn=vnoise(vec3(along*176.,p.yz*4.))-.5;
      float brush=vnoise(q*vec3(9.,152.,133.))-.5;
      float grit=vnoise(q*247.)-.5;
      float haze=vnoise(q*13.)-.5;
      float fine=mix(brush,turn,.58)+grit*.56;
      float striation=(fine+turn*.42)*amp;
      base*=1.+haze*.085+amp*grit*.1+striation*(.056+.21*metal);
      rough=clamp(rough+striation*.13+grit*.07*amp+haze*.074,.12,.9);
      n=normalize(n+(tangent*striation+bitangent*(grit*.39+brush*.22)*amp)*(.019+.047*metal));
    }
    float specular(vec3 n,vec3 v,vec3 l,float rough){
      vec3 h=normalize(v+l);
      float nh=max(dot(n,h),0.),nv=max(.01,dot(n,v)),nl=max(.0,dot(n,l));
      float a=rough*rough+.038, a2=a*a;
      float k=.5*a;
      float d=nh*nh*(a2-1.)+1.;
      return .08*a2*nl/(d*d*mix(nv,1.,k)*mix(nl,1.,k));
    }
    vec3 grade(vec3 c){
      c=max(c,vec3(0.));
      return pow(clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.),vec3(.454545));
    }
    void main(){
      vec2 uv=(gl_FragCoord.xy-.5*uRes)/uRes.y;
      // In side section the rays stay parallel, so depths do not change scale.
      vec3 offset=uRi*uv.x+uUp*uv.y;
      vec3 origin=uRo+offset*uOrtho;
      vec3 rd=uOrtho>0. ? uFw : normalize(offset+uFw*uFl);
      float t=.001, m=-1.;
      vec3 vol=vec3(0.);
      for(int i=0;i<174;i++){
        vec3 p=origin+rd*t;
        vec2 h=map(p);
        #ifdef EXPLODED
        float cap=10.;
        #else
        float cap=glowStep(p);
        vol+=glow(p)*clamp(min(h.x,cap),.002,.12);
        #endif
        if(h.x<.00015*t+.00009){m=h.y; t+=max(.0,h.x)*.68;break;}
        t+=min(h.x*.95,cap);
        if(t>uFar)break;
      }
      vec3 col;
      if(m>0.){
        vec3 p=origin+rd*t;
        vec3 n=calcNormal(p);
        vec3 alb,emi; float met,rgh;
        vec3 localPoint=p;
        #ifdef EXPLODED
        localPoint=placed(p,floor(m/32.));
        m=mod(m,32.);
        #endif
        material(m,localPoint,n,alb,met,rgh,emi);
        vec3 l=normalize(vec3(-.42,.81,.55)), v=-rd;
        float ao=calcAO(p,n);
        float sh=dot(n,l)>.0?softShadow(p+n*.002,l):0.;
        #ifdef EXPLODED
        vec3 scatter=vec3(0.);
        emi=vec3(0.);
        #else
        vec3 scatter=lit(p,alb,n);
        #endif
        finish(localPoint,m,(uOrtho>0.?uOrtho:t/uFl)/uRes.y,n,alb,rgh,met);
        vec3 r=reflect(rd,n);
        float fre=pow(1.-clamp(dot(n,v),.0,1.),5.);
        vec3 f0=mix(vec3(.042),alb,met);
        vec3 f=f0+(max(vec3(1.-rgh),f0)-f0)*fre;
        float key=max(0.,dot(n,l))*sh;
        vec3 edge=normalize(vec3(.32,.61,-.84));
        float rim=max(0.,dot(n,edge));
        vec3 fill=mix(vec3(.092,.101,.12),vec3(.3,.345,.4),n.y*.5+.5);
        vec3 diffuse=alb*(1.-met*.92)*(fill*ao+key*vec3(1.5,1.42,1.32)+rim*ao*vec3(.51,.65,.74));
        float visible=met>.25 ? glossVisibility(p+n*.004,r,rgh) : 1.;
        vec3 reflected=mix(fill*.53,studio(r,rgh),.18+.82*visible)*f*ao*mix(.63,1.,sh);
        reflected+=f*(vec3(1.,.95,.88)*specular(n,v,l,rgh)*sh+vec3(.68,.8,1.)*specular(n,v,edge,rgh)*ao*.76);
        col=(diffuse+reflected)*.87+emi*.84+scatter*.65;
      } else col=bg(rd);
      col=grade(col+vol*GLOWK*.84);
      // Premultiplied highlights composite over the same backdrop as the static preview.
      float alpha=m>0.?1.:max(col.r,max(col.g,col.b));
      gl_FragColor=vec4(col,alpha);
    }`;

  // Each distance-field group is evaluated in its own translated coordinates.
  // Tag the nearest material with the group until we compute the surface finish.
  // The normal viewer compiles out all translations and material tagging.
  function sceneShader(scene, exploded) {
    const idle = '#define placed(pt,idx) (pt)\n#define marked(h,idx)\n';
    let prelude = idle;
    if (exploded) {
      const offsets = scene.assembly.groups.map((group,i) =>
        'if (index < '+(i+1.5)+') return vec3('+group.move.map(x=>x.toFixed(5)).join(',')+') * uSpread;'
      ).join('\n');
      prelude = `#define EXPLODED
        uniform float uSpread;
        vec3 offsetFor(float index) {
          ${offsets}
          return vec3(0.);
        }
        vec3 placed(vec3 pt,float index) {
          vec3 delta=offsetFor(index);
          ${scene.assembly.radial ? 'delta = abs(pt.x)>abs(pt.y) ? vec3(sign(pt.x)*delta.x,0.,0.) : vec3(0.,sign(pt.y)*delta.x,0.);' : ''}
          return pt-delta;
        }
        void marked(inout vec2 h, float index) { if (h.y<32.) h.y+=32.*index; }
      `;
    }
    return HEAD+'\n'+prelude+'\n'+scene.glsl+'\n'+MAIN;
  }

  var VERT = 'attribute vec2 a; void main(){ gl_Position=vec4(a,0.0,1.0); }';
  var SCENES = {};
  var CUT_MODES = [{ label: 'Quarter cut', cut: 1, qt: 1 }, { label: 'Half section', cut: 1, qt: 0 }, { label: 'Closed', cut: 0, qt: 0 }];

  /* ════════════ WebGL plumbing ════════════ */
  function testGL() {
    try { var c = document.createElement('canvas'); return !!(c.getContext('webgl') || c.getContext('experimental-webgl')); } catch (e) { return false; }
  }
  function program(gl, fragSrc) {
    function sh(type, src) {
      var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { var log = gl.getShaderInfoLog(s); gl.deleteShader(s); throw new Error(log); }
      return s;
    }
    var p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fragSrc));
    gl.bindAttribLocation(p, 0, 'a');
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    return p;
  }

  // WebGL multisampling cannot see edges inside a distance field. Resolve high
  // contrast diagonals in a second pass, leaving low contrast metal grain intact.
  const RESOLVE = `
    precision highp float;
    uniform sampler2D frame;
    uniform vec2 pixel;
    const vec4 lum = vec4(.265,.55,.115,.07);
    void main(){
      vec2 uv=gl_FragCoord.xy*pixel;
      vec4 mid=texture2D(frame,uv);
      float c=dot(mid,lum);
      float nw=dot(texture2D(frame,uv+vec2(-1.,1.)*pixel),lum);
      float ne=dot(texture2D(frame,uv+pixel),lum);
      float sw=dot(texture2D(frame,uv-pixel),lum);
      float se=dot(texture2D(frame,uv+vec2(1.,-1.)*pixel),lum);
      float lo=min(c,min(min(nw,ne),min(sw,se)));
      float hi=max(c,max(max(nw,ne),max(sw,se)));
      if(hi-lo<max(.048,hi*.115)){gl_FragColor=mid;return;}
      vec2 edge=vec2(nw+ne-sw-se,nw+sw-ne-se);
      float spread=max(.016,(ne+nw+se+sw)*.045);
      edge=clamp(edge/(min(abs(edge.x),abs(edge.y))+spread),-5.,5.)*pixel;
      vec4 pair=.5*(texture2D(frame,uv-edge/6.)+texture2D(frame,uv+edge/6.));
      vec4 wide=.5*pair+.25*(texture2D(frame,uv-edge*.5)+texture2D(frame,uv+edge*.5));
      float value=dot(wide,lum);
      gl_FragColor=mix(mid,value<lo||value>hi?pair:wide,.88);
    }`;

  function icon(name) {
    const paths = {
      power: 'M12 2v10m-5-7a9 9 0 1 0 10 0',
      zoom: 'M5 12h14M12 5v14', minus: 'M5 12h14',
      reset: 'M3 4v6h6M3.5 10a8.5 8.5 0 1 1 1.1 7',
      expand: 'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
      shrink: 'M9 3v6H3m18 0h-6V3M3 15h6v6m6 0v-6h6',
      pause: 'M7 5h3v14H7zm7 0h3v14h-3z', play: 'M7 4l13 8-13 8Z',
      up: 'm6 15 6-6 6 6', down: 'm6 9 6 6 6-6',
      orbit: 'M5 16C.5 14 .5 10 6 8s16-1 16 4-8.5 5.7-12 5m3-3-3 3 3 3M8 7a5 5 0 0 1 9 4M9 11v.01',
      cut: 'm12 2 10 5-10 5L2 7Zm-10 10 10 5 10-5M2 17l10 5 10-5',
      pins: 'M3 4h9l9 9-8 8-10-10Zm4 4h1v1H7Z', x: 'M6 6l12 12M18 6 6 18'
    };
    return '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + paths[name] + '"/></svg>';
  }
  function tool(action, name, label) {
    return '<button type="button" data-p3d="' + action + '" title="' + label + '" aria-label="' + label + '">' + icon(name) + '</button>';
  }
  function keepButton(compact) {
    return '<button class="keep-on' + (compact ? '' : ' p3d-btn') + '" type="button" data-p3d="keep" aria-pressed="false">' + icon('power') + 'Keep on</button>';
  }
  function studioControls(modes) {
    return '<div class="camera-tools">' + tool('zin','zoom','Zoom in') + tool('zout','minus','Zoom out') +
      tool('reset','reset','Reset view') + tool('expand','expand','Expand viewer') + '</div>' +
      '<div class="transport">' + keepButton(true) + '<div class="playback">' + tool('run','pause','Pause animation') +
      '<button type="button" class="step-open" data-p3d="steps" aria-expanded="false"><span class="step-label"></span>' + icon('up') + '</button></div></div>' +
      '<span class="orbit-hint">' + icon('orbit') + 'Drag to rotate</span>' +
      '<div class="display-tools"><button type="button" aria-pressed="false" data-p3d="labels" aria-label="Labels" title="Show or hide part labels">' + icon('pins') + 'Labels</button>' +
      '<label class="cut-select">' + icon('cut') + '<span data-p3d="cut"></span>' + icon('down') +
      '<select aria-label="Section view">' + modes.map(function(m,i){return '<option value="' + i + '">' + esc(m.label) + '</option>';}).join('') +
      '<option value="lite">Static view</option></select></label></div>';
  }

  function create(host, key, opts) {
    var S = SCENES[key];
    if (!S || !host) return null;
    var compact = !!(opts && opts.compact);
    host.classList.toggle('p3d-compact', compact);
    var guide, guideChange = false;
    var named = compact && window.ComponentGuide && window.ComponentData[key];
    var exploded = !!(compact && opts.exploded && S.assembly);
    var catalog = named ? window.ComponentGuide.parts(key,S.parts) : S.parts;
    var parts = catalog;
    if (exploded) {
      host.classList.add('exploded');
      const records = new Map(catalog.map(p => [p.n,p]));
      parts = S.assembly.groups.map((group,i) => {
        const ref = records.get(group.ref);
        const at = group.at || ref.at;
        const move = S.assembly.radial && Math.abs(at[1]) > Math.abs(at[0]) ?
          [0,Math.sign(at[1])*group.move[0],0] : group.move;
        return {n:String.fromCharCode(65+i),name:group.name,short:group.name,at,move,
          text:'Select a component to inspect it in the assembled model.',
          members:group.members.map(n => records.get(n))};
      });
    }
    var MODES = S.cutModes || CUT_MODES;
    var defaultMode = exploded ? S.assembly.mode : S.defaultMode || 0, initial = MODES[defaultMode];
    var total = S.steps.reduce(function (a, s) { return a + s.d; }, 0);
    host.innerHTML =
      '<div class="p3d-stage">' +
        '<canvas class="p3d-cv" role="img" aria-label="3D model of the ' + esc(S.title.toLowerCase()) + ', built from ' + esc(S.from || 'the source description') + '"></canvas>' +
        '<div class="p3d-pins" aria-hidden="true">' + parts.map(function (p, i) { return '<button type="button" class="p3d-pin" data-part="' + i + '" tabindex="-1">' + esc(p.n) + '</button>'; }).join('') + '</div>' +
        (compact ? studioControls(MODES) : '<div class="p3d-ctl">' + keepButton(false) +
          '<button type="button" class="p3d-btn" data-p3d="cut" aria-pressed="true" title="Switch the cutaway view">' + esc(initial.label) + '</button>' +
          '<button type="button" class="p3d-btn" data-p3d="run" aria-pressed="true">Running</button>' +
          '<button type="button" class="p3d-btn" data-p3d="reset">Reset view</button>' +
          '<span class="p3d-zoom"><button type="button" class="p3d-btn" data-p3d="zout" aria-label="Zoom out" title="Zoom out">−</button>' +
          '<button type="button" class="p3d-btn" data-p3d="zin" aria-label="Zoom in" title="Zoom in">+</button></span>' +
        '</div>') +
        '<p class="p3d-load">Building the 3D model…</p>' +
        '<div class="p3d-steps">' + (compact ? '<div class="step-heading">Concept sequence' + tool('steps','x','Close sequence') + '</div>' : '') +
        '<div class="p3d-dots" role="tablist" aria-label="How it is claimed to work">' +
          S.steps.map(function (s, i) { return '<button type="button" role="tab" data-step="' + i + '" aria-selected="false"><b>' + (i + 1) + '</b><span>' + esc(s.label) + '</span><i></i></button>'; }).join('') +
        '</div><p class="p3d-cap"></p>' +
        (compact ? '<p class="concept-note">' + esc(S.claim || S.fig + '. Motion and fields illustrate the patent’s proposal.') + '</p>' : '') + '</div>' +
        (compact ? '<p class="p3d-detail"></p>' : '') +
      '</div>' +
      (compact ? '' : '<aside class="p3d-legend">' +
        '<h4>Parts <small>' + esc(S.partsNote || 'numbered as in the patent') + '</small></h4>' +
        '<ol>' + S.parts.map(function (p, i) { return '<li><button type="button" data-part="' + i + '"><b>' + esc(p.n) + '</b><span>' + esc(p.name) + '</span></button></li>'; }).join('') + '</ol>' +
        '<p class="p3d-detail"></p>' +
        '<p class="p3d-note">' + esc(S.fig) + '. Drag to turn it; pinch, double-click or use + and − to zoom; click a part to zoom in on it. ' + esc(S.claim || 'This animation illustrates the patent’s proposed effects. It does not verify performance.') + '</p>' +
      '</aside>');
    var stage = host.querySelector('.p3d-stage'), cv = host.querySelector('.p3d-cv');
    var pins = Array.prototype.slice.call(host.querySelectorAll('.p3d-pin'));
    var rows = Array.prototype.slice.call(host.querySelectorAll('.p3d-legend li button'));
    var dots = Array.prototype.slice.call(host.querySelectorAll('.p3d-dots button'));
    var cap = host.querySelector('.p3d-cap'), detail = host.querySelector('.p3d-detail'), load = host.querySelector('.p3d-load');
    var cutBtn = host.querySelector('[data-p3d="cut"]'), runBtn = host.querySelector('[data-p3d="run"]');
    var keepBtn = host.querySelector('[data-p3d="keep"]');
    var selectCut = host.querySelector('.cut-select select');
    var stepOpen = host.querySelector('.step-open'), stepLabel = host.querySelector('.step-label');
    var pinBox = host.querySelector('.p3d-pins'), stepBox = host.querySelector('.p3d-steps');
    var spreadControl;
    if (exploded) {
      stage.querySelector('.transport').hidden = true;
      stage.querySelector('.cut-select').hidden = true;
      stage.insertAdjacentHTML('beforeend',
        '<label class="spread-control">Separation <input type="range" min="0" max="100" value="100" step="1" aria-label="Assembly separation"><output>100%</output></label>');
      spreadControl = stage.querySelector('.spread-control input');
      spreadControl.addEventListener('input', function() {
        st.spread = Number(spreadControl.value)/100;
        spreadControl.nextElementSibling.textContent = spreadControl.value+'%';
        if (opts.onSpread) opts.onSpread(spreadControl.value);
        poke();
      });
    }
    if (compact) {
      selectCut.addEventListener('change', function () {
        if (selectCut.value === 'lite') { if (opts.onLite) opts.onLite(); return; }
        setCut(+selectCut.value);
      });
      cutBtn.textContent = initial.label;
      pinBox.hidden = true;
      stepBox.hidden = true;
    }
    function labelParts(show, user) {
      if (guide) guide.show(show);
      if (user && opts && opts.onLabels) opts.onLabels(show);
      pinBox.hidden = !show;
      pinBox.setAttribute('aria-hidden',String(!show));
      if (compact) host.querySelector('[data-p3d="labels"]').setAttribute('aria-pressed',String(show));
      pins.forEach(function(el,i) {
        el.title = parts[i].name;
        el.setAttribute('aria-label',parts[i].n + ' · ' + parts[i].name);
        el.tabIndex = show ? 0 : -1;
      });
      if (!show && st.sel >= 0) { select(st.sel); home(); }
      poke();
    }
    function steps(open) {
      stepBox.hidden = !open;
      stepOpen.setAttribute('aria-expanded',String(open));
      poke();
    }
    function playState() {
      var label = st.run ? 'Pause animation' : 'Play animation';
      runBtn.title = label;
      runBtn.setAttribute('aria-label',label);
      runBtn.setAttribute('aria-pressed',String(st.run));
      if (compact) runBtn.innerHTML = icon(st.run ? 'pause':'play');
      else runBtn.textContent = st.run ? 'Pause' : 'Play';
    }
    function keepState() {
      keepBtn.setAttribute('aria-pressed',String(st.keep));
      keepBtn.title = st.keep ? 'Return to the automatic sequence' : 'Run continuously at the fully active stage';
    }
    function setKeep(on) {
      if (st.keep === on) return;
      st.keep = on;
      if (on) st.run = true;
      st.step = -1;
      keepState();
      playState();
      if (opts && opts.onKeep) opts.onKeep(on);
      poke();
    }
    function expand(on) {
      var b = host.querySelector('[data-p3d="expand"]');
      host.classList.toggle('expanded',on);
      document.body.classList.toggle('inspecting-model',on);
      b.title = on ? 'Exit expanded view' : 'Expand viewer';
      b.setAttribute('aria-label',b.title);
      b.innerHTML = icon(on ? 'shrink':'expand');
      if (on) {
        host.setAttribute('role','dialog');
        host.setAttribute('aria-modal','true');
        host.setAttribute('aria-label',S.title);
      } else {
        host.removeAttribute('role');
        host.removeAttribute('aria-modal');
        host.removeAttribute('aria-label');
      }
      b.focus({preventScroll:true});
      poke();
    }
    function closeSelection() {
      const i = st.sel;
      if (i < 0) return;
      select(i);
      poke();
      const target = pins[i].hidden ? host.querySelector('[data-p3d="expand"]') : pins[i];
      target?.focus({preventScroll:true});
    }
    function viewerKey(e) {
      if (e.key === 'Escape') {
        if (!stepBox.hidden) { steps(false); stepOpen.focus(); }
        else if (st.sel >= 0) closeSelection();
        else if (host.classList.contains('expanded')) expand(false);
      }
      if (e.key === 'Tab' && host.classList.contains('expanded')) {
        var focusable = Array.from(host.querySelectorAll('button,select,input')).filter(function(el) {
          return el.tabIndex>=0 && el.offsetWidth && !el.classList.contains('off');
        });
        var first = focusable[0], last = focusable[focusable.length-1];
        if (e.shiftKey && document.activeElement === first) { last.focus(); e.preventDefault(); }
        if (!e.shiftKey && document.activeElement === last) { first.focus(); e.preventDefault(); }
      }
    }
    if (compact) host.addEventListener('keydown', viewerKey);
    var color, target, resolve, pixel, surfaceOK;
    var gl = null, prog = null, U = {}, failed = false;
    var q = (location.search.match(/[?&]p3d=([-\d.,]+)/) || [])[1], Q = q ? q.split(',').map(Number) : null;
    var st = { yaw: S.cam.yaw, pitch: S.cam.pitch, manual: false, mode: defaultMode, cut: initial.cut, cutCur: initial.cut, qt: initial.qt, qtCur: initial.qt,
               zoom: 1, zoomCur: 1, tgt: [0, 0, 0], tgtCur: [0, 0, 0],
               run: !reduce, time: key === "tmb-pump" ? 6.2 : total * 0.4, phase: [0, 0, 0, 0], scale: 1, frames: 0, interval: 0, W: 0, H: 0, sel: -1, step: -1, running: false, raf: 0, last: 0, drawn: false };
    if (exploded) {
      st.run = false;
      st.manual = true;
      st.spread = clamp(Number(opts.spread ?? 100),0,100)/100;
      if (!Number.isFinite(st.spread)) st.spread = 1;
      st.spreadCur = reduce ? st.spread : 0;
      spreadControl.value = Math.round(st.spread*100);
      spreadControl.nextElementSibling.textContent = spreadControl.value+'%';
    }
    if (Q && !exploded) {
      st.time = Q[0] || 0; st.frozen = true; st.manual = true;
      if (Q.length > 1) st.yaw = Q[1];
      if (Q.length > 2) st.pitch = Q[2];
      if (Q.length > 3 && MODES[Q[3]]) { st.mode = Q[3]; st.cut = st.cutCur = MODES[Q[3]].cut; st.qt = st.qtCur = MODES[Q[3]].qt; cutBtn.textContent = MODES[Q[3]].label; }
    }

    if (!exploded && !Q && opts && (opts.section || opts.side)) {
      var side = MODES.findIndex(function(m) { return m.section === (opts.section || 'side'); });
      if (side >= 0) {
        st.mode = side; st.cutCur = st.cut = MODES[side].cut; st.qtCur = st.qt = MODES[side].qt;
        cutBtn.textContent = MODES[side].label;
      }
    }
    if (MODES[st.mode].center) {
      st.tgt = MODES[st.mode].center.slice();
      st.tgtCur = st.tgt.slice();
    }
    // The sequence clock drives the walkthrough and idle camera. The animation
    // clock keeps driving the moving parts even when the walkthrough is held.
    st.sequence = st.time;
    st.keep = !!(opts && opts.keep);
    // Pulsed scenes can define their own repeating state for continuous playback.
    var operating = S.operating || S.levels(total - 1, total);
    keepState();
    if (compact) selectCut.value = st.mode;
    playState();
    pins.forEach(function (el,i) { el.title = parts[i].name; });
    if (named) {
      guide = window.ComponentGuide.mount(host,key,parts,pins,exploded ? parts.length : S.parts.length,function(section, group) {
        if (st.sel >= 0) select(st.sel);
        if (compact) steps(false);
        const mode = MODES[st.mode];
        const full = group.some(p => p.cut === 'full');
        const open = group.some(p => p.cut);
        guideChange = true;
        if (section && section !== mode.section) setCut(MODES.findIndex(m => m.section === section));
        else if (!section && (mode.center || (full && mode.qt) || (open && !mode.cut))) {
          const idx = MODES.findIndex(m => m.cut && !m.side && (!full || !m.qt));
          setCut(idx < 0 ? defaultMode : idx);
        }
        guideChange = false;
        home();
        poke();
      });
      guide.section(MODES[st.mode].section);
      labelParts(exploded || (opts.labels == null ? !!MODES[st.mode].center : opts.labels));
    }
    function init() {
      if (gl || failed) return !failed;
      try {
        gl = cv.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: true, powerPreference: 'high-performance' }) || cv.getContext('experimental-webgl');
        if (!gl) throw new Error('no WebGL');
        prog = program(gl, sceneShader(S,exploded));
        resolve = program(gl, RESOLVE);
        pixel = gl.getUniformLocation(resolve, 'pixel');
        color = gl.createTexture();
        target = gl.createFramebuffer();
        gl.bindTexture(gl.TEXTURE_2D,color);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
        surfaceOK = null;
        gl.useProgram(prog);
        var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        var loc = gl.getAttribLocation(prog, 'a'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
        ['uRes', 'uT', 'uRo', 'uRi', 'uUp', 'uFw', 'uFl', 'uOrtho', 'uCut', 'uA', 'uB', 'uC', 'uFar', 'uSpread'].forEach(function (n) { U[n] = gl.getUniformLocation(prog, n); });
      } catch (e) {
        failed = true; gl = null;
        if (window.console) console.warn('Pais3D: ' + key + ' could not start', e);
        host.dispatchEvent(new CustomEvent('p3d-fail', { bubbles: true }));
        return false;
      }
      return true;
    }
    function resize() {
      var r = cv.getBoundingClientRect();
      if (!r.width || !r.height) return false;
      st.W = r.width; st.H = r.height;
      // Keep inspection frames sharp when motion stops. Cap storage on large monitors.
      var dpr = !st.run || st.frozen ? 2.25 : Math.min(1.65, Math.max(window.devicePixelRatio || 1,1.35)) * st.scale;
      dpr = Math.min(dpr,Math.sqrt((st.run && !st.frozen ? 2000000 : 5200000)/(r.width * r.height)));
      var w = Math.max(2, Math.round(r.width * dpr)), h = Math.max(2, Math.round(r.height * dpr));
      if (surfaceOK === null || cv.width !== w || cv.height !== h) {
        cv.width = w; cv.height = h;
        gl.bindTexture(gl.TEXTURE_2D,color);
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
        gl.bindFramebuffer(gl.FRAMEBUFFER,target);
        gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,color,0);
        surfaceOK = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
        gl.bindFramebuffer(gl.FRAMEBUFFER,null);
      }
      return true;
    }
    var FL = 1.7;
    function camera() {
      var aspect = st.W / Math.max(1, st.H), narrow = aspect < 1.05;
      // until someone turns it, the model sways gently around a view that suits the stage's shape
      var yaw = st.manual ? st.yaw : (narrow && S.cam.yawNarrow || S.cam.yaw) + (reduce ? 0 : S.cam.sway * Math.sin(st.sequence * 0.22));
      var pitch = st.pitch;
      if (MODES[st.mode].side) { yaw = 0; pitch = 0; }
      st.curYaw = yaw;
      // a little air round the model at zoom 1; zooming moves the camera along its line of sight to the target
      var pad = compact && st.W > 680 && aspect < 2.6 && !host.classList.contains('expanded') ? 1.26 : 1.14;
      var bounds = MODES[st.mode].fit || S.fit;
      if (exploded) {
        const a = S.assembly, f = st.spreadCur;
        bounds = {hw:S.fit.hw*(1-f)+a.hw*f,hh:S.fit.hh*(1-f)+a.hh*f};
        // Let the long axis swing into the vertical frame while orbiting.
        // Once a group is selected, retain the requested close-up.
        if (st.sel < 0) {
          const incline = Math.sin(yaw)*Math.sin(pitch) - Math.sin(S.cam.yaw)*Math.sin(S.cam.pitch);
          bounds.hh += bounds.hw * (.8*Math.abs(incline) + .15*Math.abs(Math.sin(yaw-S.cam.yaw)));
        }
      }
      var D0 = FL * Math.max(1.14 * bounds.hh / 0.5, pad * (narrow && bounds.hwNarrow || bounds.hw) / (0.5 * aspect)), D = D0 / st.zoomCur, T = st.tgtCur;
      if (guide && !pinBox.hidden) {
        var space = guide.fit(st.W,st.H);
        if (st.sel < 0) {
          D0 = FL * 2.09 * st.H * Math.max(bounds.hh/space[1],bounds.hw/space[0]);
          D = D0 / st.zoomCur;
        }
      }
      var dir = [Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)];
      var ro = [T[0] + D * dir[0], T[1] + D * dir[1], T[2] + D * dir[2]], fw = [-dir[0], -dir[1], -dir[2]];
      var ri = [-fw[2], 0, fw[0]], rl = Math.hypot(ri[0], ri[2]) || 1; ri = [ri[0] / rl, 0, ri[2] / rl];   // cross(fw, +Y)
      var up = [ri[1] * fw[2] - ri[2] * fw[1], ri[2] * fw[0] - ri[0] * fw[2], ri[0] * fw[1] - ri[1] * fw[0]];
      return (st.cam = { ro: ro, fw: fw, ri: ri, up: up, D: D, D0: D0 });
    }
    function levels() { return exploded ? S.levels(0,total) : st.keep ? operating : S.levels(st.sequence % total, total); }
    function stepAt() {
      if (st.keep) return { i: S.steps.length - 1, k: 1 };
      var tt = st.sequence % total, acc = 0;
      for (var i = 0; i < S.steps.length; i++) { if (tt < acc + S.steps[i].d) return { i: i, k: (tt - acc) / S.steps[i].d }; acc += S.steps[i].d; }
      return { i: S.steps.length - 1, k: 1 };
    }
    function pinHidden(p) {
      if (!p.cut) return false;
      return st.cutCur < 0.6 || (p.cut === 'full' && st.qtCur > 0.4);
    }
    // A pin may ride a moving assembly. Project the same phase that the shader received.
    function position(part, lv) {
      if (exploded) return part.at.map((x,i) => x + st.spreadCur*part.move[i]);
      if (part.atFull && st.cutCur > .6 && st.qtCur < .4) return part.atFull;
      return part.track ? part.track(st.phase, st.time, lv, st.cutCur > .6 && st.qtCur < .4) : part.at;
    }
    function hud(C, lv) {
      function project(i) {
        var p = parts[i];
        if (pinHidden(p)) return null;
        var at = position(p, lv), v = [at[0] - C.ro[0], at[1] - C.ro[1], at[2] - C.ro[2]];
        var x = v[0] * C.ri[0] + v[1] * C.ri[1] + v[2] * C.ri[2], y = v[0] * C.up[0] + v[1] * C.up[1] + v[2] * C.up[2], z = v[0] * C.fw[0] + v[1] * C.fw[1] + v[2] * C.fw[2];
        if (MODES[st.mode].side) z = C.D;
        var left = st.W/2+x/z*FL*st.H, top = st.H/2-y/z*FL*st.H;
        if (z < .1 || left<0 || top<0 || left>st.W || top>st.H) return null;
        return {x:left,y:top};
      }
      if (guide && !pinBox.hidden) guide.frame(st.W,st.H,project);
      // The embedded patent cards retain the compact numbered markers and key.
      var placed = [];
      if (!guide && !pinBox.hidden) pins.forEach(function (el, i) {
        var p = parts[i], pt = project(i), hidden = !pt;
        var left = pt && pt.x, top = pt && pt.y;
        if (!hidden) {
          var radius = String(p.n).length >= 3 ? 17 : 13;
          // Keep the leader vertical where possible. Try neighbouring columns
          // for the dense part clusters at the centre of the patent figures.
          var tx = clamp(left,radius,st.W-radius), ty = clamp(top,13,st.H-13);
          var best = Infinity;
          for (var col=0; col<5 && best > .01; col++) {
            var cx = clamp(left+Math.ceil(col/2)*(col%2 ? 37 : -37),radius,st.W-radius);
            var occupied = placed.filter(function(b){return Math.abs(cx-b.x)<radius+b.r+1;});
            var ys = [clamp(top,13,st.H-13)];
            occupied.forEach(function(b){ys.push(b.y+26,b.y-26);});
            for (var j=0;j<ys.length;j++) {
              var cy = ys[j];
              if (cy < 13 || cy > st.H-13 || occupied.some(function(b){return Math.abs(cy-b.y)<25;})) continue;
              var cost = Math.hypot((cx-left)*1.28,cy-top);
              if (cost < best) {best = cost; tx = cx; ty = cy;}
            }
          }
          placed.push({x:tx,y:ty,r:radius});
          el.style.transform = 'translate(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px) translate(-50%,-50%)';
          el.style.setProperty('--leader',Math.max(0,Math.hypot(left-tx,top-ty)-12).toFixed(1)+'px');
          el.style.setProperty('--bearing',Math.atan2(top-ty,left-tx).toFixed(3)+'rad');
        }
        el.classList.toggle('off',hidden);
        if (compact) el.tabIndex = hidden ? -1 : 0;
      });
      if (exploded) return;
      if (st.keep && st.step === S.steps.length - 1) return;
      var s = stepAt();
      if (s.i !== st.step) {
        st.step = s.i;
        dots.forEach(function (d, i) { d.setAttribute('aria-selected', i === s.i ? 'true' : 'false'); d.classList.toggle('done', s.i >= 0 && i < s.i); });
        cap.textContent = S.steps[s.i].text;
        if (stepLabel) stepLabel.innerHTML = '<small>' + String(s.i+1).padStart(2,'0') + ' / ' + String(S.steps.length).padStart(2,'0') + '</small>' + esc(S.steps[s.i].label);
      }
      dots[s.i].style.setProperty('--k', s.k.toFixed(3));
      if (stepLabel) stepLabel.parentNode.style.setProperty('--progress', (s.k * 100).toFixed(2) + '%');
    }
    function draw(dt) {
      if (!gl || !resize()) return;
      st.cutCur += (st.cut - st.cutCur) * Math.min(1, dt * 5); st.qtCur += (st.qt - st.qtCur) * Math.min(1, dt * 5);
      if (Math.abs(st.cut - st.cutCur) < .004) st.cutCur = st.cut;
      if (Math.abs(st.qt - st.qtCur) < .004) st.qtCur = st.qt;
      if (exploded) {
        st.spreadCur += (st.spread-st.spreadCur)*(reduce ? 1 : Math.min(1, dt*7));
        if (Math.abs(st.spread-st.spreadCur)<.002) st.spreadCur=st.spread;
        if (st.sel >= 0) st.tgt = position(parts[st.sel]);
      }
      var ez = Math.min(1, dt * 9);
      st.zoomCur += (st.zoom - st.zoomCur) * ez;
      for (var j = 0; j < 3; j++) st.tgtCur[j] += (st.tgt[j] - st.tgtCur[j]) * ez;
      var lv = levels(), C = camera(), B = lv.B || [0, 0, 0], rate = lv.rate || [0, 0, 0, 0], i;
      for (i = 0; i < 4; i++) st.phase[i] = st.frozen ? (rate[i] || 0) * st.time : st.phase[i] + (!st.run ? 0 : (rate[i] || 0) * dt);
      gl.useProgram(prog);
      if (surfaceOK) {
        gl.bindTexture(gl.TEXTURE_2D,null);
        gl.bindFramebuffer(gl.FRAMEBUFFER,target);
      }
      gl.viewport(0, 0, cv.width, cv.height);
      if (exploded) gl.uniform1f(U.uSpread, st.spreadCur);
      gl.uniform2f(U.uRes, cv.width, cv.height); gl.uniform1f(U.uT, st.time);
      gl.uniform3fv(U.uRo, C.ro); gl.uniform3fv(U.uRi, C.ri); gl.uniform3fv(U.uUp, C.up); gl.uniform3fv(U.uFw, C.fw);
      gl.uniform1f(U.uOrtho, MODES[st.mode].side ? C.D / FL : 0);
      gl.uniform1f(U.uFl, FL); gl.uniform1f(U.uCut, st.cutCur); gl.uniform1f(U.uFar, C.D + S.fit.hw * 1.3 + 3.5);
      gl.uniform4fv(U.uA, lv.A); gl.uniform4f(U.uB, B[0] || 0, B[1] || 0, B[2] || 0, st.qtCur); gl.uniform4fv(U.uC, st.phase);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (surfaceOK) {
        gl.bindFramebuffer(gl.FRAMEBUFFER,null);
        gl.bindTexture(gl.TEXTURE_2D,color);
        gl.useProgram(resolve);
        gl.uniform2f(pixel,1/cv.width,1/cv.height);
        gl.drawArrays(gl.TRIANGLES,0,3);
      }
      if (compact) host.classList.toggle('close-up', st.zoomCur > 1.075 || Math.abs(st.pitch-S.cam.pitch) > .22);
      hud(C, lv);
      if (!st.drawn) { st.drawn = true; load.hidden = true; host.classList.add('ready'); }
    }
    function frame(now) {
      st.raf = 0;
      if (!st.running) return;
      var dt = Math.min(0.06, (now - (st.last || now)) / 1000); st.last = now;
      if (st.run && !st.frozen) {
        st.time += dt;
        if (!st.keep) st.sequence += dt;
      }
      // Adapt to sustained frame pacing. A synchronous pixel read here used to stall
      // the GPU and could halve resolution even with smooth animation.
      if (st.run && !st.frozen && dt > 0) {
        st.interval += dt;
        if (++st.frames === 36) {
          var mean = st.interval / st.frames;
          if (mean > .036) st.scale = Math.max(.58, st.scale * .87);
          else if (mean < .023) st.scale = Math.min(1, st.scale * 1.09);
          st.frames = st.interval = 0;
        }
      }
      draw(dt);
      if ((!exploded || st.spread === st.spreadCur) && (!st.run || st.frozen) && st.drawn && Math.abs(st.cut - st.cutCur) + Math.abs(st.qt - st.qtCur) + Math.abs(st.zoom - st.zoomCur) +
          Math.abs(st.tgt[0] - st.tgtCur[0]) + Math.abs(st.tgt[1] - st.tgtCur[1]) + Math.abs(st.tgt[2] - st.tgtCur[2]) < 0.004 && !st.dirty) { st.running = false; return; }
      st.dirty = false;
      st.raf = requestAnimationFrame(frame);
    }
    function start() {
      if (st.running || !init()) return;
      st.running = true; st.last = 0; st.raf = requestAnimationFrame(frame);
    }
    function stop() { st.running = false; if (st.raf) cancelAnimationFrame(st.raf); st.raf = 0; }
    function poke() { st.dirty = true; if (!st.running && gl) start(); }

    /* ── zoom and pan ── */
    function hold() { if (!st.manual) { st.manual = true; st.yaw = st.curYaw == null ? st.yaw : st.curYaw; } }   // stop the idle sway where it is
    function limit() {
      var mx = S.fit.hw * 1.1, my = S.fit.hh * 1.1;
      st.tgt[0] = clamp(st.tgt[0], -mx, mx); st.tgt[1] = clamp(st.tgt[1], -my, my); st.tgt[2] = clamp(st.tgt[2], -mx, mx);
    }
    // zoom by factor f; px, py (stage pixels from the centre) is the spot that should stay under the cursor
    function zoomBy(f, px, py) {
      var z0 = st.zoom, z1 = clamp(z0 * f, 0.45, 7), C = st.cam;
      f = z1 / z0;
      if (f === 1) return;
      hold();
      if (px != null && C && st.H) {
        var k = C.D0 / z0 / (FL * st.H) * (1 - 1 / f);
        for (var i = 0; i < 3; i++) st.tgt[i] += (C.ri[i] * px - C.up[i] * py) * k;
        limit();
      }
      st.zoom = z1; poke();
    }
    function panBy(dx, dy) {
      var C = st.cam;
      if (!C || !st.H) return;
      hold();
      var k = C.D / (FL * st.H);
      for (var i = 0; i < 3; i++) st.tgt[i] += (-C.ri[i] * dx + C.up[i] * dy) * k;
      limit(); poke();
    }
    function focus(p) {
      hold();
      // A fixed inspection target can frame a complete flow path around a small component.
      st.tgt = (p.target || position(p, levels())).slice();
      st.zoom = Math.max(st.zoom, MODES[st.mode].center ? 1.2 : p.zoom || 1.9);
      poke();
    }
    function home() { st.zoom = 1; st.tgt = (MODES[st.mode].center || [0, 0, 0]).slice(); }

    function setCut(i, orbiting) {
      var m = MODES[i];
      if (selectCut) selectCut.value = i;
      var previous = MODES[st.mode];
      if (!orbiting && (m.center || previous.center)) {
        if (st.sel >= 0) select(st.sel);
        st.tgt = (m.center || [0, 0, 0]).slice();
        st.tgtCur = st.tgt.slice();
        st.zoom = st.zoomCur = 1;
      }
      st.mode = i; st.cut = m.cut; st.qt = m.qt;
      if (m.section !== previous.section) {
        if (opts && opts.onSection) opts.onSection(m.section);
        if (guide && !guideChange && !orbiting) {
          guide.section(m.section);
          if (m.center) labelParts(true);
        }
      }
      if (st.sel >= 0 && parts[st.sel].cut && (!m.cut || (parts[st.sel].cut === 'full' && m.qt))) select(st.sel);
      cutBtn.setAttribute('aria-pressed', m.cut ? 'true' : 'false'); cutBtn.textContent = m.label;
      poke();
    }
    function select(i) {
      st.sel = st.sel === i ? -1 : i;
      pins.forEach(function (el, k) { el.classList.toggle('on', k === st.sel); });
      rows.forEach(function (el, k) { el.classList.toggle('on', k === st.sel); });
      if (guide) guide.select(st.sel);
      var p = parts[st.sel];
      if (!exploded && opts && opts.onPart) opts.onPart(p && p.n);
      detail.innerHTML = p ? '<b>' + esc(p.n) + ' · ' + esc(p.name) + '</b>' + esc(p.text) : '';
      if (p && p.cut) {   // open the model far enough to show the part
        var need = function (m) { return m.cut && (p.cut !== 'full' || !m.qt); };
        if (!need(MODES[st.mode])) for (var k = 0; k < MODES.length; k++) if (need(MODES[k])) { setCut(k); break; }
      }
      if (p) {
        focus(p);
        if (exploded) {
          const buttons = p.members.map(part =>
            '<button type="button" data-assembled="' + esc(part.n) + '">' + esc(part.short) + '</button>').join('');
          detail.insertAdjacentHTML('beforeend','<span class="part-related">'+buttons+'</span>');
          detail.scrollTop = 0;
        }
        if (p.parent) {
          detail.insertAdjacentHTML('beforeend',
            '<span class="part-origin" data-basis="' + p.basis + '">' +
            esc(window.ComponentGuide.evidence[p.basis]) + '</span><span class="part-location">' + esc(p.source) + '</span>' +
            '<button type="button" class="part-reference" aria-haspopup="dialog" data-engineering="' +
            esc(key) + '" data-refnum="' + esc(p.n) + '">Engineering details <span aria-hidden="true">↗</span></button>');
        }
        var record = window.EngineeringNotes?.[key]?.parts[p.n];
        if (record) {
          var ideas = window.MaterialIdeas?.parts[key]?.[p.n] || [];
          var material = record.basis === 'unknown' ? (record.material === 'Not specified' ? 'Material not specified' : record.material) :
            (record.basis === 'option' ? 'Proposed option · ' : record.basis === 'named' ? 'Named in source · ' : 'Feature or effect · ') + record.material;
          detail.insertAdjacentHTML('beforeend', '<span class="part-material">' + esc(material) + '</span>' +
            (ideas.length ? '<span class="part-suggestions">Suggested · ' + ideas.map(function (idea) { return esc(idea.name); }).join(' / ') + '</span>' : '') +
            '<button type="button" class="part-reference" aria-haspopup="dialog" data-engineering="' +
            esc(key) + '" data-refnum="' + esc(p.n) + '">' + (ideas.length ? 'Compare materials' : 'Materials &amp; evidence') +
            ' <span aria-hidden="true">↗</span></button>');
        }
        if (compact && guide && !exploded) {
          const related = parts.map((item,idx) => item.parent === (p.parent || p.n) && p.n !== item.n ?
            '<button type="button" data-related="' + idx + '">' + esc(item.short) + '</button>' : '').join('');
          if (related) detail.insertAdjacentHTML('beforeend','<span class="part-related">' + related + '</span>');
          detail.scrollTop = 0;
        }
        if (compact) {
          detail.insertAdjacentHTML('afterbegin',tool('unpin','x','Close part detail'));
          steps(false);
        }
      } else home();
    }
    host.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target : null;
      if (!t) return;
      var part = t.closest('[data-part]'), stepB = t.closest('[data-step]'), b = t.closest('[data-p3d]');
      if (part) { select(+part.getAttribute('data-part')); poke(); }
      else if (t.closest('[data-assembled]')) {
        window.Hero3D.locate(key,t.closest('[data-assembled]').dataset.assembled);
      }
      else if (t.closest('[data-related]')) {
        inspectPart(parts[+t.closest('[data-related]').dataset.related].n);
        detail.querySelector('[data-p3d="unpin"]').focus({preventScroll:true});
      }
      else if (stepB) {
        var acc = 0, idx = +stepB.getAttribute('data-step');
        for (var i = 0; i < idx; i++) acc += S.steps[i].d;
        setKeep(false);
        st.sequence = acc + (st.run ? .05 : S.steps[idx].d*.6); st.step = -2;
        runBtn.setAttribute('aria-pressed', st.run ? 'true' : 'false');
        if (reduce) cap.textContent = S.steps[idx].text;
        poke();
      } else if (b) {
        var act = b.getAttribute('data-p3d');
        if (act === 'cut' && !compact) setCut((st.mode + 1) % MODES.length);
        else if (act === 'steps') {
          if (st.sel >= 0) { select(st.sel); poke(); }
          steps(stepBox.hidden);
        }
        else if (act === 'labels') labelParts(pinBox.hidden,true);
        else if (act === 'expand') expand(!host.classList.contains('expanded'));
        else if (act === 'unpin') closeSelection();
        else if (act === 'keep') setKeep(!st.keep);
        else if (act === 'run') { st.run = !st.run; playState(); poke(); }
        else if (act === 'reset') {
          if (exploded) {
            spreadControl.value=100;
            spreadControl.dispatchEvent(new Event('input'));
          }
          st.yaw = S.cam.yaw; st.pitch = S.cam.pitch; st.manual = exploded; home(); if (st.sel >= 0) select(st.sel); setCut(defaultMode); }
        else if (act === 'zin') zoomBy(1.4);
        else if (act === 'zout') zoomBy(1 / 1.4);
      }
    });
    // one pointer turns the model (Shift or the right button pans it); two fingers pinch to zoom and pan.
    // On touch only sideways movement turns it, so a vertical swipe still scrolls the page.
    var ptr = {}, drag = null, pinch = null;
    function local(e) { var r = cv.getBoundingClientRect(); return [e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2]; }
    function two() { var k = Object.keys(ptr); return k.length === 2 ? [ptr[k[0]], ptr[k[1]]] : null; }
    stage.addEventListener('pointerdown', function (e) {
      if (e.target.closest('button, label, .p3d-steps, .p3d-detail, .component-nav')) return;
      if (compact) steps(false);
      if (host.classList.contains('expanded')) host.querySelector('[data-p3d=expand]').focus({preventScroll:true});
      ptr[e.pointerId] = local(e);
      try { stage.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      var t = two();
      if (t) { drag = null; pinch = { d: Math.hypot(t[0][0] - t[1][0], t[0][1] - t[1][1]) || 1, m: [(t[0][0] + t[1][0]) / 2, (t[0][1] + t[1][1]) / 2] }; return; }
      hold();
      drag = { x: e.clientX, y: e.clientY, yaw: st.yaw, pitch: st.pitch, touch: e.pointerType === 'touch', pan: e.shiftKey || e.button === 2 || e.button === 1 };
      stage.classList.add('grab');
    });
    stage.addEventListener('pointermove', function (e) {
      if (!ptr[e.pointerId]) return;
      ptr[e.pointerId] = local(e);
      var t = two();
      if (t && pinch) {
        var d = Math.hypot(t[0][0] - t[1][0], t[0][1] - t[1][1]) || 1, m = [(t[0][0] + t[1][0]) / 2, (t[0][1] + t[1][1]) / 2];
        panBy(m[0] - pinch.m[0], m[1] - pinch.m[1]);
        zoomBy(d / pinch.d, m[0], m[1]);
        pinch = { d: d, m: m };
        return;
      }
      if (!drag) return;
      if (drag.pan) { panBy(e.clientX - drag.x, e.clientY - drag.y); drag.x = e.clientX; drag.y = e.clientY; return; }
      if (MODES[st.mode].side) {
        var half = MODES.findIndex(function(m) { return m.cut && !m.qt && !m.side; });
        if (half < 0) return;
        // Keep the inspection framing on the first drag out of a close-up.
        var view = st.cam, center = st.tgtCur.slice(), detailMode = MODES[st.mode].center;
        setCut(half,true);
        if (detailMode && view) {
          st.tgt = center;
          st.tgtCur = center.slice();
          st.zoomCur = st.zoom = clamp(camera().D0 / view.D, .45, 7);
        }
        drag.yaw = 0; drag.pitch = 0; st.pitch = 0;
      }
      st.yaw = drag.yaw - (e.clientX - drag.x) * 0.008;
      if (!drag.touch || host.classList.contains('expanded')) st.pitch = clamp(drag.pitch + (e.clientY - drag.y) * 0.006, -1.2, 1.3);
      poke();
    });
    function drop(e) { delete ptr[e.pointerId]; pinch = null; drag = null; stage.classList.remove('grab'); }
    stage.addEventListener('pointerup', drop); stage.addEventListener('pointercancel', drop);
    stage.addEventListener('contextmenu', function (e) { if (!e.target.closest('button')) e.preventDefault(); });   // the right button pans
    stage.addEventListener('wheel', function (e) {   // Ctrl/⌘ + scroll, which is also what a trackpad pinch sends; a plain scroll still moves the page
      if (!(e.ctrlKey || e.metaKey)) return;
      e.preventDefault();
      var p = local(e);
      zoomBy(Math.exp(-e.deltaY * (e.deltaMode ? 0.05 : 0.012)), p[0], p[1]);
    }, { passive: false });
    stage.addEventListener('dblclick', function (e) {
      if (e.target.closest('button, label, .p3d-steps, .p3d-detail, .component-nav')) return;
      if (compact) steps(false);
      var p = local(e);
      zoomBy(e.shiftKey ? 1 / 1.8 : 1.8, p[0], p[1]);
    });
    function destroy() {
      if (host.classList.contains('expanded')) expand(false);
      stop();
      try { var ex = gl && gl.getExtension('WEBGL_lose_context'); if (ex) ex.loseContext(); } catch (err) { /* ignore */ }
      gl = null; prog = null; host.innerHTML = ''; host.classList.remove('ready', 'p3d-compact');
    }
    cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); stop(); gl = null; prog = null; });
    cv.addEventListener('webglcontextrestored', function () { st.drawn = false; start(); });

    function inspectPart(number) {
      var i = parts.findIndex(function (p) { return p.n === number; });
      if (i < 0) return;
      const section = guide && guide.sectionFor(number, MODES[st.mode].section);
      if (section && section !== MODES[st.mode].section) {
        setCut(MODES.findIndex(m => m.section === section));
      } else if (MODES[st.mode].center && !section) setCut(defaultMode);
      if (pinBox.hidden) labelParts(true);
      if (st.sel !== i) select(i);
      else focus(parts[i]);
      poke();
    }
    return { start: start, stop: stop, inspectPart: inspectPart, resize: function () { poke(); }, failed: function () { return failed; }, destroy: destroy };
  }

  // for checking a scene is not too heavy on this machine: ms to build its shader, and ms per frame
  // at w x h with everything running and the model cut open
  function bench(key, w, h) {
    var S = SCENES[key], c = document.createElement('canvas'); c.width = w = w || 64; c.height = h = h || 64;
    var gl = c.getContext('webgl'), t0 = performance.now(), px = new Uint8Array(4);
    var p = program(gl, sceneShader(SCENES[key],false));
    gl.useProgram(p);
    var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(p, 'a'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    function u(n) { return gl.getUniformLocation(p, n); }
    var D = 1.7 * Math.max(S.fit.hh / 0.5, S.fit.hw / (0.5 * w / h)), yaw = S.cam.yaw, pt = S.cam.pitch;
    var ro = [D * Math.sin(yaw) * Math.cos(pt), D * Math.sin(pt), D * Math.cos(yaw) * Math.cos(pt)], l = Math.hypot(ro[0], ro[1], ro[2]);
    var fw = [-ro[0] / l, -ro[1] / l, -ro[2] / l], ri = [-fw[2], 0, fw[0]], rl = Math.hypot(ri[0], ri[2]); ri = [ri[0] / rl, 0, ri[2] / rl];
    var up = [ri[1] * fw[2] - ri[2] * fw[1], ri[2] * fw[0] - ri[0] * fw[2], ri[0] * fw[1] - ri[1] * fw[0]], m = (S.cutModes || CUT_MODES)[S.defaultMode || 0];
    gl.viewport(0, 0, w, h); gl.uniform2f(u('uRes'), w, h); gl.uniform1f(u('uT'), 3.3); gl.uniform1f(u('uFl'), 1.7); gl.uniform1f(u('uCut'), m.cut);
    gl.uniform3fv(u('uRo'), ro); gl.uniform3fv(u('uRi'), ri); gl.uniform3fv(u('uUp'), up); gl.uniform3fv(u('uFw'), fw);
    gl.uniform4fv(u('uA'), S.rest.A); gl.uniform4f(u('uB'), S.rest.B[0], S.rest.B[1], S.rest.B[2], m.qt); gl.uniform4f(u('uC'), 1, 1, 0, 0);
    gl.uniform1f(u('uFar'), D + S.fit.hw * 1.3 + 3.5);
    gl.drawArrays(gl.TRIANGLES, 0, 3); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
    var build = Math.round(performance.now() - t0), t1 = performance.now();
    for (var i = 0; i < 6; i++) { gl.drawArrays(gl.TRIANGLES, 0, 3); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); }
    return { build: build, frame: +((performance.now() - t1) / 6).toFixed(1) };
  }

  window.Pais3D = { ok: testGL(), scenes: SCENES, create: create, smooth: smooth, clamp: clamp, bench: bench };
})();
