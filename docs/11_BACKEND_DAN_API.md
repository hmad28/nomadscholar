# 11. Backend dan API (Neon Postgres)

Status: akun sudah tersambung ke halaman Masuk dan Paspor lewat `src/desain/akun.ts`, dan lolos uji di Postgres lokal. Kalau server mati, akun disimpan di browser dulu lalu didaftarkan saat masuk lagi. Forum belum tersambung.

## Menyalakan
1. Reset kata sandi database di dashboard Neon, lalu salin connection string yang baru.
2. Neon > SQL Editor: tempel isi `db/schema.sql`, lalu Run.
3. Buat `.env.local` di akar proyek berisi `DATABASE_URL="..."`. Jangan pakai awalan `VITE_` dan jangan di-commit.
4. `npm i @neondatabase/serverless && npm i -D @types/node@22`
5. Vercel > Settings > Environment Variables: tambah `DATABASE_URL`.
6. Jalankan `npx vercel dev`. Perintah `npm run dev` hanya menjalankan tampilan, tanpa API.
7. Cek tipe kode server: `npx tsc --noEmit -p api/tsconfig.json`

## Daftar API
Semua dipanggil lewat `src/api/client.ts`, jangan `fetch` langsung dari komponen.

| Fungsi | Alamat | Kegunaan |
|---|---|---|
| `api.register`, `api.login`, `api.logout` | `POST /api/auth/...` | Akun dan sesi 14 hari |
| `api.me`, `api.updateMe`, `api.deleteMe` | `/api/me` | Profil, negara fokus (maksimal 3), dokumen, hapus akun |
| `api.threads`, `api.createThread` | `/api/threads` | Daftar utas dan buka utas |
| `api.thread`, `api.reply`, `api.deleteThread` | `/api/threads/:id` | Isi utas, balas, hapus utas sendiri |
| `api.vote`, `api.report` | `POST /api/react` | Tandai membantu, laporkan |

Gagal selalu berupa `ApiError` dengan `message` berbahasa Indonesia yang bisa langsung ditampilkan. Status 401 berarti belum masuk.

## Aturan yang sudah dijaga server
- Kata sandi disimpan sebagai hash scrypt. Sesi memakai cookie HttpOnly.
- Akun memakai nama pengguna, bukan email. Akibatnya belum ada fitur lupa kata sandi.
- Percobaan masuk dibatasi 8 kali per 15 menit.
- Utas dan balasan yang berisi nomor HP atau email ditolak.
- Tulisan yang dilaporkan 3 orang otomatis disembunyikan.
- Checklist langkah dan stempel tetap di `localStorage`.

## Usulan pembagian (sesuai papan tugas)
| Orang | Pekerjaan |
|---|---|
| Malik | Pasang paket, `vercel.json`, env di Vercel, deploy, rute halaman Masuk dan Komunitas |
| Alghifary | Status pengguna di `AppContext` lewat `api.me`, sambungkan negara fokus dan dokumen ke Dossier |
| Shilah | Form Masuk dan Daftar, tampilan forum, teks ID/EN |

Urutan: masuk, lalu simpan profil, lalu forum. Kalau masuk belum stabil 30 Desember pukul 12.00 WIB, rilis tanpa fitur akun.

## Perlu diselaraskan sebelum submit
Dokumen 05, 06, dan 08 masih menyebut aplikasi tanpa backend. Bantuan AI untuk kode di `api/`, `db/`, dan `src/api/` perlu dicatat di `AI_USAGE.md`.
