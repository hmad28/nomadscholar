// NomadScholar globe engine: kamera digerakkan oleh nilai p (posisi rute), bukan oleh waktu.
import * as THREE from 'three';
const R = Math.PI / 180;
const ll = (lat, lon, r = 1) =>
  new THREE.Vector3(
    r * Math.cos(lat * R) * Math.sin(lon * R),
    r * Math.sin(lat * R),
    r * Math.cos(lat * R) * Math.cos(lon * R),
  );
const CITY = {
  ID: [-6.2, 106.8],
  JP: [35.7, 139.7],
  SA: [24.7, 46.7],
  DE: [52.5, 13.4],
  BN: [4.9, 114.94],
  AU: [-37.8, 145],
  RU: [55.75, 37.6],
  CA: [43.65, -79.4],
  CO: [4.7, -74.1],
  KR: [37.55, 127],
  TW: [25.05, 121.5],
  CN: [39.9, 116.4],
  HU: [47.5, 19.05],
  TR: [41, 29],
  NL: [52.37, 4.9],
  FI: [60.2, 24.8],
  NO: [59.9, 10.75],
  CH: [47.4, 8.55],
};
const CORAL = [1, 0.33, 0.27],
  LILAC = [0.68, 0.53, 1],
  LATE = { AU: 1, CO: 1, NO: 1, CH: 1 };
const HUE = {
  ID: [0.36, 0.93, 0.76],
  JP: CORAL,
  SA: CORAL,
  DE: CORAL,
  BN: CORAL,
  RU: CORAL,
  CA: CORAL,
  AU: LILAC,
  CO: LILAC,
  NO: LILAC,
  CH: LILAC,
  KR: CORAL,
  TW: CORAL,
  CN: CORAL,
  HU: CORAL,
  TR: CORAL,
  NL: CORAL,
  FI: CORAL,
};
const SUN = ll(-23.4, 150); // 24 Des, sekitar 09.00 WIB
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)),
  ease = (t) => t * t * (3 - 2 * t),
  mix = (a, b, t) => a + (b - a) * t;
/** Kebalikan dari simpanSelisih di skrip/panggang-globe.mjs. */
function urai({ kepala, data }, { posisi, n }, sumbu) {
  const d = new Int16Array(data, posisi, n * sumbu),
    hasil = new Int16Array(n * sumbu);
  for (let s = 0; s < sumbu; s++) for (let i = 0, v = 0; i < n; i++) hasil[i * sumbu + s] = v += d[s * n + i];
  return hasil;
}
const VS = `varying vec3 vP;varying vec3 vW;varying vec2 vUv;void main(){vUv=uv;vP=(modelMatrix*vec4(position,1.)).xyz;vW=vP;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`;
// lat/lon dihitung per piksel supaya tekstur juga pas di potongan negara
const COMMON = `uniform sampler2D day,night,clouds,topo;uniform vec3 sun;uniform float cloudAmt,shift;varying vec3 vP;varying vec2 vUv;
vec2 uvOf(vec3 n){return vec2(atan(n.x,n.z)/6.2831853+.5,asin(clamp(n.y,-1.,1.))/3.14159265+.5);}
vec4 tx(sampler2D t,vec2 u){vec2 v=vec2(fract(u.x+.5)-.5,u.y);vec2 dx=dFdx(u),dx2=dFdx(v),dy=dFdy(u),dy2=dFdy(v);
 dx=dot(dx,dx)<dot(dx2,dx2)?dx:dx2;dy=dot(dy,dy)<dot(dy2,dy2)?dy:dy2;return textureGrad(t,u,dx,dy);}
vec3 bump(vec3 n,vec2 u,float k){float e=1./2048.;float h=tx(topo,u).r,hx=tx(topo,u+vec2(e,0.)).r,hy=tx(topo,u+vec2(0.,e*2.)).r;
 vec3 E=normalize(cross(vec3(0.,1.,0.),n)),N=cross(n,E);return normalize(n-k*((hx-h)*E+(hy-h)*N));}
`;
/** Kanal kedua adalah kanal pertama yang digeser, jadi satu kali baca memberi dua lapis kedalaman. */
function teksturDerau() {
  const N = 256,
    acak = new Uint8Array(N * N),
    isi = new Uint8Array(N * N * 4);
  let z = 7;
  for (let i = 0; i < acak.length; i++) acak[i] = (z = (z * 16807) % 2147483647) >> 8;
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      const i = (y * N + x) * 4;
      isi[i] = acak[y * N + x];
      isi[i + 1] = acak[((y + 17) % N) * N + ((x + 37) % N)];
      isi[i + 3] = 255;
    }
  const t = new THREE.DataTexture(isi, N, N);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = t.minFilter = THREE.LinearFilter;
  t.needsUpdate = true;
  return t;
}
/** HP dan laptop dengan memori atau prosesor kecil memakai setelan yang lebih ringan sejak awal. */
const LEMAH =
  matchMedia('(pointer: coarse)').matches ||
  (navigator.deviceMemory || 8) <= 4 ||
  (navigator.hardwareConcurrency || 8) <= 4;
const LEBAR_HP = 760;
/** Bola yang sudah dipotong menjadi keping tak beraturan. Tiap titik tahu keping mana yang memilikinya. */
function buatPecahan(U, time, derau) {
  const dasar = new THREE.IcosahedronGeometry(1, 2).attributes.position,
    pos = [],
    pusat = [],
    info = [];
  const goyang = (i) => {
    // Titik yang sama selalu bergeser sama jauh, jadi antar-keping tetap rapat sebelum pecah.
    const v = new THREE.Vector3().fromBufferAttribute(dasar, i),
      h = (a) => Math.sin(Math.round(v.x * 99) * a + Math.round(v.y * 99) * 7.3 + Math.round(v.z * 99) * 3.1) * 0.12;
    return new THREE.Vector3(v.x + h(1.7), v.y + h(2.9), v.z + h(4.1)).normalize();
  };
  const S = 3;
  for (let f = 0; f < dasar.count; f += 3) {
    const A = goyang(f),
      B = goyang(f + 1),
      C = goyang(f + 2),
      G = A.clone().add(B).add(C).normalize(),
      acak = Math.abs(Math.sin(f * 12.9898) * 43758.5453) % 1,
      dalam = G.clone().multiplyScalar(0.5 + acak * 0.32);
    const titik = (i, j) =>
      A.clone()
        .multiplyScalar(S - i - j)
        .addScaledVector(B, i)
        .addScaledVector(C, j)
        .normalize();
    const taruh = (v, sisi) => {
      pos.push(v.x, v.y, v.z);
      pusat.push(G.x, G.y, G.z);
      info.push(acak, sisi);
    };
    for (let i = 0; i < S; i++)
      for (let j = 0; j < S - i; j++) {
        [titik(i, j), titik(i + 1, j), titik(i, j + 1)].forEach((v) => taruh(v, 0));
        if (i + j < S - 1) [titik(i + 1, j), titik(i + 1, j + 1), titik(i, j + 1)].forEach((v) => taruh(v, 0));
      }
    for (let i = 0; i < S; i++)
      for (const [a, b] of [
        [titik(i, 0), titik(i + 1, 0)],
        [titik(S - i, i), titik(S - i - 1, i + 1)],
        [titik(0, S - i), titik(0, S - i - 1)],
      ]) {
        taruh(b, 1);
        taruh(a, 1);
        taruh(dalam, 1);
      }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('pusat', new THREE.Float32BufferAttribute(pusat, 3));
  g.setAttribute('info', new THREE.Float32BufferAttribute(info, 2));
  const u = { ...U, time, derau: { value: derau }, t: { value: 0 }, dorong: { value: new THREE.Vector3() } };
  const mesh = new THREE.Mesh(
    g,
    new THREE.ShaderMaterial({
      uniforms: u,
      side: THREE.DoubleSide,
      vertexShader: `attribute vec3 pusat;attribute vec2 info;uniform float t;uniform vec3 dorong;varying vec3 vP,vN;varying vec2 vI;
  vec3 putar(vec3 v,vec3 k,float a){return v*cos(a)+cross(k,v)*sin(a)+k*dot(k,v)*(1.-cos(a));}
  void main(){vP=position;vI=info;float r=info.x;vec3 k=normalize(vec3(sin(r*40.),cos(r*71.),sin(r*113.)+.01));float a=(1.-exp(-t*.9))*(r-.35)*5.;
  float jauh=(1.-exp(-t*1.05))*(.35+2.9*r*r*r);vec3 titik=pusat*.8;vec3 p=putar(position-titik,k,a)*(1.-smoothstep(1.5,3.3,t+r*.5));vN=putar(normalize(position),k,a);
  p+=titik+(pusat*.85+dorong*(.35+r*.7))*jauh;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
      fragmentShader: `uniform sampler2D day,derau;uniform vec3 sun;uniform float t;varying vec3 vP,vN;varying vec2 vI;
  void main(){vec3 n=normalize(vP);vec2 u=vec2(atan(n.x,n.z)/6.2831853+.5,asin(clamp(n.y,-1.,1.))/3.14159265+.5);float dingin=exp(-t*.75);
  float g=textureLod(derau,vP.xy*.045+vP.z*.03,0.).r;vec3 c;
  if(vI.y<.5){c=textureLod(day,u,1.).rgb*(.24+1.15*max(dot(normalize(vN),sun),0.));c=mix(c,vec3(1.,.36,.10)*(.6+g),dingin*.42*smoothstep(.35,.8,g));}
  else{float l=smoothstep(.5,1.,length(vP));vec3 batu=mix(vec3(.20,.11,.10),vec3(.36,.25,.21),l)*(.45+g);float urat=smoothstep(.52,.8,g+.35*dingin*(1.-l));c=mix(batu,mix(vec3(1.,.74,.28),vec3(1.,.26,.06),l),urat*(.15+.85*dingin));}
  gl_FragColor=vec4(c,1.);}`,
    }),
  );
  mesh.frustumCulled = false;
  mesh.visible = false;
  return { mesh, u };
}
/** Cahaya di antara tiga bumi, kilat saat bertabrakan, gelombang kejut, dan percikan. Digambar di atas semuanya. */
function buatLedakan(time) {
  const u = {
    time,
    t: { value: -1 },
    dekat: { value: 0 },
    asp: { value: 1 },
    pusat: { value: new THREE.Vector3() },
    dpr: { value: 1 },
  };
  const layar = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.ShaderMaterial({
      uniforms: u,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `varying vec2 q;void main(){q=position.xy;gl_Position=vec4(position.xy,0.,1.);}`,
      fragmentShader: `uniform float t,dekat,asp,time;uniform vec3 pusat;varying vec2 q;void main(){vec2 p=vec2(q.x*asp,q.y)-vec2(pusat.x*asp,pusat.y);float d=length(p)/pusat.z;vec3 c=vec3(0.);
  if(t<0.){float g=pow(dekat,3.)*(.85+.15*sin(time*31.));c=vec3(1.,.34,.12)*exp(-d*d*.55)*g*.9+vec3(1.,.8,.5)*exp(-d*d*4.)*g;}
  else{float k=exp(-t*3.4);c=vec3(1.,.93,.82)*k*1.5*exp(-d*.16)+vec3(1.,.42,.14)*exp(-t*1.3)*exp(-d*d*.16)*.9;float r=d-t*7.5;c+=vec3(1.,.72,.5)*exp(-r*r*5.)*exp(-t*2.4)*.8;}
  gl_FragColor=vec4(c,1.);}`,
    }),
  );
  const N = 260,
    acak = new Float32Array(N * 4);
  let z = 77;
  for (let i = 0; i < N * 4; i++) acak[i] = (z = (z * 16807) % 2147483647) / 2147483647;
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3));
  g.setAttribute('s', new THREE.BufferAttribute(acak, 4));
  const percik = new THREE.Points(
    g,
    new THREE.ShaderMaterial({
      uniforms: u,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `attribute vec4 s;uniform float t,asp,dpr;uniform vec3 pusat;varying float l;void main(){float a=s.x*6.2832,j=(1.-exp(-t*(1.+s.z)))*(1.5+7.*s.y)*pusat.z;vec2 p=pusat.xy+vec2(cos(a)/asp,sin(a))*j;l=clamp(1.-t/(1.3+2.*s.w),0.,1.);gl_Position=vec4(p,0.,1.);gl_PointSize=dpr*(1.5+4.5*s.w*s.w)*l;}`,
      fragmentShader: `varying float l;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(mix(vec3(1.,.30,.08),vec3(1.,.9,.66),l),smoothstep(.5,.08,d)*l);}`,
    }),
  );
  layar.frustumCulled = percik.frustumCulled = false;
  const scene = new THREE.Scene();
  scene.add(layar, percik);
  return { scene, u, percik };
}
function mount(canvas, o = {}) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (e) {
    return null;
  }
  renderer.autoClear = false;
  let ratio = 1,
    tajam = false, // Perangkat berat: true saat Buminya diam dan digambar tajam sekali.
    gerakLalu = 0;
  const scene = new THREE.Scene(),
    cam = new THREE.PerspectiveCamera(30, 1, 0.01, 60);
  const U = {
    day: { value: null },
    night: { value: null },
    clouds: { value: null },
    topo: { value: null },
    sun: { value: SUN.clone() },
    cloudAmt: { value: 1 },
    shift: { value: 0 },
  };
  const earth = new THREE.Mesh(
    new THREE.SphereGeometry(1, 192, 128),
    new THREE.ShaderMaterial({
      uniforms: U,
      vertexShader: VS,
      fragmentShader:
        COMMON +
        `
 void main(){vec3 n=normalize(vP);vec2 u=uvOf(n);vec3 b=bump(n,u,3.2);vec3 V=normalize(cameraPosition-vP);
 vec3 d=tx(day,u).rgb;float sea=smoothstep(.02,.10,d.b-max(d.r,d.g)*.92);
 d=mix(d,mix(vec3(.028,.105,.20),d*1.15,.45),sea);
 float g=dot(n,sun),l=dot(b,sun);float dl=smoothstep(-.10,.28,g);
 float gr=fract(sin(dot(floor(u*vec2(16000.,8000.)),vec2(12.9898,78.233)))*43758.5453);d*=mix(1.,.93+.14*gr,(1.-cloudAmt)*(1.-sea));vec3 lit=d*(.26+1.4*clamp(l,0.,1.));
 vec3 H=normalize(sun+V);lit+=sea*pow(max(dot(n,H),0.),48.)*vec3(.30,.36,.42)*.55;
 float c=tx(clouds,u+vec2(shift,0.)).r;float cs=tx(clouds,u+vec2(shift+.0025,.0018)).r;
 lit*=1.-.45*cs*cloudAmt;lit=mix(lit,vec3(.93,.96,1.)*(.12+1.05*clamp(g,0.,1.)),c*.85*cloudAmt);
 float li=tx(night,u).r;vec3 nt=d*vec3(.24,.32,.50)+vec3(.012,.022,.045)+vec3(1.,.76,.42)*pow(li,.95)*2.1*(1.-.5*c*cloudAmt);
 vec3 col=mix(nt,lit,dl);
 float f=pow(1.-max(dot(n,V),0.),3.2);col=mix(col,vec3(.42,.66,.95),f*.62*smoothstep(-.25,.45,g)+f*.05);
 gl_FragColor=vec4(pow(col,vec3(.90)),1.);}`,
    }),
  );
  scene.add(earth);
  const atm = new THREE.Mesh(
    new THREE.SphereGeometry(1.045, 128, 96),
    new THREE.ShaderMaterial({
      uniforms: { sun: U.sun },
      transparent: true,
      depthWrite: false,
      side: THREE.BackSide,
      vertexShader: VS,
      fragmentShader: `uniform vec3 sun;varying vec3 vP;void main(){vec3 D=normalize(vP-cameraPosition);float t=-dot(cameraPosition,D);vec3 q=cameraPosition+D*t;float h=length(q);
  float a=clamp(1.-(h-1.)/.045,0.,1.);a=a*a*a;float g=smoothstep(-.35,.5,dot(normalize(q),sun));gl_FragColor=vec4(.45,.69,.98,a*g*.75);}`,
    }),
  );
  scene.add(atm);
  // garis pantai & batas negara (vektor, tetap tajam saat zoom)
  const { kepala } = o.bentuk;
  const gp = urai(o.bentuk, kepala.garis, 2),
    lp = new Float32Array((kepala.garis.n - kepala.garis.ruas.length) * 6);
  let titik = 0,
    isi = 0;
  for (const banyak of kepala.garis.ruas) {
    let lalu = null;
    for (let i = 0; i < banyak; i++, titik++) {
      const v = ll(gp[titik * 2 + 1] / kepala.skalaGaris, gp[titik * 2] / kepala.skalaGaris, 1.0007);
      if (lalu) {
        lp.set([lalu.x, lalu.y, lalu.z, v.x, v.y, v.z], isi);
        isi += 6;
      }
      lalu = v;
    }
  }
  const lg = new THREE.BufferGeometry();
  lg.setAttribute('position', new THREE.Float32BufferAttribute(lp, 3));
  const lines = new THREE.LineSegments(
    lg,
    new THREE.LineBasicMaterial({ color: 0xdbeafe, transparent: true, opacity: 0.2, depthWrite: false }),
  );
  scene.add(lines);
  // negara tujuan: potongan yang terangkat dari permukaan
  const lands = {};
  for (const k in kepala.negara) {
    const grp = new THREE.Group();
    const m = new THREE.ShaderMaterial({
      uniforms: { ...U, dim: { value: 0 }, hue: { value: new THREE.Vector3(...HUE[k]) } },
      side: THREE.DoubleSide,
      vertexShader: `varying vec3 vP;varying vec2 vUv;varying float vr;void main(){vUv=vec2(0.);vr=length(position);vP=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,
      fragmentShader:
        COMMON +
        `varying float vr;uniform float dim;uniform vec3 hue;void main(){vec3 n=normalize(vP);vec2 u=uvOf(n);vec3 b=bump(n,u,5.);vec3 d=tx(day,u).rgb;float lum=dot(d,vec3(.3,.6,.1));
  float l=mix(.80,1.06,clamp(dot(b,sun)*.5+.5,0.,1.))+(dot(b,normalize(n+vec3(.25,.5,0.)))-.93)*1.6;
  vec3 top=mix(hue*.86,mix(hue,vec3(1.),.22),clamp(lum*1.5,0.,1.))*clamp(l,.55,1.04);top=mix(top,d*(.35+1.1*clamp(dot(b,sun),0.,1.))+hue*.02,dim);vec3 side=mix(hue*.45,hue*.18+.05,dim);
  gl_FragColor=vec4(vr<.9996?side:top,1.);}`,
    });
    const info = kepala.negara[k];
    const lgeo = new THREE.BufferGeometry();
    lgeo.setAttribute(
      'position',
      new THREE.BufferAttribute(
        Float32Array.from(urai(o.bentuk, info, 3), (v) => v / kepala.skala),
        3,
      ),
    );
    lgeo.setIndex(
      new THREE.BufferAttribute(new Uint16Array(urai(o.bentuk, { posisi: info.indeks, n: info.m }, 1).buffer), 1),
    );
    grp.add(new THREE.Mesh(lgeo, m));
    grp.userData.m = m;
    scene.add(grp);
    lands[k] = grp;
  }
  // rute
  let segs = [];
  const amb = 0xffe6ee;

  function buildRoute(order) {
    segs.forEach((x) => {
      scene.remove(x.mesh);
      x.mesh.geometry.dispose();
      x.m.dispose();
    });
    segs = [];
    const ROUTE = ['ID', ...order, 'ID'];
    for (let i = 0; i < ROUTE.length - 1; i++) {
      const A = ll(...CITY[ROUTE[i]]),
        B = ll(...CITY[ROUTE[i + 1]]),
        w = A.angleTo(B),
        h = 0.03 + w * 0.115;
      const pts = [];
      for (let j = 0; j <= 96; j++) {
        const t = j / 96,
          s = Math.sin(w);
        const v = A.clone()
          .multiplyScalar(Math.sin((1 - t) * w) / s)
          .add(B.clone().multiplyScalar(Math.sin(t * w) / s));
        pts.push(v.normalize().multiplyScalar(1.012 + h * 4 * t * (1 - t)));
      }
      const cv = new THREE.CatmullRomCurve3(pts);
      const g = new THREE.TubeGeometry(cv, 160, 1, 6);
      // radius tabung disimpan sebagai arah normal supaya tebalnya konstan di layar
      const m = new THREE.ShaderMaterial({
        uniforms: { rad: { value: 0.003 }, op: { value: 1 }, col: { value: new THREE.Color(amb) } },
        transparent: true,
        vertexShader: `uniform float rad;void main(){vec3 c=position-normal;gl_Position=projectionMatrix*viewMatrix*vec4(c+normal*rad,1.);}`,
        fragmentShader: `uniform vec3 col;uniform float op;void main(){gl_FragColor=vec4(col,op);}`,
      });
      const mesh = new THREE.Mesh(g, m);
      mesh.frustumCulled = false;
      scene.add(mesh);
      segs.push({ cv, mesh, m, n: g.index.count });
    }
  }
  const ps = new THREE.Shape();
  [
    [0, 1],
    [0.13, 0.75],
    [0.14, 0.25],
    [0.95, -0.22],
    [0.95, -0.42],
    [0.14, -0.18],
    [0.1, -0.72],
    [0.38, -0.95],
    [0.38, -1.1],
    [0, -1],
    [-0.38, -1.1],
    [-0.38, -0.95],
    [-0.1, -0.72],
    [-0.14, -0.18],
    [-0.95, -0.42],
    [-0.95, -0.22],
    [-0.14, 0.25],
    [-0.13, 0.75],
  ].forEach((q, i) => (i ? ps.lineTo(...q) : ps.moveTo(...q)));
  const plane = new THREE.Mesh(
    new THREE.ShapeGeometry(ps),
    new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }),
  );
  plane.matrixAutoUpdate = false;
  scene.add(plane);

  // ---------- ruang & portal ----------
  const hero = !o.stops && o.hero !== false;
  // Noise dibaca dari satu tekstur kecil. Menghitungnya di tiap piksel terlalu berat untuk HP.
  const derau = teksturDerau();
  const NOISE = `uniform sampler2D derau;float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
 float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);vec2 g=textureLod(derau,(i.xy+vec2(37.,17.)*i.z+f.xy+.5)/256.,0.).rg;return mix(g.x,g.y,f.z);}
 float fb(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*ns(p);p=p*2.03+7.1;a*=.5;}return s;}
 float rg(vec3 p){float a=.55,s=0.;for(int i=0;i<4;i++){float n=1.-abs(2.*ns(p)-1.);s+=a*n*n;p=p*2.1+3.7;a*=.5;}return s;}`;
  const time = { value: 0 };
  // api: hot (inti), main (lidah), deep (asap). Tiap bumi punya warnanya sendiri
  const FIRE = {
    home: [
      [0.5, 1, 0.84],
      [0.1, 0.74, 0.56],
      [0.01, 0.24, 0.3],
    ],
    dest: [
      [1, 0.9, 0.84],
      [1, 0.27, 0.2],
      [0.45, 0.02, 0.13],
    ],
    alt: [
      [0.86, 0.74, 1],
      [0.52, 0.34, 0.95],
      [0.2, 0.06, 0.42],
    ],
  };
  const v3 = (a) => new THREE.Vector3(...a);
  const bgU = {
    time,
    derau: { value: derau },
    asp: { value: 1 },
    A: { value: new THREE.Vector4() },
    B: { value: new THREE.Vector4() },
    C: { value: new THREE.Vector4() },
    px: { value: 1 },
  };
  const bg = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.ShaderMaterial({
      uniforms: bgU,
      depthTest: false,
      depthWrite: false,
      vertexShader: `varying vec2 q;void main(){q=position.xy;gl_Position=vec4(position.xy,1.,1.);}`,
      fragmentShader:
        NOISE +
        `uniform float time,asp;uniform vec4 A,B,C;varying vec2 q;
  float glow(vec2 p,vec4 s){float d=length(p-vec2(s.x*asp,s.y))/max(s.z,.01);return s.w*exp(-d*d*.42);}
  float stars(vec2 p,float k,float th){vec2 g=floor(p*k),f=fract(p*k)-.5;float h=h3(vec3(g,3.));vec2 o=vec2(h3(vec3(g,5.)),h3(vec3(g,9.)))-.5;return step(th,h)*smoothstep(.11,.0,length(f-o*.7))*(.55+.45*sin(time*1.6+h*90.));}
  void main(){vec2 p=vec2(q.x*asp,q.y);float n=fb(vec3(p*1.15,time*.018)),m=fb(vec3(p*2.4+4.,time*.03));
  vec3 c=vec3(.075,.020,.060);c+=vec3(.20,.030,.085)*smoothstep(.40,.85,n)*1.15;c+=vec3(.05,.03,.13)*smoothstep(.5,.9,m);
  vec3 g=glow(p,A)*vec3(.0,.15,.15)+glow(p,B)*vec3(.50,.04,.09)+glow(p,C)*vec3(.20,.08,.42);c+=g*(.25+1.2*n);
  c+=vec3(1.,.88,.94)*(stars(p,26.,.93)*.55+stars(p+3.,13.,.95)*.9);
  c+=(h3(vec3(gl_FragCoord.xy,1.))-.5)/110.;gl_FragColor=vec4(c,1.);}`,
    }),
  );
  bg.frustumCulled = false;
  bg.renderOrder = -10;
  const bgScene = new THREE.Scene();
  bgScene.add(bg);
  const bgCam = new THREE.Camera();
  // Latar bergerak pelan, jadi cukup digambar kecil beberapa kali per detik lalu ditempel di tiap frame.
  const kertas = new THREE.WebGLRenderTarget(2, 2, { depthBuffer: false });
  const tempel = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.ShaderMaterial({
      uniforms: { t: { value: kertas.texture } },
      depthTest: false,
      depthWrite: false,
      vertexShader: `varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,1.,1.);}`,
      fragmentShader: `uniform sampler2D t;varying vec2 q;void main(){gl_FragColor=texture2D(t,q);}`,
    }),
  );
  tempel.frustumCulled = false;
  const tempelScene = new THREE.Scene();
  tempelScene.add(tempel);
  let bgLalu = -1;
  // Awan dekat: lapisan tipis di atas permukaan yang muncul saat kamera turun. Tengahnya dibuka supaya negaranya terlihat.
  const awanU = {
    ...U,
    time,
    derau: { value: derau },
    pusat: { value: new THREE.Vector3(0, 0, 1) },
    jarak: { value: 1 },
    skala: { value: 8 },
    tebal: { value: 0 },
    layar: { value: new THREE.Vector2(1, 1) },
    hp: { value: 0 },
  };
  const awan = new THREE.Mesh(
    new THREE.SphereGeometry(1, 192, 128),
    new THREE.ShaderMaterial({
      uniforms: awanU,
      transparent: true,
      depthWrite: false,
      vertexShader: VS,
      fragmentShader:
        COMMON +
        NOISE +
        `uniform vec3 pusat;uniform float time,jarak,skala,tebal,hp;uniform vec2 layar;
  void main(){vec3 n=normalize(vP),V=normalize(cameraPosition-vP);float r=length(n-pusat)/jarak;
  vec2 s=gl_FragCoord.xy/layar;float teks=mix(smoothstep(.36,.60,s.x),smoothstep(.42,.66,s.y),hp)*(1.-.8*smoothstep(.84,.96,s.y));
  float buka=smoothstep(.10,.34,r)*teks*smoothstep(.04,.34,dot(n,V))*tebal;if(buka<.01)discard;
  vec3 q=n*skala+vec3(time*.035,0.,time*.02);float a=fb(q*.55+9.);vec3 w=q+a*1.5;float f=fb(w);
  float c=smoothstep(.41,.68,f*.72+a*.42);if(c<.01)discard;
  float g=fb(w+sun*.32);float l=clamp(.72+(f-g)*2.6,.35,1.);
  gl_FragColor=vec4(mix(vec3(.50,.58,.76),vec3(1.,.99,.98),l),c*buka*.94);}`,
    }),
  );
  awan.renderOrder = 2;
  awan.visible = false;
  scene.add(awan);

  // Tiang bendera di kota tujuan. Gambarnya baru diunduh saat negaranya pertama kali didatangi.
  const kain = new THREE.PlaneGeometry(0.68, 0.51, 20, 6).translate(0.34, 0.735, 0),
    batang = new THREE.CylinderGeometry(0.014, 0.02, 1, 10).translate(0, 0.5, 0),
    bola = new THREE.SphereGeometry(0.034, 12, 10).translate(0, 1.02, 0),
    logam = new THREE.ShaderMaterial({
      vertexShader: `varying vec3 k;void main(){k=normalize(mat3(modelViewMatrix)*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec3 k;void main(){gl_FragColor=vec4(vec3(.98,.95,.97)*(.55+.45*clamp(dot(k,normalize(vec3(-.5,.5,.7))),0.,1.)),1.);}`,
    }),
    tiang = {};
  let ditandai = o.tanda || [];
  for (const c in CITY) {
    if (c === 'ID') continue;
    const u = { time, t: { value: null } },
      g = new THREE.Group();
    g.add(
      new THREE.Mesh(batang, logam),
      new THREE.Mesh(bola, logam),
      new THREE.Mesh(
        kain,
        new THREE.ShaderMaterial({
          uniforms: u,
          side: THREE.DoubleSide,
          vertexShader: `uniform float time;varying vec2 q;varying float l;void main(){q=uv;vec3 p=position;float a=uv.x*7.5-time*4.2+uv.y*.8;p.z+=sin(a)*.055*uv.x;p.y-=.035*uv.x*uv.x;l=.90+.16*cos(a)*min(1.,uv.x*2.5);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
          fragmentShader: `uniform sampler2D t;varying vec2 q;varying float l;void main(){gl_FragColor=vec4(texture2D(t,q).rgb*min(l,1.03),1.);}`,
        }),
      ),
    );
    g.visible = false;
    g.matrixAutoUpdate = false;
    scene.add(g);
    tiang[c] = { g, u, diminta: false, naik: 0 };
  }
  const pasangTiang = (c, besar, ukuran) => {
    const T = tiang[c];
    if (!T) return false;
    if (besar > 0.01 && !T.diminta) {
      T.diminta = true;
      new THREE.TextureLoader().load(`/gambar/bendera/${c.toLowerCase()}.webp`, (t) => {
        if (!alive) return t.dispose();
        t.colorSpace = THREE.NoColorSpace;
        t.anisotropy = 4;
        T.u.t.value = t;
        dirty = true;
      });
    }
    T.g.visible = besar > 0.01 && T.u.t.value !== null;
    if (!T.g.visible) return false;
    const N = ll(...CITY[c]),
      // Kalau dilihat dari atas, tiangnya dicondongkan ke atas layar supaya benderanya tetap terbaca.
      atas = clamp(N.dot(cam.position.clone().sub(N).normalize())),
      Y = N.clone()
        .addScaledVector(new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 1), atas * atas * 1.5)
        .normalize(),
      kanan = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0),
      X = kanan.addScaledVector(Y, -kanan.dot(Y)).normalize(),
      s = ukuran * back(besar);
    T.g.matrix
      .makeBasis(X.clone().multiplyScalar(s), Y.clone().multiplyScalar(s), X.clone().cross(Y).multiplyScalar(s))
      .setPosition(N.clone().multiplyScalar(1.001));
    T.g.matrixWorldNeedsUpdate = true;
    return true;
  };
  const R0 = 1.36;
  function portal(k, seed) {
    const u = {
      time,
      derau: { value: derau },
      seed: { value: seed },
      o: { value: 0 },
      fade: { value: 1 },
      hot: { value: v3(FIRE[k][0]) },
      main: { value: v3(FIRE[k][1]) },
      deep: { value: v3(FIRE[k][2]) },
      dpr: { value: 1 },
    };
    const g = new THREE.Group();
    const vs = `varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
    const H = `uniform float time,seed,o,fade;uniform vec3 hot,main_,deep;varying vec2 q;`.replace('main_', 'main2');
    u.main2 = u.main;
    const hole = new THREE.Mesh(
      new THREE.CircleGeometry(R0, 96),
      new THREE.ShaderMaterial({
        uniforms: u,
        vertexShader: vs,
        fragmentShader:
          NOISE +
          H +
          `void main(){float r=length(q)/${R0};float a=atan(q.y,q.x);float s=rg(vec3(cos(a+r*3.-time*.35),sin(a+r*3.-time*.35),r*3.-time*.3+seed)*1.6);
   vec3 c=deep*.10+deep*s*.55*smoothstep(.35,1.,r)+main2*pow(r,9.)*s*1.1;c+=mix(main2,hot,.4)*(1.-o)*1.9*exp(-r*r*2.4);gl_FragColor=vec4(c,fade);}`,
        transparent: true,
      }),
    );
    hole.position.z = -0.03;
    const fire = new THREE.Mesh(
      new THREE.PlaneGeometry(6.4, 6.4),
      new THREE.ShaderMaterial({
        uniforms: u,
        transparent: true,
        depthWrite: false,
        blending: THREE.CustomBlending,
        blendSrc: THREE.OneFactor,
        blendDst: THREE.OneMinusSrcAlphaFactor,
        vertexShader: vs,
        fragmentShader:
          NOISE +
          H +
          `void main(){float r=length(q);if(r<${R0 * 0.86}||r>3.15)discard;float a=atan(q.y,q.x);float x=(r-${R0})/1.05;
   float tw=a+x*.9-time*.10;vec2 d=vec2(cos(tw),sin(tw));float lick=fb(vec3(d*2.3,seed+time*.25));
   vec3 P=vec3(d*3.4,x*1.9-time*.55+seed);vec3 wr=vec3(fb(P*.9+3.),fb(P*.9+11.),0.)-.45;
   float f=rg(P*1.15+wr*2.6);float f2=rg(P*2.7+wr*3.+5.);float w=fb(P*1.1+9.);
   float reach=.16+1.05*pow(lick,1.5)*1.5;float y=x/reach;float body=pow(clamp(1.-y,0.,1.),.8)*smoothstep(-.10,.02,x);
   float v=smoothstep(.34,.98,(f*.95+f2*.42)*body*1.28);
   float core=exp(-pow(abs(x+.015)*13.,1.1))*(.25+1.1*f*f2*2.);
   float haze=exp(-max(x,0.)*2.4)*w*.40*smoothstep(-.12,.10,x)*smoothstep(1.7,.7,x);
   float spark=1.+1.8*(1.-o);
   vec3 c=deep*haze*1.25+mix(deep*1.6,main2,smoothstep(.08,.55,v))*v*1.15+hot*pow(v,3.5)*.95+mix(main2,hot,.45)*core*.8;
   float al=clamp(v*1.1+core*.8+haze*.55,0.,1.);gl_FragColor=vec4(c*spark,al)*fade;}`,
      }),
    );
    const N = 260,
      sd = new Float32Array(N * 4);
    let z = seed * 999 + 7;
    const rn = () => (z = (z * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < N * 4; i++) sd[i] = rn();
    const eg = new THREE.BufferGeometry();
    eg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    eg.setAttribute('s', new THREE.BufferAttribute(sd, 4));
    const emb = new THREE.Points(
      eg,
      new THREE.ShaderMaterial({
        uniforms: u,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexShader: `attribute vec4 s;uniform float time,o,dpr;varying float l;varying float k;void main(){float t=fract(time*(.10+.22*s.y)+s.z);l=1.-t;k=s.w;float a=s.x*6.2832+t*(1.1+s.y)+sin(time+s.w*20.)*.05;float r=${R0}+t*(.5+1.7*s.y*s.y);vec3 p=vec3(cos(a)*r,sin(a)*r,(s.w-.4)*t*1.3);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);gl_PointSize=dpr*(1.+3.4*s.w*s.w*l)*o;}`,
        fragmentShader: `uniform vec3 hot,main2;uniform float fade,o;varying float l,k;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(mix(main2,hot,l*k),smoothstep(.5,.1,d)*l*fade*o);}`,
      }),
    );
    emb.frustumCulled = false;
    fire.renderOrder = 3;
    emb.renderOrder = 4;
    hole.renderOrder = -1;
    g.add(hole, fire, emb);
    g.visible = false;
    scene.add(g);
    return { g, u, o: 0, e: 0, c: 0, delay: 0, next: null, tilt: 0 };
  }
  const P = hero ? { home: portal('home', 1.7), dest: portal('dest', 5.3), alt: portal('alt', 9.1) } : null;
  // ---------- bumi pecah ----------
  const pecah = hero ? buatPecahan(U, time, derau) : null;
  if (pecah) scene.add(pecah.mesh);
  const ledak = hero ? buatLedakan(time) : null;
  // Pesawat kecil dengan jejak yang mengitari bumi setelah portalnya menutup.
  const jalur = new THREE.CatmullRomCurve3(
    Array.from({ length: 48 }, (_, i) => {
      const a = (i / 48) * Math.PI * 2;
      return new THREE.Vector3(Math.cos(a) * 1.07, 0, Math.sin(a) * 1.07);
    }),
    true,
  );
  const jejak = new THREE.Mesh(
    new THREE.TubeGeometry(jalur, 160, 0.0055, 5, true),
    new THREE.ShaderMaterial({
      uniforms: { kepala: { value: 0 }, op: { value: 0 } },
      transparent: true,
      depthWrite: false,
      vertexShader: `varying float x;void main(){x=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `uniform float kepala,op;varying float x;void main(){float d=fract(kepala-x);if(d>.3)discard;float a=1.-d/.3;gl_FragColor=vec4(1.,.97,.98,a*a*op*.85);}`,
    }),
  );
  jejak.renderOrder = 1;
  const pesawat = new THREE.Mesh(plane.geometry, plane.material);
  pesawat.matrixAutoUpdate = false;
  jejak.visible = pesawat.visible = false;
  scene.add(jejak, pesawat);
  function terbang(k, tampak) {
    const op = tampak * clamp(1 - kiamat.dekat * 2.5);
    jejak.visible = pesawat.visible = op > 0.02;
    if (!jejak.visible) return;
    const maju = (time.value * (k === 'home' ? 0.055 : 0.075) + (k === 'home' ? 0 : 0.45)) % 1;
    jejak.quaternion.setFromEuler(k === 'home' ? new THREE.Euler(0.55, 0.3, 0.5) : new THREE.Euler(0.8, 1.9, -0.6));
    jejak.updateMatrixWorld();
    jejak.material.uniforms.kepala.value = maju;
    jejak.material.uniforms.op.value = op;
    const Q = jalur.getPointAt(maju).applyQuaternion(jejak.quaternion),
      X = jalur.getTangentAt(maju).applyQuaternion(jejak.quaternion).normalize(),
      Z = Q.clone().normalize(),
      sc = 0.085 * op;
    pesawat.matrix
      .makeBasis(X.clone().cross(Z).multiplyScalar(sc), X.clone().multiplyScalar(sc), Z.multiplyScalar(sc))
      .setPosition(Q);
    pesawat.matrixWorldNeedsUpdate = true;
  }
  // Cerita di hero: bumi lahir dari portal, tenang, saling mendekat, lalu hancur dan mulai lagi.
  const kiamat = { fase: 'lahir', t: 0, dekat: 0, putaran: 0 };
  const TENANG = [6, 14],
    MENDEKAT = 8,
    HANCUR = 3.6;
  const batalkan = () => {
    kiamat.fase = 'tenang';
    kiamat.t = 0;
  };
  function stepKiamat(dt) {
    const K = kiamat;
    K.t += dt;
    const utuh = P.home.c >= 1 && P.dest.c >= 1 && P.alt.c >= 1;
    if (K.fase === 'lahir') {
      if (utuh) batalkan();
      return false;
    }
    // Menggulir, memilih negara lain, atau perangkat yang berat membatalkan tabrakannya.
    if (p > 0.02 || !utuh || diam) {
      batalkan();
      K.dekat = K.dekat < 0.002 ? 0 : K.dekat * Math.exp(-dt * 5);
      return K.dekat > 0;
    }
    if (K.fase === 'tenang') {
      K.dekat = K.dekat < 0.002 ? 0 : K.dekat * Math.exp(-dt * 5);
      if (K.t > TENANG[Math.min(K.putaran, 1)]) {
        K.fase = 'mendekat';
        K.t = 0;
      }
      return K.dekat > 0;
    }
    if (K.fase === 'mendekat') {
      K.dekat = Math.pow(clamp(K.t / MENDEKAT), 2.6);
      if (K.t >= MENDEKAT) {
        K.fase = 'hancur';
        K.t = 0;
      }
      return true;
    }
    if (K.t > HANCUR) {
      K.fase = 'lahir';
      K.t = K.dekat = 0;
      K.putaran++;
      ['home', 'dest', 'alt'].forEach((k, i) => {
        P[k].o = P[k].e = P[k].c = 0;
        P[k].delay = [0.1, 0.45, 0.8][i];
      });
    }
    return true;
  }
  const hancur = () => kiamat.fase === 'hancur';
  /** Tempat tiga bumi: dari susunan awal menuju titik tabrakan di tengah. */
  function tempat(L) {
    const m = kiamat.dekat,
      R1 = W < LEBAR_HP ? 0.19 * W : 0.155 * H,
      X = W * 0.5,
      Y = H * (W < LEBAR_HP ? 0.43 : 0.44),
      getar = Math.pow(m, 5) * 7,
      T = { home: [-0.866, 0.5], dest: [0.866, 0.5], alt: [0, -1] },
      hasil = {};
    for (const k in T) {
      const g = time.value * 47 + L[k][2];
      hasil[k] = [
        mix(L[k][0], X + T[k][0] * R1 * 1.13, m) + Math.sin(g) * getar,
        mix(L[k][1], Y + T[k][1] * R1 * 1.13, m) + Math.cos(g * 1.3) * getar,
        mix(L[k][2], R1, m),
      ];
    }
    hasil.pusat = [X, Y, R1];
    return hasil;
  }
  /** Mengganti bumi utuh dengan pecahannya yang terlempar menjauhi titik tabrakan. */
  function tampilPecahan(k, b, L) {
    const on = hancur();
    pecah.mesh.visible = on;
    if (!on) return false;
    const dx = L[k][0] - L.pusat[0],
      dy = L[k][1] - L.pusat[1],
      n = Math.hypot(dx, dy) || 1;
    pecah.u.t.value = kiamat.t;
    pecah.u.dorong.value
      .set(0, 0, 0)
      .addScaledVector(b.E, dx / n)
      .addScaledVector(b.No, -dy / n);
    return true;
  }
  let pend = null,
    mx = 0,
    my = 0,
    mX = 0,
    mY = 0;
  if (hero) {
    P.home.code = 'ID';
    P.home.tilt = 0.34;
    P.dest.tilt = -0.3;
    P.alt.tilt = 0.42;
  }
  const LAY = (W, H) =>
    W < 760
      ? {
          home: [0.2 * W, 0.375 * H, 0.25 * W],
          alt: [0.8 * W, 0.225 * H, 0.08 * W],
          dest: [0.7 * W, 0.5 * H, 0.185 * W],
        }
      : {
          home: [0.205 * W, 0.85 * H, 0.315 * H],
          alt: [0.535 * W, 0.225 * H, 0.066 * H],
          dest: [0.79 * W, 0.335 * H, 0.168 * H],
        };

  const POSE = {
    JP: { lat: 37.4, lon: 137.2, tr: 1, d: 0.92, pitch: 46, ox: 0.17, oy: 0.03 },
    SA: { lat: 23.6, lon: 44.8, tr: 1, d: 1.05, pitch: 42, ox: 0.18, oy: 0.02 },
    DE: { lat: 51, lon: 10.4, tr: 1, d: 0.52, pitch: 42, ox: 0.18, oy: 0.03 },
    BN: { lat: 4.45, lon: 114.6, tr: 1, d: 0.3, pitch: 42, ox: 0.18, oy: 0.02 },
    AU: { lat: -26, lon: 134, tr: 1, d: 1.75, pitch: -30, ox: 0.18, oy: 0 },
    RU: { lat: 58, lon: 88, tr: 0.9, d: 2.4, pitch: 26, ox: 0.16, oy: 0.06 },
    CA: { lat: 58, lon: -97, tr: 0.9, d: 2.3, pitch: 28, ox: 0.17, oy: 0.06 },
    CO: { lat: 4, lon: -73.3, tr: 1, d: 0.95, pitch: 40, ox: 0.18, oy: 0.02 },
    KR: { lat: 36.2, lon: 127.8, tr: 1, d: 0.45, pitch: 42, ox: 0.18, oy: 0.02 },
    TW: { lat: 23.6, lon: 121, tr: 1, d: 0.38, pitch: 42, ox: 0.18, oy: 0.02 },
    CN: { lat: 35, lon: 104, tr: 1, d: 1.9, pitch: 30, ox: 0.18, oy: 0.03 },
    HU: { lat: 47.1, lon: 19.4, tr: 1, d: 0.4, pitch: 42, ox: 0.18, oy: 0.02 },
    TR: { lat: 39, lon: 35, tr: 1, d: 0.8, pitch: 42, ox: 0.18, oy: 0.02 },
    NL: { lat: 52.2, lon: 5.4, tr: 1, d: 0.34, pitch: 42, ox: 0.18, oy: 0.02 },
    FI: { lat: 64.5, lon: 26, tr: 1, d: 0.85, pitch: 38, ox: 0.18, oy: 0.03 },
    NO: { lat: 64.5, lon: 14, tr: 1, d: 1.05, pitch: 36, ox: 0.18, oy: 0.03 },
    CH: { lat: 46.8, lon: 8.2, tr: 1, d: 0.34, pitch: 42, ox: 0.18, oy: 0.02 },
  };
  const FACE = {
    ID: [2, 114],
    JP: [30, 134],
    SA: [18, 47],
    DE: [40, 14],
    BN: [6, 113],
    AU: [-20, 134],
    RU: [48, 80],
    CA: [45, -95],
    CO: [6, -72],
    KR: [30, 125],
    TW: [20, 119],
    CN: [30, 104],
    HU: [38, 20],
    TR: [32, 35],
    NL: [42, 8],
    FI: [50, 24],
    NO: [50, 14],
    CH: [38, 10],
  };
  const END = { lat: 28, lon: 76, tr: 0, d: 5.2, pitch: 0, ox: 0.2, oy: 0 };
  let order = (o.order || ['JP', 'SA', 'DE', 'BN']).slice();
  const mk = () => [
    { code: order[0], lat: FACE[order[0]][0], lon: FACE[order[0]][1], tr: 0, d: 4.6, pitch: 0, ox: 0.22, oy: 0 },
    ...order.map((c) => ({ code: c, ...POSE[c] })),
    END,
  ];
  buildRoute(order);
  let stops = o.stops || mk(),
    p = o.p || 0,
    target = p,
    W = 0,
    H = 0,
    raf = 0,
    alive = true,
    vis = true,
    yaw = 0,
    pit = 0,
    yT = 0,
    pT = 0,
    last = 0,
    dirty = true;
  function size() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h || (w === W && h === H)) return;
    W = w;
    H = h;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, LEMAH ? 1.3 : 1.6) * (tajam ? 1 : ratio));
    renderer.setSize(w, h, false);
    const kecil = LEMAH ? 0.6 : 0.8;
    kertas.setSize(Math.ceil(w * kecil), Math.ceil(h * kecil));
    bgLalu = -1;
    cam.aspect = w / h;
    dirty = true;
  }
  const lonLerp = (a, b, t, i) => a + (b - a) * t;

  const T15 = Math.tan(15 * R),
    dist = (r) => Math.sqrt(1 + Math.pow(H / (2 * r * T15), 2));
  const back = (t) => {
    const c = 1.4;
    return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
  };
  function stepPortals(dt) {
    let live = false;
    for (const k in P) {
      const a = P[k];
      if (W < LEBAR_HP && k !== 'dest') {
        // Di HP cukup satu bumi. Dua lainnya menunggu di luar layar sampai waktunya bertabrakan.
        if (kiamat.fase !== 'lahir' || P.dest.c >= 1) a.o = a.e = a.c = 1;
        if (a.next) a.code = a.next;
        a.next = null;
        continue;
      }
      if (reduce.matches) {
        if (a.next) {
          a.code = a.next;
          a.next = null;
        }
        a.o = a.e = a.c = 1;
        a.delay = 0;
        continue;
      }
      if (a.delay > 0) {
        a.delay -= dt;
        live = true;
        continue;
      }
      if (a.next) {
        live = true;
        if (a.c > 0) a.c = Math.max(0, a.c - dt / 0.35);
        else if (a.e > 0) a.e = Math.max(0, a.e - dt / 0.45);
        else if (a.o > 0) a.o = Math.max(0, a.o - dt / 0.3);
        else {
          a.code = a.next;
          a.next = null;
          if (k === 'dest' && pend) {
            order = pend;
            pend = null;
            stops = mk();
            buildRoute(order);
          }
        }
        continue;
      }
      if (a.o < 1) {
        a.o = Math.min(1, a.o + dt / 0.6);
        live = true;
      }
      if (a.o >= 1 && a.e < 1) {
        a.e = Math.min(1, a.e + dt / 1.15);
        live = true;
      }
      // Buminya sudah keluar, jadi portalnya menutup dan tinggal bumi polos.
      if (a.e >= 1 && a.c < 1) {
        a.c = Math.min(1, a.c + dt / 0.8);
        live = true;
      }
    }
    return live;
  }
  function setPortal(a, N, zoff, sc, fade) {
    const g = a.g;
    if (a === P.dest) {
      const F = FIRE[LATE[a.code] ? 'alt' : a.code === 'ID' ? 'home' : 'dest'];
      a.u.hot.value.set(...F[0]);
      a.u.main.value.set(...F[1]);
      a.u.deep.value.set(...F[2]);
    }
    const buka = a.o * (1 - a.c * a.c * (3 - 2 * a.c));
    if (buka <= 0.001 || fade <= 0.01) {
      g.visible = false;
      return;
    }
    g.visible = true;
    const o = a.c > 0 ? buka : back(a.o);
    g.position.copy(N).multiplyScalar(zoff);
    g.quaternion.copy(cam.quaternion);
    g.rotateY(a.tilt);
    g.rotateZ(0.1);
    g.scale.set(
      Math.max(0.015, o * Math.min(1, 0.05 + buka * buka * 1.1)) * sc,
      Math.min(1.06, Math.max(0.02, 1 - Math.pow(1 - buka, 4))) * sc,
      sc,
    );
    a.u.o.value = Math.min(1, buka);
    a.u.fade.value = fade;
    a.u.dpr.value = renderer.getPixelRatio();
  }
  const zOf = (e) => mix(2.7, -0.22, 1 - Math.pow(1 - e, 2.6));
  function camAt(lat, lon, tr, d, pitch, ox, oy) {
    const N = ll(lat, lon),
      E = new THREE.Vector3(0, 1, 0).cross(N).normalize(),
      No = N.clone().cross(E),
      T = N.clone().multiplyScalar(tr);
    cam.position
      .copy(T)
      .addScaledVector(N, d * Math.cos(pitch))
      .addScaledVector(No, -d * Math.sin(pitch));
    cam.up.copy(No);
    cam.lookAt(T);
    cam.near = Math.max(0.01, d * 0.05);
    cam.setViewOffset(W, H, -ox, -oy, W, H);
    cam.updateMatrixWorld();
    return { N, E, No };
  }
  function only(k) {
    for (const c in P || {}) if (c !== k) P[c].g.visible = false;
  }
  // satu bumi di hero (bukan bumi tujuan)
  function small(k, x, y, r, light) {
    const a = P[k];
    if (a.o <= 0 || x < -r * 2.4 || x > W + r * 2.4 || y > H + r * 2.4) return;
    only(k);
    const z = zOf(a.e),
      D = dist(r) + z,
      f = FACE[a.code],
      wob = reduce.matches ? 0 : Math.sin(time.value * 0.22 + a.tilt * 9) * 7;
    const b = camAt(f[0] + pit * 0.5, f[1] + wob + yaw * 0.6, 0, D, 0, x - W / 2, y - H / 2);
    U.sun.value
      .copy(b.N)
      .multiplyScalar(light[2])
      .addScaledVector(b.E, light[0])
      .addScaledVector(b.No, light[1])
      .normalize();
    setPortal(a, b.N, z, 1, 1);
    segs.forEach((q) => (q.mesh.visible = false));
    plane.visible = false;
    const show = a.e > 0;
    const remuk = tampilPecahan(k, b, tempatKini);
    terbang(k, k === 'home' && !remuk ? a.c : 0);
    earth.visible = show && !remuk;
    lines.visible = false;
    atm.visible = a.e > 0.35 && !remuk;
    for (const c in lands) {
      lands[c].visible = show && !remuk && c === a.code;
      lands[c].userData.m.uniforms.dim.value = 0;
      lands[c].scale.setScalar(1.006);
    }
    U.cloudAmt.value = 0.75;
    awan.visible = false;
    for (const c in tiang) tiang[c].g.visible = false;
    renderer.clearDepth();
    renderer.render(scene, cam);
    const C = CITY[a.code],
      v = ll(C[0], C[1], 1.01).project(cam);
    a.pin = { x: (v.x * 0.5 + 0.5) * W, y: (0.5 - v.y * 0.5) * H };
    a.at = [x, y, r];
  }
  let tempatKini = null;
  function draw(now) {
    const sm = W < 760 && !o.stops;
    const n = stops.length - 1,
      q = clamp(p, 0, n),
      i = Math.min(n - 1, Math.floor(q)),
      f = q - i;
    let A = stops[i],
      B = stops[Math.max(0, Math.min(n, i + 1))] || A;
    const e = ease(clamp((f - (hero && i === 0 ? 0.02 : 0.14)) / (hero && i === 0 ? 0.9 : 0.72)));
    const inHero = hero && q < 1 && e < 1,
      h = inHero ? e : 1;
    const L = hero ? tempat((o.layout || LAY)(W, H)) : null;
    tempatKini = L;
    renderer.setRenderTarget(null);
    renderer.clear();
    bgU.asp.value = W / H;
    const put = (u, l, a, k) => u.value.set((l[0] / W) * 2 - 1, 1 - (l[1] / H) * 2, (l[2] / H) * 2 * 2.1, a * k);
    if (hero) {
      const z = 1 - h;
      const sisa = (a) => a.o * (1 - 0.7 * a.c);
      put(bgU.A, L.home, sisa(P.home), z);
      put(bgU.B, L.dest, sisa(P.dest), Math.max(z, 0.0));
      put(bgU.C, L.alt, sisa(P.alt), z);
    }
    if (!o.bare) {
      if (bgLalu < 0 || time.value - bgLalu > 0.08) {
        bgLalu = time.value;
        renderer.setRenderTarget(kertas);
        renderer.render(bgScene, bgCam);
        renderer.setRenderTarget(null);
      }
      renderer.render(tempelScene, bgCam);
    }
    if (inHero) {
      const x = Math.pow(h, 1.5);
      if (h < 0.75)
        small(
          'alt',
          L.alt[0] + mx * 6 - x * W * 0.5,
          L.alt[1] + my * 4 - x * H * 0.9,
          L.alt[2] * (1 + h),
          [-0.6, 0.45, 0.5],
        );
    }
    const far = Math.min(1, Math.hypot(A.lat - B.lat, A.lon - B.lon) / 70) * (A.tr && B.tr ? 1 : 0.0);
    const s = Math.sin(Math.PI * e);
    const g = (k) => mix(A[k] || 0, B[k] || 0, e);
    const wob = inHero && !reduce.matches ? Math.sin(time.value * 0.2) * 8 * (1 - e) : 0;
    const lat = clamp(g('lat') + 12 * s * far + pit, -80, 80),
      lon = g('lon') + yaw + wob,
      tr = g('tr') * (1 - 0.55 * s * far);
    let zp = 0,
      dA = A.d * (sm && !A.tr ? 1.5 : sm ? 2 : 1),
      dB = B.d * (sm ? (B.tr ? 2 : 1.5) : 1),
      oxA = (sm ? 0 : A.ox || 0) * W,
      oyA = (sm ? (A.tr ? -0.24 : 0.2) : A.oy || 0) * H;
    const oxB = (sm ? 0 : B.ox || 0) * W,
      oyB = (sm ? (B.tr ? -0.24 : 0.2) : B.oy || 0) * H;
    if (o.stops) {
      dA = A.d;
      dB = B.d;
    }
    if (inHero) {
      const a = P.dest;
      zp = zOf(a.e);
      dA = dist(L.dest[2]) + zp;
      oxA = L.dest[0] - W / 2 + mx * 12;
      oyA = L.dest[1] - H / 2 + my * 8;
    }
    const d = Math.exp(mix(Math.log(dA), Math.log(dB), e)) + s * far * 2.3,
      pitch = g('pitch') * (1 - 0.7 * s * far) * R;
    const b = camAt(lat, lon, tr, d, pitch, mix(oxA, oxB, e), mix(oyA, oyB, e));
    if (hero && i === 0) {
      const v = b.N.clone().multiplyScalar(0.42).addScaledVector(b.E, -0.7).addScaledVector(b.No, 0.45).normalize();
      U.sun.value.copy(v).lerp(SUN, e).normalize();
    } else if (o.stops || o.localSun)
      U.sun.value.copy(b.N).multiplyScalar(0.75).addScaledVector(b.E, 0.45).addScaledVector(b.No, 0.35).normalize();
    else U.sun.value.copy(SUN);
    if (hero) {
      only('dest');
      if (inHero) setPortal(P.dest, b.N, zp, 1 + h * 1.6, clamp(1 - h * 2.4));
      else P.dest.g.visible = false;
    }
    const remuk = hero && inHero && tampilPecahan('dest', b, L);
    if (hero && !inHero) pecah.mesh.visible = false;
    if (hero) terbang('dest', inHero && !remuk ? P.dest.c * clamp(1 - h * 3) : 0);
    const showE = (!inHero || P.dest.e > 0) && !remuk;
    earth.visible = showE;
    atm.visible = !inHero || (P.dest.e > 0.35 && !remuk);
    lines.visible = !inHero || e > 0.1;
    const alt = cam.position.length() - 1;
    for (let k = 0; k < segs.length; k++) {
      const t = o.route === false ? 0 : clamp((q - k - 0.14) / 0.72);
      const S = segs[k];
      S.mesh.visible = t > 0;
      S.mesh.geometry.setDrawRange(0, Math.floor((S.n * ease(t)) / 18) * 18);
      S.m.uniforms.op.value = mix(
        k === Math.floor(q - 0.001) || k === Math.round(q) - 1 ? 0.95 : 0.18,
        0.95,
        clamp((alt - 0.7) / 1.6),
      );
      S.m.uniforms.rad.value = 0.00125 * Math.min(3.2, alt + 0.35);
    }
    const k = Math.min(segs.length - 1, Math.floor(q)),
      t = ease(clamp((q - k - 0.14) / 0.72));
    plane.visible = o.route !== false && q > 0.14 && q < segs.length - 0.12 && t > 0 && t < 0.995;
    if (plane.visible) {
      const c = segs[k].cv,
        Q = c.getPointAt(t),
        X = c.getTangentAt(t),
        Z = Q.clone().normalize(),
        Y = X.clone().addScaledVector(Z, -X.dot(Z)).normalize(),
        x = Y.clone().cross(Z),
        sc = 0.0125 * Math.min(3.4, alt + 0.4);
      plane.matrix
        .makeBasis(x.multiplyScalar(sc), Y.multiplyScalar(sc), Z.clone().multiplyScalar(sc))
        .setPosition(Q.addScaledVector(Z, 0.004));
    }
    const near = clamp((alt - 0.7) / 1.6);
    const dekat = clamp(1.35 - near * 2.2) * Math.pow(Math.abs(e * 2 - 1), 1.5) * (A.tr || B.tr ? 1 : 0),
      tuju = e < 0.5 ? A : B;
    ramai = false;
    awan.visible = dekat > 0.02 && tuju.tr > 0 && !inHero;
    if (awan.visible) {
      ramai = true;
      awan.scale.setScalar(1.012 + 0.03 * d);
      awanU.pusat.value.copy(ll(tuju.lat, tuju.lon));
      awanU.jarak.value = d;
      awanU.skala.value = 7 / (tuju.d * (sm ? 2 : 1));
      awanU.tebal.value = dekat;
      awanU.hp.value = W < LEBAR_HP ? 1 : 0;
      renderer.getDrawingBufferSize(awanU.layar.value);
    }
    for (const c in lands) {
      let a = 0;
      stops.forEach((st, j) => {
        if (st.code === c && !(hero && j === 0)) a = Math.max(a, ease(clamp(1.25 - Math.abs(q - j) * 2.6)));
      });
      const mine = hero && c === stops[0].code;
      const bendera = inHero ? 0 : ditandai.includes(c) ? 1 : clamp((a - 0.45) / 0.55);
      if (pasangTiang(c, bendera, ditandai.includes(c) ? 0.3 : (sm ? 0.08 : 0.17) * d)) ramai = true;
      let dim = (1 - clamp((alt - 0.7) / 1.2)) * (1 - a) * 0.9;
      if (hero && i === 0 && !mine) dim = Math.max(dim, 1 - e);
      if (hero ? q > 0.6 && q < 4.6 : o.stops && stops[stops.length - 1].code)
        dim = Math.max(dim, (1 - a) * 0.9 * (hero ? 1 : e));
      lands[c].visible = showE && (!inHero || mine || e > 0.15);
      lands[c].userData.m.uniforms.dim.value = dim;
      lands[c].scale.setScalar(
        (/RU|CA|AU/.test(c) ? 1.0028 : 1.0016) +
          (inHero && mine ? 0.005 * (1 - e) : 0) +
          a * (c === 'BN' ? 0.006 : /RU|CA|AU/.test(c) ? 0.02 : 0.012),
      );
    }
    U.cloudAmt.value = near * 0.8;
    lines.material.opacity = mix(0.42, 0.13, near);
    renderer.clearDepth();
    renderer.render(scene, cam);
    let pins = null;
    if (o.onFrame) {
      pins = {};
      for (const c in CITY) {
        const v = ll(CITY[c][0], CITY[c][1], 1.01),
          dir = cam.position.clone().sub(v).normalize();
        const front = dir.dot(v) > 0.12;
        const z = v.project(cam);
        pins[c] = { x: (z.x * 0.5 + 0.5) * W, y: (0.5 - z.y * 0.5) * H, front };
      }
    }
    if (inHero && h < 0.8) {
      const x = Math.pow(h, 1.5);
      small(
        'home',
        L.home[0] + mx * 22 - x * W * 0.8,
        L.home[1] + my * 14 + x * H * 0.7,
        L.home[2] * (1 + h * 0.7),
        [0.7, 0.5, 0.36],
      );
    }
    if (inHero && (kiamat.dekat > 0.05 || remuk)) {
      ledak.u.t.value = remuk ? kiamat.t : -1;
      ledak.u.dekat.value = kiamat.dekat;
      ledak.u.asp.value = W / H;
      ledak.u.dpr.value = renderer.getPixelRatio();
      ledak.u.pusat.value.set((L.pusat[0] / W) * 2 - 1, 1 - (L.pusat[1] / H) * 2, (L.pusat[2] / H) * 2);
      ledak.percik.visible = remuk;
      renderer.render(ledak.scene, bgCam);
    }
    if (o.onFrame)
      o.onFrame({
        p: q,
        pins,
        W,
        H,
        hero: hero
          ? { dekat: kiamat.dekat, h: inHero ? h : 1, L, mx, my, dest: P.dest, home: P.home, alt: P.alt }
          : null,
      });
  }
  let dn = null;
  let slow = 0,
    fps = 0,
    amati = 0,
    tadi = false,
    gambarLalu = 0,
    diam = false,
    tidur = false,
    ramai = false;
  function tick(now) {
    raf = alive ? requestAnimationFrame(tick) : 0;
    if (!vis || tidur || !U.day.value) return;
    size();
    const raw = (now - last) / 1000 || 0,
      dt = Math.min(0.1, raw);
    last = now;
    const calm = reduce.matches;
    const k = calm ? 1 : 1 - Math.exp(-dt * (o.speed || 7));
    time.value += calm ? 0 : dt;
    const inH = hero && p < 1;
    let live = false;
    if (inH) live = stepPortals(dt);
    if (inH && !calm) live = stepKiamat(dt) || live;
    else if (hero && pend) {
      order = pend;
      pend = null;
      stops = mk();
      buildRoute(order);
      P.dest.code = order[0];
      P.alt.code = order[1];
      P.dest.next = P.alt.next = null;
      dirty = true;
    }
    if (inH && !calm) {
      mx += (mX - mx) * k * 0.5;
      my += (mY - my) * k * 0.5;
    }
    if (o.putar && !dn && !calm && !diam && ratio === 1) yT += dt * o.putar;
    const moving = Math.abs(target - p) > 0.0004 || Math.abs(yT - yaw) + Math.abs(pT - pit) > 0.02;
    p = moving ? p + (target - p) * k : target;
    yaw += (yT - yaw) * k;
    pit += (pT - pit) * k;
    if (!calm) {
      U.shift.value -= dt * 0.00035;
    }
    // Turunkan ketajaman kalau frame sebelumnya telat. Kalau masih berat juga, animasi diamnya dimatikan.
    if (tadi && raw < 1.5) {
      slow = slow * 0.85 + raw * 0.15;
      amati += raw;
      if (++fps > 8 && amati > 0.7 && slow > 0.024) {
        if (ratio > 0.6) {
          ratio = Math.max(0.6, ratio * (slow > 0.06 ? 0.6 : 0.8));
          W = 0;
          size(); // Langsung diukur ulang. Kalau tidak, frame ini digambar dengan lebar 0 dan Buminya hilang sekejap.
        } else if (slow > 0.045) diam = true;
        fps = amati = 0;
      }
    }
    tadi = false;
    // Di perangkat berat, Bumi hanya buram selama bergerak. Begitu berhenti, digambar tajam sekali lalu istirahat.
    if (ratio < 1) {
      const gerak = moving || inH;
      if (gerak) gerakLalu = now;
      if (gerak ? tajam : !tajam && now - gerakLalu > 200) {
        tajam = !tajam;
        W = 0;
        size();
      }
    }
    // Saat orangnya tidak menggulir, 30 gambar per detik sudah cukup halus.
    const jeda = now - gambarLalu;
    const hidup =
      !calm &&
      !diam &&
      !tajam &&
      ((inH && jeda > (LEMAH ? 30 : 15)) ||
        (ramai && jeda > (LEMAH ? 45 : 30)) ||
        (U.cloudAmt.value > 0.05 && jeda > 90));
    if (moving || dirty || live || hidup) {
      draw(now);
      dirty = false;
      tadi = !tajam;
      gambarLalu = now;
    }
  }

  const pasang = (k, gambar) => {
    const lama = U[k].value,
      t = new THREE.Texture(gambar);
    t.flipY = false;
    t.wrapS = THREE.RepeatWrapping;
    t.anisotropy = k !== 'day' ? 1 : LEMAH ? 2 : 4; // Hanya peta utama yang perlu tajam di sudut miring.
    t.colorSpace = THREE.NoColorSpace;
    t.generateMipmaps = true;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.needsUpdate = true;
    renderer.initTexture(t);
    U[k].value = t;
    if (lama) lama.dispose();
    dirty = true;
  };
  const siap = () => {
    if (!alive) return;
    for (const k in o.tekstur) pasang(k, o.tekstur[k]);
    size();
    if (hero) {
      if (reduce.matches) {
        for (const k in P) P[k].o = P[k].e = P[k].c = 1;
      }
      P.dest.code = order[0];
      P.alt.code = order[1];
      P.home.delay = 0.15;
      P.dest.delay = 0.55;
      P.alt.delay = 0.95;
    }
    draw(0);
    canvas.dataset.ready = '1';
    o.onReady && o.onReady();
  };
  // Shader disiapkan di belakang layar supaya halaman tidak sempat membeku.
  renderer
    .compileAsync(scene, cam)
    .then(siap, siap)
    .catch(() => alive && o.onError && o.onError());
  const io = new IntersectionObserver((e) => {
    vis = e[0].isIntersecting;
  });
  io.observe(canvas);
  const ro = new ResizeObserver(() => {
    size();
    dirty = true;
  });
  ro.observe(canvas);
  raf = requestAnimationFrame(tick);
  const el = o.dragOn;
  const down = (e) => {
      if (
        (e.pointerType === 'touch' && !o.sentuh) ||
        e.button ||
        (e.target.closest && e.target.closest('a,button,input'))
      )
        return;
      dn = [e.clientX, e.clientY, yT, pT];
    },
    mv = (e) => {
      if (!dn) return;
      yT = dn[2] - (e.clientX - dn[0]) * (o.sentuh ? 0.32 : 0.18);
      pT = clamp(dn[3] + (e.clientY - dn[1]) * 0.12, -40, 40);
    },
    up = () => {
      if (dn) {
        dn = null;
        if (!o.keepDrag) {
          yT = 0;
          pT = 0;
        }
      }
    };
  const hov = (e) => {
    if (e.pointerType === 'touch') return;
    const b = canvas.getBoundingClientRect();
    mX = ((e.clientX - b.left) / b.width - 0.5) * -2;
    mY = ((e.clientY - b.top) / b.height - 0.5) * -2;
  };
  if (hero && el) el.addEventListener('pointermove', hov);
  if (el) {
    el.addEventListener('pointerdown', down);
    addEventListener('pointermove', mv);
    addEventListener('pointerup', up);
    addEventListener('pointercancel', up);
  }
  return {
    face(c) {
      stops[0].code = c;
      stops[0].lat = FACE[c][0];
      stops[0].lon = FACE[c][1];
      P.dest.code = c;
    },
    set(st) {
      stops = [st, st];
      p = target = 0;
      dirty = true;
    },
    wajah: (c) => FACE[c],
    tandai(daftar) {
      ditandai = daftar;
      dirty = true;
    },
    geser(x, y) {
      yT += x;
      pT = clamp(pT + y, -40, 40);
    },
    pose: (c) => ({ code: c, ...POSE[c] }),
    setOrder(n) {
      if (n.join() === order.join()) return;
      if (!hero || reduce.matches || p > 0.6) {
        order = n.slice();
        stops = mk();
        buildRoute(order);
        if (hero) {
          P.dest.code = n[0];
          P.alt.code = n[1];
        }
        dirty = true;
        return;
      }
      if (kiamat.fase !== 'lahir') batalkan();
      P.dest.next = n[0];
      P.alt.next = n[1];
      P.alt.delay = 0.15;
      pend = n.slice();
    },
    replay() {
      P &&
        ['home', 'dest', 'alt'].forEach((k, i) => {
          P[k].o = P[k].e = P[k].c = 0;
          P[k].delay = [0.3, 1.5, 2.5][i];
        });
      dirty = true;
    },
    settle() {
      for (const k in P) {
        P[k].o = P[k].e = P[k].c = 1;
        P[k].delay = 0;
      }
      dirty = true;
    },
    fly(st) {
      const c = stops[Math.min(stops.length - 1, Math.round(p))];
      stops = [c, st];
      p = 0;
      target = 1;
      yaw = ((((yaw + 180) % 360) + 360) % 360) - 180; // Ambil putaran terdekat, jangan berputar balik jauh.
      yT = pT = 0;
      dirty = true;
    },
    pasang,
    to(v) {
      target = v;
    },
    istirahat(v) {
      if (tidur && !v) dirty = true; // Bangun: gambar ulang sekali supaya labelnya kembali.
      tidur = v;
    },
    jump(v) {
      target = p = v;
      dirty = true;
    },
    frame(v, st, tm) {
      p = target = v;
      if (st) for (const k in st) Object.assign(P[k], st[k]);
      if (tm != null) time.value = tm;
      size();
      draw(0);
    },
    stop() {
      alive = false;
      cancelAnimationFrame(raf);
    },
    destroy() {
      alive = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      if (el) {
        el.removeEventListener('pointerdown', down);
        removeEventListener('pointermove', mv);
        removeEventListener('pointerup', up);
        removeEventListener('pointercancel', up);
      }
      scene.traverse((x) => {
        x.geometry && x.geometry.dispose();
        x.material && x.material.dispose();
      });
      for (const c in tiang) tiang[c].u.t.value?.dispose();
      derau.dispose();
      kertas.dispose();
      renderer.dispose();
    },
  };
}
export { mount };
