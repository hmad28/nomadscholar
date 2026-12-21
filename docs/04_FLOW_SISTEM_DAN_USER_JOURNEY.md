# 04. FLOW SISTEM & USER JOURNEY

## 1. Sitemap

```mermaid
flowchart TD
    Home["/ Beranda<br/>Peta Peluang · Frasa Hari Ini"]
    Explore["/explore<br/>Peluang & Action Track"]
    Track["/tracks/:id<br/>Detail Action Track"]
    Dossier["/dossier<br/>Scholar Dossier"]
    Squads["/squads<br/>Study Squad"]
    About["/about<br/>Tentang YEN"]

    Home -- "klik negara di peta" --> Explore
    Explore --> Track
    Home --> Dossier
    Home --> Squads
    Home --> About
    Track -- "Claim Visa Stamp" --> Dossier
    Dossier -- "Gabung squad" --> Squads
```

**Elemen global (selalu ada):**
- **Navbar:** logo NomadScholar, link navigasi, toggle `ID | EN`, indikator XP mini.
- **Mobile Bottom Nav:** Beranda, Explore, Dossier, Squad, Tentang.

## 2. Alur Pengguna Utama (wajib bisa didemokan dari awal sampai akhir)

Alur 5 langkah dari brief (**Masuk → Pilih misi → Kerjakan → Dapat stempel → Lihat progres**) tetap utuh:

| Langkah brief | Di NomadScholar |
| :--- | :--- |
| 1. Masuk | Buka `/`, isi profil singkat (nama, sekolah, bahasa, minat) atau langsung *Mulai Jelajah* |
| 2. Pilih misi | Klik **Jepang** di Peta Peluang → `/explore` terfilter → pilih Action Track *Simulasi Biaya Hidup Tokyo* |
| 3. Kerjakan | Di `/tracks/:id`: coba Kalkulator Biaya Hidup, centang semua langkah |
| 4. Dapat stempel | Klik **Claim Visa Stamp** → animasi stempel + toast "+150 XP" |
| 5. Lihat progres | `/dossier`: stempel baru, Readiness Score peluang Jepang naik, progres kategori naik → `/squads`: gabung squad, skor squad naik |

```mermaid
flowchart LR
    A([Buka /]) --> B{Sudah punya<br/>profil?}
    B -- Belum --> C["Onboarding:<br/>nama, sekolah, bahasa, minat"]
    B -- Sudah --> D
    C --> D["Peta Peluang:<br/>klik Jepang"]
    D --> E["/explore<br/>terfilter JP"]
    E --> F["/tracks/:id"]
    F --> G["Kalkulator Biaya<br/>atau Culture Coach"]
    G --> H{"Semua langkah<br/>dicentang?"}
    H -- Belum --> G
    H -- Ya --> I["Claim Visa Stamp"]
    I --> J[["Toast: +XP, Readiness naik"]]
    J --> K["/dossier"]
    K --> L["/squads<br/>gabung, skor naik"]
```

```mermaid
journey
    title Perjalanan seorang pelajar di NomadScholar
    section Masuk
      Buka beranda dan lihat peta peluang: 5: Pelajar
      Isi profil dan pilih bahasa: 4: Pelajar
    section Pilih
      Klik Jepang di peta: 5: Pelajar
      Pilih Action Track budget: 5: Pelajar
    section Kerjakan
      Hitung biaya hidup Tokyo: 4: Pelajar
      Centang semua langkah: 4: Pelajar
    section Dapat stempel
      Claim Visa Stamp dan dapat XP: 5: Pelajar
    section Lihat progres
      Cek Readiness Score di Dossier: 5: Pelajar
      Gabung squad dan lihat peringkat: 5: Pelajar, Squad
```

## 3. Status Sebuah Action Track

```mermaid
stateDiagram-v2
    [*] --> BelumDimulai
    BelumDimulai --> SedangDikerjakan: centang langkah pertama
    SedangDikerjakan --> SedangDikerjakan: centang / batal centang
    SedangDikerjakan --> SiapKlaim: semua langkah dicentang
    SiapKlaim --> SedangDikerjakan: batal centang satu langkah
    SiapKlaim --> Selesai: Claim Visa Stamp
    Selesai --> [*]
    note right of Selesai
        trackId masuk completedTrackIds,
        XP dan Visa Stamp bertambah,
        Readiness Score dihitung ulang
    end note
```

## 4. State Management (`localStorage`)

Semua perubahan disimpan di satu objek dengan key `nomadscholar_state_v1`:
- Ganti bahasa → update `language` (`'id' | 'en'`) → semua komponen di-render ulang lewat React Context.
- Centang langkah → update `checkedStepIds[trackId]`.
- Selesaikan track → tambah ke `completedTrackIds` → XP, progres kategori, dan Readiness Score dihitung ulang (*derived state*).
- Bookmark peluang → update `bookmarkedOpportunityIds`.
- Centang dokumen → update `completedChecklistIds`.
- Gabung squad → simpan `joinedSquadId` → di `/squads`, skor squad tersebut ditambah XP pengguna.

```mermaid
flowchart LR
    subgraph Aksi
        L[setLanguage]
        T[toggleStep]
        C[completeTrack]
        B[toggleBookmark]
        K[toggleChecklist]
        J[joinSquad]
    end
    S[("UserState<br/>nomadscholar_state_v1")]
    subgraph Derived["Derived state (dihitung, tidak disimpan)"]
        XP[totalXp]
        R[rank / level]
        G[progres per kategori]
        RS[Readiness Score]
        SQ[skor & peringkat squad]
    end
    L & T & C & B & K & J --> S
    S --> XP --> R
    S --> G
    S --> RS
    XP --> SQ
```
