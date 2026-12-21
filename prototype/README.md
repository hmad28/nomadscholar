# Prototipe klik (referensi desain)

Prototipe ini dibuat **dengan bantuan AI** (lihat [docs/AI_USAGE.md](../docs/AI_USAGE.md)) sebagai wireframe interaktif untuk langkah **"Merancang"** di brief. Fungsinya membantu tim melihat alur lengkap sebelum membangun versi final.

> **Bukan karya final.** Aplikasi yang dikumpulkan dibangun ulang oleh tim di `src/` dengan Vite + React + TypeScript + Tailwind, sesuai [docs/05](../docs/05_TECH_STACK_DAN_ARSITEKTUR.md).

## Perbedaan dengan spesifikasi final

| Aspek | Prototipe | Spesifikasi final (docs 01–09) |
| :--- | :--- | :--- |
| Stack | HTML, CSS, JS modul tanpa build | Vite + React + TS + Tailwind |
| Negara | JP, DE, KR, AU | **ID, JP, GB, SG** |
| Routing | Hash Indonesia (`#/misi`, `#/paspor`) | `/missions`, `/passport`, `/teams`, `/about` |
| Kartu ungkapan | Kartu statis + tab etika | **Culture Coach** (skenario etika + frasa) |
| Palet | Navy + emas + kertas krem | Navy `#0F2942`, Blue, Amber, Teal (docs 07) |

## Yang bisa dipelajari dari sini

- `js/store.js`: logika poin, rank, progres kategori, ranking tim, dan kalkulator yang dipisah dari UI, beserta unit test di `tests/`.
- `sw.js`: service worker network-first untuk mode offline.
- Pola aksesibilitas: skip link, `aria-pressed`, `aria-live`, fokus terlihat, `prefers-reduced-motion`.

## Menjalankan

```bash
python -m http.server 5173     # dari folder prototype/
node --test tests/store.test.mjs
```
