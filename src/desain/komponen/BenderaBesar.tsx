import { useEffect, useRef } from 'react';

const KOLOM = 64;
const BARIS = 40;

/** Tinggi kain di titik uv. Dipakai untuk bentuk (vertex) dan bayangannya (fragment), jadi lipatannya selalu cocok. */
const KAIN = `
precision highp float;
uniform float t;
float kain(vec2 p){
  float bebas=smoothstep(0.,.85,p.x);
  float sudut=atan(p.y+.06,p.x+.22);
  float z=sin(p.x*6.2+p.y*2.3-t*2.1)*.62*bebas;
  z+=sin(p.x*10.5-p.y*3.4-t*2.9+1.7)*.24*bebas*bebas;
  z+=sin(p.x*3.1+p.y*4.6-t*1.25+.6)*.3*bebas;
  z+=sin(sudut*13.+p.x*2.2-t*.75)*.26*(1.-p.x*.55)*smoothstep(0.,.18,p.x);
  return z;
}`;
const VERTEX = `${KAIN}
attribute vec2 uv;varying vec2 p;
void main(){
  p=uv;
  float z=kain(uv),u=uv.x,v=uv.y;
  float x=u*.93-.05*u*u*(.5+.5*sin(t*.9))+.034*u*u*sin(v*6.5-t*2.3)+z*.022*u;
  float y=.05+v*(.75-.07*u)+.15*pow(u,1.35)+z*.055*(.35+u)+.03*u*sin(t*1.1+v*1.6);
  gl_Position=vec4(x*2.-1.,1.-y*2.,0.,1.);
}`;
const FRAGMENT = `${KAIN}
uniform sampler2D gambar;varying vec2 p;
void main(){
  float e=.006,z=kain(p);
  vec3 n=normalize(vec3((z-kain(p+vec2(e,0.)))/e*.2,(z-kain(p+vec2(0.,e)))/e*.2,1.));
  float cahaya=dot(n,normalize(vec3(-.55,-.35,.8)));
  vec3 w=texture2D(gambar,p).rgb*mix(.3,1.12,smoothstep(.12,.95,cahaya));
  w+=pow(max(cahaya,0.),14.)*.1;
  gl_FragColor=vec4(min(w,1.),1.);
}`;

function siapkan(gl: WebGLRenderingContext, gambar: HTMLImageElement) {
  const prog = gl.createProgram();
  for (const [jenis, kode] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const s = gl.createShader(jenis);
    if (!s) return null;
    gl.shaderSource(s, kode);
    gl.compileShader(s);
    gl.attachShader(prog, s);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  const uv: number[] = [];
  for (let b = 0; b < BARIS; b++) {
    for (let k = 0; k < KOLOM; k++) {
      const [x, y, x2, y2] = [k / KOLOM, b / BARIS, (k + 1) / KOLOM, (b + 1) / BARIS];
      uv.push(x, y, x2, y, x, y2, x2, y, x2, y2, x, y2);
    }
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(uv), gl.STATIC_DRAW);
  const lokasi = gl.getAttribLocation(prog, 'uv');
  gl.enableVertexAttribArray(lokasi);
  gl.vertexAttribPointer(lokasi, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, gambar);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  const waktu = gl.getUniformLocation(prog, 't');
  return (detik: number) => {
    gl.uniform1f(waktu, detik);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, uv.length / 2);
  };
}

/** Bendera kain besar di belakang nama negara. Hanya di layar lebar, dan hanya bergerak saat terlihat. */
export function BenderaBesar({ src }: { src: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv || !('IntersectionObserver' in window)) return;
    const lebar = matchMedia('(min-width: 1100px)');
    const tenang = matchMedia('(prefers-reduced-motion: reduce)');
    const gambar = new Image();
    let gl: WebGLRenderingContext | null = null;
    let lukis: ReturnType<typeof siapkan> = null;
    let raf = 0;
    let lalu = 0;
    let terlihat = false;

    const ukur = () => {
      const skala = Math.min(devicePixelRatio || 1, 1.5);
      const w = Math.min(1100, Math.round(cv.clientWidth * skala));
      const h = Math.round((w * 7) / 8);
      if (!gl || !w || (cv.width === w && cv.height === h)) return;
      cv.width = w;
      cv.height = h;
      gl.viewport(0, 0, w, h);
    };
    const jalan = (kini: number) => {
      raf = requestAnimationFrame(jalan);
      if (kini - lalu < 24) return;
      lalu = kini;
      lukis?.(kini / 1000);
    };
    const atur = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      if (!terlihat || !lebar.matches) return;
      if (!gambar.src) gambar.src = src;
      if (!gambar.complete || !gambar.naturalWidth) return;
      if (!gl) {
        gl = cv.getContext('webgl', { antialias: true, alpha: true });
        lukis = gl && siapkan(gl, gambar);
      }
      if (!lukis) return; // Tanpa WebGL halamannya tetap utuh, cuma tanpa bendera besar.
      ukur();
      cv.dataset.siap = '';
      if (tenang.matches) lukis(2);
      else raf = requestAnimationFrame(jalan);
    };
    gambar.onload = atur;
    const mata = new IntersectionObserver(([k]) => {
      terlihat = k.isIntersecting;
      atur();
    });
    mata.observe(cv);
    lebar.addEventListener('change', atur);
    window.addEventListener('resize', atur);
    return () => {
      cancelAnimationFrame(raf);
      gambar.onload = null;
      mata.disconnect();
      lebar.removeEventListener('change', atur);
      window.removeEventListener('resize', atur);
    };
  }, [src]);

  return <canvas ref={ref} className="bendera-besar" width={8} height={7} aria-hidden="true" />;
}
