# 04. FLOW SISTEM & USER JOURNEY

## 1. Sitemap (Struktur Halaman)
```text
/ (Beranda)
 ├── /missions (Daftar Misi + Search/Filter + Peta/Selector Negara)
 │    └── /missions/:id (Detail Misi + Checklist + Kalkulator Biaya + Claim Stamp)
 ├── /passport (Paspor Saya: Profil, Stempel, Poin, Progres Kategori, Global Checklist)
 ├── /teams (Papan Tim: Leaderboard Lintas Sekolah + Join Team)
 └── /about (Tentang YEN & NomadScholar)
```

*Elemen Global (Selalu Ada):*
- **Navbar:** Logo NomadScholar, link navigasi, Toggle Bahasa (`ID | EN`), indikator Poin XP mini.
- **Mobile Bottom Nav (opsional namun sangat bagus untuk UX mobile):** Beranda, Misi, Paspor, Tim.

## 2. Alur Pengguna Utama (Wajib Bisa Didemokan dari Awal ke Akhir)

1. **Masuk (Onboarding):**
   Pengguna membuka `/` → Melihat hero section menarik & 3 kartu pilar utama → Mengisi profil singkat (nama, sekolah, bahasa) atau langsung klik *"Mulai Jelajah / Start Exploring"*.
2. **Pilih Misi:**
   Pengguna masuk ke `/missions` → Memilih filter negara (misal: Jepang) atau kategori (`Language`) → Menemukan kartu misi dengan tingkat kesulitan dan estimasi waktu.
3. **Kerjakan Misi:**
   Pengguna klik salah satu kartu misi → Masuk ke `/missions/:id` → Membaca tujuan, mencoba **Kalkulator Biaya Hidup** atau **Kartu Etika Lokal**, lalu mencentang langkah-langkah pengerjaan → Klik **"Selesaikan Misi"**.
4. **Dapat Stempel:**
   Sistem memunculkan modal/toast perayaan *"Stamp Unlocked! +150 XP"* → Status tersimpan ke `localStorage`.
5. **Lihat Progres:**
   Pengguna membuka `/passport` → Melihat stempel baru tertera di buku paspor digital, total poin bertambah, dan bar progres kategori meningkat.
6. **Cek Peringkat Tim:**
   Pengguna membuka `/teams` → Bergabung ke tim (misal: *Garuda Global Squad*) → Melihat poinnya menambah skor tim di papan peringkat.

## 3. Alur State Management (`localStorage`)
Semua perubahan state disimpan di satu objek utama dengan key `nomadscholar_state_v1`:
- User mengganti bahasa → Update `language` (`'id'` | `'en'`) → Re-render seluruh komponen via React Context.
- User menyelesaikan misi → Tambah `missionId` ke array `completedMissions` → Hitung ulang `totalPoints` & progres kategori secara dinamis (*derived state*) → Simpan ke `localStorage`.
- User bergabung tim → Simpan `joinedTeamId` → Di halaman `/teams`, skor tim tersebut otomatis ditambah `user.totalPoints`.

## 4. Diagram (Mermaid)

### Sitemap

```mermaid
flowchart TD
    Home["/ Beranda"] --> Missions["/missions"]
    Missions --> Detail["/missions/:id"]
    Home --> Passport["/passport"]
    Home --> Teams["/teams"]
    Home --> About["/about"]
    Detail -- "Claim Stamp" --> Passport
    Passport -- "Gabung tim" --> Teams
```

### Alur demo wajib

```mermaid
flowchart LR
    A([Buka /]) --> B[Isi profil<br/>atau Mulai Jelajah]
    B --> C["/missions<br/>filter Jepang + Language"]
    C --> D["/missions/:id"]
    D --> E[Kalkulator biaya<br/>atau Kartu Etika]
    E --> F{Semua langkah<br/>dicentang?}
    F -- Belum --> E
    F -- Ya --> G[Selesaikan Misi]
    G --> H[["Toast: Stamp Unlocked! +XP"]]
    H --> I["/passport<br/>stempel + progres"]
    I --> J["/teams<br/>gabung tim, skor naik"]
```

### Status sebuah misi

```mermaid
stateDiagram-v2
    [*] --> Terkunci: belum dibuka
    Terkunci --> SedangDikerjakan: centang langkah pertama
    SedangDikerjakan --> SedangDikerjakan: centang / batal centang langkah
    SedangDikerjakan --> SiapKlaim: semua langkah dicentang
    SiapKlaim --> SedangDikerjakan: batal centang satu langkah
    SiapKlaim --> Selesai: Claim Stamp
    Selesai --> [*]
    note right of Selesai
        missionId masuk completedMissionIds,
        poin & stempel bertambah,
        disimpan ke localStorage
    end note
```

### Aliran state (`nomadscholar_state_v1`)

```mermaid
flowchart LR
    subgraph Aksi
        L[setLanguage]
        T[toggleStep]
        C[completeMission]
        J[joinTeam]
        K[toggleChecklist]
    end
    S[("UserState<br/>localStorage")]
    subgraph Derived["Derived state (dihitung, tidak disimpan)"]
        P[totalPoints]
        R[rank / level]
        G[progres per kategori]
        TS[skor & peringkat tim]
    end
    L & T & C & J & K --> S
    S --> P --> R
    S --> G
    S --> TS
    P --> TS
```
