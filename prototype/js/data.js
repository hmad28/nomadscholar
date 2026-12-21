// Data contoh (dummy) untuk demo. Brief mengizinkan data contoh tanpa backend.

export const CATEGORIES = ['technology', 'language', 'leadership'];

// shortcut: kurs dan biaya hidup adalah estimasi contoh, ganti dengan data riset sebelum dipakai sungguhan.
export const DESTINATIONS = [
  {
    code: 'JP', city: 'Tokyo', currency: 'JPY', rate: 108,
    name: { id: 'Jepang', en: 'Japan' },
    cost: { rent: 45000, food: 35000, transport: 8000, other: 15000 },
    scholarships: ['MEXT', 'JASSO'],
    phrase: { text: 'Arigatou gozaimasu', say: 'a-ri-ga-toh go-zai-mas', mean: { id: 'Terima kasih banyak', en: 'Thank you very much' } },
    etiquette: [
      { id: 'Antre dengan tertib dan jangan bicara keras di kereta.', en: 'Queue neatly and keep your voice low on trains.' },
      { id: 'Lepas sepatu saat masuk rumah atau ruangan bertatami.', en: 'Take off your shoes when entering homes or tatami rooms.' },
      { id: 'Terima kartu nama dengan dua tangan, lalu baca sejenak.', en: 'Receive business cards with both hands and read them briefly.' },
    ],
  },
  {
    code: 'DE', city: 'Berlin', currency: 'EUR', rate: 17500,
    name: { id: 'Jerman', en: 'Germany' },
    cost: { rent: 450, food: 250, transport: 50, other: 120 },
    scholarships: ['DAAD', 'Erasmus+'],
    phrase: { text: 'Guten Morgen', say: 'goo-ten mor-gen', mean: { id: 'Selamat pagi', en: 'Good morning' } },
    etiquette: [
      { id: 'Datang tepat waktu. Terlambat 5 menit sudah dianggap tidak sopan.', en: 'Be on time. Five minutes late already feels rude.' },
      { id: 'Pisahkan sampah sesuai warna tempatnya.', en: 'Sort your rubbish by the colour of each bin.' },
      { id: 'Hari Minggu adalah hari tenang: hindari suara bising.', en: 'Sunday is a quiet day: avoid making noise.' },
    ],
  },
  {
    code: 'KR', city: 'Seoul', currency: 'KRW', rate: 12,
    name: { id: 'Korea Selatan', en: 'South Korea' },
    cost: { rent: 450000, food: 400000, transport: 60000, other: 150000 },
    scholarships: ['GKS', 'KOICA'],
    phrase: { text: 'Annyeonghaseyo', say: 'an-nyong-ha-se-yo', mean: { id: 'Halo (sopan)', en: 'Hello (polite)' } },
    etiquette: [
      { id: 'Terima dan beri barang kepada orang yang lebih tua dengan dua tangan.', en: 'Give and receive things from elders with both hands.' },
      { id: 'Tunggu yang paling tua mulai makan lebih dulu.', en: 'Wait for the eldest person to start eating first.' },
      { id: 'Membungkuk ringan saat menyapa adalah tanda hormat.', en: 'A light bow when greeting shows respect.' },
    ],
  },
  {
    code: 'AU', city: 'Melbourne', currency: 'AUD', rate: 10500,
    name: { id: 'Australia', en: 'Australia' },
    cost: { rent: 1100, food: 500, transport: 150, other: 250 },
    scholarships: ['Australia Awards', 'Destination Australia'],
    phrase: { text: "G'day, mate!", say: 'g-day mayt', mean: { id: 'Halo, kawan!', en: 'Hello, friend!' } },
    etiquette: [
      { id: 'Panggil dosen dengan nama depan jika mereka memintanya.', en: 'Call lecturers by first name if they ask you to.' },
      { id: 'Ucapkan "cheers" untuk berterima kasih secara santai.', en: 'Say "cheers" as a casual thank you.' },
      { id: 'Pakai tabir surya: sinar UV di sana sangat kuat.', en: 'Wear sunscreen: UV levels there are very high.' },
    ],
  },
];

export const LEVELS = { 1: { id: 'Mudah', en: 'Easy' }, 2: { id: 'Sedang', en: 'Medium' }, 3: { id: 'Menantang', en: 'Hard' } };

export const MISSIONS = [
  {
    id: 'pelacak-beasiswa', cat: 'technology', level: 1, minutes: 45, points: 50, dest: null, stamp: 'TRACK',
    title: { id: 'Buat Pelacak Beasiswa', en: 'Build a Scholarship Tracker' },
    goal: { id: 'Punya satu tempat rapi untuk mencatat beasiswa incaran, syarat, dan tenggatnya.', en: 'Have one tidy place to log target scholarships, requirements and deadlines.' },
    steps: {
      id: ['Buka Google Sheets atau Excel dan buat kolom: Nama, Negara, Syarat, Tenggat, Status.', 'Cari 3 beasiswa dari daftar negara di NomadScholar.', 'Isi baris untuk tiap beasiswa dan beri warna merah untuk tenggat < 30 hari.', 'Bagikan tautan lembar ke timmu.'],
      en: ['Open Google Sheets or Excel and add columns: Name, Country, Requirements, Deadline, Status.', 'Find 3 scholarships from the NomadScholar country list.', 'Fill one row per scholarship and colour deadlines under 30 days red.', 'Share the sheet link with your team.'],
    },
  },
  {
    id: 'simulasi-biaya', cat: 'technology', level: 2, minutes: 30, points: 60, dest: 'JP', stamp: 'BUDGET', tool: 'budget',
    title: { id: 'Simulasi Biaya Hidup di Luar Negeri', en: 'Simulate Living Costs Abroad' },
    goal: { id: 'Tahu kira-kira berapa biaya hidup sebulan di negara tujuan dan apakah tunjangan beasiswa cukup.', en: 'Know roughly what a month abroad costs and whether a stipend would cover it.' },
    steps: {
      id: ['Pilih negara tujuan di kalkulator di bawah.', 'Atur gaya hidup dan jumlah bulan.', 'Masukkan perkiraan tunjangan beasiswa per bulan.', 'Catat selisihnya di pelacak beasiswamu.'],
      en: ['Pick a destination in the calculator below.', 'Set your lifestyle and number of months.', 'Enter an estimated monthly stipend.', 'Note the gap in your scholarship tracker.'],
    },
  },
  {
    id: 'portofolio-digital', cat: 'technology', level: 3, minutes: 120, points: 100, dest: null, stamp: 'FOLIO',
    title: { id: 'Portofolio Digital Satu Halaman', en: 'One-Page Digital Portfolio' },
    goal: { id: 'Punya satu halaman web berisi profil, prestasi, dan karya untuk dilampirkan di pendaftaran exchange.', en: 'Own a one-page site with your profile, achievements and work to attach to exchange applications.' },
    steps: {
      id: ['Tulis bio singkat 3 kalimat dalam Bahasa Inggris.', 'Kumpulkan 3 prestasi atau karya terbaik beserta fotonya.', 'Buat halaman HTML sederhana atau pakai template kode.', 'Unggah ke GitHub Pages dan simpan tautannya.'],
      en: ['Write a three-sentence bio in English.', 'Collect your 3 best achievements or works with photos.', 'Build a simple HTML page or use a code template.', 'Publish it to GitHub Pages and save the link.'],
    },
  },
  {
    id: 'keamanan-akun', cat: 'technology', level: 1, minutes: 20, points: 40, dest: null, stamp: 'SAFE',
    title: { id: 'Amankan Akun Sebelum Berangkat', en: 'Secure Your Accounts Before Leaving' },
    goal: { id: 'Akun dan dokumen penting aman walau ponsel hilang di negara orang.', en: 'Keep accounts and key documents safe even if your phone gets lost abroad.' },
    steps: {
      id: ['Aktifkan verifikasi dua langkah di email utama.', 'Pindai paspor, kartu pelajar, dan rapor ke folder cloud terkunci.', 'Catat nomor darurat KBRI negara tujuan.'],
      en: ['Turn on two-step verification for your main email.', 'Scan your passport, student card and report card into a locked cloud folder.', 'Save the emergency number of the Indonesian embassy there.'],
    },
  },
  {
    id: 'ungkapan-sapaan', cat: 'language', level: 1, minutes: 15, points: 30, dest: 'KR', stamp: 'HELLO', tool: 'phrases',
    title: { id: 'Kuasai 4 Sapaan Negara Tujuan', en: 'Master 4 Destination Greetings' },
    goal: { id: 'Bisa menyapa teman dari negara lain dengan bahasa mereka sendiri.', en: 'Greet friends from other countries in their own language.' },
    steps: {
      id: ['Baca kartu ungkapan di bawah dan ucapkan keras-keras.', 'Rekam dirimu mengucapkan keempatnya.', 'Kirim satu sapaan ke anggota YEN dari negara lain.'],
      en: ['Read the phrase cards below out loud.', 'Record yourself saying all four.', 'Send one greeting to a YEN member from another country.'],
    },
  },
  {
    id: 'esai-motivasi', cat: 'language', level: 3, minutes: 90, points: 100, dest: null, stamp: 'ESSAY',
    title: { id: 'Draf Esai Motivasi Exchange', en: 'Draft an Exchange Motivation Essay' },
    goal: { id: 'Punya draf esai 250 kata dalam Bahasa Inggris yang siap dipoles.', en: 'Have a 250-word English essay draft ready to polish.' },
    steps: {
      id: ['Jawab: kenapa negara itu, apa yang ingin kamu pelajari, apa yang akan kamu bawa pulang?', 'Tulis draf 250 kata tanpa berhenti mengedit.', 'Minta satu teman tim memberi 2 masukan.', 'Perbaiki dan simpan versi kedua.'],
      en: ['Answer: why that country, what you want to learn, what you will bring home?', 'Write 250 words without stopping to edit.', 'Ask one teammate for 2 pieces of feedback.', 'Revise and save the second version.'],
    },
  },
  {
    id: 'video-perkenalan', cat: 'language', level: 2, minutes: 30, points: 60, dest: null, stamp: 'INTRO',
    title: { id: 'Video Perkenalan 60 Detik Dua Bahasa', en: '60-Second Bilingual Intro Video' },
    goal: { id: 'Berani memperkenalkan diri dalam dua bahasa di depan kamera.', en: 'Feel confident introducing yourself on camera in two languages.' },
    steps: {
      id: ['Tulis naskah: nama, sekolah, hobi, mimpi exchange.', 'Rekam 30 detik Bahasa Indonesia dan 30 detik Bahasa Inggris.', 'Bagikan ke tim lintas sekolahmu.'],
      en: ['Script it: name, school, hobby, exchange dream.', 'Record 30 seconds in Indonesian and 30 in English.', 'Share it with your cross-school team.'],
    },
  },
  {
    id: 'etika-lokal', cat: 'language', level: 1, minutes: 20, points: 40, dest: 'DE', stamp: 'CULTURE', tool: 'etiquette',
    title: { id: 'Kenali Etika Lokal', en: 'Learn Local Etiquette' },
    goal: { id: 'Tidak kaget budaya saat bertemu teman atau tinggal di negara lain.', en: 'Avoid culture shock when meeting friends or living abroad.' },
    steps: {
      id: ['Pilih satu negara pada kartu etika di bawah.', 'Baca ketiga kebiasaannya.', 'Bandingkan dengan kebiasaan di kotamu dan tulis 1 perbedaan.'],
      en: ['Pick one country in the etiquette cards below.', 'Read all three customs.', 'Compare with your hometown and write down 1 difference.'],
    },
  },
  {
    id: 'riset-lomba', cat: 'leadership', level: 2, minutes: 60, points: 70, dest: null, stamp: 'TEAM',
    title: { id: 'Riset Lomba Internasional Bersama Tim', en: 'Research an International Contest as a Team' },
    goal: { id: 'Tim punya satu target lomba internasional dan pembagian peran yang jelas.', en: 'Your team picks one international contest and splits roles clearly.' },
    steps: {
      id: ['Kumpulkan tim dan daftar 3 lomba internasional yang cocok.', 'Pilih satu berdasarkan tenggat dan minat.', 'Bagi peran: ketua, peneliti, desainer.', 'Tulis rencana 2 minggu di pelacak tim.'],
      en: ['Gather your team and list 3 suitable international contests.', 'Pick one based on deadline and interest.', 'Split roles: lead, researcher, designer.', 'Write a two-week plan in the team tracker.'],
    },
  },
  {
    id: 'berbagi-info', cat: 'leadership', level: 2, minutes: 45, points: 80, dest: null, stamp: 'MENTOR',
    title: { id: 'Bagikan Info Beasiswa ke Adik Kelas', en: 'Share Scholarship Tips with Younger Students' },
    goal: { id: 'Ilmu yang kamu kumpulkan bermanfaat juga untuk orang lain.', en: 'Make what you learned useful for others too.' },
    steps: {
      id: ['Siapkan 5 slide dari pelacak beasiswamu.', 'Ajak minimal 5 adik kelas ke sesi 15 menit.', 'Catat 3 pertanyaan yang muncul dan jawabannya.'],
      en: ['Prepare 5 slides from your scholarship tracker.', 'Invite at least 5 younger students to a 15-minute session.', 'Note 3 questions they asked and your answers.'],
    },
  },
  {
    id: 'aksi-lingkungan', cat: 'leadership', level: 3, minutes: 120, points: 120, dest: null, stamp: 'ACTION',
    title: { id: 'Aksi Lingkungan Lintas Sekolah', en: 'Cross-School Environmental Action' },
    goal: { id: 'Memimpin satu aksi nyata kecil di lingkungan bersama tim dari sekolah lain.', en: 'Lead one small real action in your area with a team from other schools.' },
    steps: {
      id: ['Sepakati satu masalah lingkungan di sekitar sekolah.', 'Tentukan aksi 1 jam (bersih-bersih, kampanye, daur ulang).', 'Lakukan aksinya dan ambil foto sebelum dan sesudah.', 'Tulis laporan singkat 100 kata untuk YEN.'],
      en: ['Agree on one environmental problem near your schools.', 'Choose a one-hour action (clean-up, campaign, recycling).', 'Do it and take before-and-after photos.', 'Write a 100-word report for YEN.'],
    },
  },
  {
    id: 'teman-sambut', cat: 'leadership', level: 1, minutes: 20, points: 40, dest: 'AU', stamp: 'BUDDY',
    title: { id: 'Jadi Teman Sambut Anggota Baru', en: 'Be a Welcome Buddy' },
    goal: { id: 'Anggota baru dari sekolah atau negara lain merasa diterima sejak hari pertama.', en: 'New members from other schools or countries feel welcome from day one.' },
    steps: {
      id: ['Pilih satu anggota baru di grup YEN.', 'Sapa dengan bahasa negaranya (lihat kartu ungkapan).', 'Kenalkan dia ke satu misi yang cocok untuknya.'],
      en: ['Pick one new member in the YEN group.', 'Greet them in their language (see phrase cards).', 'Point them to one mission that suits them.'],
    },
  },
];

// Kartu ungkapan harian: sapaan negara tujuan + ungkapan Bahasa Inggris untuk kolaborasi lintas negara.
export const PHRASES = [
  ...DESTINATIONS.map(d => ({ ...d.phrase, lang: d.name })),
  { text: 'Could you say that again, please?', say: 'kud yu sei dat e-gen, pliz', lang: { id: 'Inggris', en: 'English' }, mean: { id: 'Bisa diulangi lagi?', en: 'Polite way to ask someone to repeat' } },
  { text: 'Let me take the lead on this.', say: 'let mi teik de lid on dis', lang: { id: 'Inggris', en: 'English' }, mean: { id: 'Biar saya yang memimpin bagian ini.', en: 'Offering to lead a task' } },
  { text: 'Senang berkenalan denganmu!', say: 'se-nang ber-ke-na-lan de-ngan-mu', lang: { id: 'Indonesia', en: 'Indonesian' }, mean: { id: 'Ungkapan untuk anggota internasional', en: 'Nice to meet you!' } },
];

export const TEAMS = [
  { id: 'garuda', name: 'Garuda Voyagers', schools: ['SMAN 3 Bandung', 'SMK Telkom Malang', 'MAN 2 Makassar'], members: 9, base: 820, growth: 140 },
  { id: 'selat', name: 'Kuala Bridge', schools: ['SMA Negeri 1 Medan', 'SMK Kuala Lumpur (MY)'], members: 7, base: 760, growth: 95 },
  { id: 'nusantara', name: 'Nusantara Navigators', schools: ['SMAN 8 Jakarta', 'MA Al-Hikmah Surabaya'], members: 8, base: 690, growth: 180 },
  { id: 'pacific', name: 'Pacific Pathfinders', schools: ['SMA Kristen Manado', 'Darwin High School (AU)'], members: 6, base: 540, growth: 60 },
  { id: 'rinjani', name: 'Rinjani Rangers', schools: ['SMKN 1 Mataram', 'SMAN 1 Denpasar'], members: 5, base: 410, growth: 120 },
];

export const CHECKLIST = [
  { id: 'paspor', label: { id: 'Paspor masih berlaku > 18 bulan', en: 'Passport valid for 18+ months' } },
  { id: 'cv', label: { id: 'CV satu halaman (Bahasa Inggris)', en: 'One-page CV (English)' } },
  { id: 'rekomendasi', label: { id: 'Surat rekomendasi guru', en: 'Teacher recommendation letter' } },
  { id: 'bahasa', label: { id: 'Sertifikat atau skor tes bahasa', en: 'Language test certificate or score' } },
  { id: 'rapor', label: { id: 'Rapor terjemahan resmi', en: 'Officially translated report card' } },
  { id: 'izin', label: { id: 'Izin orang tua tertulis', en: 'Written parental consent' } },
];

// Data contoh untuk dashboard pengurus: berapa anggota lain yang sudah menyelesaikan tiap misi.
export const COMMUNITY = {
  members: 248,
  activeThisWeek: 131,
  completions: {
    'pelacak-beasiswa': 96, 'simulasi-biaya': 112, 'portofolio-digital': 34, 'keamanan-akun': 88,
    'ungkapan-sapaan': 143, 'esai-motivasi': 41, 'video-perkenalan': 57, 'etika-lokal': 120,
    'riset-lomba': 49, 'berbagi-info': 38, 'aksi-lingkungan': 27, 'teman-sambut': 75,
  },
};
