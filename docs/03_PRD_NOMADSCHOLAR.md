# 03. PRODUCT REQUIREMENTS DOCUMENT (PRD)

## 1. Target Pengguna (Personas)
1. **Pelajar Penjelajah (15–18 tahun):** mengakses dari ponsel, kadang sinyal lemah. Ingin tahu peluang global yang cocok dan langkah konkret untuk mengejarnya, dengan pengalaman yang terasa seru.
2. **Pengguna Lintas Bahasa:** pelajar dari luar negeri atau sekolah internasional yang belum fasih Bahasa Indonesia. Butuh UI bersih dan tombol ganti bahasa ID/EN yang mudah ditemukan.
3. **Pengurus YEN / Guru Pendamping (nilai tambah):** ingin melihat siapa yang aktif, peluang dan track yang populer, dan squad yang berkembang.

## 2. Pemetaan ke Fitur Wajib Brief

Tabel ini **wajib masuk ke proposal** supaya juri langsung melihat semua fitur wajib terpenuhi.

| Fitur wajib brief | Implementasi NomadScholar | Halaman |
| :--- | :--- | :--- |
| 1. Daftar Misi (min. 9, 3 kategori, cari/filter, kesulitan, estimasi waktu) | **Explore:** 4 Peluang × 3 Action Track = **12 Action Track**, dengan search, filter kategori, kesulitan, negara, dan jenis peluang | `/explore` |
| 2. Detail Misi (tujuan, langkah, tandai selesai) | **Detail Action Track:** tujuan, checklist langkah, Kalkulator Biaya Hidup / Culture Coach, tombol *Claim Visa Stamp* | `/tracks/:id` |
| 3. Paspor Digital (stempel, total poin, progres per kategori) | **Scholar Dossier:** koleksi **Visa Stamp**, total XP, progres per kategori, **Readiness Score**, checklist dokumen | `/dossier` |
| 4. Dua Bahasa + fitur belajar bahasa | Toggle **ID / EN** real-time + **Culture Coach** + frasa harian | global + `/tracks/:id` + `/` |
| 5. Papan Tim (gabung tim lintas sekolah, peringkat poin) | **Study Squad:** gabung squad lintas sekolah + **Squad Leaderboard** | `/squads` |
| Halaman: Beranda, Daftar Misi, Detail Misi, Paspor Saya, Papan Tim, Tentang YEN | `/`, `/explore`, `/tracks/:id`, `/dossier`, `/squads`, `/about` | — |

## 3. Kebutuhan Fungsional & Kriteria Penerimaan (AC)

### F1. Onboarding Profil & Pilih Bahasa
- **Deskripsi:** pelajar mengisi nama, asal sekolah, bahasa (ID/EN), dan minat (Technology/Language/Leadership).
- **AC:** profil tersimpan di `localStorage`. Semua halaman tetap bisa dibuka tanpa profil (nama default "Explorer"). Track yang cocok dengan minat diberi label *Cocok untukmu*.

### F2. Explore: Peluang & Action Track (`/explore`)
- **Deskripsi:** menampilkan **4 Peluang** contoh (1 per negara: ID, JP, GB, SG). Setiap peluang punya **3 Action Track**, satu per kategori.
- **Fitur wajib:**
  - **Peta Peluang Interaktif:** klik negara untuk memfilter, sekaligus melihat ringkasan biaya hidup bulanan.
  - Search berdasarkan judul track, nama peluang, atau negara.
  - Filter kategori (`All`, `Technology`, `Language`, `Leadership`), kesulitan (`Easy`, `Medium`, `Hard`), dan jenis peluang (`Scholarship`, `Exchange`, `Competition`).
  - Badge estimasi waktu (mis. `15 min`, `45 min`) dan XP.
  - Tombol **Bookmark peluang** (masuk ke Dossier).
- **AC:** kombinasi search dan filter berjalan instan di sisi klien. Jika tidak ada hasil, tampil pesan kosong + tombol reset filter.

### F3. Detail Action Track (`/tracks/:id`)
- **Deskripsi:** tujuan track, info peluang induknya, reward XP & pratinjau Visa Stamp, dan checklist langkah pengerjaan.
- **Widget kontekstual:**
  - Track bertipe budget → **Kalkulator Biaya Hidup** (tempat tinggal, makan, transport dalam mata uang lokal & IDR; pilihan gaya hidup hemat/normal/nyaman; lama tinggal; tunjangan beasiswa → sisa/kurang).
  - Track bertipe bahasa/budaya → **Culture Coach** negara terkait.
- **AC:** tombol *Claim Visa Stamp* aktif **setelah semua langkah dicentang**. Saat diklik: animasi stempel, toast "+XP", status berubah `Completed`, Readiness Score naik, tersimpan ke `localStorage`.

### F4. Scholar Dossier (`/dossier`)
- **Deskripsi:** profil kesiapan global pelajar, menggantikan "paspor" dengan tampilan dokumen yang lebih bermakna.
- **Fitur wajib:**
  - Identitas: nama, sekolah, squad, level/rank, nomor dossier unik.
  - **Readiness Score** per peluang yang di-bookmark (lihat rumus di bawah) + skor global.
  - **Koleksi Visa Stamp** (yang didapat berwarna & miring seperti cap imigrasi; yang belum tampil sebagai siluet terkunci).
  - Total XP & **progress bar per kategori**.
  - **Checklist Dokumen Global** (paspor, CV, esai motivasi, sertifikat bahasa, surat rekomendasi, izin orang tua).
- **Rumus Readiness Score (per peluang):** `70% × (track selesai / 3) + 30% × (dokumen tercentang / total dokumen)`, dibulatkan ke persen terdekat.
- **AC:** semua angka adalah *derived state* dan langsung ter-update setelah track selesai atau checklist dicentang.

### F5. Dua Bahasa & Culture Coach
- **Deskripsi:** toggle `ID | EN` selalu terlihat di Navbar. **Culture Coach** per negara berisi:
  - **Kartu skenario:** situasi singkat (mis. "Kamu diberi kartu nama oleh guru di Tokyo") → 2–3 pilihan → umpan balik benar/kurang tepat beserta alasan budayanya.
  - **Frasa penting:** frasa lokal, cara pengucapan, arti dalam bahasa aktif.
  - Di Beranda: **Frasa Hari Ini** yang berganti tiap hari.
- **AC:** ganti bahasa mengubah navigasi, tombol, konten track, dan Culture Coach tanpa reload. Kartu skenario bisa dipakai dengan keyboard. Fitur ini **tidak diklaim sebagai AI**.

### F6. Study Squad (`/squads`)
- **Deskripsi:** daftar squad lintas sekolah/negara. Setiap squad punya target peluang, asal sekolah, jumlah anggota, dan total XP.
- **Fitur wajib:** tombol **Gabung Squad** / **Keluar**. XP pengguna ikut masuk ke skor squad yang diikuti. **Squad Leaderboard** dengan podium top 3.
- **AC:** peringkat otomatis urut dari XP tertinggi. Squad pengguna ditandai badge *Squad Kamu*.

### F7. Tentang YEN (`/about`)
- **Deskripsi:** latar belakang YEN, 3 masalah, cara NomadScholar menjawabnya, **tabel pemetaan fitur brief** (bagian 2), 3 sub-tema, privasi data, dan kredit tim.

### F8. Ringkasan Pengurus (opsional, nilai tambah)
- Statistik contoh: anggota aktif, track terpopuler, squad dengan pertumbuhan XP tertinggi. Bisa berupa halaman `/admin` atau modal dari footer.
