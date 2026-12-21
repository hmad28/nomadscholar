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
