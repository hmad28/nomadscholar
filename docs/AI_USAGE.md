# Catatan Penggunaan AI

Guidebook IDN IT Fest 2026 (Bab 5 & Bab 10) mengizinkan bantuan AI **asal disebutkan di proposal**. Isi file ini dikutip ke **Bab 10 (Penutup & Lampiran)** proposal. Setiap anggota menambahkan baris setiap kali memakai AI.

| Tanggal | Siapa | Alat | Untuk apa | File / bagian yang terdampak |
| :--- | :--- | :--- | :--- | :--- |
| 21 Des 2026 | Hammad (tech lead) | Claude Code | Membaca brief & guidebook, membuat prototipe klik vanilla JS sebagai referensi desain | `prototype/` |
| 21 Des 2026 | Hammad (tech lead) | Claude Code | Menyusun pembagian tugas, README, dan diagram Mermaid | `README.md`, `docs/00`, `docs/04`, `docs/10` |
| 21 Des 2026 | Hammad (tech lead) | AI chat | Menyusun draf dokumen perencanaan 01–09 | `docs/01`–`docs/09` |
| 21 Des 2026 | Hammad (tech lead) | Claude Code | Reframing konsep ke Global Opportunity Hub, papan tugas & workflow tim, aturan AI agent | `README.md`, `docs/00`–`docs/10`, `docs/TEAM_WORKFLOW.md`, `docs/TASK_BOARD.md`, `docs/IMPLEMENTATION_PROGRESS.md`, `AGENTS.md`, `CLAUDE.md` |
| 22 Des 2026 | Alghifary | Antigravity (Gemini) | Menyusun kontrak tipe data TypeScript awal sesuai docs/06 (tugas A1 bagian 1) | `src/types/index.ts` |
| 23 Des 2026 | Hammad (tech lead) | Antigravity (Gemini) | Review PR #1, aktifkan proteksi branch `main`, sinkron kontrak `ChecklistItem`/`mapPosition`, dan perbarui papan tugas `H1` | `docs/TASK_BOARD.md`, `docs/06_DESAIN_DATABASE_DAN_DATA_DUMMY.md`, `docs/AI_USAGE.md` |
| 23 Des 2026 | Alghifary | Antigravity (Gemini) | Menyusun 4 modul util (progress, squads, cost, format) dan unit test Vitest sesuai skema `src/types/index.ts` serta referensi prototipe (tugas A1 bagian 2) | `src/utils/*.ts`, `src/utils/*.test.ts` |
| 24 Des 2026 | Malik Ibrahim | Antigravity (Gemini) + skill `ui-ux-pro-max`, `frontend-expert`, `anti-slop`, `frontend-design` | Setup proyek Vite + React + TypeScript + Tailwind + ESLint + Vitest, token desain dok. 07, komponen dasar `src/components/ui/`, unit test UI, dan kerangka routing 6 halaman + 404 (tugas M1) | `package.json`, `vite.config.ts`, `tsconfig.json`, `tailwind.config.js`, `postcss.config.js`, `eslint.config.js`, `index.html`, `public/favicon.svg`, `src/index.css`, `src/main.tsx`, `src/App.tsx`, `src/components/ui/**` |
| 24 Des 2026 | Hammad (tech lead) | Antigravity (Gemini) | Review & verifikasi lokal PR #2 (`M1`), ACC & merge, serta pembaruan papan tugas dan log progres | `docs/TASK_BOARD.md`, `docs/IMPLEMENTATION_PROGRESS.md`, `docs/AI_USAGE.md` |
| 24 Des 2026 | Hammad (tech lead) | Antigravity (Gemini) | Review & verifikasi lokal PR #3 (`A1` bag. 2), ACC penuh `A1`, buka kunci `A2`, serta pembaruan papan tugas dan log progres | `docs/TASK_BOARD.md`, `docs/IMPLEMENTATION_PROGRESS.md`, `docs/AI_USAGE.md` |
| 24 Des 2026 | Hammad (tech lead) | Antigravity (Gemini) | Tambah ringkasan status tugas aktif per anggota & alur gerbang ACC gaya `eduhub` di bagian atas `README.md` | `README.md`, `docs/AI_USAGE.md` |
| 25 Des 2026 | Shilah | Copilot SDK di VS Code | Menyusun data dummy dwibahasa (`opportunities`, `tracks`, `countries`, `squads`, `checklist`) dan panduan desain `DESIGN.md` sesuai dok. 06–07 (tugas S1; dicatat Hammad lewat handoff PR #4) | `DESIGN.md`, `src/data/opportunities.ts`, `src/data/tracks.ts`, `src/data/countries.ts`, `src/data/squads.ts`, `src/data/checklist.ts` |
| 25 Des 2026 | Hammad (tech lead) | Antigravity (Gemini) | Review & verifikasi lokal PR #4 (`S1`), ACC & merge, tutup `H1` (Tahap 1 selesai), buka `S2` & `H2`, serta sinkronkan papan tugas, log progres, `README.md`, dan `AI_USAGE.md` | `docs/TASK_BOARD.md`, `docs/IMPLEMENTATION_PROGRESS.md`, `docs/AI_USAGE.md`, `README.md` |
| 25 Des 2026 | Shilah | GitHub Copilot | Menyusun kamus UI ID/EN (`TranslationKey`), 8 skenario Culture Coach, unit test `i18n-culture`, dan perbaikan copy catatan `S1` (tugas S2; dicatat Hammad lewat handoff PR #5) | `src/data/translations.ts`, `src/data/culture.ts`, `src/data/i18n-culture.test.ts`, `src/data/countries.ts`, `src/data/checklist.ts` |
| 26 Des 2026 | Hammad (tech lead) | Antigravity (Gemini) | Review & verifikasi lokal PR #5 (`S2`), ACC & merge, serta sinkronkan papan tugas, log progres, `README.md`, dan `AI_USAGE.md` | `docs/TASK_BOARD.md`, `docs/IMPLEMENTATION_PROGRESS.md`, `docs/AI_USAGE.md`, `README.md` |
| 26 Des 2026 | Alghifary | Antigravity (Gemini) | Menyusun `storage.ts` tervalidasi, `AppContext.tsx`, hook `useApp.ts`, serta unit test Vitest untuk state, idempotensi `completeTrack`, dan i18n (tugas A2) | `src/utils/storage.ts`, `src/utils/storage.test.ts`, `src/context/AppContext.tsx`, `src/context/AppContext.test.tsx`, `src/hooks/useApp.ts`, `docs/AI_USAGE.md` |
| 28 Des 2026 | Hammad (tech lead) | Antigravity (Gemini) | Review & verifikasi lokal PR #6 (`A2`), ACC & merge, buka paralel `M2` + `S3` + `A3`, serta sinkronkan papan tugas, log progres, `README.md`, dan `AI_USAGE.md` | `docs/TASK_BOARD.md`, `docs/IMPLEMENTATION_PROGRESS.md`, `docs/AI_USAGE.md`, `README.md` |
| 28 Des 2026 | Alghifary | Antigravity (Gemini) | Mengimplementasikan `CostCalculator` (sanitasi input, visual bar token desain, label estimasi contoh), komponen `SquadPodium` & `SquadRow`, halaman `SquadsPage` (ajakan profil, toast), serta tes Vitest (tugas A3) | `src/components/track/CostCalculator.tsx`, `src/components/track/CostCalculator.test.tsx`, `src/components/squad/SquadPodium.tsx`, `src/components/squad/SquadRow.tsx`, `src/pages/SquadsPage.tsx`, `src/pages/SquadsPage.test.tsx`, `docs/AI_USAGE.md` |

## Aturan pencatatan

- Catat **alat** (Claude, ChatGPT, Copilot, skill tertentu), **tujuan** (brainstorm, debugging, draf teks, review), dan **file** yang terdampak.
- Skill yang wajib dipakai (ui-ux-pro-max, frontend-expert, anti-slop, unslop, anthropics/skills) juga dicatat saat dipakai.
- Jangan menyalin kode AI tanpa membaca dan memahaminya. Juri bisa meminta penjelasan kode di babak final.
