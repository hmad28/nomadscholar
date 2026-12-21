# 07. DESIGN SYSTEM & KONSEP UI/UX

Tema visual NomadScholar mengusung nuansa **"Modern Travel Journal meets Tech Dashboard"** — bersih, hangat seperti kertas paspor premium, namun tetap modern, segar, dan energetik untuk pelajar usia 15–18 tahun.

## 1. Palet Warna
- **Primary (Deep Explorer Navy):** `#0F2942` (Header, kartu paspor, tombol utama — memberikan kontras tinggi dan kesan tepercaya).
- **Secondary (Sky Horizon Blue):** `#2563EB` (Aksen aktif, link, badge *Technology*).
- **Accent Gold (Passport Stamp Amber):** `#D97706` / `#F59E0B` (Bintang XP, badge *Leadership*, stempel emas).
- **Accent Teal (Language Mint):** `#0D9488` (Badge *Language*, indikator sukses/selesai).
- **Background Light:** `#F8FAFC` (Kertas bersih, tidak menyilaukan mata).
- **Surface / Card:** `#FFFFFF` dengan border halus `#E2E8F0`.
- **Text Primary:** `#0F172A`, **Text Secondary:** `#475569`.

## 2. Tipografi
- **Heading Font:** `Plus Jakarta Sans` atau `Space Grotesk` (bold, modern, berkarakter).
- **Body Font:** `Inter` (sangat mudah dibaca di layar ponsel kecil).
- **Monospace (Khusus Nomor Paspor, Poin, & Kode Negara):** `JetBrains Mono` (memberi kesan dokumen paspor/tiket pesawat asli).

## 3. Konsep Visual per Halaman (Fokus Bobot UI 30% & UX 30%)
- **Beranda (`/`):** Hero dengan *badge* "IDN IT Fest 2026 — Explorer Passport", headline kuat, tombol CTA ganda (*Jelajahi Misi* & *Buka Paspor Saya*), ringkasan 3 masalah YEN yang diselesaikan, dan pratinjau *Kartu Ungkapan Harian*.
- **Daftar Misi (`/missions`):** Baris *Country Pills* (Indonesia, Jepang, Inggris, Singapura) yang bisa diklik seperti boarding pass, diikuti Search Bar, filter kategori, dan grid kartu misi responsif (1 kolom mobile, 2 kolom tablet, 3 kolom desktop).
- **Detail Misi (`/missions/:id`):** Layout 2 kolom di desktop (Kiri: tujuan, langkah interaktif/checklist; Kanan: sticky card reward poin, pratinjau stempel, kalkulator biaya hidup jika relevan, tombol *Tandai Selesai*).
- **Paspor Saya (`/passport`):** Tampilan menyerupai **buku paspor digital terbuka** di desktop (kiri: foto/avatar inisial, data diri, nomor seri paspor unik, total XP; kanan: grid stempel miring acak ±6° warna-warni seperti cap imigrasi asli). Di bawahnya ada Progress Bar per kategori & Checklist Persiapan Global.
- **Papan Tim (`/teams`):** Top 3 podium card di atas, lalu tabel peringkat rapi dengan badge jumlah anggota, asal sekolah, total poin, dan tombol *Gabung Tim* (berubah jadi badge *Tim Kamu* setelah bergabung).

## 4. Aksesibilitas (Nilai Tambah)
- Pastikan semua tombol memiliki label yang jelas (`aria-label` untuk tombol ikon).
- Kontras teks terhadap latar minimal rasio 4.5:1.
- Fokus keyboard (`focus-visible:ring-2`) terlihat jelas.