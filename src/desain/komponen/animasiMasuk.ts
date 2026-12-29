import { useEffect } from 'react';

/**
 * Animasi saat elemen pertama kali terlihat. Elemen dicari dari jenisnya, jadi halaman baru otomatis ikut.
 * Urutannya penting: aturan pertama yang cocok yang dipakai. Gerakannya ada di gaya.css, bagian "Animasi masuk".
 */
const ATURAN: [jenis: string, pemilih: string][] = [
  ['nama', '.kaki-nama'],
  ['cap', '.cp'],
  ['batang', '.bar'],
  ['judul', '.hero .t1, .hero .t2, .stop .cname, .kepala h1, section h1, section h2, .kaki h2, article h2'],
  ['kiri', '.stop > div > div'],
  ['pop', '[aria-label][role=group] > button, section > div > div > .fl, a.kartu'],
  [
    'naik',
    [
      '.hero > div > *',
      '.kepala > div > *:nth-child(2)',
      '.kepala h1 ~ *',
      'section h1 ~ *',
      'section h2 ~ p',
      'section .lift',
      'section details',
      'section li',
      'section dl > div',
      'section label.row',
      'section h3',
      'section aside',
      'section table tr',
      'section a.btn',
      'article',
      '.kaki li',
      '.kaki .btn',
      '.kaki-catatan',
    ].join(),
  ],
];
const SEMUA = ATURAN.map(([, pemilih]) => pemilih).join();
/** Jenis ini boleh bergerak sendiri walau induknya juga bergerak. */
const MANDIRI = new Set(['cap', 'batang']);
const JEDA = 65;
const JEDA_MAKS = 650;

function tandai(akar: Element, pantau: (el: HTMLElement) => void) {
  const calon = [...akar.querySelectorAll<HTMLElement>(SEMUA)];
  if (akar.matches(SEMUA)) calon.unshift(akar as HTMLElement);
  for (const el of calon) {
    if (el.dataset.masuk) continue;
    const jenis = ATURAN.find(([, pemilih]) => el.matches(pemilih))?.[0];
    if (!jenis) continue;
    if (!MANDIRI.has(jenis) && el.parentElement?.closest('[data-masuk]')) continue;
    el.dataset.masuk = jenis;
    pantau(el);
  }
}

export function useAnimasiMasuk(): void {
  useEffect(() => {
    const akar = document.getElementById('root');
    if (!akar || !('IntersectionObserver' in window)) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const mata = new IntersectionObserver(
      (kabar) => {
        // Yang terlihat bersamaan muncul bergantian, dihitung per bagian halaman.
        const urutan = new Map<Element | null, number>();
        for (const { target, isIntersecting } of kabar) {
          if (!isIntersecting) continue;
          const el = target as HTMLElement;
          const bagian = el.closest('section, footer, form');
          const n = urutan.get(bagian) ?? 0;
          urutan.set(bagian, n + 1);
          el.style.setProperty('--tunda', `${Math.min(n * JEDA, JEDA_MAKS)}ms`);
          el.dataset.tampak = '';
          mata.unobserve(el);
        }
      },
      { rootMargin: '0px 0px -24px 0px' },
    );

    // Selama layar pembuka masih menutup, elemen ditandai dulu dan baru bergerak setelah portalnya terbuka.
    let antre: HTMLElement[] | null = document.querySelector('#pembuka:not(.buka)') ? [] : null;
    const pantau = (el: HTMLElement) => (antre ? antre.push(el) : mata.observe(el));
    const mulai = () => {
      antre?.forEach((el) => mata.observe(el));
      antre = null;
    };
    window.addEventListener('pembuka-terbuka', mulai);

    tandai(akar, pantau);
    const perubahan = new MutationObserver((daftar) => {
      for (const { addedNodes } of daftar) {
        for (const simpul of addedNodes) if (simpul instanceof Element && simpul.isConnected) tandai(simpul, pantau);
      }
    });
    perubahan.observe(akar, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('pembuka-terbuka', mulai);
      perubahan.disconnect();
      mata.disconnect();
      // Tanpa pengamat tidak ada yang akan menampilkan elemen lagi, jadi tandanya dilepas.
      akar.querySelectorAll<HTMLElement>('[data-masuk]').forEach((el) => {
        delete el.dataset.masuk;
        delete el.dataset.tampak;
      });
    };
  }, []);
}
