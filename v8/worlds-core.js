/* DHAFRA 365 worlds: engine. Light, sand, water, palms, props and particles, all built in code (no outside models).
 * Scenes live in worlds.js. Artistic miniatures of real places, not replicas. */
window.DHAFRA_CORE = T => {
  const low = matchMedia('(max-width:860px)').matches || (navigator.deviceMemory || 8) < 4;
  const K_low = low;
  const V3 = T.Vector3, C = h => new T.Color(h), clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), mix = (a, b, t) => a + (b - a) * t;
  const sm = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
  let seed = 7; const R = (a = 1, b) => { seed = (seed * 16807) % 2147483647; const r = seed / 2147483647; return b === undefined ? r * a : a + r * (b - a); };
  const reseed = s => { seed = s; };
  const hash = (x, y) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };
  const noise = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return mix(mix(hash(i, j), hash(i + 1, j), a), mix(hash(i, j + 1), hash(i + 1, j + 1), a), b); };
  const fbm = (x, y) => noise(x, y) * .55 + noise(x * 2.1 + 9, y * 2.1) * .28 + noise(x * 4.3, y * 4.3 + 5) * .17;
  // Crescent-like dunes: a long windward rise, a knife-edge crest, a short slip face.
  const dune = (x, z, L, dir = .6) => { const c = Math.cos(dir), s = Math.sin(dir), w = (noise(x / L * .7 + 3, z / L * .7) - .5) * 1.5, t = (x * c + z * s) / L + w, f = t - Math.floor(t), k = Math.floor(t), a = .45 + .55 * noise((-x * s + z * c) / L * .8 + k * 7.3, k * 3.1); const p = Math.pow(f / .7, 1.45), q = Math.pow(Math.max(0, 1 - (f - .7) / .3), 1.25), h = Math.max(.16 - Math.abs(p - q), 0) / .16; return a * (Math.min(p, q) - h * h * .04); };

  const U = { time: { value: 0 }, sun: { value: new V3(-.8, .3, -.35).normalize() }, sunC: { value: C('#ffb871') }, top: { value: C('#35507f') }, mid: { value: C('#e89a6c') }, hor: { value: C('#ffd6a0') }, night: { value: 0 }, wind: { value: 1 } };
  const SKY = `uniform vec3 uTop,uMid,uHor,uSunC,uSun;uniform float uNight;
    vec3 skyCol(vec3 d){float h=max(d.y,0.);vec3 c=mix(uHor,uMid,smoothstep(0.,.13,h));c=mix(c,uTop,smoothstep(.07,.46,h));float s=max(dot(d,uSun),0.);
    c+=uSunC*(pow(s,6.)*.16+pow(s,48.)*.3)*(1.-uNight*.8);return c;}`;
  const skyU = () => ({ uTop: U.top, uMid: U.mid, uHor: U.hor, uSunC: U.sunC, uSun: U.sun, uNight: U.night, uTime: U.time });
  const N2 = `float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}`;

  function sky(scene) {
    const m = new T.Mesh(new T.SphereGeometry(900, 40, 24), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: skyU(), vertexShader: 'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec3 vD;uniform float uTime;${SKY}${N2}
      void main(){vec3 d=normalize(vD);vec3 c=skyCol(d);float s=max(dot(d,uSun),0.);
      c+=uSunC*mix(smoothstep(.99935,.9996,s)*2.6,smoothstep(.99955,.9997,s)*1.6,uNight);
      if(d.y>.02){vec2 q=d.xz/(d.y+.16);float cl=n2(q*vec2(1.1,3.2)+uTime*.006)*.6+n2(q*vec2(2.6,7.)+4.)*.4;cl=smoothstep(.56,.86,cl)*smoothstep(.02,.2,d.y)*(1.-smoothstep(.45,.9,d.y));c=mix(c,mix(uHor*1.08,vec3(.16,.2,.32),uNight),cl*.45);
      if(uNight>.01){vec3 g=floor(d*150.);float st=h2(g.xy+g.z*17.);vec3 f=fract(d*150.)-.5;c+=vec3(.9,.95,1.1)*step(.988,st)*smoothstep(.36,.05,length(f))*(.45+.55*sin(uTime*1.6+st*900.))*uNight*smoothstep(.03,.3,d.y)*1.5;}}
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }` })); m.frustumCulled = false; m.renderOrder = -10; scene.add(m); return m;
  }

  // Ground: finer near the middle, coarser toward the horizon.
  function grid(size, n, near = .28) { const a = []; for (let i = 0; i <= n; i++) { const u = i / n * 2 - 1; a.push(Math.sign(u) * (near * Math.abs(u) + (1 - near) * Math.pow(Math.abs(u), 3)) * size); } return a; }
  function terrain(height, color, o = {}) {
    const n = low ? 170 : 260, a = grid(o.size || 420, n, o.near || .3), W = n + 1, P = new Float32Array(W * W * 3), N = new Float32Array(W * W * 3), K = new Float32Array(W * W * 3), I = new Uint32Array(n * n * 6), c = new T.Color(), cx = o.cx || 0, cz = o.cz || 0;
    let q = 0; for (let j = 0; j < W; j++) for (let i = 0; i < W; i++) {
      const x = a[i] + cx, z = a[j] + cz, k = (j * W + i) * 3, e = .35 + Math.hypot(a[i], a[j]) * .006, h = height(x, z), dx = (height(x + e, z) - height(x - e, z)) / (2 * e), dz = (height(x, z + e) - height(x, z - e)) / (2 * e), l = 1 / Math.hypot(dx, 1, dz);
      P[k] = x; P[k + 1] = h; P[k + 2] = z; N[k] = -dx * l; N[k + 1] = l; N[k + 2] = -dz * l; color(c, x, z, h, 1 - l); K[k] = c.r; K[k + 1] = c.g; K[k + 2] = c.b;
      if (i < n && j < n) { const p = j * W + i; I[q++] = p; I[q++] = p + W; I[q++] = p + 1; I[q++] = p + 1; I[q++] = p + W; I[q++] = p + W + 1; }
    }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(N, 3)); g.setAttribute('color', new T.BufferAttribute(K, 3)); g.setIndex(new T.BufferAttribute(I, 1));
    const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: .96, metalness: 0 });
    m.onBeforeCompile = s => {
      s.uniforms.uTime = U.time; s.uniforms.uWind = U.wind;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;varying vec3 vNw;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=position;vNw=normal;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vW;varying vec3 vNw;uniform float uTime,uWind;${N2}`)
        .replace('#include <color_fragment>', `#include <color_fragment>
          float dC=distance(vW,cameraPosition);float g1=n2(vW.xz*.23)*.5+n2(vW.xz*.9)*.3+n2(vW.xz*3.7)*.2;diffuseColor.rgb*=.9+.2*g1;
          diffuseColor.rgb*=1.+(h2(floor(vW.xz*38.))-.5)*.16*smoothstep(45.,6.,dC);
          float st=smoothstep(.62,.92,n2(vec2(vW.x*.05-uTime*.5*uWind,vW.z*.55+n2(vW.xz*.08)*5.)));diffuseColor.rgb+=vec3(.16,.11,.06)*st*.35*smoothstep(150.,30.,dC);`)
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
          {float w=n2(vW.xz*.11)*7.+n2(vW.xz*.45)*1.6;vec2 dr=normalize(vec2(.86,.5));float ph=dot(vW.xz,dr)*8.5+w*2.;float fl=smoothstep(.72,.93,vNw.y);
          float k=cos(ph)*(.6+.4*sin(ph))*fl*smoothstep(95.,12.,dC)*.17;float ph2=dot(vW.xz,dr)*1.35+w*1.3;k+=cos(ph2)*fl*.07*smoothstep(240.,40.,dC);
          normal=normalize(normal-(viewMatrix*vec4(dr.x*k,0.,dr.y*k,0.)).xyz);}`);
    };
    const mesh = new T.Mesh(g, m); mesh.receiveShadow = true; mesh.castShadow = true; return mesh;
  }

  // Water: colour from real depth, moving ripples, sky reflection, sun glitter and a breathing shoreline.
  function water(height, level, o) {
    const n = low ? 110 : 180, ax = grid(o.w, n, o.near || .5), az = grid(o.d, n, o.near || .5), W = n + 1, P = new Float32Array(W * W * 3), D = new Float32Array(W * W), I = []; for (let j = 0; j < W; j++) for (let i = 0; i < W; i++) {
      const x = ax[i] + (o.cx || 0), z = az[j] + (o.cz || 0), k = j * W + i; P[k * 3] = x; P[k * 3 + 1] = 0; P[k * 3 + 2] = z; D[k] = level - height(x, z); if (i < n && j < n) I.push(k, k + W, k + 1, k + 1, k + W, k + W + 1); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('dep', new T.BufferAttribute(D, 1)); g.setIndex(I);
    const m = new T.Mesh(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...skyU(), uAmp: { value: o.amp || 0 }, uShal: { value: C(o.shallow || '#3fc3b5') }, uDeep: { value: C(o.deep || '#0c5a6e') }, uLit: U.lit, uFog: { value: o.fog || .0016 }, uRip: { value: o.rip || 1 } },
      vertexShader: `attribute float dep;varying float vDep;varying vec3 vW;uniform float uTime,uAmp;void main(){vec3 p=position;float a=uAmp*smoothstep(.2,3.5,dep);p.y+=a*(sin(p.x*.16+uTime*.9)+.6*sin(p.z*.23-uTime*.7+p.x*.05));vDep=dep;vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
      fragmentShader: `varying float vDep;varying vec3 vW;uniform float uTime,uFog,uLit,uRip;uniform vec3 uShal,uDeep;${SKY}${N2}
      float w(vec2 p){return n2(p*.55+vec2(uTime*.35,uTime*.2))+.5*n2(p*1.35-vec2(uTime*.5,-uTime*.32))+.25*n2(p*3.4+uTime*.7);}
      void main(){if(vDep<-.14)discard;vec2 p=vW.xz;float dist=distance(vW,cameraPosition),e=.12+dist*.004;float a=w(p);vec2 gr=vec2(w(p+vec2(e,0.))-a,w(p+vec2(0.,e))-a)/e;
      vec3 N=normalize(vec3(-gr.x*.16*uRip,1.,-gr.y*.16*uRip));vec3 Vd=normalize(cameraPosition-vW);float fr=.03+.97*pow(1.-max(dot(N,Vd),0.),5.);
      vec3 Rf=reflect(-Vd,N);Rf.y=abs(Rf.y);vec3 rc=skyCol(Rf);float dd=max(vDep,0.);vec3 body=mix(uShal,uDeep,1.-exp(-dd*.42))*uLit;body+=uShal*uLit*.22*smoothstep(.95,1.5,a);
      float cau=smoothstep(.06,0.,abs(n2(p*1.1+uTime*.35)-n2(p*1.25-uTime*.3+7.)))*exp(-dd*.9);body+=vec3(.9,.95,.75)*cau*.28*uLit;
      vec3 c=mix(body,rc*mix(vec3(.62,.82,.98),vec3(1.),smoothstep(.0,.2,Rf.y)),min(fr,.46));float sp=pow(max(dot(Rf,uSun),0.),260.)*3.4+pow(max(dot(Rf,uSun),0.),40.)*.22;c+=uSunC*sp;
      float sh=.5+.5*sin(uTime*.8+n2(p*.12)*6.);float edge=vDep-sh*.1;float fo=smoothstep(.2,.0,edge)*smoothstep(.32,.72,n2(p*2.6+uTime*.25)+.32*smoothstep(.09,0.,edge));fo+=smoothstep(.07,0.,abs(vDep-.5-sh*.32))*smoothstep(.46,.75,n2(p*1.5-uTime*.12))*.65;
      c=mix(c,vec3(1.,.97,.92)*mix(uLit,.5,uNight*.5),clamp(fo,0.,.92));float al=clamp(smoothstep(-.1,.5,vDep)*.62+dd*.4+fr*.3+fo,0.,1.);
      float f=1.-exp(-dist*dist*uFog*uFog);c=mix(c,skyCol(normalize(vec3(-Vd.x,.015,-Vd.z))),f);gl_FragColor=vec4(c,al);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }` })); m.position.y = level; m.renderOrder = 2; m.frustumCulled = false; return m;
  }
  U.lit = { value: 1 };

  // ---------- modelling ----------
  const M = (x = 0, y = 0, z = 0, ry = 0, s = 1, rx = 0, rz = 0) => new T.Matrix4().compose(new V3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz, 'YXZ')), Array.isArray(s) ? new V3(...s) : new V3(s, s, s));
  class Build {
    constructor() { this.p = []; this.n = []; this.c = []; }
    add(geo, col, m) {
      const g = geo.index ? geo.toNonIndexed() : geo.clone(); if (m) g.applyMatrix4(m); const P = g.attributes.position, N = g.attributes.normal, c = new T.Color(), f = typeof col === 'function', K = g.attributes.color; if (!f && !K) c.set(col);
      for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i); this.p.push(x, y, z); this.n.push(N.getX(i), N.getY(i), N.getZ(i)); if (K) c.setRGB(K.getX(i), K.getY(i), K.getZ(i)); else if (f) col(c, x, y, z, N.getX(i), N.getY(i), N.getZ(i)); this.c.push(c.r, c.g, c.b); }
      return this;
    }
    geo() { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(this.n, 3)); g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3)); return g; }
    mesh(mat) { const m = new T.Mesh(this.geo(), mat || matte()); m.castShadow = m.receiveShadow = true; return m; }
  }
  // Every built surface gets a little grain, so nothing looks like bare plastic.
  function matte(o = {}) {
    const { sway, grain = .16, ...r } = o, m = new T.MeshStandardMaterial({ vertexColors: true, roughness: .88, ...r });
    m.onBeforeCompile = s => {
      s.uniforms.uTime = U.time; s.uniforms.uWind = U.wind;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vG;uniform float uTime,uWind;').replace('#include <begin_vertex>', `#include <begin_vertex>\nvG=position;
        ${sway ? `{vec3 o=vec3(0.);
          #ifdef USE_INSTANCING
          o=instanceMatrix[3].xyz;
          #endif
          float k=pow(max(position.y,0.)*${(1 / sway).toFixed(4)},2.);float r=length(position.xz);transformed.x+=k*uWind*(sin(uTime*.9+o.x*.13+o.z*.1)*.22+sin(uTime*2.3+o.x+position.z*1.3)*.035*r);transformed.y+=k*uWind*sin(uTime*1.9+o.z+position.x*1.4)*.035*r;}` : ''}`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vG;${N2}`).replace('#include <color_fragment>', `#include <color_fragment>\ndiffuseColor.rgb*=1.+(n2(vG.xz*2.6+vG.y*3.1)*.6+n2(vG.xy*9.+vG.z*8.)*.4-.5)*${(grain * 2).toFixed(2)};`);
    };
    m.customProgramCacheKey = () => 'mt' + (sway || 0) + grain; return m;
  }
  const box = (w, h, d) => new T.BoxGeometry(w, h, d), cyl = (a, b, h, n = 12, open) => new T.CylinderGeometry(a, b, h, n, 1, open), ball = (r, n = 10) => new T.SphereGeometry(r, n, Math.ceil(n * .7));
  // A soft body along a curve with its own thickness at each point: necks, legs, trunks, ropes.
  function limb(pts, rad, n = 8, steps, flat = 1) {
    const cv = new T.CatmullRomCurve3(pts.map(p => new V3(...p))), S = steps || (pts.length - 1) * 4, P = [], I = []; let u = new V3();
    for (let i = 0; i <= S; i++) {
      const t = i / S, c = cv.getPoint(t), d = cv.getTangent(t), k = t * (rad.length - 1), a = Math.min(Math.floor(k), rad.length - 2), r = rad.length === 1 ? rad[0] : mix(rad[a], rad[a + 1], sm(0, 1, k - a));
      if (!i) { u.set(0, 0, 1); if (Math.abs(d.z) > .9) u.set(1, 0, 0); } u.sub(d.clone().multiplyScalar(u.dot(d))).normalize(); const v = new V3().crossVectors(d, u);
      for (let j = 0; j < n; j++) { const q = j / n * Math.PI * 2; P.push(c.x + (u.x * Math.cos(q) * flat + v.x * Math.sin(q)) * r, c.y + (u.y * Math.cos(q) * flat + v.y * Math.sin(q)) * r, c.z + (u.z * Math.cos(q) * flat + v.z * Math.sin(q)) * r); if (i < S) { const A = i * n + j, B = i * n + (j + 1) % n; I.push(A, B, A + n, B, B + n, A + n); } }
    }
    [0, S].forEach(i => { const c = cv.getPoint(i / S), k = P.length / 3; P.push(c.x, c.y, c.z); for (let j = 0; j < n; j++) i ? I.push(i * n + j, i * n + (j + 1) % n, k) : I.push(j, k, (j + 1) % n); });
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
  }
  const shade = (hex, y0, y1, k = .55) => { const b = C(hex); return (c, x, y) => c.copy(b).multiplyScalar(mix(k, 1, sm(y0, y1, y))); };

  function palmGeo(H, lean, fronds, fruit) {
    const b = new Build(), top = [lean, H, lean * .3];
    b.add(limb([[0, -.4, 0], [lean * .1, H * .35, 0], [lean * .45, H * .7, lean * .1], top], [.36, .25, .22, .2, .26], 9, 26), (c, x, y) => { const r = (y * 2.6) % 1; c.set('#7d5636').lerp(C('#4a301d'), r < .32 ? .85 : .1 + r * .25).multiplyScalar(mix(.75, 1.05, y / H)); });
    for (let i = 0; i < 9; i++) { const a = i * 2.4, y = H - .2 - i * .09; b.add(limb([[top[0] + Math.cos(a) * .16, y, top[2] + Math.sin(a) * .16], [top[0] + Math.cos(a) * .42, y + .28, top[2] + Math.sin(a) * .42]], [.09, .04], 5, 2), '#8a6a42'); }
    const G = [C('#3d5a24'), C('#5d7a2f'), C('#88953f'), C('#a0843f')];
    for (let i = 0; i < fronds; i++) {
      const u = i / fronds, az = i * 2.39996, el = mix(1.28, -.55, Math.pow(u, .85)) + R(-.08, .08), L = mix(2.9, 3.9, Math.sin(u * 3.1)) * (H > 7 ? 1.05 : .92), dry = u > .9, ca = Math.cos(az), sa = Math.sin(az), S = low ? 9 : 14; let p = [0, 0], e = el; const line = [[0, 0]];
      for (let s = 0; s < S; s++) { e -= (1.75 + .5 * u) / S * (1 - .35 * Math.sin(Math.max(e, 0))); p = [p[0] + Math.cos(e) * L / S, p[1] + Math.sin(e) * L / S]; line.push(p); }
      const at = (s, side, dn) => { const k = Math.min(s, 1) * S, a = Math.min(Math.floor(k), S - 1), f = k - a, r = mix(line[a][0], line[a + 1][0], f), y = mix(line[a][1], line[a + 1][1], f); return [top[0] + ca * r - sa * side, top[1] + y - dn, top[2] + sa * r + ca * side]; };
      const tri = (A, B, D, col, k) => { [A, B, D].forEach(q => { const nx = q[0] - top[0], ny = 1.6 + (q[1] - top[1]) * .35, nz = q[2] - top[2], l = 1 / Math.hypot(nx * .5, ny, nz * .5); b.p.push(...q); b.n.push(nx * .5 * l, ny * l, nz * .5 * l); b.c.push(col.r * k, col.g * k, col.b * k); }); };
      const J = low ? 15 : 24, base = dry ? G[3] : G[Math.floor(R(3)) % 3].clone().lerp(G[2], .25 * (1 - u));
      for (let j = 0; j < S; j++) { const a = j / S, c2 = (j + 1) / S, w = .045 * (1 - a * .7); tri(at(a, -w, 0), at(a, w, 0), at(c2, 0, 0), G[2], .8); }
      for (let j = 2; j <= J; j++) { const s = j / J, l = .82 * Math.pow(Math.sin(Math.PI * (s * .8 + .14)), .7) * (dry ? .7 : 1), w = .5 / J; [-1, 1].forEach(sd => { const f = Math.min(s + l * .62 / L, 1.04), tip = at(f, sd * l * .74, l * (.26 + .3 * u)); if (f > 1) { tip[0] += ca * (f - 1) * L; tip[2] += sa * (f - 1) * L; } tri(at(s - w, 0, 0), at(s + w, 0, 0), tip, base, (.72 + .42 * s) * R(.88, 1.1) * mix(1.05, .68, u)); }); }
    }
    if (fruit) for (let i = 0; i < 6; i++) { const a = i * 1.05 + .3, x = top[0] + Math.cos(a) * .5, z = top[2] + Math.sin(a) * .5; b.add(limb([[top[0], H - .05, top[2]], [x, H + .05, z], [x * 1.04 + Math.cos(a) * .12, H - .55, z + Math.sin(a) * .12]], [.035, .03], 4, 5), '#c99a3d'); for (let k = 0; k < 14; k++) b.add(ball(.085, 5), k % 3 ? '#b4531f' : '#d98a2b', M(x + Math.cos(a) * .12 + R(-.17, .17), H - .55 - R(.55), z + Math.sin(a) * .12 + R(-.17, .17), 0, [1, 1.4, 1])); }
    return b.geo();
  }
  function palms(scene, list) {
    const mat = matte({ side: T.DoubleSide, sway: 10, roughness: .72, grain: .08 }), kinds = [[8.2, .9, 24, 1], [6.2, -.7, 22, 1], [10, 1.5, 26, 0], [3.4, .15, 18, 0]].map(a => palmGeo(...a));
    kinds.forEach((g, k) => { const l = list.filter(p => (p.k || 0) === k); if (!l.length) return; const m = new T.InstancedMesh(g, mat, l.length), c = new T.Color(); l.forEach((p, i) => { m.setMatrixAt(i, M(p.x, p.y, p.z, p.r, p.s)); m.setColorAt(i, c.setRGB(1, 1, 1).multiplyScalar(R(.86, 1.12))); }); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; scene.add(m); });
  }
  function tufts(scene, list, dry) {
    const b = new Build(); for (let i = 0; i < 16; i++) { const a = R(6.28), h = R(.5, 1.1), o = R(.1, .5), x = Math.cos(a) * .16, z = Math.sin(a) * .16, g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([x - z * .16, 0, z + x * .16, x + z * .16, 0, z - x * .16, x + Math.cos(a) * o, h, z + Math.sin(a) * o], 3)); g.setAttribute('normal', new T.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0], 3)); const q = C(dry ? '#8d8045' : '#5f7a30'), t = C(dry ? '#c9b068' : '#a9b552'); b.add(g, (c, X, y) => c.copy(q).lerp(t, y).multiplyScalar(.6 + y * .5)); }
    const m = new T.InstancedMesh(b.geo(), matte({ side: T.DoubleSide, sway: 2, grain: .05 }), list.length); list.forEach((p, i) => m.setMatrixAt(i, M(p.x, p.y - .04, p.z, R(6.28), [p.s, p.s * R(.8, 1.3), p.s]))); m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; scene.add(m);
  }

  // People: calm silhouettes in local dress, no faces.
  function person(kind, pose) {
    const b = new Build(), w = { man: '#f4efe4', woman: '#1d1a1f', child: '#efe6d4', crew: '#e9e2d2', guest: ['#5b7f8e', '#a5553c', '#c99a4a', '#6d7a4a'][Math.floor(R(4))] }[kind], s = kind === 'child' ? .66 : 1, sit = pose === 'sit';
    const pr = sit ? [[.0, 0], [.42, .02], [.44, .16], [.3, .3], [.2, .55], [.2, .74], [.08, .86]] : [[.0, .02], [.27, .02], [.24, .4], [.19, .85], [.21, 1.2], [.2, 1.36], [.07, 1.47]], H = sit ? .86 : 1.47;
    b.add(new T.LatheGeometry(pr.map(p => new T.Vector2(p[0], p[1])), 12), shade(w, 0, H * .6, kind === 'woman' ? .8 : .66), M(0, 0, 0, 0, [1, 1, .82]));
    const sh = H - .16; [-1, 1].forEach(d => b.add(limb(pose === 'wave' && d > 0 ? [[.18, sh, 0], [.38, sh + .15, .05], [.42, sh + .52, .05]] : pose === 'hold' ? [[d * .18, sh, 0], [d * .27, sh - .3, .06], [d * .1, sh - .32, .3]] : [[d * .18, sh, 0], [d * .27, sh - .3, .02], [d * .23, sh - .58, .09]], [.075, .065, .05], 6, 6), w));
    b.add(ball(.125, 10), kind === 'guest' ? '#c98f68' : '#a9714a', M(0, H + .13, .015));
    if (kind === 'man' || kind === 'child' || kind === 'crew') { b.add(new T.SphereGeometry(.155, 12, 6, 0, 6.3, 0, 1.5), '#fbf7ee', M(0, H + .14, -.01)); b.add(limb([[0, H + .17, -.12], [0, H - .06, -.19], [0, H - .36, -.2]], [.12, .15, .16], 7, 5, 1), '#f7f1e6'); if (kind === 'man') { const t = new T.TorusGeometry(.142, .017, 5, 16); b.add(t, '#17120f', M(0, H + .2, -.01, 0, 1, Math.PI / 2 - .12)); } }
    else if (kind === 'woman') { b.add(new T.SphereGeometry(.16, 12, 8, 0, 6.3, 0, 1.9), '#141216', M(0, H + .13, -.03)); b.add(limb([[0, H + .1, -.1], [0, H - .3, -.17]], [.13, .2], 7, 3), '#17141a'); }
    else b.add(new T.CylinderGeometry(.13, .27, .1, 12), '#d8bd86', M(0, H + .24, 0));
    const g = b.geo(); g.scale(s, s, s); return g;
  }
  // Groups of people, each on their own small idle movement.
  function crowd(scene, list) {
    const map = {}; list.forEach(p => { const k = p.kind + '|' + (p.pose || '') + '|' + (p.v || 0); (map[k] = map[k] || []).push(p); }); const sets = Object.entries(map).map(([k, l]) => { const [kind, pose] = k.split('|'), m = new T.InstancedMesh(person(kind, pose), matte({ grain: .05 }), l.length); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; scene.add(m); return [m, l]; });
    let last = -1; const up = t => { if (t - last < .05 && t > last) return; last = t; sets.forEach(([m, l]) => { l.forEach((p, i) => m.setMatrixAt(i, M(p.x, p.y + (p.jump ? Math.max(0, Math.sin(t * 5 + i * 2.1)) * .09 : 0), p.z, p.r + Math.sin(t * .5 + i * 1.7) * .16, p.s || 1, 0, Math.sin(t * .8 + i) * .018))); m.instanceMatrix.needsUpdate = true; }); }; up(0); return up;
  }

  function camel(blanket) {
    const coat = C(['#d9ae78', '#c99660', '#e6c79a'][Math.floor(R(3))]), f = (c, x, y, z, nx, ny) => c.copy(coat).multiplyScalar(.7 + .34 * sm(.4, 2.1, y) + .05 * ny), b = new Build();
    b.add(limb([[0, 1.55, -.98], [0, 1.72, -.6], [0, 1.74, 0], [0, 1.66, .6], [0, 1.62, .98]], [.2, .42, .5, .47, .27], 12, 18, .82), f);
    b.add(limb([[0, 1.95, -.5], [0, 2.3, -.12], [0, 1.98, .36]], [.16, .33, .16], 10, 10, .72), f);
    b.add(limb([[0, 1.64, .82], [0, 1.4, 1.26], [0, 1.72, 1.62], [0, 2.28, 1.74], [0, 2.5, 1.84]], [.29, .2, .145, .12, .12], 10, 20), f);
    b.add(limb([[0, 2.5, 1.74], [0, 2.55, 1.96], [0, 2.44, 2.22], [0, 2.37, 2.36]], [.09, .15, .105, .075], 9, 10, .86), f);
    [-1, 1].forEach(d => { b.add(limb([[d * .09, 2.62, 1.8], [d * .14, 2.75, 1.74]], [.05, .015], 5, 2), f); b.add(ball(.026, 6), '#20140c', M(d * .115, 2.56, 2.0)); });
    b.add(limb([[0, 1.62, -1.02], [0, 1.3, -1.16], [0, .98, -1.13]], [.05, .03, .05], 5, 5), f);
    if (blanket) { const S = ['#8e1f22', '#1c1716', '#f0e4cc', '#8e1f22', '#c8892f']; b.add(new T.SphereGeometry(.56, 18, 10, 0, 6.3, 0, 1.75), (c, x, y, z) => c.set(S[Math.abs(Math.floor(z * 9)) % 5]), M(0, 1.7, -.08, 0, [.86, 1.12, 1.02])); [-1, 1].forEach(d => { b.add(box(.2, .5, .62), (c, x, y, z) => c.set(S[Math.abs(Math.floor(y * 11)) % 5]), M(d * .5, 1.5, -.08, 0, 1, 0, d * .1)); for (let i = 0; i < 5; i++) b.add(limb([[d * .56, 1.27, -.33 + i * .125], [d * .58, 1.02, -.33 + i * .125]], [.022, .032], 4, 1), i % 2 ? '#c8892f' : '#8e1f22'); }); b.add(new T.TorusGeometry(.2, .035, 6, 14), '#8e1f22', M(0, 1.42, 1.24, 0, 1, .9)); }
    const g = new T.Group(), mt = matte({ grain: .09 }); g.add(b.mesh(mt)); const legs = [];
    [[-.23, .72, 1], [.23, .72, 1], [-.23, -.72, 0], [.23, -.72, 0]].forEach(([x, z, fr], i) => { const L = new Build(); L.add(limb([[0, .1, 0], [0, -.5, fr ? .02 : -.05], [0, -.8, fr ? .03 : .06], [0, -1.42, 0]], [.2, .12, .085, .06], 8, 12), (c, X, y, Z, nx, ny) => f(c, 0, y + 1.5, 0, 0, ny)); L.add(limb([[0, -1.44, -.03], [0, -1.48, .11]], [.085, .09], 7, 2), f); const m = L.mesh(mt); m.position.set(x, 1.5, z); g.add(m); legs.push([m, [0, 2.6, 3.7, .9][i]]); });
    g.userData.walk = p => { legs.forEach(([m, o]) => { m.rotation.x = Math.sin(p + o) * .3; }); g.children[0].position.y = Math.abs(Math.sin(p)) * .035; g.children[0].rotation.z = Math.sin(p) * .012; }; return g;
  }

  // A goat-hair tent with a woven Sadu wall, poles, ropes, rug and cushions.
  function tent(b, x, y, z, r, w = 9, d = 5) {
    const m0 = M(x, y, z, r), ad = (g, c, m = M()) => b.add(g, c, m0.clone().multiply(m)), S = ['#7d1a1d', '#1a1514', '#efe3cb', '#7d1a1d', '#b9792b', '#1a1514'], nx = K_low ? 40 : 64, nz = 10, P = [], I = [], top = (u, v) => 1.55 + 1.25 * Math.pow(1 - Math.abs(v * 2 - 1), .8) * (.82 + .18 * Math.cos(u * Math.PI * 6)) - .28 * Math.pow(Math.abs(u * 2 - 1), 3) - .1 * Math.sin(u * Math.PI * 3) ** 2;
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const u = i / nx, v = j / nz; P.push((u - .5) * w, top(u, v), (v - .5) * d); if (i < nx && j < nz) { const k = j * (nx + 1) + i; I.push(k, k + nx + 1, k + 1, k + 1, k + nx + 1, k + nx + 2); } }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); const cloth = (c, X, Y, Z) => { const q = m0.clone().invert(), v = new V3(X, Y, Z).applyMatrix4(q), s = Math.abs(Math.floor((v.x + 50) * 1.6)) % 4; c.set(s === 0 ? '#ead9b6' : s === 2 ? '#6a4a34' : '#4a3529'); }; ad(g, cloth); const g2 = g.clone().toNonIndexed(), A = g2.attributes.normal; for (let i = 0; i < A.count; i++) A.setXYZ(i, -A.getX(i), -A.getY(i), -A.getZ(i)); ad(g2, '#5a4031', M(0, -.05, 0));
    const wall = (c, X, Y) => c.set(S[Math.abs(Math.floor((Y - y) * 5.2)) % 6]); ad(box(w, 1.5, .07), wall, M(0, .78, -d / 2)); [-1, 1].forEach(s => ad(box(.07, 1.35, d * .92), wall, M(s * w / 2, .7, 0)));
    for (let i = 0; i <= 4; i++) { const X = (i / 4 - .5) * w; ad(cyl(.05, .06, 1.6, 7), '#7a5230', M(X, .8, d / 2)); if (i % 2 === 0) ad(cyl(.055, .06, 2.7, 7), '#7a5230', M(X * .9, 1.35, 0)); [1, -1].forEach(s => ad(limb([[X, 1.58, s * d / 2], [X * 1.1, .02, s * (d / 2 + 2.2)]], [.016], 4, 1), '#c9b48c')); }
    ad(box(w * .9, .05, d * .86), (c, X, Y, Z) => { const v = Math.abs(Math.floor(X * 1.7 + Z * 1.7)) % 2; c.set(v ? '#8e2323' : '#a5382a'); }, M(0, .04, 0)); for (let i = 0; i < 7; i++) ad(box(.95, .34, .5), i % 2 ? '#9d2b27' : '#d1a044', M((i / 6 - .5) * w * .78, .22, -d / 2 + .5)); ad(cyl(.55, .55, .22, 14), '#6b4226', M(0, .16, .3)); ad(new T.LatheGeometry([[0, 0], [.14, 0], [.17, .1], [.08, .24], [.06, .34], [.11, .42], [0, .5]].map(a => new T.Vector2(...a)), 10), '#e0b04c', M(-.12, .27, .3)); ad(ball(.06, 6), '#efe6d4', M(.2, .3, .2)); ad(ball(.06, 6), '#efe6d4', M(.26, .3, .42));
  }

  function suv(col, rack = true) {   // generic desert 4x4, no maker
    const s = new T.Shape(); [[-2.05, .55], [-2.1, 1.02], [-1.95, 1.18], [-1.75, 1.82], [.35, 1.86], [1.0, 1.22], [1.95, 1.12], [2.12, .95], [2.12, .55]].forEach((p, i) => i ? s.lineTo(...p) : s.moveTo(...p)); s.closePath();
    const g = new T.ExtrudeGeometry(s, { depth: 1.5, bevelEnabled: true, bevelSize: .09, bevelThickness: .09, bevelSegments: 2 }); g.translate(0, 0, -.75); const b = new Build(); b.add(g, col, M(0, 0, 0, -Math.PI / 2));
    const k = M(0, 0, 0, -Math.PI / 2), ad = (q, c, m) => b.add(q, c, k.clone().multiply(m)); ad(box(1.95, .46, 1.71), '#141a20', M(-.72, 1.52, 0)); ad(box(.09, .5, 1.74), col, M(-.72, 1.52, 0)); ad(box(.06, .58, 1.3), '#18212a', M(.71, 1.55, 0, 0, 1, 0, .8)); ad(box(.1, .22, 1.5), '#2a2a2a', M(2.18, .78, 0)); ad(box(.1, .22, 1.5), '#2a2a2a', M(-2.16, .74, 0)); ad(box(4.1, .16, 1.72), '#23211f', M(0, .52, 0));
    [-1, 1].forEach(z => { ad(ball(.13, 8), '#fff3c8', M(2.14, 1.0, z * .58)); ad(box(.06, .16, .2), '#c0281e', M(-2.14, 1.05, z * .68)); [-1.3, 1.32].forEach(x => { ad(cyl(.52, .52, .4, 18), '#161514', M(x, .5, z * .84, 0, 1, Math.PI / 2)); ad(cyl(.24, .24, .43, 10), '#9a958a', M(x, .5, z * .84, 0, 1, Math.PI / 2)); ad(new T.TorusGeometry(.58, .07, 5, 12, Math.PI), '#1f1d1b', M(x, .58, z * .86)); }); });
    if (rack) { ad(box(1.7, .07, 1.3), '#2a2623', M(-.75, 1.98, 0)); ad(box(.5, .3, .8), '#7a5a34', M(-1.1, 2.15, 0)); ad(cyl(.4, .4, .16, 14), '#1a1918', M(-.3, 2.1, 0)); } return b.geo();
  }

  // ---------- light points, dust, fire ----------
  const PV = 'attribute float aS;attribute vec4 aC;varying vec4 vC;uniform float uPx;void main(){vC=aC;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=aS*uPx/max(-m.z,.1);gl_Position=projectionMatrix*m;}';
  const px = { value: 700 };
  function points(scene, n, add) {
    const g = new T.BufferGeometry(), P = new Float32Array(n * 3), S = new Float32Array(n), K = new Float32Array(n * 4); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('aS', new T.BufferAttribute(S, 1)); g.setAttribute('aC', new T.BufferAttribute(K, 4));
    const m = new T.Points(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: add ? T.AdditiveBlending : T.NormalBlending, uniforms: { uPx: px }, vertexShader: PV, fragmentShader: `varying vec4 vC;void main(){float d=length(gl_PointCoord-.5)*2.;float a=${add ? 'pow(max(1.-d,0.),2.2)+smoothstep(.22,.05,d)*.8' : 'smoothstep(1.,.1,d)'};if(a<.01)discard;gl_FragColor=vec4(vC.rgb,vC.a*a);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }` })); m.frustumCulled = false; m.renderOrder = 5; scene.add(m);
    return { m, set(i, x, y, z, s, r, gg, b, a) { P[i * 3] = x; P[i * 3 + 1] = y; P[i * 3 + 2] = z; S[i] = s; K[i * 4] = r; K[i * 4 + 1] = gg; K[i * 4 + 2] = b; K[i * 4 + 3] = a; }, flush() { for (const k of ['position', 'aS', 'aC']) g.attributes[k].needsUpdate = true; } };
  }
  // Lamps glow softly at sunset and take over at night.
  function lamps(scene, list) { const p = points(scene, list.length, true); let last = -1; return t => { if (Math.abs(t - last) < .04) return; last = t; const k = mix(.4, 1, U.night.value) * (U.day ? 0 : 1); list.forEach((l, i) => { const f = 1 + .12 * Math.sin(t * 3 + i * 1.9), c = l.c || [1, .66, .28]; p.set(i, l.x, l.y, l.z, (l.s || 1.1) * f, c[0], c[1], c[2], k * (l.a || .85)); }); p.flush(); }; }
  // A pool of short-lived soft puffs: smoke, dust, embers, spray.
  function puffs(scene, n, add) { const p = points(scene, n, add), q = Array.from({ length: n }, () => ({ l: 0 })); let k = 0; return { emit(o) { q[k] = { t: 0, ...o }; k = (k + 1) % n; }, step(dt) { q.forEach((o, i) => { if (!o.l || o.t >= o.l) { p.set(i, 0, -999, 0, 0, 0, 0, 0, 0); return; } o.t += dt; const u = o.t / o.l; o.x += o.vx * dt; o.y += o.vy * dt; o.z += o.vz * dt; if (o.g) o.vy -= o.g * dt; if (o.drag) { const d = Math.exp(-o.drag * dt); o.vx *= d; o.vy *= d; o.vz *= d; } const li = add ? 1 : U.lit.value; p.set(i, o.x, o.y, o.z, mix(o.s0, o.s1, Math.sqrt(u)), o.c[0] * li, o.c[1] * li, o.c[2] * li, o.a * Math.min(1, u * 8) * (1 - u)); }); p.flush(); } }; }
  function fire(scene, x, y, z, s = 1) {
    const b = new Build(); for (let i = 0; i < 11; i++) { const a = i / 11 * 6.28; b.add(new T.DodecahedronGeometry(.24, 0), ['#8c6a4c', '#6d5140', '#a07c58'][i % 3], M(Math.cos(a) * .85, .08, Math.sin(a) * .85, a, [1, .8, 1.1])); } for (let i = 0; i < 6; i++) { const a = i * 1.05; b.add(limb([[Math.cos(a) * .62, .06, Math.sin(a) * .62], [Math.cos(a) * -.06, .5, Math.sin(a) * -.06]], [.085, .06], 6, 2), '#2c1a10'); } const base = b.mesh(); base.position.set(x, y, z); base.scale.setScalar(s); scene.add(base);
    const fl = new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: { uTime: U.time }, vertexShader: 'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 vU;uniform float uTime;${N2}void main(){vec2 u=vU;u.x+=(n2(vec2(u.x*3.,u.y*3.-uTime*2.6))-.5)*.45*u.y;float n=n2(vec2(u.x*5.,u.y*4.-uTime*3.2))*.6+n2(vec2(u.x*11.,u.y*8.-uTime*5.))*.4;float w=1.-abs(u.x-.5)*2.;float a=smoothstep(.12,.75,w*1.25-u.y*.95+n*.55-.12)*smoothstep(0.,.06,u.y);vec3 c=mix(vec3(1.,.16,.02),vec3(1.,.82,.34),smoothstep(.35,.95,a*(1.15-u.y)));gl_FragColor=vec4(c*2.1,min(a*1.25,1.));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }` }); for (let i = 0; i < 3; i++) { const m = new T.Mesh(new T.PlaneGeometry(1.5, 2.1), fl); m.position.set(x, y + 1.1 * s, z); m.scale.setScalar(s); m.rotation.y = i * 1.05; m.renderOrder = 4; scene.add(m); }
    const L = new T.PointLight('#ff8a3a', 30, 26 * s, 1.7); L.position.set(x, y + 1.5 * s, z); scene.add(L); const glow = lamps(scene, [{ x, y: y + .9 * s, z, s: 6 * s, a: .5, c: [1, .45, .14] }]), sp = puffs(scene, 40, true), sk = puffs(scene, 46, false); let a1 = 0, a2 = 0;
    return (t, dt) => { L.intensity = mix(26, 85, U.night.value) * (.85 + .15 * Math.sin(t * 11) + .1 * Math.sin(t * 23.7)) * s; glow(t); a1 += dt; a2 += dt; if (a1 > .13) { a1 = 0; sp.emit({ x: x + R(-.3, .3), y: y + .6, z: z + R(-.3, .3), vx: R(.1, .6), vy: R(1.2, 2.6), vz: R(-.2, .2), l: R(1, 2.4), s0: .12, s1: .05, c: [1, .5, .15], a: 1 }); } if (a2 > .2) { a2 = 0; sk.emit({ x, y: y + 1.7 * s, z, vx: R(.35, .8), vy: R(.9, 1.4), vz: R(-.15, .15), l: 7, s0: .7, s1: 4.6, c: [.62, .54, .48], a: .16 }); } sp.step(dt); sk.step(dt); };
  }
  // Strings of lamps between posts; returns lamp positions.
  function strings(b, posts, out, sag = 1, step = 1.1) { for (let i = 0; i < posts.length - 1; i++) { const A = posts[i], B = posts[i + 1]; if (!A || !B) continue; const pt = u => [mix(A[0], B[0], u), mix(A[1], B[1], u) - sag * 4 * u * (1 - u), mix(A[2], B[2], u)], L = Math.hypot(A[0] - B[0], A[2] - B[2]), n = Math.max(2, Math.round(L / step)); b.add(limb([0, .25, .5, .75, 1].map(pt), [.014], 3, 10), '#2a211b'); for (let k = 1; k < n; k++) { const q = pt(k / n); b.add(ball(.06, 5), '#ffe2a6', M(q[0], q[1] - .07, q[2])); out.push({ x: q[0], y: q[1] - .07, z: q[2], s: .95 }); } } }
  function flag(scene, x, y, z, h = 9, s = 1) {
    const b = new Build(); b.add(cyl(.05, .08, h, 8), '#d9d2c4', M(0, h / 2, 0)); b.add(ball(.12, 8), '#d6a640', M(0, h + .05, 0)); const p = b.mesh(); p.position.set(x, y, z); scene.add(p); const g = new T.PlaneGeometry(3 * s, 1.5 * s, 24, 8); g.translate(1.5 * s, 0, 0);
    const m = new T.ShaderMaterial({ side: T.DoubleSide, uniforms: { uTime: U.time, uLit: U.lit }, vertexShader: 'varying vec2 vU;varying float vS;uniform float uTime;void main(){vU=uv;vec3 p=position;float a=uv.x*.34;p.z+=sin(uv.x*8.-uTime*5.)*a;p.y+=sin(uv.x*5.-uTime*3.6)*a*.25-uv.x*uv.x*.12;vS=cos(uv.x*8.-uTime*5.)*uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
      fragmentShader: `varying vec2 vU;varying float vS;uniform float uLit;void main(){vec3 c=vU.x<.25?vec3(.72,.02,.03):vU.y>.6667?vec3(.0,.22,.07):vU.y>.3333?vec3(.9):vec3(.012);gl_FragColor=vec4(c*(.86+.2*vS)*max(uLit,.3),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }` }), f = new T.Mesh(g, m); f.position.set(x, y + h - .85 * s, z); f.rotation.y = -.25; scene.add(f);
  }
  function bird(scene, col = '#4a3526', s = 1) { const g = new T.Group(), b = new Build(); b.add(limb([[0, 0, -.45], [0, .03, 0], [0, .06, .3], [0, .06, .46]], [.03, .12, .1, .03], 7, 9), col); b.add(new T.ConeGeometry(.16, .4, 4), col, M(0, 0, -.55, 0, [1, 1, .25], Math.PI / 2)); g.add(b.mesh()); const w = [-1, 1].map(d => { const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute([0, .03, .18, 0, .03, -.16, d * .55, .05, .14, d * .55, .05, .14, 0, .03, -.16, d * .6, .05, -.14, d * .55, .05, .14, d * .6, .05, -.14, d * 1.3, .02, -.16], 3)); q.computeVertexNormals(); const m = new T.Mesh(q, new T.MeshStandardMaterial({ color: col, side: T.DoubleSide, roughness: .9 })); m.castShadow = true; g.add(m); return m; }); g.scale.setScalar(s); scene.add(g); return (x, y, z, dir, t, bank = .3) => { g.position.set(x, y, z); g.rotation.set(0, dir, bank, 'YXZ'); const f = Math.sin(t * 7) * .5 * Math.max(0, Math.sin(t * .6)) + .12; w[0].rotation.z = -f; w[1].rotation.z = f; }; }
  // A thin strip laid on the ground: tyre tracks and paths.
  function ribbon(height, pts, w, col, op, n = 120, closed) { const cv = new T.CatmullRomCurve3(pts.map(p => new V3(p[0], 0, p[1])), closed), P = [], I = [], K = []; for (let i = 0; i <= n; i++) { const c = cv.getPoint(i / n), d = cv.getTangent(i / n); [-1, 1].forEach(s => { const x = c.x - d.z * s * w / 2, z = c.z + d.x * s * w / 2; P.push(x, height(x, z) + .06, z); K.push(1, 1, 1, closed ? 1 : Math.min(1, Math.min(i, n - i) / 12)); }); if (i < n) { const k = i * 2; I.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(K, 4)); g.setIndex(I); g.computeVertexNormals(); const m = new T.Mesh(g, new T.MeshStandardMaterial({ color: col, vertexColors: true, transparent: true, opacity: op, roughness: 1, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, side: T.DoubleSide })); m.receiveShadow = true; m.renderOrder = 1; return m; }

  return { T, low, V3, C, U, R, reseed, clamp, mix, sm, noise, fbm, dune, sky, terrain, water, M, Build, matte, box, cyl, ball, limb, shade, palms, tufts, person, crowd, camel, tent, suv, points, lamps, puffs, fire, strings, flag, bird, ribbon, px, N2 };
};
