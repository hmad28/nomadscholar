# AGENTS.md — Kontrak Tim, Review PR & Implementasi NomadScholar

Berlaku untuk **setiap AI coding agent** (Claude Code, Cursor, Codex, Gemini, dll.) yang dipakai anggota tim di repositori ini.

## 0. Gerbang Wajib Pertama: Identitas & Kunci Tugas (BERHENTI SEBELUM EDIT APA PUN)

### Langkah A — Tanya Siapa yang Bekerja
Sebelum menganalisis, merencanakan, atau menyentuh file apa pun, **tanyakan dulu siapa yang sedang bekerja** dan tunggu jawabannya:

> **Siapa yang sedang bekerja sekarang?**
> 1. **Malik Ibrahim** — Fondasi & Explore: setup, design tokens, layout, Peta Peluang, Explore, Detail Langkah, deploy, Bab 4–5 (`M1`–`M6`)
> 2. **Shilah** — Konten, Bahasa & Cerita: data, terjemahan, Culture Coach, Beranda, Tentang, proposal PDF (`S1`–`S6`)
> 3. **Alghifary** — State, Gamifikasi & Kualitas: types, AppContext, utils, kalkulator, Dossier, Squad, pengujian, Bab 7–8 (`A1`–`A6`)

**Kriteria selesai Langkah A:** dilarang menulis, mengedit, memindahkan, atau menghapus file sebelum pengguna menyebutkan dirinya.

### Langkah B — Cek Papan Tugas (`docs/TASK_BOARD.md`)
1. Kerjakan **HANYA 1 tugas** milik anggota tersebut yang berstatus `🟡 SIAP DIKERJAKAN` atau `🔴 REVISI`.
2. **Dilarang mengerjakan tugas `🔒 TERKUNCI`.** Jika tugasnya masih terkunci atau `🟠 MENUNGGU REVIEW`, **berhenti** dan sebutkan prasyarat yang belum selesai.
3. **Berhenti setelah 1 tugas tuntas.** Jalankan `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, lalu tulis laporan memakai *Template Laporan Setor Tugas* di `docs/TASK_BOARD.md`. Jangan lanjut otomatis ke tugas berikutnya.
4. **Peer review PR wajib sebelum merge.** Setiap PR membutuhkan persetujuan rekan tim sebelum di-merge ke `main`.

### Langkah C — Kunci Kepemilikan File
Patuhi matriks di [docs/TEAM_WORKFLOW.md](docs/TEAM_WORKFLOW.md) bagian 3. Ringkasnya:

- **Malik Ibrahim:** konfigurasi proyek (`package.json`, `vite.config.ts`, `tsconfig*.json`, `tailwind.config.js`, `eslint.config.js`, `index.html`, `vercel.json`, `public/**`), `src/main.tsx`, `src/App.tsx`, `src/index.css`, `src/components/{ui,layout,explore}/**`, `src/components/track/{StepChecklist,ClaimPanel}.tsx`, `src/pages/{ExplorePage,TrackDetailPage,NotFoundPage}.tsx`, `README.md`.
- **Shilah:** `src/data/**`, `DESIGN.md`, `src/components/{culture,profile}/**`, `src/pages/{HomePage,AboutPage}.tsx`, `docs/proposal/**`.
- **Alghifary:** `src/types/**` (kontrak bersama), `src/context/**`, `src/hooks/**`, `src/utils/**`, `src/components/track/CostCalculator.tsx`, `src/components/{dossier,squad}/**`, `src/pages/{DossierPage,SquadsPage}.tsx`, `docs/TEST_REPORT.md`.

**Protokol lintas area:** jika tugas butuh perubahan di file milik rekan, **berhenti**, sebutkan pemilik dan path persisnya, lalu tulis **Permintaan Serah Terima** (format di TEAM_WORKFLOW bagian 3).

---

## 1. Skill Wajib & Gerbang Bebas Slop

Muat dan ikuti skill dari 5 repositori ini bila tersedia:

- `https://github.com/nextlevelbuilder/ui-ux-pro-max-skill` — token desain, hierarki visual, UX aksesibel
- `https://github.com/sukirman1901/frontend-expert` — arsitektur React, layout, responsif, motion
- `https://github.com/miqdadbadjuber/anti-slop` — PASS/FAIL UI, copy, dan kode; wajib `DESIGN.md`
- `https://github.com/heydamir/unslop` — redline review akhir untuk membuang tampilan "kelihatan AI"
- `https://github.com/anthropics/skills` — `frontend-design`, `webapp-testing`, `pdf`, `docx`, `pptx`

**Aturan yang tidak bisa ditawar:**
- Hanya buat kontrol yang benar-benar berfungsi. Hapus tombol, filter, atau tautan mati.
- Nol angka rekayasa, testimoni palsu, dan buzzword. Data peluang & biaya hidup **berlabel contoh**. Panduan budaya **tidak dilabeli AI**.
- Nol `any`, nol `dangerouslySetInnerHTML`. Data `localStorage` divalidasi. XP/rank/readiness/skor tim dihitung, tidak disimpan.
- Kontras WCAG AA, target sentuh ≥44px, navigasi keyboard penuh, `prefers-reduced-motion`, nol scroll horizontal 360–1440px.
- Buktikan selesai dengan menjalankan typecheck, lint, test, dan build. Jangan pernah mengklaim lulus tanpa menjalankannya.
- Catat pemakaian AI di `docs/AI_USAGE.md` (wajib menurut guidebook).

---

## 2. Konteks Dokumentasi Wajib

Setelah identitas terkonfirmasi dan papan tugas dicek, baca secara berurutan: [docs/00_PANDUAN_HANDOFF.md](docs/00_PANDUAN_HANDOFF.md), lalu `docs/01`–`docs/11` yang relevan dengan tugas, [docs/TEAM_WORKFLOW.md](docs/TEAM_WORKFLOW.md), dan [docs/IMPLEMENTATION_PROGRESS.md](docs/IMPLEMENTATION_PROGRESS.md). Jika ada konflik antar dokumen, tampilkan konfliknya ke pengguna. Jangan menimpa diam-diam.

## 3. Konteks Lomba yang Wajib Diingat
- Deadline submission **30 Desember 2026, 23.59 WIB**. Target internal 21.00 WIB.
- Karya harus orisinal dan dikerjakan oleh tim (Malik Ibrahim, Shilah, Alghifary).
- Brief studi kasus mewajibkan 5 fitur & 6 halaman. Pemetaannya ada di `docs/03` bagian 2. Jangan menghapus fitur yang memenuhi brief (mis. Stempel Visa) demi gaya.
