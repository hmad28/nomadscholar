# 08. KEAMANAN & KEPATUHAN ETIKA

## 1. Keamanan Sisi Klien (Client-Side Security)
Meskipun aplikasi tidak memiliki backend/database server, praktik *secure coding* dasar wajib diterapkan:
- **Pencegahan XSS (Cross-Site Scripting):** Jangan pernah menggunakan `dangerouslySetInnerHTML` di React untuk merender input pengguna (nama, sekolah, pencarian). Gunakan rendering JSX standar yang otomatis melakukan *escaping*.
- **Validasi Input `localStorage`:** Saat membaca data dari `localStorage`, selalu bungkus dengan blok `try { ... } catch { ... }` dan validasi strukturnya agar aplikasi tidak *crash* jika data di browser rusak/dimodifikasi manual.
- **Pembatasan Panjang Input:** Batasi panjang input nama (`maxLength={40}`) dan asal sekolah (`maxLength={60}`) pada form profil agar tidak merusak layout UI.
- **Keamanan Tautan Eksternal:** Jika ada link keluar (GitHub, referensi beasiswa), selalu tambahkan `target="_blank" rel="noopener noreferrer"`.

## 2. Kepatuhan Aturan & Etika Lomba (IDN IT Fest 2026)
- **Orisinalitas:** Desain UI, penyusunan data dummy, dan penulisan kode harus murni hasil kerja tim (tidak menjiplak template penuh dari web lain).
- **Transparansi Penggunaan AI:** Sesuai aturan guidebook Bab 5 & Bab 10, penggunaan bantuan AI (seperti untuk brainstorming, penyusunan draf docs, atau bantuan debugging kode) **diperbolehkan asal disebutkan secara jujur di dalam Proposal PDF (Bab 10: Penutup & Lampiran)**.
- **Kejujuran fitur:** Culture Coach berbasis data terkurasi, jadi **jangan dilabeli "AI"**. Data peluang, biaya hidup, dan statistik pengurus adalah **contoh** dan wajib diberi label itu di UI. Guidebook menyebut data palsu sebagai alasan diskualifikasi.
- **Dilarang No-Code:** Seluruh aplikasi harus berupa kode sumber di repository publik GitHub/GitLab.