# 10. PEMBAGIAN TUGAS TIM NOMADSCHOLAR

**Tim (3 orang):** Malik Ibrahim · Shilah · Alghifary
**Tech Lead / Pengawas (bukan anggota tim):** Hammad. Tugasnya me-review PR, merge ke `main`, dan menjaga timeline. Hammad **tidak ikut menulis kode**, sama seperti aturan guru pendamping di guidebook, supaya karya tetap 100% hasil tim.

**Deadline:** Pendaftaran **25 Des 2026** · Final Submission **30 Des 2026, 23.59 WIB**
**Acuan wajib:** dokumen 01–09 di folder ini. Kalau ada yang bertentangan, dokumen 01–09 yang menang.

> Dokumen ini adalah **gambaran besar** pembagian kerja. Untuk eksekusi harian (tugas aktif, langkah konkret, status ACC) pakai **[TASK_BOARD.md](TASK_BOARD.md)**. Aturan kepemilikan file & anti-slop ada di **[TEAM_WORKFLOW.md](TEAM_WORKFLOW.md)**.

---

## 1. Prinsip pembagian

Setiap orang memegang **satu bagian dari depan sampai belakang**: data atau logika, halaman, polishing, bab proposal, dan bagiannya di video. Tidak ada yang hanya "bikin dokumen" atau hanya "ngoding". Beban masing-masing sekitar **41 jam** (lihat bagian 6).

| Orang | Peran | Inti tanggung jawab |
| :--- | :--- | :--- |
| **Malik Ibrahim** | **Fondasi & Explore** | Setup repo, design system Tailwind, layout global, **Peta Peluang**, halaman **Explore** & **Detail Action Track**, README, deploy |
| **Shilah** | **Konten, Bahasa & Cerita** | Semua data dummy dua bahasa, kamus i18n, **Culture Coach**, halaman **Beranda** & **Tentang YEN**, penanggung jawab Proposal PDF |
| **Alghifary** | **State, Gamifikasi & Kualitas** | Types, AppContext + localStorage, Readiness Score, Kalkulator Biaya Hidup, Visa Stamp, halaman **Scholar Dossier** & **Study Squad**, pengujian lintas browser |

---

## 2. Rincian tugas per orang

### 2.1 Malik Ibrahim: Fondasi & Explore

**Kode**
- [ ] Buat repo/branch setup **Vite + React + TypeScript + Tailwind + react-router-dom + lucide-react** (dok. 05).
- [ ] `tailwind.config.js`: token warna, font, radius, dan shadow sesuai dok. 07.
- [ ] Komponen `components/ui/`: Button, Badge, Card, ProgressBar, Modal, Toast.
- [ ] Komponen `components/layout/`: Navbar (toggle `ID | EN` + XP mini), Footer, MobileNav.
- [ ] `App.tsx`: routing 6 halaman (`/`, `/explore`, `/tracks/:id`, `/dossier`, `/squads`, `/about`) + 404.
- [ ] `components/explore/OpportunityMap.tsx`: peta SVG 4 pin negara, ringkasan biaya saat hover/fokus, klik memfilter Explore. Dipakai juga di Beranda.
- [ ] **Explore** `/explore`: Country Pills, search, filter kategori/kesulitan/jenis peluang, `OpportunityCard` (3 `TrackCard` + bookmark), empty state + reset.
- [ ] **Detail Action Track** `/tracks/:id`: layout 2 kolom, `StepChecklist`, sticky `ClaimPanel`. Panel ini memanggil `completeTrack()` dari AppContext dan menampilkan `CostCalculator` / `CultureCoach` / `VisaStamp` buatan anggota lain.

**Dokumen & submission**
- [ ] `README.md` lengkap: deskripsi, fitur, tech stack, cara run lokal, struktur folder, screenshot, link live, catatan AI.
- [ ] Deploy ke **Vercel** dan pastikan live URL aktif sampai pengumuman pemenang.
- [ ] Proposal **Bab 4** (Fitur Utama & Teknologi) dan **Bab 5** (Sitemap & Arsitektur + diagram).
- [ ] Video: menjelaskan teknologi + **editing video final**.
- [ ] Usulan: **ketua tim**, yang mendaftar sebelum 25 Des dan menandatangani Surat Orisinalitas bermeterai. Tim bebas memilih ketua lain.

### 2.2 Shilah: Konten, Bahasa & Cerita

**Kode**
- [ ] `data/opportunities.ts` (4 peluang fiktif berlabel "contoh") dan `data/tracks.ts` (**12 Action Track** sesuai dok. 06, semua teks `{ id, en }`, 3–4 langkah per track).
- [ ] `data/countries.ts` (biaya hidup, kurs contoh, posisi peta, min. 3 frasa per negara), `data/culture.ts` (min. 2 skenario per negara), `data/squads.ts` (5–6 squad), `data/checklist.ts`.
- [ ] `data/translations.ts`: kamus **seluruh** teks UI ID/EN.
- [ ] `components/culture/CultureCoach.tsx`: `ScenarioCard` (pilih jawaban → umpan balik + alasan budaya, bisa dengan keyboard) + `PhraseList`.
- [ ] **Beranda** `/`: hero, CTA ganda, Peta Peluang (komponen dari Malik), 3 kartu masalah → solusi, Frasa Hari Ini, alur 5 langkah.
- [ ] **Tentang YEN** `/about`: latar belakang YEN, 3 masalah, **tabel pemetaan fitur brief** (dok. 03 bagian 2), 3 sub-tema, privasi, kredit tim.
- [ ] `DESIGN.md` di root (arah desain untuk anti-slop), diturunkan dari dok. 07.

**Dokumen & submission**
- [ ] **Penanggung jawab Proposal PDF** (`IDNFEST_WEBDEV_FinalSubmission_NamaTim.pdf`, maks. 30 halaman, kerangka Lampiran B): menyatukan semua bab, merapikan layout, ekspor PDF.
- [ ] Menulis **Bab 1–3** (Cover, Latar Belakang, Tujuan & Manfaat), **Bab 6** (Tampilan Antarmuka + screenshot), **Bab 9–10** (Rencana Pengembangan, Penutup + daftar penggunaan AI).
- [ ] Riset singkat 3–5 pelajar target + 2 aplikasi sejenis untuk Bab 2 (langkah "Memahami" di brief).
- [ ] Video: **menulis naskah** pitching (maks. 5 menit) dan menjelaskan latar belakang & masalah.

### 2.3 Alghifary: State, Gamifikasi & Kualitas

**Kode**
- [ ] `types/index.ts` sesuai dok. 06. **Selesai hari pertama**, karena dipakai semua orang.
- [ ] `context/AppContext.tsx`: profil, bahasa, track selesai, langkah tercentang, bookmark, checklist dokumen, squad. Key `nomadscholar_state_v1`, dibaca dengan `try/catch` + validasi (dok. 08). Ganti bahasa me-render ulang tanpa reload.
- [ ] `utils/`: XP, rank, progres kategori, **Readiness Score** (rumus dok. 03), ranking squad, format Rupiah, kalkulasi biaya hidup + **unit test**.
- [ ] `components/track/CostCalculator.tsx`: input/slider, rincian per pos, total IDR, sisa/kurang dibanding tunjangan.
- [ ] `components/dossier/VisaStamp.tsx` + animasi klaim + toast "+XP" (hormati `prefers-reduced-motion`).
- [ ] **Scholar Dossier** `/dossier`: `DossierCard` (identitas + nomor dossier + rank), `ReadinessRing` per peluang yang di-bookmark, grid Visa Stamp (terkunci = siluet), progres per kategori, `GlobalChecklist`.
- [ ] **Study Squad** `/squads`: podium top 3, tabel peringkat, tombol Gabung/Keluar → badge *Squad Kamu*. XP pengguna masuk ke skor squad.

**Dokumen & submission**
- [ ] **Pengujian** sesuai dok. 09: Chrome, Edge, Firefox, layar 375px dan 1280px, data tetap ada setelah refresh, Console tanpa error. Catat setiap temuan.
- [ ] Proposal **Bab 7** (Pengujian & Deployment) dan **Bab 8** (Catatan Perbaikan: temuan → perbaikan → lokasi).
- [ ] Video: **demo live** alur lengkap di website yang sudah di-deploy.

### 2.4 Tugas bersama (semua anggota)
- [ ] Muncul di video dengan **kamera menyala** (perkenalan diri, nama tim, asal sekolah).
- [ ] Menandatangani Surat Orisinalitas.
- [ ] Hari 6: polishing **halaman milik sendiri** memakai `unslop` + `anti-slop`.
- [ ] Mencatat setiap pemakaian AI di `docs/AI_USAGE.md`. Isinya wajib dicantumkan di proposal.
- [ ] Hafal pemetaan fitur brief → NomadScholar (dok. 03 bagian 2) untuk sesi tanya jawab.

---

## 3. Kewajiban pemakaian 5 repo skill

| Repo | Dipakai untuk | Penanggung jawab utama | Kapan |
| :--- | :--- | :--- | :--- |
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Menurunkan design system dok. 07 jadi token Tailwind; konsultasi pola UX tiap halaman | **Malik** (token), semua (per halaman) | Hari 1–2, lalu sepanjang build |
| [sukirman1901/frontend-expert](https://github.com/sukirman1901/frontend-expert) | Shell/layout, responsif semua perangkat, form, motion | **Malik** (layout, peta), **Alghifary** (animasi stempel & readiness) | Hari 1–6 |
| [miqdadbadjuber/anti-slop](https://github.com/miqdadbadjuber/anti-slop) | Rulebook PASS/FAIL untuk UI, copy, dan komentar kode. Wajib ada `DESIGN.md` | **Shilah** (`DESIGN.md` + copywriting ID/EN), semua (cek sebelum PR) | Hari 2, tiap PR |
| [heydamir/unslop](https://github.com/heydamir/unslop) | Redline review akhir: membuang tampilan "kelihatan AI" | Semua, di halaman masing-masing | Hari 6 |
| [anthropics/skills](https://github.com/anthropics/skills) | `frontend-design`, `webapp-testing` (Playwright), `pdf`/`docx` (proposal), `pptx` (pitch deck final) | **Alghifary** (testing), **Shilah** (proposal), **Malik** (pptx jika lolos final) | Hari 1, 7, 8–9 |

Lampirkan laporan PASS/FAIL `anti-slop` di deskripsi PR, supaya Hammad bisa me-review berdasarkan bukti.

---

## 4. Timeline harian

| Tanggal | Malik | Shilah | Alghifary |
| :--- | :--- | :--- | :--- |
| **21 Des** | Setup Vite/React/TS/Tailwind, routing kosong 6 halaman | Kerangka `opportunities.ts` + `tracks.ts` (judul & kategori) | `types/index.ts`, kerangka AppContext + storage |
| **22 Des** | Token Tailwind (ui-ux-pro-max), komponen `ui/` | Isi lengkap 12 track ID/EN, `countries.ts`, `squads.ts`, `DESIGN.md` | AppContext lengkap + utils (XP, readiness) + unit test |
| **23 Des** | Navbar, MobileNav, Footer, toggle bahasa | `translations.ts`, `culture.ts` | CostCalculator |
| **24 Des** | OpportunityMap + Explore + filter | CultureCoach + Beranda | Study Squad (podium + join) |
| **25 Des** | Detail Action Track + ClaimPanel · **DAFTAR LOMBA** | Tentang YEN · riset pengguna | Scholar Dossier + VisaStamp + ReadinessRing |
| **26 Des** | Polishing (unslop + anti-slop) Explore & Detail | Polishing Beranda/Tentang/Culture Coach, cek copy | Polishing Dossier/Squad |
| **27 Des** | Deploy Vercel, perbaiki bug yang dilaporkan | Ambil screenshot semua halaman | **Uji lintas browser & device**, laporan bug |
| **28 Des** | README + Bab 4–5 | Bab 1–3, 6 | Bab 7–8 + verifikasi perbaikan |
| **29 Des** | Edit video | Bab 9–10, gabung & layout proposal | Rekam demo layar |
| **30 Des** | Final check live URL | Ekspor PDF final | Final check checklist dok. 09 |

**Semua bersama 29 Des:** rekam video (kamera menyala), tanda tangan Surat Orisinalitas.
**Submit 30 Des sebelum 21.00 WIB**, beri jeda 3 jam dari deadline 23.59.

---

## 5. Aturan kerja (diawasi Hammad)

1. **Branch per fitur** (`feat/explore-page`, `feat/app-context`, dll.). Dilarang push langsung ke `main`.
2. Setiap PR wajib berisi: screenshot mobile + desktop, laporan anti-slop, dan konfirmasi Console tanpa error.
3. Hammad me-review dan merge maksimal 12 jam setelah PR dibuka.
4. **Kontrak antarbagian:** `types/index.ts` (Alghifary) dan `translations.ts` (Shilah) adalah file bersama. Perubahan harus disetujui pemiliknya di PR.
5. **Stand-up 10 menit tiap malam** (20.00 WIB): kemarin apa, besok apa, ada blocker apa.
6. Kalau ada yang tertinggal lebih dari 1 hari, Hammad memindahkan tugas, bukan menulis kodenya sendiri.

---

## 6. Cek keadilan beban (estimasi jam)

| Komponen | Malik | Shilah | Alghifary |
| :--- | :---: | :---: | :---: |
| Setup, infrastruktur, state | 7 | 0 | 8 |
| Data & konten dua bahasa | 0 | 11 | 0 |
| Halaman & komponen | 19 | 11 | 18 |
| Polishing UI | 3 | 3 | 3 |
| Testing & deploy | 2 | 1 | 6 |
| README / Proposal | 5 | 12 | 4 |
| Video | 5 | 3 | 2 |
| **Total** | **41** | **41** | **41** |

---

## 7. Peta ketergantungan antar tugas

Panah berarti "harus selesai dulu". Jalur paling kritis: **types → AppContext → Detail Track → Dossier → testing → deploy**.

```mermaid
flowchart LR
    subgraph H1["21–22 Des"]
        A1["types/index.ts<br/>(Alghifary)"]
        M1["Setup + tokens<br/>(Malik)"]
        S1["Data dummy<br/>(Shilah)"]
    end
    subgraph H3["23–25 Des"]
        A2["AppContext + utils<br/>(Alghifary)"]
        S2["translations.ts<br/>(Shilah)"]
        M2["Layout + Navbar<br/>(Malik)"]
        M3["Peta, Explore,<br/>Detail Track (Malik)"]
        A3["Dossier & Squad<br/>(Alghifary)"]
        S3["Beranda, Tentang,<br/>Culture Coach (Shilah)"]
    end
    subgraph H6["26–27 Des"]
        P["Polishing<br/>(semua)"]
        T["Testing<br/>(Alghifary)"]
        D["Deploy<br/>(Malik)"]
    end
    subgraph H8["28–30 Des"]
        PR["Proposal PDF<br/>(Shilah PJ)"]
        V["Video<br/>(semua)"]
        SUB(["SUBMIT"])
    end

    A1 --> A2
    A1 --> S1
    M1 --> M2 --> M3
    S1 --> M3
    A2 --> M3
    A2 --> A3
    S2 --> M2
    S2 --> S3
    M3 --> S3
    M3 & A3 & S3 --> P --> T --> D
    D --> PR
    D --> V
    PR & V --> SUB
```

## 8. Matriks RACI

R = mengerjakan · A = penanggung jawab akhir · C = dimintai masukan · I = diberi tahu

| Deliverable | Malik | Shilah | Alghifary | Hammad |
| :--- | :-: | :-: | :-: | :-: |
| Setup repo & design tokens | R/A | C | C | I |
| Data dummy & terjemahan | C | R/A | C | I |
| AppContext, localStorage, Readiness | C | I | R/A | C |
| Peta Peluang, Explore, Detail Track | R/A | C | C | I |
| Beranda, Tentang YEN, Culture Coach | C | R/A | I | I |
| Scholar Dossier & Study Squad | I | C | R/A | I |
| Testing lintas browser | C | C | R/A | I |
| Deploy Vercel & README | R/A | C | C | C |
| Proposal PDF | R (Bab 4–5) | R/A | R (Bab 7–8) | C |
| Video pitching | R (edit) | R (naskah) | R (demo) | C |
| Review & merge PR | I | I | I | R/A |
