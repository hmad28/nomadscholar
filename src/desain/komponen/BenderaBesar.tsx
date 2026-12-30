import { useEffect, useRef } from 'react';

const L = 480;
const T = 420;
const LANGKAH = 2;

/** Bendera besar transparan di belakang nama negara. Hanya di layar lebar, dan hanya bergerak saat terlihat. */
export function BenderaBesar({ src }: { src: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext('2d');
    if (!cv || !ctx || !('IntersectionObserver' in window)) return;
    const lebar = matchMedia('(min-width: 1100px)');
    const tenang = matchMedia('(prefers-reduced-motion: reduce)');
    const gambar = new Image();
    let raf = 0;
    let lalu = 0;
    let terlihat = false;

    const lukis = (t: number) => {
      ctx.clearRect(0, 0, L, T);
      const potong = (gambar.naturalWidth * LANGKAH) / L;
      for (let x = 0; x < L; x += LANGKAH) {
        const u = x / L;
        const fase = u * 8.5 - t * 2.1;
        // Dekat tiang kainnya tertahan, makin ke ujung makin bebas bergerak.
        const y = 14 + u * 46 + Math.sin(fase) * 15 * u + Math.sin(fase * 0.55 + 1.3) * 9 * u;
        const h = 332 - u * 22 + Math.sin(fase * 0.8 + 2) * 6 * u;
        ctx.drawImage(gambar, u * gambar.naturalWidth, 0, potong, gambar.naturalHeight, x, y, LANGKAH + 0.5, h);
        const lipat = Math.cos(fase) * (0.25 + 0.75 * u);
        ctx.fillStyle = lipat > 0 ? `rgba(27,8,20,${lipat * 0.55})` : `rgba(255,255,255,${-lipat * 0.2})`;
        ctx.fillRect(x, y, LANGKAH, h);
      }
    };
    const jalan = (kini: number) => {
      raf = requestAnimationFrame(jalan);
      if (kini - lalu < 32) return;
      lalu = kini;
      lukis(kini / 1000);
    };
    const atur = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      if (!terlihat || !lebar.matches) return;
      if (!gambar.src) gambar.src = src;
      if (!gambar.complete || !gambar.naturalWidth) return;
      cv.dataset.siap = '';
      if (tenang.matches) lukis(1);
      else raf = requestAnimationFrame(jalan);
    };
    gambar.onload = atur;
    const mata = new IntersectionObserver(([k]) => {
      terlihat = k.isIntersecting;
      atur();
    });
    mata.observe(cv);
    lebar.addEventListener('change', atur);
    return () => {
      cancelAnimationFrame(raf);
      gambar.onload = null;
      mata.disconnect();
      lebar.removeEventListener('change', atur);
    };
  }, [src]);

  return <canvas ref={ref} className="bendera-besar" width={L} height={T} aria-hidden="true" />;
}
