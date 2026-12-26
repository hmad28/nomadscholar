import type { CultureScenario } from '../types';

export const cultureScenarios: CultureScenario[] = [
  {
    id: 'id-group-discussion',
    countryCode: 'ID',
    situation: {
      id: 'Dalam diskusi kelompok di sekolah, pendapatmu berbeda dari teman.',
      en: 'During a school group discussion, you disagree with a teammate.',
    },
    options: [
      {
        text: {
          id: 'Jelaskan alasanmu dengan tenang, lalu tanyakan pendapat mereka.',
          en: 'Explain your reasoning calmly, then ask what they think.',
        },
        correct: true,
        feedback: {
          id: 'Membahas alasan dan mendengarkan tanggapan menjaga diskusi tetap fokus pada ide.',
          en: 'Sharing reasons and listening keeps the discussion focused on ideas.',
        },
      },
      {
        text: {
          id: 'Potong pembicaraan dan katakan bahwa ide mereka salah.',
          en: 'Interrupt and tell them their idea is wrong.',
        },
        correct: false,
        feedback: {
          id: 'Menyela dapat membuat percakapan terasa pribadi. Tanggapi idenya tanpa merendahkan orangnya.',
          en: 'Interrupting can make the exchange feel personal. Address the idea without putting the person down.',
        },
      },
      {
        text: {
          id: 'Diam saja meski perbedaan itu bisa mengubah rencana kelompok.',
          en: 'Stay silent even though the disagreement could change the group plan.',
        },
        correct: false,
        feedback: {
          id: 'Jika keputusan kelompok terdampak, sampaikan keberatan dengan sopan agar semua bisa mempertimbangkannya.',
          en: 'If the group decision is affected, raise your concern respectfully so everyone can consider it.',
        },
      },
    ],
  },
  {
    id: 'id-food-allergy',
    countryCode: 'ID',
    situation: {
      id: 'Saat kunjungan sekolah, tuan rumah menawarkan makanan yang mungkin mengandung bahan pemicu alergimu.',
      en: 'During a school visit, your host offers food that may contain an ingredient you are allergic to.',
    },
    options: [
      {
        text: {
          id: 'Jelaskan alergimu dengan sopan dan tanyakan bahan makanannya.',
          en: 'Explain your allergy politely and ask about the ingredients.',
        },
        correct: true,
        feedback: {
          id: 'Menyampaikan kebutuhan dengan jelas membantu tuan rumah merespons dan menghindari risiko yang tidak perlu.',
          en: 'Clearly sharing your needs helps the host respond and avoids unnecessary risk.',
        },
      },
      {
        text: {
          id: 'Makan saja agar tidak menolak tawaran.',
          en: 'Eat it anyway so you do not have to refuse the offer.',
        },
        correct: false,
        feedback: {
          id: 'Keselamatan lebih penting daripada menerima makanan. Kamu dapat menjelaskan kebutuhanmu dengan ramah.',
          en: 'Your safety matters more than accepting the food. You can explain your needs kindly.',
        },
      },
      {
        text: {
          id: 'Tolak tanpa penjelasan lalu tinggalkan percakapan.',
          en: 'Decline without explanation and leave the conversation.',
        },
        correct: false,
        feedback: {
          id: 'Kamu berhak menolak makanan, tetapi penjelasan singkat dapat membantu tuan rumah memahami kebutuhanmu.',
          en: 'You can decline the food, but a brief explanation can help your host understand your needs.',
        },
      },
    ],
  },
  {
    id: 'jp-formal-introduction',
    countryCode: 'JP',
    situation: {
      id: 'Dalam perkenalan formal di Jepang, seorang guru memberikan kartu nama kepadamu.',
      en: 'During a formal introduction in Japan, a teacher gives you a name card.',
    },
    options: [
      {
        text: {
          id: 'Terima dengan perhatian, baca namanya, lalu ikuti arahan tuan rumah.',
          en: 'Accept it attentively, read the name, and follow the host’s lead.',
        },
        correct: true,
        feedback: {
          id: 'Dalam sebagian perkenalan formal, memberi perhatian pada kartu menunjukkan rasa hormat. Ikuti kebiasaan tuan rumah.',
          en: 'In some formal introductions, giving the card attention shows respect. Follow your host’s cues.',
        },
      },
      {
        text: {
          id: 'Langsung masukkan kartu ke saku tanpa melihatnya.',
          en: 'Put the card away without looking at it.',
        },
        correct: false,
        feedback: {
          id: 'Menyempatkan diri membaca nama dapat menunjukkan perhatian dalam perkenalan formal.',
          en: 'Taking a moment to read the name can show attentiveness in a formal introduction.',
        },
      },
      {
        text: {
          id: 'Letakkan kartu di meja lalu tumpuk dengan barang lain.',
          en: 'Place the card on the table and cover it with other items.',
        },
        correct: false,
        feedback: {
          id: 'Jika kartu perlu diletakkan, jagalah agar tetap terlihat dan tidak tertindih.',
          en: 'If you need to set the card down, keep it visible and avoid covering it.',
        },
      },
    ],
  },
  {
    id: 'jp-train-etiquette',
    countryCode: 'JP',
    situation: {
      id: 'Di kereta yang ramai di Tokyo, temanmu ingin memutar audio dari ponsel.',
      en: 'On a crowded train in Tokyo, your friend wants to play audio from a phone.',
    },
    options: [
      {
        text: {
          id: 'Sarankan memakai headphone dan menjaga volume tetap rendah.',
          en: 'Suggest using headphones and keeping the volume low.',
        },
        correct: true,
        feedback: {
          id: 'Menjaga suara pribadi tetap rendah membantu menghormati ruang bersama. Perhatikan juga tanda dan arahan setempat.',
          en: 'Keeping personal audio quiet helps respect shared space. Also follow local signs and guidance.',
        },
      },
      {
        text: {
          id: 'Naikkan volume agar audio tetap terdengar di tengah keramaian.',
          en: 'Turn up the volume so the audio can be heard over the crowd.',
        },
        correct: false,
        feedback: {
          id: 'Suara keras dapat mengganggu orang lain di ruang bersama.',
          en: 'Loud audio can disturb others in a shared space.',
        },
      },
      {
        text: {
          id: 'Anggap semua penumpang nyaman dengan aturan yang sama tanpa memeriksa tanda.',
          en: 'Assume every passenger follows the same expectations without checking signs.',
        },
        correct: false,
        feedback: {
          id: 'Kebiasaan bisa berbeda menurut tempat dan situasi; perhatikan petunjuk yang tersedia.',
          en: 'Expectations can vary by place and situation; check the guidance available.',
        },
      },
    ],
  },
  {
    id: 'gb-email-question',
    countryCode: 'GB',
    situation: {
      id: 'Kamu perlu menanyakan syarat kegiatan kepada koordinator sekolah di Inggris lewat email.',
      en: 'You need to ask a school programme coordinator in the UK about an eligibility requirement by email.',
    },
    options: [
      {
        text: {
          id: 'Gunakan sapaan yang sesuai, tanyakan hal spesifik, lalu tutup dengan nama.',
          en: 'Use an appropriate greeting, ask a specific question, and sign your name.',
        },
        correct: true,
        feedback: {
          id: 'Email yang ringkas dan jelas memudahkan penerima memahami pertanyaan dan membalasnya.',
          en: 'A concise, clear email helps the recipient understand and answer your question.',
        },
      },
      {
        text: {
          id: 'Kirim satu kata saja tanpa konteks atau identitas.',
          en: 'Send a one-word message without context or your name.',
        },
        correct: false,
        feedback: {
          id: 'Tanpa konteks, penerima mungkin tidak tahu program atau syarat yang kamu maksud.',
          en: 'Without context, the recipient may not know which programme or requirement you mean.',
        },
      },
      {
        text: {
          id: 'Tulis seluruh pesan dengan huruf kapital agar terlihat mendesak.',
          en: 'Write the whole message in capital letters to make it seem urgent.',
        },
        correct: false,
        feedback: {
          id: 'Huruf kapital penuh dapat terbaca seperti berteriak. Sampaikan urgensi dengan kalimat yang sopan dan jelas.',
          en: 'All-capital text can read as shouting. Explain urgency in a polite, clear sentence.',
        },
      },
    ],
  },
  {
    id: 'gb-event-queue',
    countryCode: 'GB',
    situation: {
      id: 'Kamu tiba di acara kampus di Inggris dan belum yakin di mana antrean dimulai.',
      en: 'You arrive at a campus event in the UK and are unsure where the queue starts.',
    },
    options: [
      {
        text: {
          id: 'Periksa tanda atau tanyakan dengan sopan kepada orang di sekitar.',
          en: 'Check for signs or politely ask someone nearby.',
        },
        correct: true,
        feedback: {
          id: 'Bertanya membantu menemukan urutan yang benar tanpa membuat asumsi tentang orang lain.',
          en: 'Asking helps you find the right place without making assumptions about others.',
        },
      },
      {
        text: {
          id: 'Masuk ke bagian depan karena tidak melihat awal antrean.',
          en: 'Join at the front because you cannot see where the queue starts.',
        },
        correct: false,
        feedback: {
          id: 'Sebaiknya pastikan posisi antrean terlebih dahulu agar orang yang sudah menunggu tidak terlewati.',
          en: 'Check the queue first so you do not pass people who have already been waiting.',
        },
      },
      {
        text: {
          id: 'Berdiri di belakang orang yang tampak paling sibuk tanpa bertanya.',
          en: 'Stand behind the busiest-looking person without asking.',
        },
        correct: false,
        feedback: {
          id: 'Tanda atau pertanyaan singkat lebih dapat diandalkan daripada menebak siapa yang sedang mengantre.',
          en: 'A sign or a quick question is more reliable than guessing who is in the queue.',
        },
      },
    ],
  },
  {
    id: 'sg-language-choice',
    countryCode: 'SG',
    situation: {
      id: 'Dalam kelompok sekolah di Singapura, anggota tim menggunakan beberapa bahasa dan ada anggota baru.',
      en: 'In a school group in Singapore, teammates use several languages and a new member has joined.',
    },
    options: [
      {
        text: {
          id: 'Tanyakan bahasa yang paling nyaman bagi semua, lalu pastikan anggota baru dapat mengikuti.',
          en: 'Ask which language works for everyone and make sure the new member can follow.',
        },
        correct: true,
        feedback: {
          id: 'Memeriksa pilihan bahasa membantu semua orang ikut berkontribusi; jangan menganggap preferensi seseorang.',
          en: 'Checking language preferences helps everyone contribute; do not assume what someone prefers.',
        },
      },
      {
        text: {
          id: 'Anggap setiap orang memahami slang yang sama.',
          en: 'Assume everyone understands the same slang.',
        },
        correct: false,
        feedback: {
          id: 'Slang dapat berbeda antar kelompok. Bahasa yang jelas membuat diskusi lebih mudah diikuti.',
          en: 'Slang varies between groups. Clear language makes the discussion easier to follow.',
        },
      },
      {
        text: {
          id: 'Tiru aksen anggota tim untuk mencairkan suasana.',
          en: 'Imitate a teammate’s accent to break the ice.',
        },
        correct: false,
        feedback: {
          id: 'Meniru aksen bisa terasa mengejek. Bangun suasana dengan pertanyaan yang ramah.',
          en: 'Imitating an accent can feel mocking. Build rapport with a friendly question instead.',
        },
      },
    ],
  },
  {
    id: 'sg-shared-meal',
    countryCode: 'SG',
    situation: {
      id: 'Di acara kelompok di Singapura, kamu membantu memilih makanan untuk dibagikan.',
      en: 'At a group event in Singapore, you are helping choose food to share.',
    },
    options: [
      {
        text: {
          id: 'Tanyakan kebutuhan atau pantangan makanan anggota sebelum memesan.',
          en: 'Ask about dietary needs or restrictions before ordering.',
        },
        correct: true,
        feedback: {
          id: 'Bertanya langsung menghormati kebutuhan tiap orang tanpa menebak berdasarkan latar belakangnya.',
          en: 'Asking directly respects each person’s needs without guessing from their background.',
        },
      },
      {
        text: {
          id: 'Pilih makanan untuk semua berdasarkan asumsi tentang kebiasaan mereka.',
          en: 'Choose for everyone based on assumptions about their habits.',
        },
        correct: false,
        feedback: {
          id: 'Kebutuhan makan bersifat pribadi. Tanyakan pilihan setiap orang daripada menggeneralisasi.',
          en: 'Dietary needs are personal. Ask each person instead of generalising.',
        },
      },
      {
        text: {
          id: 'Pesan dulu lalu minta anggota yang tidak cocok untuk tidak ikut makan.',
          en: 'Order first, then tell anyone with a restriction not to eat.',
        },
        correct: false,
        feedback: {
          id: 'Memeriksa kebutuhan lebih awal memberi kelompok kesempatan memilih pilihan yang lebih inklusif.',
          en: 'Checking needs early gives the group a chance to choose more inclusive options.',
        },
      },
    ],
  },
];
