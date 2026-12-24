# NomadScholar — Catatan Progres Implementasi

Dokumen ini mencatat pekerjaan yang **sudah terverifikasi** per tugas di [docs/TASK_BOARD.md](TASK_BOARD.md): file yang berubah, perintah verifikasi nyata, dan keterbatasan yang diketahui. Hammad menambahkan entri setiap kali memberi ACC.

---

## Tugas `H0` — Dokumen, Workflow & Papan Tugas (`✅ DISETUJUI HAMMAD`)

- **Tanggal:** 2026-12-21
- **Pemilik:** Hammad (Tech Lead / Pengawas)

### Perubahan yang Diterapkan
1. **Dokumen perencanaan `docs/00`–`10`:** konsep, scope, PRD, flow, stack, data, design system, keamanan, checklist, pembagian tugas.
2. **Reframing konsep (keputusan tim):** NomadScholar diposisikan sebagai *Global Opportunity Hub*, tidak lagi "paspor apa adanya":
   - Misi → **Action Track** yang melekat ke **Peluang** (4 peluang × 3 track = 12).
   - Paspor Digital → **Scholar Dossier** + **Readiness Score**, dengan **Visa Stamp** tetap ada supaya fitur wajib brief "stempel" terpenuhi.
   - Kartu ungkapan → **Culture Coach** (skenario etika + frasa), sengaja **tidak dilabeli AI**.
   - Papan Tim → **Study Squad** + Squad Leaderboard.
   - Pembeda: **Peta Peluang Interaktif** + **Kalkulator Biaya Hidup**.
   - Tabel pemetaan fitur brief → NomadScholar ada di `docs/03` bagian 2 dan wajib masuk proposal.
3. **Tata kelola tim:** `docs/TEAM_WORKFLOW.md` (peran, gerbang ACC, matriks kepemilikan file, skill, anti-slop, git), `docs/TASK_BOARD.md` (tugas `H0`–`H6`, `M1`–`M6`, `S1`–`S6`, `A1`–`A6`), `AGENTS.md` + `CLAUDE.md` (gerbang untuk AI agent).
4. **Prototipe referensi** di `prototype/` (vanilla JS, konsep lama), dibuat dengan bantuan AI dan dicatat di `docs/AI_USAGE.md`. **Bukan karya final.**

### Hasil Verifikasi Nyata (`H0`)

| Perintah | Status | Ringkasan |
|---|---|---|
| Parser Mermaid v11 untuk semua blok di `README.md` & `docs/*.md` | **LULUS** | Semua diagram ter-parse tanpa error |
| `node --test prototype/tests/store.test.mjs` | **LULUS** | 6/6 tes logika prototipe |

### Keterbatasan yang Diketahui
- Belum ada kode aplikasi di `src/`. Dimulai di `M1`/`A1`/`S1`.
- Prototipe masih memakai konsep & negara lama (JP/DE/KR/AU), hanya untuk referensi pola.

### Tugas Terbuka Berikutnya
- **Malik:** `M1` (`🟡 SIAP DIKERJAKAN`): setup Vite/React/TS/Tailwind + token + komponen `ui/`.
- **Shilah:** `S1` (`🟡 SIAP DIKERJAKAN`): data 4 peluang, 12 track, negara, squad, checklist + `DESIGN.md`.
- **Alghifary:** `A1` (`🟡 SIAP DIKERJAKAN`): `types/` (push duluan) + utils teruji.

---

## Tugas `M1` — Setup Proyek, Design Tokens & Komponen UI Dasar (`✅ DISETUJUI HAMMAD`)

- **Tanggal:** 2026-12-24
- **Pemilik:** Malik Ibrahim
- **PR / Commit:** #2 (`8b63f20`, memuat `f48de74` + revisi `dd71311`)

### Perubahan yang Diterapkan
1. **Fondasi proyek:** setup Vite 6 + React 19 + TypeScript (`strict: true`) + Tailwind CSS 3 + `react-router-dom` + `lucide-react` + ESLint (`@typescript-eslint/no-explicit-any: error`) + Vitest (`jsdom`), mengecualikan `prototype/`.
2. **Design tokens dok. 07:** palet `navy`, `sky`, `teal`, `amber`, `paper`, `surface`, `line`, `ink`, `ink-muted` di `tailwind.config.js` dan CSS variables di `src/index.css`; semua 11 pasangan warna utama lulus WCAG AA (4.84:1–14.83:1); font `Plus Jakarta Sans`, `Inter`, `JetBrains Mono` (`display=swap`); `:focus-visible`; `@media (prefers-reduced-motion: reduce)`.
3. **Komponen `src/components/ui/`:** `Button` (target sentuh ≥44px), `Badge` (mapping kategori dari `src/types/index.ts`), `Card`, `ProgressBar` (`role="progressbar"`, sanitasi batas & `NaN`), `Modal` (`role="dialog"`, focus-trap, `Escape`, `onCloseRef` stabil saat re-render), `Toast` (`aria-live="polite"`, `onDismissRef`), beserta 8 unit test di `src/components/ui/ui.test.tsx`.
4. **Kerangka routing:** 6 halaman utama (`/`, `/explore`, `/tracks/:id`, `/dossier`, `/squads`, `/about`) + 404 di `src/App.tsx` dengan pratinjau interaktif token & komponen pada `/`.

### Hasil Verifikasi Nyata (`M1`)

| Perintah | Status | Ringkasan |
|---|---|---|
| `npm ci` | **LULUS** | 331 paket terpasang bersih di mesin pengawas |
| `npm run typecheck` | **LULUS** | `tsc --noEmit`, 0 error |
| `npm run lint` | **LULUS** | `eslint .`, 0 error, 0 warning |
| `npm test` | **LULUS** | 8/8 tes lulus (`src/components/ui/ui.test.tsx`, termasuk regresi fokus `Modal`) |
| `npm run build` | **LULUS** | `dist/` JS 91.34 kB gzip, CSS 4.17 kB gzip |

### Keterbatasan yang Diketahui
- Gambar screenshot 375px & 1280px belum ditempel sebagai lampiran gambar di komentar PR #2 (diminta menyusul sebagai arsip bukti setor).
- `M2` masih `🔒 TERKUNCI` menunggu ACC Tahap 1 dan `A2` (`useApp()`).
- Catatan lintas tim: `tailwind.config.js` menimpa skala `sky`, `teal`, `amber` bawaan Tailwind menjadi token semantik dok. 07 (`DEFAULT`, `dark`/`ink`, `light`, `border`).

### Catatan Progres Parsial Lainnya
- **`A1` (Bagian 1 — `src/types/index.ts`):** PR #1 (`88891eb`, 2026-12-23) sudah ACC parsial & merge untuk membuka blokir `S1` (termasuk `ChecklistItem` & satuan `mapPosition` persentase 0–100). ACC penuh `A1` menunggu PR bagian 2 (`src/utils/*.ts` + unit test) lulus verifikasi nyata sekarang setelah `M1` tersedia.

---

<!-- Template entri berikutnya (Hammad salin saat memberi ACC):

## Tugas `XN` — <judul> (`✅ DISETUJUI HAMMAD`)
- **Tanggal:** 2026-12-..
- **Pemilik:** <nama>
- **PR / Commit:** #.. (`sha`)

### Perubahan yang Diterapkan
1. ...

### Hasil Verifikasi Nyata
| Perintah | Status | Ringkasan |
|---|---|---|
| `npm run typecheck` | LULUS | |
| `npm run lint` | LULUS | |
| `npm test` | LULUS | .. tes |
| `npm run build` | LULUS | |

### Keterbatasan yang Diketahui
- ...
-->
