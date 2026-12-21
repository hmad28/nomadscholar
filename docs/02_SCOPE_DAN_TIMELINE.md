# 02. SCOPE PROYEK & TIMELINE EKSEKUSI

## 1. Batasan Ruang Lingkup (Scope)

### A. In-Scope (Wajib Selesai - MVP)
- **6 Halaman Minimal:**
  1. Beranda (`/`), dengan Peta Peluang Interaktif
  2. Daftar Misi → **Explore: Peluang & Action Track** (`/explore`)
  3. Detail Misi → **Detail Action Track** (`/tracks/:id`)
  4. Paspor Saya → **Scholar Dossier** (`/dossier`)
  5. Papan Tim → **Study Squad** (`/squads`)
  6. Tentang YEN (`/about`)
- **5 Fitur Inti Brief:**
  1. Daftar Misi → **4 Peluang × 3 Action Track = 12 track** (brief minta minimal 9), dengan search, filter, kesulitan, dan estimasi waktu.
  2. Detail Misi → Detail Action Track: langkah pengerjaan, tombol *Claim Visa Stamp*, Kalkulator Biaya Hidup / Culture Coach.
  3. Paspor Digital → **Scholar Dossier**: Visa Stamp terkumpul, total XP, progres per kategori, Readiness Score, checklist dokumen global.
  4. Dua Bahasa (ID/EN) real-time + **Culture Coach** (skenario etika & frasa lokal).
  5. Papan Tim → **Study Squad**: gabung squad lintas sekolah + Squad Leaderboard.
- **Pembeda utama:** Peta Peluang Interaktif + Kalkulator Biaya Hidup.
- **Persistensi Data Lokal:** Semua progres tersimpan di `localStorage` browser sehingga tidak hilang saat di-refresh.
- **Responsivitas & Aksesibilitas:** Nyaman di layar mobile (375px+) dan desktop (1280px+), kontras warna jelas, dan navigasi keyboard dasar.

### B. Out-of-Scope (Dihindari Demi Mengejar Deadline)
- Backend / Database server sungguhan (PostgreSQL/Firebase/Supabase) — tidak wajib menurut brief.
- Sistem autentikasi OAuth / Password asli — diganti dengan **Onboarding Profil Singkat** (nama, asal sekolah, pilih bahasa, pilih tim) di sisi klien.
- Integrasi API AI berbayar (OpenAI/Gemini API) untuk etika lokal. Diganti dengan **Culture Coach** berbasis data dummy terkurasi: cepat, gratis, bebas error API, bisa jalan offline. Fitur ini **tidak diklaim sebagai AI**.
- Riset puluhan negara — cukup **4 negara representatif** (Indonesia, Jepang, Inggris, Singapura) yang kaya data dummy realistis.

## 2. Timeline Eksekusi (21 Des – 30 Des 2026)
- **21–22 Des (Hari 1–2):** Setup repo GitHub, instalasi tech stack, buat data dummy lengkap (`opportunities.ts`, `tracks.ts`, `countries.ts`, `culture.ts`, `squads.ts`, `translations.ts`), dan bangun Design System (Tailwind config + komponen dasar).
- **23–25 Des (Hari 3–5):** *(Wajib daftar lomba sebelum 25 Des)* Kembangkan seluruh 6 halaman utama, integrasi `localStorage`, ganti bahasa, Peta Peluang, kalkulator biaya hidup, dan Culture Coach.
- **26 Des (Hari 6):** Polishing UI/UX, micro-interactions/animasi Visa Stamp & Readiness Score, optimasi tampilan mobile.
- **27 Des (Hari 7):** Testing di Chrome, Edge, Firefox + mobile view. Deploy ke Vercel/Netlify.
- **28–29 Des (Hari 8–9):** Tulis `README.md`, susun **Proposal PDF** (maks. 30 halaman), tanda tangani Surat Orisinalitas (meterai Rp10.000), rekam Video Pitching YouTube (maks. 5 menit).
- **30 Des (Deadline):** Final check dan submit sebelum pukul **23.59 WIB**.