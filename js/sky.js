// The sky: one three.js scene with two stagings.
// "system": Earth and Mars where they really are on a given date, and the signal between them.
// "worlds": the three worlds side by side, to fly to.
window.Orrery = function (canvas, calm, map) {
  const T = THREE, D2R = Math.PI / 180;
  let ren; try { ren = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch { ren = flat(); }
  ren.setClearColor(0x000000, 1);
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(34, 1, 0.05, 900);
  const AZ = new T.Color('#2FA3E6'), RO = new T.Color('#F0505E');
  // Everything that glows adds its light and its opacity together. Light without opacity is undefined over a page:
  // Safari shows it, Chrome on a Mac drops it, and the signal, the orbits and the Sun are gone.
  const ADD = { transparent: true, depthWrite: false, blending: T.CustomBlending, blendEquation: T.AddEquation, blendSrc: T.SrcAlphaFactor, blendDst: T.OneFactor, blendSrcAlpha: T.OneFactor, blendDstAlpha: T.OneFactor };
  const NOISE = `
  float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
  float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
   return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),
              mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
  float fb(vec3 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}`;
  const VS = `varying vec3 vN,vP,vO;varying vec2 vU;void main(){vU=uv;vO=normalize(position);vN=normalize(mat3(modelMatrix)*normal);
    vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
  const head = `varying vec3 vN,vP,vO;varying vec2 vU;uniform vec3 L;uniform float t;uniform sampler2D map;${NOISE}`;
  const mat = (fs, extra) => new T.ShaderMaterial(Object.assign({ vertexShader: VS, fragmentShader: head + fs,
    uniforms: { L: { value: new T.Vector3(1, 0, 0) }, t: { value: 0 }, map: { value: null } } }, extra || {}));
  const earthM = mat(`void main(){
    vec3 m=texture2D(map,vU).rgb,N=normalize(vN),V=normalize(cameraPosition-vP);
    float land=smoothstep(.35,.65,m.r),d=dot(N,L),day=smoothstep(-.08,.35,d);
    float f=fb(vO*5.),g=fb(vO*13.+3.),lat=abs(vO.y);
    vec3 dry=mix(vec3(.30,.20,.11),vec3(.10,.13,.07),smoothstep(.42,.62,f+.25*(lat-.35)+.18*(1.-smoothstep(.06,.3,lat))));
    vec3 ground=dry*(.6+.8*g);ground=mix(ground,vec3(.75,.8,.85),smoothstep(.95,1.03,lat+.1*f-.04*step(0.,vO.y)));
    vec3 sea=mix(vec3(.006,.035,.085),vec3(.01,.11,.19),m.b*.9);
    vec3 c=mix(sea,ground,land)*(.03+1.25*max(d,0.));
    vec3 H=normalize(L+V);c+=(1.-land)*pow(max(dot(N,H),0.),170.)*vec3(.16,.2,.22)*day;
    vec3 cp=vO*3.2+vec3(t*.006,0.,t*.004);float cl=smoothstep(.5,.78,fb(cp+1.4*fb(cp*2.)));
    c=mix(c,vec3(.72,.78,.84)*(.02+1.1*max(d,0.)),cl*.82);
    c+=(1.-day)*m.g*land*vec3(1.,.66,.34)*1.5*(1.-cl*.7);
    float fr=pow(1.-max(dot(N,V),0.),3.);c+=fr*vec3(.06,.38,.72)*(.12+1.2*day);
    gl_FragColor=vec4(pow(c,vec3(.74)),1.);}`);
  const marsM = mat(`void main(){
    vec3 N=normalize(vN),V=normalize(cameraPosition-vP);float e=.012;
    float a=fb(vO*3.),b=fb(vO*11.+a*2.),bx=fb((vO+vec3(e,0.,0.))*11.+a*2.),by=fb((vO+vec3(0.,e,0.))*11.+a*2.);
    N=normalize(N+vec3(b-bx,b-by,0.)*3.2);float d=dot(N,L);
    vec3 c=mix(vec3(.46,.17,.085),vec3(.16,.07,.055),smoothstep(.42,.64,a));
    c=mix(c,vec3(.68,.33,.17),smoothstep(.5,.75,b)*.7);
    c=mix(c,vec3(.9,.86,.84),smoothstep(.93,.97,abs(vO.y)+.05*b));
    c*=.025+1.35*max(d,0.);
    float fr=pow(1.-max(dot(normalize(vN),V),0.),3.5);c+=fr*vec3(.75,.24,.22)*(.05+.8*smoothstep(-.1,.5,d));
    gl_FragColor=vec4(pow(c,vec3(.76)),1.);}`);
  const moonM = mat(`void main(){
    vec3 N=normalize(vN);float e=.014;
    float a=fb(vO*2.4),b=fb(vO*14.),bx=fb((vO+vec3(e,0.,0.))*14.),by=fb((vO+vec3(0.,e,0.))*14.);
    N=normalize(N+vec3(b-bx,b-by,0.)*4.);float d=dot(N,L);
    vec3 c=mix(vec3(.42,.42,.44),vec3(.15,.15,.17),smoothstep(.45,.6,a))*(.65+.7*b);
    gl_FragColor=vec4(pow(c*(.015+1.4*max(d,0.)),vec3(.8)),1.);}`);
  const airM = mat(`void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vP);
    float r=pow(smoothstep(0.,.55,abs(dot(N,V))),2.2);float d=smoothstep(-.35,.6,dot(N,L));
    gl_FragColor=vec4(vec3(.05,.42,.85)/.85,r*d*.765);}`,
    { side: T.BackSide, ...ADD });
  const ball = new T.SphereGeometry(1, 96, 64);
  const earth = new T.Group(), globe = new T.Mesh(ball, earthM), air = new T.Mesh(ball, airM);
  air.scale.setScalar(1.13); earth.add(globe, air);
  const mars = new T.Group(), marsB = new T.Mesh(ball, marsM); mars.add(marsB);
  const moon = new T.Mesh(ball, moonM);
  scene.add(earth, mars, moon);
  new T.TextureLoader().load(map, x => { x.anisotropy = 8; x.wrapS = T.RepeatWrapping; earthM.uniforms.map.value = x; if (calm) frame(0, true); });

  const dots = (count, fn, size, color, op) => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) p.set(fn(i), i * 3);
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3));
    return new T.Points(g, new T.PointsMaterial({ size, color, transparent: true, opacity: op, sizeAttenuation: false, depthWrite: false }));
  };
  const R = s => { let a = Math.sin(s * 127.1) * 43758.5453; return a - Math.floor(a); };
  const sky = (i, q) => { const z = 2 * R(i + q) - 1, a = 6.283 * R(i * 2.3 + q), r = Math.sqrt(1 - z * z) * 400; return [r * Math.cos(a), z * 400, r * Math.sin(a)]; };
  const stars = [dots(2600, i => sky(i, 1), 1, 0x9fb4c8, .55), dots(260, i => sky(i, 77), 2, 0xffffff, .8)];
  scene.add(...stars);
  const ring = new T.Group();                                   // the orbital ring: stations on one thread
  ring.add(dots(520, i => { const a = i / 520 * 6.283; return [1.2 * Math.cos(a), .004 * Math.sin(i * 9), 1.2 * Math.sin(a)]; }, 1.6, 0xffe2b8, .9));
  ring.rotation.set(.42, 0, .32); earth.add(ring);

  const orbit = (pts, c) => { const n = pts.length, g = new T.BufferGeometry().setFromPoints(pts), f = new Float32Array(n); for (let i = 0; i < n; i++) f[i] = i / (n - 1); g.setAttribute('a', new T.BufferAttribute(f, 1));
    return new T.Line(g, new T.ShaderMaterial(Object.assign({ uniforms: { c: { value: c }, h: { value: 0 }, lo: { value: .2 } },
      vertexShader: 'attribute float a;varying float v;void main(){v=a;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'uniform vec3 c;uniform float h,lo;varying float v;void main(){float g=exp(-fract(h-v)*7.);gl_FragColor=vec4(mix(c,vec3(1.),.3+.45*g),lo+.8*g);}' }, ADD))); };
  const glowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, '#fff'); g.addColorStop(.08, 'rgba(255,250,240,.95)'); g.addColorStop(.2, 'rgba(255,225,190,.28)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new T.CanvasTexture(c); })();
  const sun = new T.Sprite(new T.SpriteMaterial({ map: glowTex, ...ADD })); scene.add(sun);

  // Where the planets are: the same two-body sums that give the chapter heads their delay
  const EL = { e: [1.00000261, .01671123, 100.46457166, 102.93768193, 0, 35999.37244981, .32327364], m: [1.52371034, .0933941, -4.55343205, -23.94362959, 49.55953891, 19140.30268499, .44441088] };
  const place = (k, ms) => {
    const E = EL[k], c = (ms / 86400000 + 2440587.5 - 2451545) / 36525, w = E[3] + E[6] * c;
    let M = ((E[2] + E[5] * c - w) % 360) * D2R, x = M; for (let i = 0; i < 6; i++) x -= (x - E[1] * Math.sin(x) - M) / (1 - E[1] * Math.cos(x));
    const v = 2 * Math.atan2(Math.sqrt(1 + E[1]) * Math.sin(x / 2), Math.sqrt(1 - E[1]) * Math.cos(x / 2)), r = E[0] * (1 - E[1] * Math.cos(x)), a = v + w * D2R;
    return new T.Vector3(r * Math.cos(a), 0, -r * Math.sin(a));
  };
  const S = 7, T0 = 3944678400000, PER = { e: 365.25636 * 864e5, m: 686.98 * 864e5 }, path = k => Array.from({ length: 721 }, (_, i) => place(k, T0 + i / 720 * PER[k]).multiplyScalar(S));
  const oe = orbit(path('e'), AZ), om = orbit(path('m'), RO), marks = dots(12, i => place('e', T0 + i / 12 * PER.e).multiplyScalar(S).toArray(), 2, 0x9fd4f5, .5); scene.add(oe, om, marks);

  const N = 1400, ga = new T.BufferGeometry(), aa = new Float32Array(N), pp = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) aa[i] = i / (N - 1);
  ga.setAttribute('position', new T.BufferAttribute(pp, 3)); ga.setAttribute('a', new T.BufferAttribute(aa, 1));
  const beamM = new T.ShaderMaterial({ ...ADD,
    uniforms: { E: { value: new T.Vector3() }, M: { value: new T.Vector3() }, t: { value: 0 }, sp: { value: .2 }, no: { value: 0 }, amp: { value: .1 }, px: { value: 1 } },
    vertexShader: `attribute float a;uniform vec3 E,M;uniform float t,sp,no,amp,px;varying float vA,vI;
     float r(float x){return fract(sin(x*91.7)*43758.5);}
     void main(){vec3 p=mix(E,M,a);float e=sin(3.14159*a);
      float k=pow(.5+.5*sin(6.2832*(a*1.5-t*sp)),10.),q=pow(.5+.5*sin(6.2832*(a*1.5+.37+t*sp)),14.);
      float w=sin(a*150.-t*7.)*k+.7*sin(a*210.+t*6.)*q;
      p+=vec3(0.,1.,0.)*amp*e*w;
      float j=r(a+floor(t*9.)*.013)-.5;p+=vec3(r(a*3.)-.5,j*1.6,r(a*7.)-.5)*no*amp*5.*e;
      vA=a;vI=(.55+k+.8*q)*(1.-no*.72*e);
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);gl_PointSize=(1.4+2.6*k+2.*q)*px;}`,
    fragmentShader: `varying float vA,vI;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;
      vec3 c=vA<.5?mix(vec3(.45,.80,1.),vec3(1.),vA*2.):mix(vec3(1.),vec3(1.,.56,.60),vA*2.-1.);gl_FragColor=vec4(c,vI*(1.-d*1.6));}` });
  const beam = new T.Points(ga, beamM); beam.frustumCulled = false; scene.add(beam);

  const api = { mode: 'system', ms: 3944678400000, noise: 0, target: null, shift: 0, over: false };
  let W = 1, H = 1, last = 0, clock = 0, q = 1, slow = 0, seenF = 0;
  const pos = new T.Vector3(0, 1, 12), look = new T.Vector3(), up = new T.Vector3(0, 1, 0), qT = new T.Quaternion(), v1 = new T.Vector3();
  let fitted = null, sh = 0, noise = 0, snap = true, qFree = true, px = 0, py = 0, mx = 0, my = 0;
  api.size = () => { W = canvas.clientWidth || 1; H = canvas.clientHeight || 1; const d = Math.min(devicePixelRatio || 1, 1.75) * q; ren.setPixelRatio(d); ren.setSize(W, H, false); cam.aspect = W / H; beamM.uniforms.px.value = d * (W < 700 || H < 500 ? .6 : .72); };
  api.pointer = (x, y) => { mx = x; my = y; };
  api.cut = () => { snap = true; };
  const ll = (la, lo) => { const a = (lo + 180) * D2R, b = (90 - la) * D2R; return new T.Vector3(-Math.cos(a) * Math.sin(b), Math.cos(b), Math.sin(a) * Math.sin(b)); };
  let fLa = 0, fLo = 0;
  api.face = (la, lo) => { qFree = false; fLa = la; fLo = lo; qT.setFromUnitVectors(ll(la, lo), v1.copy(pos).sub(earth.position).normalize());
    // keep north up: rotate about the view axis
    const n = new T.Vector3(0, 1, 0).applyQuaternion(qT), f = v1.clone(), a = n.sub(f.clone().multiplyScalar(n.dot(f))).normalize(), b = up.clone().sub(f.clone().multiplyScalar(up.dot(f))).normalize();
    qT.premultiply(new T.Quaternion().setFromAxisAngle(f, Math.atan2(a.clone().cross(b).dot(f), a.dot(b)))); };
  api.free = () => { qFree = true; marsB.rotation.x = 0; };
  // turn the world in front of the visitor by so many degrees: east under the finger, north always up
  api.turn = (dx, dy) => { if (api.target === 'mars') { marsB.rotation.y += dx * D2R; marsB.rotation.x = Math.max(-1.2, Math.min(1.2, marsB.rotation.x + dy * D2R)); return; }
    if (api.target !== 'earth') return; api.face(Math.max(-72, Math.min(72, fLa + dy)), ((fLo - dx + 540) % 360 + 360) % 360 - 180); globe.quaternion.copy(qT); };
  const P = {};
  api.project = (o, off) => { const v = (o === 'earth' ? earth : o === 'mars' ? mars : moon).position.clone(); if (o === 'mid') v.copy(earth.position).add(mars.position).multiplyScalar(.5);
    const r = o === 'mid' ? 0 : (o === 'earth' ? earth : o === 'mars' ? mars : moon).scale.x; const d = v.distanceTo(cam.position); v.project(cam);
    return { x: (v.x * .5 + .5) * W, y: (-v.y * .5 + .5) * H, r: r / d / Math.tan(cam.fov * D2R / 2) * H / 2, z: v.z }; };
  api.spot = (la, lo) => { const v = ll(la, lo).applyQuaternion(globe.quaternion).multiplyScalar(earth.scale.x), f = v.clone().normalize().dot(cam.position.clone().sub(earth.position).normalize()); v.add(earth.position).project(cam); return { x: (v.x * .5 + .5) * W, y: (-v.y * .5 + .5) * H, on: f > .25 }; };
  function frame(now, once) {
    const gapMs = now - last; if (!calm && gapMs < 400 && ++seenF > 40) { slow += ((gapMs > 24 ? 1 : 0) - slow) * .03; if (slow > .6 && q * Math.min(devicePixelRatio || 1, 1.75) > 1.1) { q -= .17; slow = 0; seenF = 0; api.size(); } }
    const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; if (!calm) clock += dt;
    const k = snap || api.mode === 'system' ? 1 : 1 - Math.exp(-dt * 3.2), wantP = new T.Vector3(), wantL = new T.Vector3(), L = new T.Vector3();
    const hf = Math.tan(cam.fov * D2R / 2) * cam.aspect, sys = api.mode === 'system';
    [oe, om, marks, beam, sun].forEach(o => o.visible = sys); ren.setClearAlpha(api.over ? 0 : 1); stars.forEach(s => s.visible = !api.over); sun.material.opacity = .62 + .38 * noise; oe.material.uniforms.lo.value = om.material.uniforms.lo.value = .4 + .25 * noise; earth.visible = sys || !api.target || api.target === 'earth'; mars.visible = sys || !api.target || api.target === 'mars'; moon.visible = sys || !api.target || api.target === 'moon'; ring.visible = true;
    px += (mx - px) * Math.min(1, dt * 3); py += (my - py) * Math.min(1, dt * 3);
    if (sys) {                                   // one fixed camera over the whole system: only the planets move
      const el = fitted ? fitted.el : tilt(), dist = far();
      wantP.set(0, Math.sin(el) * dist, Math.cos(el) * dist); wantL.set(0, 0, 0);
      const e = place('e', api.ms).multiplyScalar(S), m = place('m', api.ms).multiplyScalar(S), z = fitted ? fitted.z : big(), re = 1.04 * z, rm = .74 * z;
      earth.position.copy(e); mars.position.copy(m); earth.scale.setScalar(re); mars.scale.setScalar(rm); moon.scale.setScalar(.2 * z);
      const a = clock * .22; moon.position.set(e.x + Math.cos(a) * 2.1 * z, .32 * z * Math.sin(a), e.z + Math.sin(a) * 2.1 * z);
      const fill = v1.copy(wantP).normalize().multiplyScalar(.85);
      L.copy(e).normalize().negate().add(fill).normalize(); [earthM, airM, moonM].forEach(q => q.uniforms.L.value.copy(L));
      marsM.uniforms.L.value.copy(m).normalize().negate().add(fill).normalize();
      oe.material.uniforms.h.value = (((api.ms - T0) / PER.e) % 1 + 1) % 1; om.material.uniforms.h.value = (((api.ms - T0) / PER.m) % 1 + 1) % 1;
      noise += (api.noise - noise) * (snap ? 1 : Math.min(1, dt * 3));
      const u = m.clone().sub(e), sep = u.length(), b = beamM.uniforms; u.normalize(); api.delay = sep / S * 8.3168;
      b.E.value.copy(e).addScaledVector(u, re * 1.35); b.M.value.copy(m).addScaledVector(u, -rm * 1.3); b.t.value = clock; b.sp.value = 1.5 / Math.max(3, api.delay); b.no.value = noise; b.amp.value = .36 * z;
      sun.scale.setScalar(2.7 + 1.6 * noise);
    } else {
      const tall = cam.aspect < .9;
      earth.position.set(tall ? -.6 : -3.3, tall ? 2.5 : .2, 0); mars.position.set(tall ? .5 : 4.1, tall ? -2.4 : .5, -1.6); moon.position.set(tall ? 1.3 : .55, tall ? .55 : 1.5, -2.4);
      earth.scale.setScalar(tall ? 1.3 : 1.9); mars.scale.setScalar(tall ? 1 : 1.35); moon.scale.setScalar(tall ? .45 : .5);
      L.set(-.75, .32, .55).normalize(); [earthM, airM, moonM, marsM].forEach(m => m.uniforms.L.value.copy(L));
      const g = api.target && { earth, mars, moon }[api.target];
      if (g) { const r = g.scale.x; wantL.copy(g.position); wantP.copy(g.position).add(new T.Vector3(.12 + px * .1, .12 + py * .08, 1).normalize().multiplyScalar(r * (tall ? 7.2 : 4.1 * Math.max(1, 1.56 / cam.aspect)))); }
      else { wantP.set(px * .5, .3 + py * .3, tall ? 15 : 12.4); wantL.set(0, 0, -.6); }
    }
    pos.lerp(wantP, k); look.lerp(wantL, k); sh += (api.shift - sh) * k; if (sys) sh = 0; cam.position.copy(pos); cam.up.copy(up); cam.lookAt(look);
    const tl = cam.aspect < .9; if (sys) { const c = api.seat(); cam.setViewOffset(W, H, (.5 - c[0]) * W, (.5 - c[1]) * H, W, H); } else cam.setViewOffset(W, H, tl ? 0 : -W * sh, tl ? H * Math.abs(sh) * .75 : 0, W, H); cam.updateMatrixWorld();
    if (qFree) { globe.rotateY(dt * .025); } else globe.quaternion.slerp(qT, k);
    marsB.rotation.y += dt * .02; moon.rotation.y += dt * .01; ring.children[0].rotation.y += dt * .05;
    earthM.uniforms.t.value = clock; stars.forEach(s => s.position.copy(cam.position)); snap = false;
    ren.render(scene, cam); api.onframe && api.onframe(clock);
  }
  const tall = () => W < 700 || W / H < .9, low = () => H < 500, tilt = () => (tall() ? 41 : 25) * D2R, big = () => tall() ? 1.3 : low() ? 1.25 : 1;
  const far = () => 12.9 / (Math.tan(cam.fov * D2R / 2) * W / H * (tall() ? .93 : low() ? .4 : Math.min(.56, 1.02 * H / W)));
  const home = () => low() ? [.7, .36] : tall() ? [.5, .245] : [.6, .275];
  api.seat = () => fitted ? [home()[0], fitted.y / H] : home();   // where the Sun sits on the screen
  // Keep both worlds and their names under `top` and clear of each chapter's title ({ ms, top, right } on the screen): the whole view
  // moves up first, then lies flatter, the worlds a little smaller with it. One view for one screen size, so nothing but the planets moves between chapters.
  api.fit = (top, words) => { fitted = null; if (!words) return; const d = far(), f = H / 2 / Math.tan(cam.fov * D2R / 2), x0 = home()[0] * W, spots = words.flatMap(w => [['e', 1.04], ['m', .74]].map(([p, r]) => { const v = place(p, w.ms).multiplyScalar(S); return [v.x, v.z, r, w]; }));
    for (let a = tilt(); ; a -= D2R / 2) { const z = big() * Math.max(.62, 1 - 1.1 * (1 - a / tilt())); let y = home()[1] * H, hi = 1e9; for (const [px, pz, size, w] of spots) { const k = f / (d - pz * Math.cos(a)), r = size * z, c = pz * Math.sin(a) * k; hi = Math.min(hi, c - r * k - 4); if (x0 + px * k - Math.max(r * k, 30) < w.right + 12) y = Math.min(y, w.top - c - r * k - 32); }
       if (y + hi >= top || a < 12 * D2R) { fitted = { el: a, y, z }; return; } } };
  api.size(); addEventListener('resize', api.size); globe.rotation.set(.1, 2.6, 0); api.frame = frame; api.clock = () => clock;
  return api;
  // A device without 3D graphics gets the same sky, drawn flat: the same places, the same distances, the same coasts.
  function flat() {
    const x = canvas.getContext('2d'), disc = document.createElement('canvas'), dx = disc.getContext('2d'), im = new Image(); let map_ = null, bare = 0;
    im.onload = () => { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'); g.drawImage(im, 0, 0); map_ = { w: c.width, h: c.height, d: g.getImageData(0, 0, c.width, c.height).data }; }; im.src = map;
    const ball = (p, L, a, b) => { const l = L.clone().applyQuaternion(cam.quaternion.clone().invert()), g = x.createRadialGradient(p.x + l.x * p.r * .55, p.y - l.y * p.r * .55, 0, p.x, p.y, p.r * 1.25); g.addColorStop(0, a); g.addColorStop(.62, b); g.addColorStop(1, '#050507'); x.fillStyle = g; x.beginPath(); x.arc(p.x, p.y, p.r, 0, 7); x.fill(); };
    const coasts = (p, L) => { const D = p.r > 90 ? 320 : 130; if (disc.width !== D) disc.width = disc.height = D; const o = dx.createImageData(D, D), n = new T.Vector3(), q = cam.quaternion, qi = globe.quaternion.clone().invert();
      for (let j = 0; j < D; j++) for (let i = 0; i < D; i++) { const u = (i + .5) / D * 2 - 1, v = 1 - (j + .5) / D * 2, r2 = u * u + v * v; if (r2 > 1) continue;
        n.set(u, v, Math.sqrt(1 - r2)).applyQuaternion(q); const lit = .1 + .95 * Math.max(0, n.dot(L)); n.applyQuaternion(qi);
        const tx = Math.min(map_.w - 1, ((Math.atan2(n.z, -n.x) / 6.28319 + 1) % 1) * map_.w | 0), ty = Math.min(map_.h - 1, Math.acos(Math.max(-1, Math.min(1, n.y))) / 3.14159 * map_.h | 0), land = map_.d[(ty * map_.w + tx) * 4] > 110, k = (j * D + i) * 4;
        o.data[k] = (land ? 96 : 16) * lit + 30 * r2 * r2 * lit; o.data[k + 1] = (land ? 112 : 78) * lit + 60 * r2 * r2 * lit; o.data[k + 2] = (land ? 74 : 138) * lit + 90 * r2 * r2 * lit; o.data[k + 3] = 255 * Math.min(1, (1 - r2) * 24); }
      dx.putImageData(o, 0, 0); x.imageSmoothingEnabled = true; x.drawImage(disc, p.x - p.r, p.y - p.r, p.r * 2, p.r * 2); };
    const way = { e: null, m: null }, v = new T.Vector3();
    return { setClearColor() {}, setClearAlpha(a) { bare = a; }, setPixelRatio(d) { this.d = d; }, setSize(w, h) { canvas.width = w * this.d; canvas.height = h * this.d; },
      render() {
        x.setTransform(this.d, 0, 0, this.d, 0, 0); x.clearRect(0, 0, W, H); if (bare) { x.fillStyle = '#000'; x.fillRect(0, 0, W, H); }
        if (api.mode === 'system') {
          for (const k of ['e', 'm']) { way[k] ||= path(k); x.beginPath(); way[k].forEach((p, i) => { v.copy(p).project(cam); x[i ? 'lineTo' : 'moveTo']((v.x * .5 + .5) * W, (-v.y * .5 + .5) * H); }); x.strokeStyle = k === 'e' ? 'rgba(77,176,230,.5)' : 'rgba(236,122,132,.5)'; x.lineWidth = 1; x.stroke(); }
          v.set(0, 0, 0).project(cam); const sx = (v.x * .5 + .5) * W, sy = (-v.y * .5 + .5) * H, g = x.createRadialGradient(sx, sy, 0, sx, sy, 22); g.addColorStop(0, 'rgba(255,240,214,.9)'); g.addColorStop(.2, 'rgba(255,226,180,.35)'); g.addColorStop(1, 'rgba(255,220,170,0)'); x.fillStyle = g; x.fillRect(sx - 22, sy - 22, 44, 44);
          const e = api.project('earth'), m = api.project('mars'), len = Math.hypot(m.x - e.x, m.y - e.y) || 1, ux = (m.x - e.x) / len, uy = (m.y - e.y) / len, from = e.r * 1.35, to = len - m.r * 1.3;
          if (to > from) { const at = clock * .12 % 1, l = x.createLinearGradient(e.x, e.y, m.x, m.y); l.addColorStop(0, '#3FA8E0'); l.addColorStop(.5, '#fff'); l.addColorStop(1, '#E8737D'); x.strokeStyle = l; x.lineWidth = 1.5; x.globalAlpha = 1 - .8 * noise; x.beginPath();
            for (let s = from; s <= to; s += 1.5) { const a = (s - from) / (to - from), w = Math.exp(-((((a - at) * (to - from)) / 13) ** 2)) * Math.sin(s * .9) * 8; x.lineTo(e.x + ux * s - uy * w, e.y + uy * s + ux * w); } x.stroke(); x.globalAlpha = 1; }
        }
        const all = [['earth', earth, earthM], ['mars', mars, marsM], ['moon', moon, moonM]].filter(o => o[1].visible).map(o => [...o, api.project(o[0])]).sort((a, b) => b[3].z - a[3].z);
        for (const [n, , mt, p] of all) { const L = mt.uniforms.L.value; n === 'earth' ? (map_ ? coasts(p, L) : ball(p, L, '#4c9ad0', '#123a63')) : n === 'mars' ? ball(p, L, '#d8744a', '#7c3320') : ball(p, L, '#c9c9cf', '#6a6a72'); }
      } };
  }
};
