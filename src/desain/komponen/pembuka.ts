import { pantauKemajuan } from '../globe/muat';

/** Layar pembuka ditulis di index.html supaya langsung tampil sebelum JavaScript selesai diunduh. */
const layar = () => document.getElementById('pembuka');

export function jalankanPembuka(): void {
  pantauKemajuan((bagian) => {
    const el = layar();
    if (!el) return;
    const persen = String(Math.round(bagian * 100));
    el.style.setProperty('--maju', persen);
    el.style.setProperty('--bulat', persen);
    el.setAttribute('aria-valuenow', persen);
  });
}

export function tutupPembuka(): void {
  const el = layar();
  if (!el || el.classList.contains('buka')) return;
  el.classList.add('buka');
  window.setTimeout(() => window.dispatchEvent(new Event('pembuka-terbuka')), 250);
  window.setTimeout(() => el.remove(), 1000);
}
