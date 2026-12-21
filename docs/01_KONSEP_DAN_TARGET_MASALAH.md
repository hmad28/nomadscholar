# 01. KONSEP KESELURUHAN & TARGET MASALAH

## 1. Identitas Produk
- **Nama Produk:** NomadScholar
- **Positioning:** *Global Opportunity Hub* untuk pelajar SMA/SMK/MA: tempat menemukan peluang beasiswa, exchange, dan lomba internasional, lalu **menyiapkan diri langkah demi langkah** sampai siap mendaftar.
- **Klien / Studi Kasus:** Young Explorers Network (YEN). NomadScholar adalah jawaban tim kami untuk permintaan YEN akan sebuah *Explorer Passport*.
- **Tema Kompetisi:** *Young Innovators, Global Explorers* (IDN International Festival 2026)
- **Tagline:** *"Find Your Opportunity. Build Your Readiness."* / *"Temukan Peluangmu. Bangun Kesiapanmu."*

## 2. Strategi: Inovasi di Atas Studi Kasus

Brief meminta *Explorer Passport*: pelajar mengambil misi, menyelesaikannya, lalu mengumpulkan stempel di paspor digital. Kami **tidak membuat ulang paspor apa adanya**. Kami bertanya dulu: *misi untuk apa?* Jawabannya: untuk mengejar **peluang global nyata**.

```mermaid
flowchart LR
    B["Brief YEN:<br/>misi → stempel → paspor"] --> Q{"Misi untuk<br/>tujuan apa?"}
    Q --> N["NomadScholar:<br/>Peluang → Action Track →<br/>Visa Stamp → Readiness Score"]
```

| Elemen brief | Bentuk di NomadScholar | Kenapa ini inovasi |
| :--- | :--- | :--- |
| Misi | **Action Track** yang melekat pada sebuah **Peluang** (beasiswa/exchange/lomba) | Misi punya tujuan akhir yang jelas, bukan to-do acak |
| Stempel | **Visa Stamp**, didapat tiap Action Track selesai | Tetap memenuhi brief, dengan makna "satu langkah lebih dekat ke negara tujuan" |
| Paspor digital | **Scholar Dossier**: profil kesiapan global + **Readiness Score** | Mengukur *seberapa siap mendaftar*, bukan sekadar koleksi |
| Fitur belajar bahasa | **Culture Coach**: simulasi skenario etika + frasa penting per negara | Belajar lewat situasi nyata, bukan hafalan kata |
| Papan tim | **Study Squad**: tim lintas sekolah dengan target peluang bersama + Squad Leaderboard | Tim punya misi bersama yang nyata |
| *(tidak ada di brief)* | **Peta Peluang Interaktif** + **Kalkulator Biaya Hidup** | Pembeda utama di Beranda dan halaman detail |

## 3. Target Masalah yang Harus Diselesaikan

| Masalah inti YEN | Pain point pengguna | Solusi NomadScholar |
| :--- | :--- | :--- |
| **1. Bingung mulai dari mana** | Info beasiswa, exchange, lomba, dan kegiatan YEN tersebar di grup chat & formulir. Pelajar baru tidak tahu langkah pertama. | **Peta Peluang + Action Track:** pilih negara atau peluang, lalu langsung dapat langkah persiapan terurut berkategori *Technology, Language, Leadership*, lengkap dengan tingkat kesulitan dan estimasi waktu. |
| **2. Terhalang bahasa dan budaya** | Anggota dari sekolah/negara berbeda ragu berinteraksi karena kendala bahasa dan tidak paham etika lokal. | **UI dua bahasa (ID/EN) real-time + Culture Coach:** simulasi skenario etika ("Apa yang kamu lakukan?") dengan umpan balik, plus frasa penting dan cara pengucapannya. |
| **3. Kontribusi tidak terlihat** | Aksi kecil, riset, kerja tim, dan kepemimpinan anggota tidak tercatat sehingga motivasi turun. | **Scholar Dossier + Visa Stamp + Study Squad:** setiap track selesai tercatat sebagai stempel dan XP, menaikkan Readiness Score, dan menambah skor squad di leaderboard. |

## 4. Keterkaitan dengan 3 Sub-Tema
- **Technology:** website responsif dan ringan (ramah sinyal lemah), offline fallback via `localStorage`, peta peluang interaktif, dan kalkulator biaya hidup.
- **Language:** sistem dwibahasa ID/EN menyeluruh + Culture Coach (skenario etika & frasa lokal).
- **Leadership:** Study Squad lintas sekolah, Action Track kepemimpinan (aksi sosial, mentoring), dan pencatatan kontribusi yang transparan.
