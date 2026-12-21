# 00. PANDUAN HANDOFF & INSTRUKSI UNTUK DEVELOPER

> **Perhatian:** baca **seluruh** dokumen di bawah ini secara berurutan sebelum menulis satu baris kode pun. Keputusan arsitektur, fitur wajib, batas waktu, dan desain UI/UX sudah dikunci di sini agar proyek memenuhi kriteria penilaian IDN International Festival 2026 (Web Design & Development Competition).

## Urutan wajib membaca

```mermaid
flowchart LR
    D01["01 Konsep &<br/>Target Masalah"] --> D02["02 Scope &<br/>Timeline"] --> D03["03 PRD"] --> D04["04 Flow &<br/>User Journey"] --> D05["05 Tech Stack &<br/>Arsitektur"]
    D05 --> D06["06 Data &<br/>Dummy"] --> D07["07 Design<br/>System"] --> D08["08 Keamanan<br/>& Etika"] --> D09["09 Checklist<br/>Final"] --> D10["10 Pembagian<br/>Tugas"]
```

1. [01_KONSEP_DAN_TARGET_MASALAH.md](01_KONSEP_DAN_TARGET_MASALAH.md): visi produk (Global Opportunity Hub), cara NomadScholar berinovasi di atas studi kasus YEN (Explorer Passport), dan 3 masalah inti yang wajib terjawab.
2. [02_SCOPE_DAN_TIMELINE.md](02_SCOPE_DAN_TIMELINE.md): batas MVP (wajib vs opsional), timeline 9 hari (deadline 30 Des 2026, 23.59 WIB), daftar deliverables.
3. [03_PRD_NOMADSCHOLAR.md](03_PRD_NOMADSCHOLAR.md): persona, user stories, 5 fitur inti, 6 halaman minimal, acceptance criteria.
4. [04_FLOW_SISTEM_DAN_USER_JOURNEY.md](04_FLOW_SISTEM_DAN_USER_JOURNEY.md): alur pengguna yang wajib bisa didemokan, sitemap, state management.
5. [05_TECH_STACK_DAN_ARSITEKTUR.md](05_TECH_STACK_DAN_ARSITEKTUR.md): pilihan teknologi, struktur folder, strategi i18n, deployment.
6. [06_DESAIN_DATABASE_DAN_DATA_DUMMY.md](06_DESAIN_DATABASE_DAN_DATA_DUMMY.md): skema TypeScript, struktur `localStorage`, data dummy wajib.
7. [07_DESIGN_SYSTEM_UI_UX.md](07_DESIGN_SYSTEM_UI_UX.md): palet, tipografi, komponen, prinsip UX, konsep tiap halaman.
8. [08_KEAMANAN_DAN_ETIKA.md](08_KEAMANAN_DAN_ETIKA.md): keamanan sisi klien, pencegahan XSS, kepatuhan aturan lomba.
9. [09_CHECKLIST_FINAL_DAN_SUBMISSION.md](09_CHECKLIST_FINAL_DAN_SUBMISSION.md): checklist pengujian dan berkas akhir.
10. [10_PEMBAGIAN_TUGAS_TIM.md](10_PEMBAGIAN_TUGAS_TIM.md): siapa mengerjakan apa, kapan, dan dengan skill apa.
11. [TEAM_WORKFLOW.md](TEAM_WORKFLOW.md): aturan main tim, gerbang ACC Hammad, kepemilikan file, standar anti-slop.
12. [TASK_BOARD.md](TASK_BOARD.md): **papan tugas harian.** Cek di sini tugas mana yang sedang terbuka untukmu.

## Aturan emas (tidak bisa ditawar)

| Aturan | Penjelasan |
| :--- | :--- |
| **Tanpa backend** | Data dummy statis + `localStorage` untuk progres Action Track, Visa Stamp, bookmark, bahasa, dan squad. Demo ke juri jadi cepat dan andal. |
| **Wajib kode asli** | HTML/CSS/JS atau framework (disarankan Vite + React + TS + Tailwind). Platform no-code dilarang. |
| **Bobot penilaian** | Orisinalitas 30% · UI 30% · UX 30% · Clean Code 10%. Prioritaskan visual yang kuat, animasi halus, navigasi intuitif, kode rapi, README lengkap. |
| **Dua bahasa** | Seluruh teks antarmuka bisa diganti ID/EN secara real-time **tanpa reload**. |

```mermaid
pie showData
    title Bobot penilaian Final Submission
    "Orisinalitas" : 30
    "User Interface" : 30
    "User Experience" : 30
    "Clean Code" : 10
```
