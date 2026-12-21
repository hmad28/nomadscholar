# 10. PEMBAGIAN TUGAS TIM NOMADSCHOLAR

**Tim (3 orang):** Malik Ibrahim · Shilah · Alghifary
**Tech Lead / Pengawas (bukan anggota tim):** Hammad. Tugasnya me-review PR, merge ke `main`, dan menjaga timeline. Hammad **tidak ikut menulis kode**, sama seperti aturan guru pendamping di guidebook, supaya karya tetap 100% hasil tim.

**Deadline:** Pendaftaran **25 Des 2026** · Final Submission **30 Des 2026, 23.59 WIB**
**Acuan wajib:** dokumen 01–09 di folder ini. Kalau ada yang bertentangan, dokumen 01–09 yang menang.

---

## 1. Prinsip pembagian

Setiap orang memegang **satu bagian dari depan sampai belakang**: data atau logika, halaman, polishing, bab proposal, dan bagiannya di video. Jadi tidak ada yang hanya "bikin dokumen" atau hanya "ngoding". Beban masing-masing sekitar **38–40 jam** (lihat tabel di bagian 6).

| Orang | Peran | Inti tanggung jawab |
| :--- | :--- | :--- |
| **Malik Ibrahim** | **Fondasi & Alur Misi** | Setup repo, design system Tailwind, layout global, halaman Daftar Misi & Detail Misi, README, deploy |
| **Shilah** | **Konten, Bahasa & Cerita** | Semua data dummy dua bahasa, kamus i18n, Kartu Ungkapan (flip card), Beranda & Tentang YEN, penanggung jawab Proposal PDF |
| **Alghifary** | **State, Gamifikasi & Kualitas** | Types, AppContext + localStorage, Kalkulator Biaya Hidup, animasi stempel, Paspor Saya & Papan Tim, pengujian lintas browser |

---

## 2. Rincian tugas per orang

### 2.1 Malik Ibrahim: Fondasi & Alur Misi

**Kode**
- [ ] Buat repo GitHub publik `nomadscholar`, setup **Vite + React + TypeScript + Tailwind + react-router-dom + lucide-react** (dok. 05).
- [ ] `tailwind.config.js`: token warna, font, radius, dan shadow sesuai dok. 07 (Navy `#0F2942`, Blue `#2563EB`, Amber `#D97706`, Teal `#0D9488`, Plus Jakarta Sans / Inter / JetBrains Mono).
- [ ] Komponen `components/ui/`: Button, Badge, Card, ProgressBar, Modal.
- [ ] Komponen `components/layout/`: Navbar (toggle `ID | EN` + poin XP mini), Footer, MobileNav (bottom nav).
- [ ] `App.tsx`: routing 6 halaman + halaman 404.
- [ ] **Daftar Misi** `/missions`: Country Pills ala boarding pass (ID, JP, GB, SG), search bar, filter kategori, filter kesulitan, grid 1/2/3 kolom (`MissionCard`, `FilterBar`).
- [ ] **Detail Misi** `/missions/:id`: layout 2 kolom, checklist langkah interaktif, sticky card reward. Tombol "Claim Stamp" memanggil fungsi dari AppContext milik Alghifary, lalu menampilkan widget kalkulator dan animasi stempel buatan Alghifary.

**Dokumen & submission**
- [ ] `README.md` lengkap: deskripsi, fitur, tech stack, cara run lokal, struktur folder, screenshot, link live, catatan penggunaan AI.
- [ ] Deploy ke **Vercel**, pastikan live URL aktif sampai pengumuman pemenang.
- [ ] Proposal: **Bab 4** (Fitur Utama & Teknologi) dan **Bab 5** (Sitemap & Arsitektur Sistem + diagram).
- [ ] Video: menjelaskan teknologi + **editing video final**.
- [ ] Usulan: **ketua tim**, yang mendaftar sebelum 25 Des dan menandatangani Surat Orisinalitas bermeterai. Tim bebas memilih ketua lain.

### 2.2 Shilah: Konten, Bahasa & Cerita

**Kode**
- [ ] `data/missions.ts`: **12 misi** persis sesuai dok. 06 (4 per kategori), semua teks `{ id, en }`, 3–4 langkah per misi.
- [ ] `data/countries.ts`: 4 negara (ID, JP, GB, SG), biaya hidup bulanan, kurs ke IDR, kartu ungkapan + tips etika. Data biaya diberi label "estimasi contoh".
- [ ] `data/teams.ts`: 5–6 tim lintas sekolah/negara.
- [ ] `data/translations.ts`: kamus **seluruh** teks UI ID/EN (navigasi, tombol, judul, pesan kosong, toast).
- [ ] `components/language/PhraseFlipCard.tsx`: kartu bisa di-flip, bisa juga lewat keyboard (Enter/Space), mobile dan desktop.
- [ ] **Beranda** `/`: hero, CTA ganda, 3 kartu masalah YEN, pratinjau Kartu Ungkapan Harian.
- [ ] **Tentang YEN** `/about`: latar belakang YEN, 3 masalah, 3 sub-tema, kredit tim.

**Dokumen & submission**
- [ ] **Penanggung jawab Proposal PDF** (`IDNFEST_WEBDEV_FinalSubmission_NamaTim.pdf`, maks. 30 halaman, kerangka Lampiran B): menyatukan semua bab, merapikan layout, ekspor PDF.
- [ ] Menulis **Bab 1–3** (Cover & Ringkasan, Latar Belakang, Tujuan & Manfaat), **Bab 6** (Tampilan Antarmuka + screenshot), dan **Bab 9–10** (Rencana Pengembangan, Penutup + **daftar penggunaan AI**).
- [ ] Riset singkat 3–5 pelajar target + 2 aplikasi sejenis untuk Bab 2 (langkah "Memahami" di brief).
- [ ] Video: **menulis naskah** pitching (maks. 5 menit) dan menjelaskan latar belakang & masalah.

### 2.3 Alghifary: State, Gamifikasi & Kualitas

**Kode**
- [ ] `types/index.ts` sesuai dok. 06. **Selesai hari pertama**, karena dipakai semua orang.
- [ ] `context/AppContext.tsx`: state user, bahasa, misi selesai, langkah tercentang, checklist, tim. Disimpan di key `nomadscholar_state_v1`, dibaca dengan `try/catch` + validasi struktur (dok. 08). Mengganti bahasa langsung me-render ulang tanpa reload.
- [ ] `utils/`: hitung poin (derived state), progres kategori, rank/level, format Rupiah, helper storage.
- [ ] `components/missions/CostCalculator.tsx`: input/slider biaya hidup, hasil dalam mata uang lokal + IDR.
- [ ] Animasi **stempel muncul** (framer-motion/CSS) + toast "Stamp Unlocked! +XP". Hormati `prefers-reduced-motion`.
- [ ] **Paspor Saya** `/passport`: buku paspor terbuka (`PassportBook`, `StampBadge` miring ±6°, stempel terkunci tampil sebagai siluet), progress bar per kategori, `GlobalChecklist`.
- [ ] **Papan Tim** `/teams`: podium top 3, tabel peringkat, tombol Gabung Tim lalu badge "Tim Kamu"; poin user masuk ke skor tim.
- [ ] Unit test kecil untuk `utils` (hitung poin, ranking tim, kalkulator).

**Dokumen & submission**
- [ ] **Pengujian** sesuai checklist dok. 09: Chrome, Edge, Firefox, 375px dan 1280px, refresh tetap tersimpan, nol error di Console. Catat setiap temuan.
- [ ] Proposal: **Bab 7** (Pengujian & Deployment) dan **Bab 8** (Catatan Perbaikan, berupa tabel temuan → perbaikan → lokasi).
- [ ] Video: **demo live** alur lengkap di website yang sudah di-deploy.

### 2.4 Tugas bersama (semua anggota)
- [ ] Muncul di video dengan **kamera menyala** (perkenalan diri, nama tim, asal sekolah).
- [ ] Menandatangani Surat Orisinalitas.
- [ ] Hari 6: polishing **halaman milik sendiri** memakai `unslop` + `anti-slop`.
- [ ] Mencatat setiap pemakaian AI (untuk apa, di file mana) di `docs/AI_USAGE.md`. Ini wajib dicantumkan di proposal.

---

## 3. Kewajiban pemakaian 5 repo skill

| Repo | Dipakai untuk | Penanggung jawab utama | Kapan |
| :--- | :--- | :--- | :--- |
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Menurunkan design system (palet, tipografi, komponen) dari dok. 07 menjadi token Tailwind; konsultasi pola UX tiap halaman | **Malik** (token), semua (per halaman) | Hari 1–2, lalu sepanjang build |
| [sukirman1901/frontend-expert](https://github.com/sukirman1901/frontend-expert) | Shell/layout, responsif semua perangkat, form, motion | **Malik** (layout, responsif), **Alghifary** (motion stempel) | Hari 1–6 |
| [miqdadbadjuber/anti-slop](https://github.com/miqdadbadjuber/anti-slop) | Rulebook PASS/FAIL untuk UI, teks/copy, dan komentar kode. Wajib ada `DESIGN.md` di root repo sebagai arah desain | **Shilah** (`DESIGN.md` + copywriting ID/EN), semua (cek UI sebelum PR) | Hari 2 (`DESIGN.md`), tiap PR |
| [heydamir/unslop](https://github.com/heydamir/unslop) | Redline review terakhir: membuang tampilan "kelihatan AI" (gradien ungu, glow, emoji label, spasi tidak rata) | Semua, pada halaman masing-masing | Hari 6 |
| [anthropics/skills](https://github.com/anthropics/skills) | `frontend-design` (arah visual), `webapp-testing` (uji otomatis Playwright), `pdf`/`docx` (proposal), `pptx` (pitch deck final) | **Alghifary** (webapp-testing), **Shilah** (pdf/docx), **Malik** (pptx kalau lolos final) | Hari 1, 7, 8–9 |

Lampirkan hasil `anti-slop` (laporan PASS/FAIL) di deskripsi PR, supaya Hammad bisa me-review berdasarkan bukti.

---

## 4. Timeline harian

| Tanggal | Malik | Shilah | Alghifary |
| :--- | :--- | :--- | :--- |
| **21 Des** | Repo, Vite/React/TS/Tailwind, routing kosong 6 halaman | Kerangka `missions.ts` (12 judul + kategori), mulai `countries.ts` | `types/index.ts`, kerangka AppContext + storage |
| **22 Des** | Token Tailwind (ui-ux-pro-max), komponen `ui/` | Isi lengkap 12 misi ID/EN, `teams.ts`, `DESIGN.md` | AppContext lengkap + utils + unit test |
| **23 Des** | Navbar, MobileNav, Footer, toggle bahasa | `translations.ts` semua teks UI | CostCalculator |
| **24 Des** | Daftar Misi + filter + Country Pills | PhraseFlipCard + Beranda | Papan Tim (podium + join) |
| **25 Des** | Detail Misi + checklist + sambungan Claim Stamp · **DAFTAR LOMBA** | Tentang YEN · riset pengguna | Paspor Saya + animasi stempel |
| **26 Des** | Polishing (unslop + anti-slop) halaman misi | Polishing Beranda/Tentang, cek copy | Polishing Paspor/Tim |
| **27 Des** | Deploy Vercel, perbaiki bug yang dilaporkan | Ambil screenshot semua halaman | **Uji lintas browser & device**, laporan bug |
| **28 Des** | README + Bab 4–5 | Bab 1–3, 6 | Bab 7–8 + verifikasi perbaikan |
| **29 Des** | Edit video | Bab 9–10, gabung & layout proposal | Rekam demo layar |
| **30 Des** | Final check live URL | Ekspor PDF final | Final check checklist dok. 09 |

**Semua bersama 29 Des:** rekam video (kamera menyala), tanda tangan Surat Orisinalitas.
**Submit 30 Des sebelum 21.00 WIB**, beri jeda 3 jam dari deadline 23.59.

---

## 5. Aturan kerja (diawasi Hammad)

1. **Branch per fitur** (`feat/missions-page`, `feat/app-context`, dll.). Dilarang push langsung ke `main`.
2. Setiap PR wajib berisi: screenshot mobile + desktop, laporan anti-slop, dan centang "nol error di Console".
3. Hammad me-review dan merge maksimal 12 jam setelah PR dibuka.
4. **Kontrak antarbagian:** `types/index.ts` (Alghifary) dan `translations.ts` (Shilah) adalah file bersama. Kalau mau mengubahnya, minta persetujuan pemiliknya di PR.
5. **Stand-up 10 menit tiap malam** (20.00 WIB): kemarin apa, besok apa, ada blocker apa.
6. Kalau ada yang tertinggal lebih dari 1 hari, Hammad memindahkan tugas, bukan menulis kodenya sendiri.

---

## 6. Cek keadilan beban (estimasi jam)

| Komponen | Malik | Shilah | Alghifary |
| :--- | :---: | :---: | :---: |
| Setup, infrastruktur, state | 7 | 0 | 8 |
| Data & konten dua bahasa | 0 | 10 | 0 |
| Halaman & komponen | 16 | 10 | 16 |
| Polishing UI | 3 | 3 | 3 |
| Testing & deploy | 2 | 1 | 6 |
| README / Proposal | 5 | 12 | 4 |
| Video | 5 | 3 | 2 |
| **Total** | **38** | **39** | **39** |

---

## 7. Peta ketergantungan antar tugas

Panah berarti "harus selesai dulu". Jalur paling kritis: **types → AppContext → Detail Misi → Paspor → testing → deploy**.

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
        M3["Daftar & Detail Misi<br/>(Malik)"]
        A3["Paspor & Tim<br/>(Alghifary)"]
        S3["Beranda, Tentang,<br/>FlipCard (Shilah)"]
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
| AppContext & localStorage | C | I | R/A | C |
| Halaman Misi (list + detail) | R/A | C | C | I |
| Halaman Beranda & Tentang | I | R/A | I | I |
| Halaman Paspor & Tim | I | C | R/A | I |
| Testing lintas browser | C | C | R/A | I |
| Deploy Vercel & README | R/A | C | C | C |
| Proposal PDF | R (Bab 4–5) | R/A | R (Bab 7–8) | C |
| Video pitching | R (edit) | R (naskah) | R (demo) | C |
| Review & merge PR | I | I | I | R/A |
