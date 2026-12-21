# 05. TECH STACK & ARSITEKTUR KODE

## 1. Pilihan Tech Stack (Cepat, Modern, Ringan)
- **Framework:** **React 18+ dengan Vite** (atau Next.js App Router). *Rekomendasi:* **Vite + React + TypeScript** karena build super cepat, static export tanpa konfigurasi ribet, dan cocok untuk deploy gratis di Vercel/Netlify/GitHub Pages.
- **Styling:** **Tailwind CSS** (wajib konfigurasi token warna & font di `tailwind.config.js`).
- **Routing:** `react-router-dom` (v6+).
- **Ikon:** `lucide-react` (ringan, konsisten, bersih).
- **Animasi Ringan:** CSS transitions / `framer-motion` (khusus untuk animasi Visa Stamp, Readiness Ring, dan kartu Culture Coach).
- **Penyimpanan Data:** Static JSON/TypeScript modules + Browser `localStorage`.
- **Hosting:** **Vercel** atau **Netlify** (wajib aktif dan publik).

## 2. Struktur Folder (Clean Code - Bobot 10%)
Pastikan struktur folder rapi dan mudah dibaca juri saat membuka repository GitHub:

```text
nomadscholar/
├── public/                 # Aset gambar statis terkompresi (WebP/SVG)
├── src/
│   ├── components/         # Komponen UI reusable
│   │   ├── ui/             # Button, Badge, Card, ProgressBar, Modal
│   │   ├── layout/         # Navbar, Footer, MobileNav
│   │   ├── explore/        # OpportunityMap, OpportunityCard, TrackCard, FilterBar
│   │   ├── track/          # CostCalculator, StepChecklist, ClaimPanel
│   │   ├── dossier/        # DossierCard, VisaStamp, ReadinessRing, GlobalChecklist
│   │   ├── squad/          # SquadPodium, SquadRow
│   │   └── culture/        # CultureCoach, ScenarioCard, PhraseList
│   ├── context/            # AppContext.tsx (state user, bahasa, progres, localStorage)
│   ├── data/               # Data dummy terstruktur
│   │   ├── opportunities.ts # 4 peluang contoh (1 per negara)
│   │   ├── tracks.ts        # 12 Action Track (ID & EN)
│   │   ├── countries.ts     # 4 negara, biaya hidup, frasa, posisi peta
│   │   ├── culture.ts       # Skenario Culture Coach
│   │   ├── squads.ts        # Study Squad lintas sekolah
│   │   ├── checklist.ts     # Dokumen persiapan global
│   │   └── translations.ts  # Kamus UI statis ID & EN
│   ├── pages/              # 6 Halaman utama
│   │   ├── HomePage.tsx
│   │   ├── ExplorePage.tsx
│   │   ├── TrackDetailPage.tsx
│   │   ├── DossierPage.tsx
│   │   ├── SquadsPage.tsx
│   │   └── AboutPage.tsx
│   ├── types/              # Interface TypeScript (index.ts)
│   ├── utils/              # XP, rank, readiness, ranking squad, kurs, storage (+ test)
│   ├── App.tsx             # Konfigurasi routing
│   └── main.tsx
├── README.md               # Dokumentasi lengkap proyek, cara run, & link live
├── package.json
└── tailwind.config.js
```

## 3. Strategi Optimasi Sinyal Lemah (Ramah Pengguna 15-18 Tahun)
- Gunakan ikon SVG (`lucide-react`) daripada gambar raster berat.
- Hindari memuat file video atau gambar beresolusi > 500KB.
- Gunakan `loading="lazy"` pada seluruh elemen `<img>`.