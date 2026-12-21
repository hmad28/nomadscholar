# NomadScholar — Pembagian Tugas Tim, Kepemilikan File & Alur Kerja Anti-Slop

Dokumen ini menjelaskan **aturan main tim beranggotakan 3 orang + 1 pengawas**, batas kepemilikan file, dan standar anti-slop.
Untuk melihat **tugas mana yang sedang aktif hari ini dan status ACC Hammad**, buka **[docs/TASK_BOARD.md](TASK_BOARD.md)**.

---

## 1. Struktur Tim & Peran

| Anggota | Peran | Tanggung Jawab Inti | Daftar Tugas |
|---|---|---|---|
| **Hammad** | **Tech Lead & Pengawas** *(bukan anggota tim lomba)* | Menjaga dokumen & papan tugas, **review & ACC setiap tugas sebelum lanjut**, merge ke `main`, memastikan pendaftaran (25 Des) dan submission (30 Des) tepat waktu. **Tidak menulis kode aplikasi**, sama seperti aturan guru pendamping di guidebook, supaya karya 100% hasil tim. | `H0`–`H6` |
| **Malik Ibrahim** | **Engineer Fondasi & Explore** | Setup Vite/React/TS/Tailwind, design tokens, komponen UI dasar, layout (Navbar, MobileNav, Footer), **Peta Peluang**, halaman **Explore** & **Detail Action Track**, deploy Vercel, README, proposal Bab 4–5, editing video. | `M1`–`M6` |
| **Shilah** | **Engineer Konten, Bahasa & Cerita** | Seluruh data dummy dua bahasa, kamus `translations.ts`, `DESIGN.md`, **Culture Coach**, onboarding profil, halaman **Beranda** & **Tentang YEN**, penanggung jawab **Proposal PDF**, naskah video. | `S1`–`S6` |
| **Alghifary** | **Engineer State, Gamifikasi & Kualitas** | Kontrak `types`, `AppContext` + `localStorage`, utils (XP, rank, **Readiness Score**, ranking squad, biaya hidup) + unit test, **Kalkulator Biaya Hidup**, **Visa Stamp**, halaman **Scholar Dossier** & **Study Squad**, pengujian lintas browser, proposal Bab 7–8, demo video. | `A1`–`A6` |

---

## 2. Alur Kerja Bertahap dengan Gerbang ACC Hammad

Malik, Shilah, dan Alghifary **tidak mengerjakan semuanya sekaligus**. Tim berjalan per tahap. Tugas tahap berikutnya **terkunci** sampai tugas tahap sebelumnya dicek dan di-ACC Hammad.

```mermaid
flowchart LR
  H0["Hammad: H0<br/>Dokumen & papan tugas"] --> Open1["Buka kunci M1, S1, A1"]
  Open1 --> M1["Malik: M1"]
  Open1 --> S1["Shilah: S1"]
  Open1 --> A1["Alghifary: A1"]
  M1 --> Check{"Cek & ACC Hammad"}
  S1 --> Check
  A1 --> Check
  Check -->|Revisi| Fix["Perbaiki tugas yang sama"]
  Fix --> Check
  Check -->|ACC & merge| Next["Buka tahap berikutnya<br/>(M2, S2, A2 → dst.)"]
```

Karena deadline hanya 9 hari, **1 tahap = 1 hari kerja** (Tahap 5 dan 6 dua hari). Kalau satu orang sudah ACC duluan, dia **boleh** mulai tugas tahap berikutnya miliknya sendiri, selama prasyarat lintas orang yang tercantum di TASK_BOARD sudah ACC. Hammad wajib me-review paling lambat **12 jam** setelah laporan setor masuk.

```mermaid
gantt
  title Tahapan & gerbang ACC
  dateFormat YYYY-MM-DD
  axisFormat %d %b
  section Tahap
  T1 Fondasi & data            :t1, 2026-12-21, 2d
  T2 Layout, state, i18n       :t2, 2026-12-23, 1d
  T3 Explore, Home, Squad      :t3, 2026-12-24, 1d
  T4 Detail, About, Dossier    :t4, 2026-12-25, 1d
  T5 Polishing, uji, deploy    :t5, 2026-12-26, 2d
  T6 Proposal, video, submit   :t6, 2026-12-28, 3d
  section Gerbang
  ACC T1                       :milestone, 2026-12-22, 0d
  ACC T2                       :milestone, 2026-12-23, 0d
  ACC T3                       :milestone, 2026-12-24, 0d
  ACC T4 + daftar lomba        :milestone, 2026-12-25, 0d
  ACC T5 (live URL)            :milestone, 2026-12-27, 0d
  SUBMIT                       :milestone, 2026-12-30, 0d
```

Rincian langkah setiap tugas (`H0`–`H6`, `M1`–`M6`, `S1`–`S6`, `A1`–`A6`), checklist ACC, dan template laporan setor ada di **[docs/TASK_BOARD.md](TASK_BOARD.md)**.

---

## 3. Matriks Kepemilikan File & Folder Ketat

Setiap anggota tim (dan setiap AI agent yang dipakai) **wajib** mematuhi batas hak tulis berikut.

| Area / Path | Pemilik (Hak Tulis) | Anggota Lain | Aturan Lintas Batas |
|---|---|---|---|
| `AGENTS.md`, `CLAUDE.md`, `docs/**` (kecuali dua baris di bawah), `prototype/**` | **Hammad** | Hanya baca | Laporkan progres lewat PR. Hanya Hammad yang mengubah status ACC di `docs/TASK_BOARD.md`. |
| `package.json`, `package-lock.json`, `vite.config.ts`, `tsconfig*.json`, `tailwind.config.js`, `postcss.config.js`, `eslint.config.js`, `index.html`, `vercel.json`, `public/**` | **Malik** | Hanya baca | Butuh dependensi baru? Ajukan **Permintaan Serah Terima** ke Malik. |
| `src/main.tsx`, `src/App.tsx`, `src/index.css` | **Malik** | Hanya baca | Rute baru diajukan ke Malik. |
| `src/components/ui/**`, `src/components/layout/**`, `src/components/explore/**` | **Malik** | Pakai (import) | Komponen dasar dipakai semua orang; minta varian baru lewat Malik. |
| `src/components/track/StepChecklist.tsx`, `src/components/track/ClaimPanel.tsx` | **Malik** | Hanya baca | — |
| `src/pages/ExplorePage.tsx`, `src/pages/TrackDetailPage.tsx`, `src/pages/NotFoundPage.tsx` | **Malik** | Hanya baca | — |
| `README.md` | **Malik** (isi aplikasi) · Hammad (bagian tim & docs) | Ajukan lewat PR | — |
| `src/data/**` | **Shilah** | Hanya baca | Bentuk data **wajib** sesuai `src/types/` milik Alghifary. |
| `DESIGN.md` | **Shilah** | Hanya baca | Diturunkan dari `docs/07`. Dipakai `anti-slop` oleh semua. |
| `src/components/culture/**`, `src/components/profile/**` | **Shilah** | Pakai (import) | — |
| `src/pages/HomePage.tsx`, `src/pages/AboutPage.tsx` | **Shilah** | Hanya baca | — |
| `docs/proposal/**` | **Shilah** | Kirim bab lewat PR | Malik (Bab 4–5) dan Alghifary (Bab 7–8) menulis di file bab masing-masing, Shilah yang menggabungkan. |
| `src/types/**` | **Alghifary** (kontrak bersama) | Ajukan lewat PR | Kontrak disepakati bertiga sebelum dipakai. Perubahan wajib disetujui Alghifary + Hammad. |
| `src/context/**`, `src/hooks/**`, `src/utils/**` (+ `*.test.ts`) | **Alghifary** | Pakai lewat `useApp()` | Dilarang membaca/menulis `localStorage` langsung di luar folder ini. |
| `src/components/track/CostCalculator.tsx`, `src/components/dossier/**`, `src/components/squad/**` | **Alghifary** | Pakai (import) | — |
| `src/pages/DossierPage.tsx`, `src/pages/SquadsPage.tsx` | **Alghifary** | Hanya baca | — |
| `docs/TEST_REPORT.md` | **Alghifary** | Hanya baca | Sumber Bab 7–8 proposal. |

### Aturan Jika Butuh Perubahan di File Milik Rekan Tim
1. **DILARANG mengedit file milik rekan tim secara langsung.**
2. Tulis **Permintaan Serah Terima (*Interface Handoff Request*)** di grup/PR dengan format:
   ```text
   Untuk: <pemilik file>
   File: <path persis>
   Butuh: <field / props / fungsi / teks persis>
   Alasan: <1 kalimat>
   ```
3. Pemilik file yang mengubahnya di branch miliknya. Hammad hanya menengahi kalau ada konflik.

### Kontrak Antar Bagian (Siapa Memakai Apa)

```mermaid
flowchart LR
  subgraph Alghifary
    T["src/types"]
    C["AppContext · useApp()"]
    U["utils: XP, readiness, squad, biaya"]
  end
  subgraph Shilah
    D["src/data/*"]
    TR["translations.ts"]
    CC["CultureCoach"]
  end
  subgraph Malik
    UI["components/ui + layout"]
    MAP["OpportunityMap"]
    EX["Explore + TrackDetail"]
  end
  T --> D
  T --> C
  TR --> C
  C --> EX
  D --> EX
  U --> C
  UI --> CC
  UI --> Alghifary
  MAP --> HOME["HomePage (Shilah)"]
  CC --> EX
  CALC["CostCalculator (Alghifary)"] --> EX
```

---

## 4. Daftar Skill Wajib & Anti-Slop

Setiap anggota tim dan setiap AI agent **wajib** mengikuti standar dari 5 repositori ini:

| Repositori | Pengguna Utama | Yang Ditegakkan |
|---|---|---|
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | **Malik** (token), semua (per halaman) | Hierarki visual, tipografi terukur, palet & komponen dari `docs/07`, interaksi mikro, UX aksesibel. |
| [sukirman1901/frontend-expert](https://github.com/sukirman1901/frontend-expert) | **Malik**, **Alghifary** | Arsitektur React bersih, shell/layout, responsif 360–1440px, form, motion. |
| [miqdadbadjuber/anti-slop](https://github.com/miqdadbadjuber/anti-slop) | **Semua** (gerbang PR), **Shilah** (`DESIGN.md` + copy) | Rulebook PASS/FAIL UI, copy, dan komentar kode. `DESIGN.md` wajib ada sebagai arah desain. |
| [heydamir/unslop](https://github.com/heydamir/unslop) | **Semua** (Tahap 5) | Redline review akhir: membuang tampilan "kelihatan AI" di halaman masing-masing. |
| [anthropics/skills](https://github.com/anthropics/skills) | **Alghifary** (`webapp-testing`), **Shilah** (`pdf`/`docx`), **Malik** (`frontend-design`, `pptx` jika lolos final) | Alur kerja terstruktur, uji otomatis, kualitas dokumen. |

Cara pasang tiap skill ada di README repositori masing-masing. Untuk Claude Code, umumnya `/plugin marketplace add <repo>` lalu `/plugin install`.

---

## 5. Standar Kualitas Anti-Slop (Tidak Bisa Ditawar)

### 5.1 UI & Copy (semua, direview Hammad)
- **Nol kontrol mati:** setiap tombol, filter, tab, tautan, dan modal berfungsi nyata atau dihapus.
- **Nol data rekayasa & buzzword:** dilarang angka palsu ("10K+ pelajar"), testimoni fiktif, kata "Revolusioner / Seamless / Next-Gen / AI-Powered". Data peluang, biaya hidup, dan statistik pengurus **wajib berlabel "contoh"**.
- **Culture Coach tidak boleh dilabeli "AI".** Isinya data terkurasi.
- **Identitas original:** dilarang gradasi ungu-pink generik, glow, glassmorphism berlebihan, emoji sebagai label/ikon (pakai `lucide-react`), dan bento-grid SaaS generik.
- **Semua state UI ada:** setiap daftar punya state **kosong** (mis. filter tanpa hasil + tombol reset). Halaman detail punya state **tidak ditemukan**.
- **Aksesibilitas sejak awal:** kontras WCAG AA (4.5:1), target sentuh ≥44px, fokus keyboard jelas, `aria-pressed` pada toggle filter, `aria-live` untuk toast & hasil kalkulator, hormati `prefers-reduced-motion`, nol scroll horizontal di 360–1440px.
- **Alasan desain 1 baris:** di laporan setor, tulis 1 baris alasan untuk pilihan warna, layout, dan animasi utama.

### 5.2 Kode (semua, direview Hammad)
- **TypeScript ketat:** `strict: true`, nol `any`, nol `as` untuk memaksa bentuk data `localStorage`.
- **Validasi batas data:** data dari `localStorage` divalidasi bentuknya. Data rusak → state default, bukan crash.
- **Nol XSS:** dilarang `dangerouslySetInnerHTML`. Input nama/sekolah dibatasi `maxLength` (40/60).
- **Derived state, bukan state ganda:** XP, rank, Readiness, dan skor squad **dihitung** di `utils/`, tidak disimpan.
- **Kode bersih:** tanpa komentar narasi AI generik, tanpa kode mati, tanpa duplikasi logika. Setiap fungsi di `utils/` punya unit test.
- **Bukti, bukan klaim:** lapor selesai hanya setelah `typecheck`, `lint`, `test`, dan `build` benar-benar dijalankan dan lulus.

---

## 6. Protokol Branching & Pull Request Git

```mermaid
flowchart TD
  M["main (dilindungi, selalu lolos build)"] --> BM["feat/malik-m1-setup"]
  M --> BS["feat/shilah-s1-data"]
  M --> BA["feat/alghifary-a1-types-utils"]
  BM --> Check["Cek wajib: typecheck + lint + test + build"]
  BS --> Check
  BA --> Check
  Check --> PR["Buka PR + Laporan Setor<br/>status: MENUNGGU CEK HAMMAD"]
  PR --> Review{"Review Hammad"}
  Review -->|Revisi| BM
  Review -->|ACC| Merge["Merge ke main<br/>+ buka kunci tugas berikutnya"]
```

### Penamaan Branch
Pakai kode tugas dari `docs/TASK_BOARD.md`:
- Malik: `feat/malik-m1-<topik>`, `feat/malik-m2-<topik>`, ...
- Shilah: `feat/shilah-s1-<topik>`, ...
- Alghifary: `feat/alghifary-a1-<topik>`, ...

### Konvensi Commit ([Conventional Commits](https://www.conventionalcommits.org/))
- `feat(explore): tambah filter kategori dan country pills (M3)`
- `feat(data): isi 12 action track dua bahasa (S1)`
- `feat(state): app context dengan validasi localStorage (A2)`
- `fix(dossier): readiness tidak update setelah checklist (A4)`
- `docs(proposal): bab 7 pengujian (A6)`

### Sebelum Membuka PR (wajib)
```bash
git pull origin main          # sinkron dulu
npm run typecheck             # tsc --noEmit
npm run lint
npm test
npm run build
```
Lalu isi **Template Laporan Setor** dari `docs/TASK_BOARD.md` di deskripsi PR.

---

## 7. Ritme Harian

| Jam (WIB) | Kegiatan |
|---|---|
| Pagi | Cek `docs/TASK_BOARD.md`, kerjakan **1 tugas** yang `🟡 SIAP DIKERJAKAN` / `🔴 REVISI` |
| Sore | Buka PR + laporan setor → status `🟠 MENUNGGU CEK HAMMAD` |
| **20.00** | **Stand-up 10 menit:** kemarin apa, besok apa, ada blocker apa |
| Malam | Hammad review → `✅ DISETUJUI HAMMAD` + merge + buka kunci, atau `🔴 REVISI` + catatan |

Kalau ada yang tertinggal lebih dari 1 hari, Hammad **memindahkan tugas** ke anggota lain, bukan menulis kodenya sendiri.
