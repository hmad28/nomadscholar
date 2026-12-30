# BAB V: SITEMAP & ARSITEKTUR SISTEM

## 5.1 Sitemap Aplikasi NomadScholar

Aplikasi memiliki rute utama yang terhubung dari bilah navigasi global (`Nav.tsx`) serta rute dinamis dan fallback 404 sebagaimana didefinisikan di `src/desain/Aplikasi.tsx`:

```mermaid
flowchart TD
    Home["/ Beranda<br/>Globe 3D · Portal · Pilih Negara"]
    Explore["/explore<br/>Panduan 17 Negara (6 Topik)"]
    Biaya["/biaya<br/>Kalkulator Biaya Hidup 15 Negara"]
    Checklist["/checklist<br/>Checklist Persiapan + Catatan"]
    Track["/tracks/:id<br/>Detail Langkah & Klaim Stempel"]
    Dossier["/dossier<br/>Paspor Digital · Dokumen · Stempel"]
    Squads["/squads<br/>Tim Belajar & Peringkat"]
    Komunitas["/komunitas<br/>Forum Diskusi Terfilter"]
    Masuk["/masuk<br/>Onboarding + Globe Interaktif"]
    About["/about<br/>Tentang NomadScholar & YEN"]
    NotFound["* (404)<br/>Halaman Tidak Ditemukan"]

    Home -- "Terbang ke negara" --> Explore
    Home -- "Menu navigasi" --> Biaya
    Home -- "Menu navigasi" --> Checklist
    Home -- "Menu navigasi" --> Komunitas
    Home -- "Menu navigasi" --> Squads
    Home -- "CTA Masuk" --> Masuk
    Masuk -- "Selesai onboarding" --> Dossier
    Checklist --> Track
    Track -- "Klaim stempel" --> Dossier
    Dossier -- "Kelola negara / profil" --> Explore
    Home -. "Footer" .-> About
    Home -. "Rute tidak dikenal" .-> NotFound
```

### Daftar Rute Aktif

| Rute | Halaman | Keterangan |
| :--- | :--- | :--- |
| `/` | `Beranda` | Hero, Globe 3D 17 negara, pemilih negara cepat |
| `/explore` | `HalamanNegara` | Panduan 17 negara (mendukung query `?negara=` / `?country=`) |
| `/biaya` | `HalamanBiaya` | Kalkulator biaya hidup 15 negara dalam mata uang lokal & IDR |
| `/checklist` | `Checklist` | Daftar langkah persiapan, pencarian, filter kesulitan, dan catatan |
| `/tracks/:id` | `DetailLangkah` | Rincian langkah, checklist sub-langkah, dan klaim Stempel Visa |
| `/dossier` | `Paspor` | Profil penjelajah, dokumen dimiliki, negara fokus (maks. 3), koleksi stempel |
| `/squads` | `TimBelajar` | Peringkat dan keanggotaan Study Squad lintas sekolah |
| `/komunitas` | `Komunitas` | Daftar utas diskusi, filter topik/negara, tulis utas & balasan |
| `/masuk` | `Masuk` | Alur masuk / bikin akun 3 tahap dengan Globe 3D interaktif |
| `/about` | `Tentang` | Latar belakang YEN, pemetaan fitur brief, dan privasi data |
| `*` | `TidakAda` | Halaman 404 ramah dengan tombol kembali ke beranda |

---

## 5.2 Arsitektur Sistem & Aliran Data

NomadScholar dirancang dengan prinsip **client-first & lazy-loaded routes** agar ringan diakses pada koneksi seluler pelajar, dengan dukungan lapisan API serverless opsional di Vercel:

```mermaid
flowchart TB
    subgraph Browser["Browser Pengguna (SPA React + Vite)"]
        Router["React Router v7<br/>(Lazy Routes per Halaman)"]
        Lang["Bahasa Context (bahasa.ts)<br/>Toggle ID | EN real-time"]
        Store["Rencana Store (rencana.ts)<br/>State + Validasi localStorage"]
        Globe["Three.js Globe 3D<br/>bentuk.bin + tekstur WebP"]
        Meta["Meta & OG Dinamis<br/>(skrip/meta-html.ts saat build)"]
        LS[("localStorage<br/>Progres, Stempel, Catatan")]
    end

    subgraph Hosting["Vercel Edge & Serverless"]
        CDN["Vercel CDN<br/>HTML, JS/CSS split, aset /public"]
        Rewrite["vercel.json<br/>/((?!api/).*) -> /index.html"]
        API["/api/* Serverless Functions<br/>auth · me · threads · react"]
        DB[("Neon Postgres<br/>(db/schema.sql)")]
    end

    CDN --> Router
    Rewrite --> CDN
    Router --> Lang
    Router --> Store
    Router --> Globe
    Store -- "simpan / muat tervalidasi" --> LS
    Router -. "src/api/client.ts (opsional)" .-> API
    API -.-> DB
```

### Karakteristik Arsitektur Utama
1. **Code Splitting per Halaman:** Setiap halaman di `src/desain/Aplikasi.tsx` dimuat memakai `React.lazy` dan *background prefetch* setelah 6 detik agar muatan awal tetap kecil dan perpindahan rute berikutnya terasa instan.
2. **SPA Routing Tanpa 404 (`vercel.json`):** Aturan rewrite `/((?!api/).*)` → `/index.html` memastikan akses langsung atau refresh browser pada rute dalam seperti `/explore` atau `/tracks/:id` selalu diarahkan ke aplikasi React, sementara jalur `/api/*` tetap diteruskan ke Vercel Functions.
3. **Optimasi Meta OG Statis (`skrip/meta-html.ts`):** Pada saat `npm run build`, skrip pra-bangun menghasilkan HTML dengan tag Open Graph (`og:title`, `og:image`, `og:url`) khusus untuk rute utama (`/`, `/explore`, `/biaya`, `/checklist`, `/komunitas`, `/squads`, `/about`) agar pratinjau tautan di WhatsApp dan media sosial tampil akurat.
4. **Ketahanan State Lokal (`localStorage`):** Seluruh data yang dibaca dari `localStorage` divalidasi bentuknya sehingga data rusak atau format lama otomatis dimigrasi/dikembalikan ke nilai awal yang aman tanpa menyebabkan *crash*.
5. **Kesiapan Backend Opsional (`api/` & `src/api/client.ts`):** Endpoint autentikasi (`scrypt` + cookie `HttpOnly` + rate limit) dan forum telah tersedia di `api/**` dan `db/schema.sql`, dengan fallback mode demo lokal yang tetap berfungsi penuh tanpa ketergantungan server.
