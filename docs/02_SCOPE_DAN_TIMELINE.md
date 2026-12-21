# 02. SCOPE PROYEK & TIMELINE EKSEKUSI

## 1. Batasan Ruang Lingkup (Scope)

### A. In-Scope (Wajib Selesai - MVP)
- **6 Halaman Minimal:**
  1. Beranda (`/`)
  2. Daftar Misi (`/missions`)
  3. Detail Misi (`/missions/:id`)
  4. Paspor Saya (`/passport`)
  5. Papan Tim (`/teams`)
  6. Tentang YEN (`/about`)
- **5 Fitur Inti Brief:**
  1. Daftar Misi (minimal 9 misi contoh — kita buat **12 misi** agar seimbang di 4 negara x 3 kategori).
  2. Detail Misi dengan langkah pengerjaan, tombol *Tandai Selesai*, dan fitur pendukung (misal: kalkulator biaya hidup untuk misi tertentu).
  3. Paspor Digital (stempel terkumpul, total poin, progres bar per kategori, checklist persiapan global).
  4. Dua Bahasa (ID/EN) + Kartu Ungkapan & Etika Lokal interaktif.
  5. Papan Tim (gabung tim lintas sekolah, peringkat tim berdasarkan poin).
- **Persistensi Data Lokal:** Semua progres tersimpan di `localStorage` browser sehingga tidak hilang saat di-refresh.
- **Responsivitas & Aksesibilitas:** Nyaman di layar mobile (375px+) dan desktop (1280px+), kontras warna jelas, dan navigasi keyboard dasar.

### B. Out-of-Scope (Dihindari Demi Mengejar Deadline)
- Backend / Database server sungguhan (PostgreSQL/Firebase/Supabase) — tidak wajib menurut brief.
- Sistem autentikasi OAuth / Password asli — diganti dengan **Onboarding Profil Singkat** (nama, asal sekolah, pilih bahasa, pilih tim) di sisi klien.
- Integrasi API AI berbayar (OpenAI/Gemini API) untuk fitur "AI Etika Lokal" — diganti dengan **Smart Local Etiquette & Phrase Cards** berbasis data dummy terkurasi agar cepat, gratis, bebas error API, dan bisa jalan saat offline.
- Riset puluhan negara — cukup **4 negara representatif** (Indonesia, Jepang, Inggris, Singapura) yang kaya data dummy realistis.

## 2. Timeline Eksekusi (21 Des – 30 Des 2026)
- **21–22 Des (Hari 1–2):** Setup repo GitHub, instalasi tech stack, buat data dummy lengkap (`missions.ts`, `countries.ts`, `teams.ts`, `i18n.ts`), dan bangun Design System (Tailwind config + komponen dasar).
- **23–25 Des (Hari 3–5):** *(Wajib daftar lomba sebelum 25 Des)* Kembangkan seluruh 6 halaman utama, integrasi `localStorage`, fitur ganti bahasa, kalkulator biaya hidup, dan kartu etika lokal.
- **26 Des (Hari 6):** Polishing UI/UX, micro-interactions/animasi stempel paspor, optimasi tampilan mobile.
- **27 Des (Hari 7):** Testing di Chrome, Edge, Firefox + mobile view. Deploy ke Vercel/Netlify.
- **28–29 Des (Hari 8–9):** Tulis `README.md`, susun **Proposal PDF** (maks. 30 halaman), tanda tangani Surat Orisinalitas (meterai Rp10.000), rekam Video Pitching YouTube (maks. 5 menit).
- **30 Des (Deadline):** Final check dan submit sebelum pukul **23.59 WIB**.