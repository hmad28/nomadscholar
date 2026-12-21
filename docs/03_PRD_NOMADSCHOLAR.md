# 03. PRODUCT REQUIREMENTS DOCUMENT (PRD)

## 1. Target Pengguna (Personas)
1. **Pelajar Penjelajah (15–18 tahun):** Mengakses dari ponsel, kadang sinyal lemah. Ingin tampilan seru seperti game/paspor, tantangan jelas, dan info beasiswa/exchange yang mudah dicerna.
2. **Pengguna Lintas Bahasa:** Pelajar dari luar negeri atau sekolah internasional yang belum fasih Bahasa Indonesia. Butuh UI bersih dan tombol ganti bahasa ID/EN yang mudah ditemukan.
3. **Pengurus YEN / Guru Pendamping (Nilai Tambah):** Ingin melihat ringkasan siapa yang aktif, misi populer, dan tim yang berkembang melalui halaman *Papan Tim* (dan opsional modal ringkasan statistik).

## 2. Kebutuhan Fungsional & Kriteria Penerimaan (Acceptance Criteria)

### F1. Onboarding / Profil Singkat & Pilih Bahasa
- **Deskripsi:** Saat pertama kali masuk (atau lewat modal profil), pelajar bisa memasukkan nama, asal sekolah, memilih bahasa (ID/EN), dan langsung mulai menjelajah.
- **AC:** Data profil tersimpan di `localStorage`. Pengguna tetap bisa melihat semua halaman meski belum mengisi profil (menggunakan nama default "Explorer").

### F2. Daftar Misi (`/missions`)
- **Deskripsi:** Menampilkan minimal 9 misi (direkomendasikan 12 misi) yang terbagi rata ke dalam 3 kategori: **Technology**, **Language**, dan **Leadership**.
- **Fitur Wajib:**
  - Kolom pencarian (search bar) berdasarkan judul/negara.
  - Filter berdasarkan Kategori (`All`, `Technology`, `Language`, `Leadership`).
  - Filter/badge Tingkat Kesulitan (`Easy`, `Medium`, `Hard`).
  - Badge Estimasi Waktu (misal: `15 min`, `30 min`, `1 hour`).
  - Peta/Selector Negara interaktif sederhana (Indonesia, Jepang, Inggris, Singapura) untuk menyaring misi berdasarkan destinasi.
- **AC:** Kombinasi pencarian dan filter berjalan instan di sisi klien tanpa lag.

### F3. Detail Misi (`/missions/:id`)
- **Deskripsi:** Menampilkan tujuan misi, informasi negara terkait, reward poin & stempel, serta langkah-langkah pengerjaan berbentuk *checklist interaktif*.
- **Fitur Khas NomadScholar:**
  - Jika misi bertipe persiapan studi/exchange, tampilkan widget **Kalkulator Biaya Hidup Sederhana** (estimasi makan, transport, tempat tinggal dalam mata uang lokal & IDR).
  - Tombol **"Tandai Misi Selesai" / "Claim Stamp"** yang aktif setelah pengguna mencentang minimal satu/semua langkah.
- **AC:** Saat tombol diklik, muncul animasi perolehan stempel, poin bertambah, status misi berubah menjadi `Completed`, dan data langsung tersimpan ke `localStorage`.

### F4. Paspor Digital (`/passport`)
- **Deskripsi:** Halaman profil pelajar berbentuk paspor digital estetis.
- **Fitur Wajib:**
  - Identitas penjelajah (nama, sekolah, tim, level/rank).
  - Grid **Stempel Digital** (stempel yang sudah didapat berwarna cerah & miring realistis seperti cap paspor asli; yang belum didapat tampil *locked/silhouette*).
  - Total Poin XP & **Progress Bar per Kategori** (`Technology`, `Language`, `Leadership`).
  - **Checklist Persiapan Global** (contoh: Paspor, CV/Resume, Esai Motivasi, Sertifikat Bahasa).
- **AC:** Progres bar dan stempel otomatis ter-update saat misi baru diselesaikan.

### F5. Sistem Dua Bahasa (ID/EN) & Kartu Ungkapan/Etika Lokal
- **Deskripsi:** Toggle bahasa `ID | EN` yang selalu terlihat di Navbar.
- **Fitur Belajar Bahasa:** Komponen **Kartu Ungkapan & Etika Lokal (Flip Card)** berisi sapaan harian, cara pengucapan, arti, dan 1 tips *Do's & Don'ts* etika budaya per negara.
- **AC:** Mengklik kartu memutar kartu (flip) untuk melihat terjemahan dan tips etika. Mengganti bahasa mengubah seluruh label navigasi, tombol, deskripsi misi, dan konten statis.

### F6. Papan Tim (`/teams`)
- **Deskripsi:** Menampilkan daftar tim lintas sekolah, total poin tim, jumlah anggota, dan peringkat (*leaderboard*).
- **Fitur Wajib:** Tombol **"Gabung Tim"**. Jika pengguna bergabung ke sebuah tim, poin misi yang sudah/akan diselesaikan ikut berkontribusi ke skor tim tersebut.
- **AC:** Peringkat otomatis diurutkan dari poin tertinggi ke terendah.

### F7. Tentang YEN (`/about`)
- **Deskripsi:** Menjelaskan latar belakang Young Explorers Network, 3 masalah yang diselesaikan, penjelasan 3 sub-tema (*Technology, Language, Leadership*), dan kredit proyek.