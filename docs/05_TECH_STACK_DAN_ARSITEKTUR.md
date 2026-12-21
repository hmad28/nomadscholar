# 05. TECH STACK & ARSITEKTUR KODE

## 1. Pilihan Tech Stack (Cepat, Modern, Ringan)
- **Framework:** **React 18+ dengan Vite** (atau Next.js App Router). *Rekomendasi:* **Vite + React + TypeScript** karena build super cepat, static export tanpa konfigurasi ribet, dan cocok untuk deploy gratis di Vercel/Netlify/GitHub Pages.
- **Styling:** **Tailwind CSS** (wajib konfigurasi token warna & font di `tailwind.config.js`).
- **Routing:** `react-router-dom` (v6+).
- **Ikon:** `lucide-react` (ringan, konsisten, bersih).
- **Animasi Ringan:** CSS transitions / `framer-motion` (khusus untuk animasi flip kartu bahasa & munculnya stempel paspor).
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
│   │   ├── missions/       # MissionCard, CostCalculator, FilterBar
│   │   ├── passport/       # PassportBook, StampBadge, GlobalChecklist
│   │   └── language/       # PhraseFlipCard
│   ├── context/            # AppContext.tsx (state user, bahasa, progres, localStorage)
│   ├── data/               # Data dummy terstruktur
│   │   ├── missions.ts     # 12 data misi (ID & EN)
│   │   ├── countries.ts    # 4 negara, biaya hidup, & kartu etika/bahasa
│   │   ├── teams.ts        # Data tim lintas sekolah
│   │   └── translations.ts # Kamus UI statis ID & EN
│   ├── pages/              # 6 Halaman utama
│   │   ├── HomePage.tsx
│   │   ├── MissionsPage.tsx
│   │   ├── MissionDetailPage.tsx
│   │   ├── PassportPage.tsx
│   │   ├── TeamsPage.tsx
│   │   └── AboutPage.tsx
│   ├── types/              # Interface TypeScript (index.ts)
│   ├── utils/              # Helper format mata uang, hitung poin, storage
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