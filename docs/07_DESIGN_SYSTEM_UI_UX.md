# 07. DESIGN SYSTEM & KONSEP UI/UX

Tema visual NomadScholar adalah **"Modern Travel Journal meets Tech Dashboard"**: bersih dan hangat seperti dokumen perjalanan premium, tetapi tetap modern dan energik untuk pelajar 15–18 tahun. Metafora utamanya **peluang dan kesiapan**, bukan buku paspor. Visa Stamp hanya muncul sebagai elemen hadiah.

> Sebelum mulai styling, tulis `DESIGN.md` di root repo dari dokumen ini (dipakai oleh **anti-slop**). Turunkan token dengan **ui-ux-pro-max**, dan lakukan polishing akhir dengan **unslop**.

## 1. Palet Warna

| Token | Hex | Pemakaian |
| :--- | :--- | :--- |
| `navy` (primary) | `#0F2942` | Header, kartu Dossier, tombol utama |
| `sky` | `#2563EB` | Link, fokus aktif, badge **Technology** |
| `teal` | `#0D9488` | Badge **Language**, Culture Coach, status selesai |
| `amber` | `#D97706` / `#F59E0B` | XP, badge **Leadership**, Visa Stamp, Readiness Score |
| `paper` | `#F8FAFC` | Latar halaman |
| `surface` | `#FFFFFF` + border `#E2E8F0` | Kartu |
| `ink` / `ink-muted` | `#0F172A` / `#475569` | Teks utama / sekunder |

Kontras teks terhadap latar minimal **4.5:1**. Cek amber di atas putih: untuk teks, pakai varian gelap (`#B45309`).

## 2. Tipografi
- **Heading:** `Plus Jakarta Sans` (bold, modern, berkarakter).
- **Body:** `Inter` (mudah dibaca di layar ponsel kecil).
- **Monospace:** `JetBrains Mono` untuk nomor dossier, XP, kode negara, dan persentase Readiness.
- Font dimuat dengan `font-display: swap`. Fallback ke font sistem agar tetap cepat di sinyal lemah.

## 3. Komponen Kunci

| Komponen | Deskripsi |
| :--- | :--- |
| `OpportunityMap` | Peta SVG ringan dengan 4 pin negara. Hover/fokus menampilkan ringkasan biaya hidup, klik memfilter `/explore`. Ada daftar tombol negara di bawahnya untuk pengguna keyboard dan pembaca layar. |
| `OpportunityCard` | Jenis peluang, negara, progres 3 track, tombol bookmark |
| `TrackCard` | Badge kategori, kesulitan (titik 1–3), durasi, XP, label *Cocok untukmu* / *Selesai* |
| `CostCalculator` | Input/slider, rincian per pos biaya, total IDR, sisa/kurang dibanding tunjangan |
| `CultureCoach` | Kartu skenario → pilihan → umpan balik (warna + ikon + teks, bukan warna saja) dan daftar frasa |
| `VisaStamp` | Cap bulat/bergerigi, miring acak ±6°, warna sesuai kategori. Yang terkunci tampil sebagai siluet garis putus-putus. |
| `ReadinessRing` | Cincin progres persentase kesiapan per peluang |
| `SquadPodium` / `SquadRow` | Podium top 3 + baris peringkat, tombol *Gabung* → badge *Squad Kamu* |

## 4. Konsep Visual per Halaman (fokus UI 30% & UX 30%)
- **Beranda (`/`):** hero dengan headline kuat dan CTA ganda (*Jelajahi Peluang* & *Buka Dossier*), **Peta Peluang Interaktif** sebagai elemen utama, 3 kartu masalah YEN → solusi, *Frasa Hari Ini*, dan alur 5 langkah.
- **Explore (`/explore`):** Country Pills ala boarding pass, search, filter kategori/kesulitan/jenis, lalu kartu Peluang yang masing-masing memuat 3 TrackCard. Grid 1 kolom (mobile), 2 (tablet), 3 (desktop).
- **Detail Track (`/tracks/:id`):** 2 kolom di desktop. Kiri: tujuan, checklist langkah, widget (kalkulator / Culture Coach). Kanan: sticky card berisi info peluang induk, XP, pratinjau Visa Stamp, Readiness setelah track ini, dan tombol *Claim*.
- **Scholar Dossier (`/dossier`):** layout dokumen resmi. Kiri: kartu identitas (avatar inisial, nomor dossier, squad, rank, XP). Kanan: Readiness Score per peluang yang di-bookmark. Di bawahnya grid Visa Stamp, progres per kategori, dan checklist dokumen.
- **Study Squad (`/squads`):** podium top 3, tabel peringkat (asal sekolah, target peluang, anggota, XP), dan tombol *Gabung Squad*.

## 5. Gerak & Interaksi
- Animasi stempel saat klaim: skala 2.2 → 1 dengan sedikit rotasi, ±500 ms.
- Progress bar dan Readiness Ring dianimasikan saat nilainya berubah.
- Semua animasi dimatikan jika `prefers-reduced-motion: reduce`.

## 6. Aksesibilitas (nilai tambah)
- Tombol ikon wajib punya `aria-label`. Toggle filter memakai `aria-pressed`.
- Fokus keyboard terlihat jelas (`focus-visible:ring-2`). Ada *skip link* ke konten.
- Toast dan hasil kalkulator diumumkan lewat `aria-live="polite"`.
- Target sentuh minimal 44×44 px.

## 7. Anti-slop: hal yang dilarang
- Gradien ungu-biru generik, efek glow, glassmorphism berlebihan.
- Emoji sebagai label atau ikon. Pakai `lucide-react`.
- Copy berlebihan ("Revolutionary!", "Next-gen") dan angka statistik palsu yang tidak diberi label contoh.
- Spasi dan radius yang tidak konsisten. Selalu pakai token Tailwind.
