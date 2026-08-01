import { Bagian, Chapter } from '../types/nikmat';

export const BAGIAN_LIST: Bagian[] = [
  {
    id: 1,
    title: "BAGIAN I",
    subtitle: "NIKMAT KEIMANAN, KEHIDUPAN, DAN DIRI MANUSIA",
    chapterRange: "Bab 1 - Bab 5 (Nikmat 1 - 100)",
    color: "from-emerald-600 to-teal-700",
    badgeBg: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
    badgeText: "Keimanan & Diri",
    iconName: "Heart"
  },
  {
    id: 2,
    title: "BAGIAN II",
    subtitle: "NIKMAT KELUARGA, REZEKI, DAN KEHIDUPAN SOSIAL",
    chapterRange: "Bab 6 - Bab 10 (Nikmat 101 - 200)",
    color: "from-blue-600 to-indigo-700",
    badgeBg: "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300",
    badgeText: "Sosial & Rezeki",
    iconName: "Users"
  },
  {
    id: 3,
    title: "BAGIAN III",
    subtitle: "NIKMAT KEBUTUHAN HIDUP DAN KEMUDAHAN",
    chapterRange: "Bab 11 - Bab 15 (Nikmat 201 - 300)",
    color: "from-cyan-600 to-sky-700",
    badgeBg: "bg-cyan-100 text-cyan-800 dark:bg-cyan-900/40 dark:text-cyan-300",
    badgeText: "Kebutuhan Hidup",
    iconName: "Home"
  },
  {
    id: 4,
    title: "BAGIAN IV",
    subtitle: "NIKMAT KEKUATAN HATI DAN PERBAIKAN DIRI",
    chapterRange: "Bab 16 - Bab 20 (Nikmat 301 - 400)",
    color: "from-amber-600 to-orange-700",
    badgeBg: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
    badgeText: "Kekuatan Hati",
    iconName: "Shield"
  },
  {
    id: 5,
    title: "BAGIAN V",
    subtitle: "NIKMAT IBADAH DAN KEDEKATAN KEPADA ALLAH",
    chapterRange: "Bab 21 - Bab 26 (Nikmat 401 - 520)",
    color: "from-purple-600 to-violet-700",
    badgeBg: "bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300",
    badgeText: "Ibadah & Muhasabah",
    iconName: "Moon"
  },
  {
    id: 6,
    title: "BAGIAN VI",
    subtitle: "NIKMAT AKHLAK, KETENANGAN, DAN PENGENDALIAN DIRI",
    chapterRange: "Bab 27 - Bab 30 (Nikmat 521 - 600)",
    color: "from-rose-600 to-pink-700",
    badgeBg: "bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300",
    badgeText: "Akhlak & Emosi",
    iconName: "Smile"
  },
  {
    id: 7,
    title: "BAGIAN VII",
    subtitle: "NIKMAT KARYA, KEINDAHAN, DAN PEMULIHAN DIRI",
    chapterRange: "Bab 31 - Bab 36 (Nikmat 601 - 720)",
    color: "from-fuchsia-600 to-purple-700",
    badgeBg: "bg-fuchsia-100 text-fuchsia-800 dark:bg-fuchsia-900/40 dark:text-fuchsia-300",
    badgeText: "Karya & Pemulihan",
    iconName: "Sparkles"
  },
  {
    id: 8,
    title: "BAGIAN VIII",
    subtitle: "NIKMAT PELAYANAN, EKONOMI, DAN SUMBER KEHIDUPAN",
    chapterRange: "Bab 37 - Bab 42 (Nikmat 721 - 840)",
    color: "from-green-600 to-emerald-700",
    badgeBg: "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300",
    badgeText: "Ekonomi & Pangan",
    iconName: "TrendingUp"
  },
  {
    id: 9,
    title: "BAGIAN IX",
    subtitle: "NIKMAT NEGERI, MASYARAKAT, DAN WARISAN KEHIDUPAN",
    chapterRange: "Bab 43 - Bab 46 (Nikmat 841 - 920)",
    color: "from-teal-600 to-cyan-700",
    badgeBg: "bg-teal-100 text-teal-800 dark:bg-teal-900/40 dark:text-teal-300",
    badgeText: "Negeri & Budaya",
    iconName: "Globe"
  },
  {
    id: 10,
    title: "BAGIAN X",
    subtitle: "NIKMAT PERJALANAN HIDUP DAN KESADARAN BERSYUKUR",
    chapterRange: "Bab 47 - Bab 50 (Nikmat 921 - 1000)",
    color: "from-yellow-600 to-amber-700",
    badgeBg: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300",
    badgeText: "Kesadaran Syukur",
    iconName: "Sun"
  }
];

export const CHAPTERS: Chapter[] = [
  // --- BAGIAN I ---
  {
    id: 1,
    bagianId: 1,
    bagianTitle: "BAGIAN I : NIKMAT KEIMANAN, KEHIDUPAN, DAN DIRI MANUSIA",
    title: "Nikmat Iman dan Islam",
    range: "Nikmat ke-1 sampai dengan Nikmat ke-20",
    startNikmat: 1,
    endNikmat: 20,
    description: "Merenungi hidayah terbesar yang Allah anugerahkan di dalam hati, ketenangan berserah diri, dan keindahan memeluk tauhid.",
    media: {
      ebook: "https://drive.google.com/file/d/1fhGD81jy84p7TGqbSDAImEszKnsn7D0E/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1yODcS34vWwc3KzBgc-umZ5cH2BnWl4MU/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1C7k9zU7GJapiIR8a1S7jDh4Gin3NP2MZ/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1kNVMs3sQkPqRbX8AkMKqWwPbhB8Rxb5d/view?usp=sharing"
    }
  },
  {
    id: 2,
    bagianId: 1,
    bagianTitle: "BAGIAN I : NIKMAT KEIMANAN, KEHIDUPAN, DAN DIRI MANUSIA",
    title: "Nikmat Kehidupan, Umur, dan Waktu",
    range: "Nikmat ke-21 sampai dengan Nikmat ke-40",
    startNikmat: 21,
    endNikmat: 40,
    description: "Setiap tarikan napas dan detik yang berlalu adalah kesempatan baru untuk memperbaiki diri dan mengumpulkan bekal abadi.",
    media: {
      ebook: "https://drive.google.com/file/d/11W9mYleJXwpaYruG0_G7h7__UVVaME9J/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1hv8vjTCYMzZ3j4lX8Yg2StixlollGp7T/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1mcyGO01Be_sDGSq-dlJDFOhVTy-xIyvL/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1Jt27EeZDuAGgSUgK9RGWb0Ja0lWoLcjp/view?usp=sharing"
    }
  },
  {
    id: 3,
    bagianId: 1,
    bagianTitle: "BAGIAN I : NIKMAT KEIMANAN, KEHIDUPAN, DAN DIRI MANUSIA",
    title: "Nikmat Tubuh dan Kesehatan",
    range: "Nikmat ke-41 sampai dengan Nikmat ke-60",
    startNikmat: 41,
    endNikmat: 60,
    description: "Keajaiban sistem organ, kesempurnaan bentuk fisik, dan mahkota kesehatan yang kerap terlupa saat kita bugar.",
    media: {
      ebook: "https://drive.google.com/file/d/1wLsbG6kctrvDurledVYM7QvYx-YIEzdp/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1y4kpXAShZCHJ3SqlqKY2CTaQHjSCdgpn/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1qwV4egi7ULndUEFxlCbMWjeJDrieqYO8/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1oDNI7W48n91-0FocmoQRIYidmzLibVJA/view?usp=sharing"
    }
  },
  {
    id: 4,
    bagianId: 1,
    bagianTitle: "BAGIAN I : NIKMAT KEIMANAN, KEHIDUPAN, DAN DIRI MANUSIA",
    title: "Nikmat Pancaindra dan Kemampuan Merasakan",
    range: "Nikmat ke-61 sampai dengan Nikmat ke-80",
    startNikmat: 61,
    endNikmat: 80,
    description: "Mata untuk melihat keagungan alam, telinga untuk mendengar nasehat, serta indra perasa yang menghidupkan makna dunia.",
    media: {
      ebook: "https://drive.google.com/file/d/19kVnvrBi95jxUEazs6t0YQ-wrKixuBWl/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1YKfq0ygtm84blfDFq0JGHpOnC1MACRNC/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1KHqYGrhOLu9iao6RvYL0RIZUVo6QAASy/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1ds_DU0vyb7zjOPU0s5mtbJOOlMeW5a-d/view?usp=sharing"
    }
  },
  {
    id: 5,
    bagianId: 1,
    bagianTitle: "BAGIAN I : NIKMAT KEIMANAN, KEHIDUPAN, DAN DIRI MANUSIA",
    title: "Nikmat Akal, Pikiran, dan Ilmu Pengetahuan",
    range: "Nikmat ke-81 sampai dengan Nikmat ke-100",
    startNikmat: 81,
    endNikmat: 100,
    description: "Karunia akal yang membedakan manusia dari makhluk lain, kemampuan berfikir, merenung, dan menyerap ilmu pengetahuan.",
    media: {
      ebook: "https://drive.google.com/file/d/1wyPj2iGILSgjE1RExpF1VLLvlEE1LqN3/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1nyw9llaPihV6bKLaJcrKxecVcK3op5qy/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1YpTaxqW_Px07jYc3-ODGl7ejlS30vrga/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1JbxA5VwGRZo9G6izRfx5QU_k_dzH3ayO/view?usp=sharing"
    }
  },

  // --- BAGIAN II ---
  {
    id: 6,
    bagianId: 2,
    bagianTitle: "BAGIAN II : NIKMAT KELUARGA, REZEKI, DAN KEHIDUPAN SOSIAL",
    title: "Nikmat Keluarga dan Kasih Sayang",
    range: "Nikmat ke-101 sampai dengan Nikmat ke-120",
    startNikmat: 101,
    endNikmat: 120,
    description: "Kehangatan orang tua, cinta pasangan, tawa anak-anak, serta ikatan darah yang menjadi pelukan pertama saat kita lelah.",
    media: {
      ebook: "https://drive.google.com/file/d/1LoRd5BD7YWyi8fUdjxbPbSZFCtsU-0p5/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1A44w7Cc1w-GLICb_YEhRs4aF1AaKDg_r/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1435ugUA3a9ujjNbf-fnzYSkfaif8GjPU/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1d0IvGMNS2eZkocrTulAlN2ShPCpKN2_X/view?usp=sharing"
    }
  },
  {
    id: 7,
    bagianId: 2,
    bagianTitle: "BAGIAN II : NIKMAT KELUARGA, REZEKI, DAN KEHIDUPAN SOSIAL",
    title: "Nikmat Rezeki, Pekerjaan, dan Kecukupan",
    range: "Nikmat ke-121 sampai dengan Nikmat ke-140",
    startNikmat: 121,
    endNikmat: 140,
    description: "Pintu-pintu ikhtiar yang Allah bukakan, rezeki halal yang menenteramkan, dan rasa cukup yang menjauhkan dari keserakahan.",
    media: {
      ebook: "https://drive.google.com/file/d/1pPmpynhb3kYBsQu-QGXTF2gfqY3crHHT/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1OeCcvllpCXsHtdG7PDE0gy-ewoBu51I2/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1aA3zJUvFnpmu1CUVqZWP4AVaTedpF2G0/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/12x94S5zwaScdXTodqmR8tInyFhRyq-lh/view?usp=sharing"
    }
  },
  {
    id: 8,
    bagianId: 2,
    bagianTitle: "BAGIAN II : NIKMAT KELUARGA, REZEKI, DAN KEHIDUPAN SOSIAL",
    title: "Nikmat Persahabatan, Tetangga, dan Kehidupan Sosial",
    range: "Nikmat ke-141 sampai dengan Nikmat ke-160",
    startNikmat: 141,
    endNikmat: 160,
    description: "Sahabat yang mengingatkan pada kebaikan, tetangga yang saling menjaga, dan lingkungan sosial yang rukun.",
    media: {
      ebook: "https://drive.google.com/file/d/1FaMF62eIlQreZ9t7l1n8o_TzFqTcSwuK/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1EQwMTatzeQsYWo40C8Ykdnwqe5fN6ig8/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1HUFOPnzmD-4PfBpbKmscrZ3YrUBiG1kg/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1y_hfeVea8BmvBmNBoIgWwgGZFv-YvzzA/view?usp=sharing"
    }
  },
  {
    id: 9,
    bagianId: 2,
    bagianTitle: "BAGIAN II : NIKMAT KELUARGA, REZEKI, DAN KEHIDUPAN SOSIAL",
    title: "Nikmat Alam, Bumi, dan Lingkungan",
    range: "Nikmat ke-161 sampai dengan Nikmat ke-180",
    startNikmat: 161,
    endNikmat: 180,
    description: "Udara bersih yang gratis kita hirup, hamparan hijau, air jernih, dan ekosistem bumi yang diciptakan seimbang untuk manusia.",
    media: {
      ebook: "https://drive.google.com/file/d/1UUwbMsLsl35byeZNCuBFxD6RL-7SWmZ8/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1MG2pk9CnfThrDw5BbLcnhtorQol5L6aG/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1T4wygu8qtiB6g32StFpAuiPpfsSKIEWa/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1nE6kF0PLqvyvCxfth5-ThkCHcwoMtvPf/view?usp=sharing"
    }
  },
  {
    id: 10,
    bagianId: 2,
    bagianTitle: "BAGIAN II : NIKMAT KELUARGA, REZEKI, DAN KEHIDUPAN SOSIAL",
    title: "Nikmat Makanan, Minuman, dan Kecukupan Pangan",
    range: "Nikmat ke-181 sampai dengan Nikmat ke-200",
    startNikmat: 181,
    endNikmat: 200,
    description: "Kelezatan hidangan setiap hari, air minum yang membasahi tenggorokan, dan keberkahan pangan yang menjaga tenaga kita.",
    media: {
      ebook: "https://drive.google.com/file/d/11OGa2-6qpBYeoyye66BhBhsAZNfPbAMj/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1PKUog7ACWRWWJ4eTixHvTkJrbv-zZ5u_/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1Z9Io31SyvYbWvtjEUq1igk1QyNM_vZfZ/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1acDcZRT9YEsD5SFvE8G5mgyw_6TTLVlP/view?usp=sharing"
    }
  },

  // --- BAGIAN III ---
  {
    id: 11,
    bagianId: 3,
    bagianTitle: "BAGIAN III : NIKMAT KEBUTUHAN HIDUP DAN KEMUDAHAN",
    title: "Nikmat Tempat Tinggal, Pakaian, dan Perlindungan",
    range: "Nikmat ke-201 sampai dengan Nikmat ke-220",
    startNikmat: 201,
    endNikmat: 220,
    description: "Rumah sebagai tempat bernaung dari panas dan hujan, pakaian yang menutup aurat dan menghias diri, serta rasa aman.",
    media: {
      ebook: "https://drive.google.com/file/d/1wqGTL0z3SzMfIwpNDzV6zMveBWRPDX6f/view?usp=sharing",
      slide: "https://drive.google.com/file/d/15Xb0aFAYyugsRYm3UcVCDYprlgdKQ9Db/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1TFGhtMkWSFdbgkyR102__BgHlvX_9O09/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1OOV1gL25SfsqD9B8g43T6BPCr2R1Gns4/view?usp=sharing"
    }
  },
  {
    id: 12,
    bagianId: 3,
    bagianTitle: "BAGIAN III : NIKMAT KEBUTUHAN HIDUP DAN KEMUDAHAN",
    title: "Nikmat Perjalanan, Kendaraan, dan Kemudahan Bergerak",
    range: "Nikmat ke-221 sampai dengan Nikmat ke-240",
    startNikmat: 221,
    endNikmat: 240,
    description: "Kemudahan transportasi modern, sarana jalan yang menghubungkan silaturahmi, dan kenikmatan melangkah dengan bebas.",
    media: {
      ebook: "https://drive.google.com/file/d/1owLCAceCojJxnuV8e-1FyPad9SUBZfHA/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1f3VEZbjnqWxpFVE4nvItSpLKiiGMwH6C/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1YZEaberMLdYRROYq5eUdtydVc5KrTrOa/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1WpWyHqlMjp_ObCRrBcqQWKsUWR48tO8D/view?usp=sharing"
    }
  },
  {
    id: 13,
    bagianId: 3,
    bagianTitle: "BAGIAN III : NIKMAT KEBUTUHAN HIDUP DAN KEMUDAHAN",
    title: "Nikmat Komunikasi, Teknologi, dan Kemudahan Informasi",
    range: "Nikmat ke-241 sampai dengan Nikmat ke-260",
    startNikmat: 241,
    endNikmat: 260,
    description: "Teknologi yang mendekatkan jarak, akses ilmu pengetahuan di ujung jari, serta kemudahan menyebarkan kebaikan.",
    media: {
      ebook: "https://drive.google.com/file/d/1dSRBrsOq_zemS5JP_MFAiKSXP-bB6sPz/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1-fUJFU5GhZ0tGY5j1LeZINfTlB1yUjP6/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1HuVD9iKIzhIyVyJ4GF-VWao8dbdZIx9G/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1yMgpGYNslZfP7rWRNvB2V_Vmcxq3aY8I/view?usp=sharing"
    }
  },
  {
    id: 14,
    bagianId: 3,
    bagianTitle: "BAGIAN III : NIKMAT KEBUTUHAN HIDUP DAN KEMUDAHAN",
    title: "Nikmat Pendidikan, Guru, dan Kesempatan Belajar",
    range: "Nikmat ke-261 sampai dengan Nikmat ke-280",
    startNikmat: 261,
    endNikmat: 280,
    description: "Jasa para guru yang menerangi kebodohan, majelis ilmu yang memberkahi, dan buku-buku yang membuka wawasan.",
    media: {
      ebook: "https://drive.google.com/file/d/14jIWQUBdIgnTH9tojbWVjb06LqrfKdgF/view?usp=sharing",
      slide: "https://drive.google.com/file/d/18mKAkh7zD2yUvWjAOiCMTg0kFAjOk_hV/view?usp=sharing",
      audio: "https://drive.google.com/file/d/15u5NnFbG-VVykua0W7NFc-r0HnPvImCP/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1NpwDZef1cJMrTEAaqhbrkmiTNiwX-4Ux/view?usp=sharing"
    }
  },
  {
    id: 15,
    bagianId: 3,
    bagianTitle: "BAGIAN III : NIKMAT KEBUTUHAN HIDUP DAN KEMUDAHAN",
    title: "Nikmat Kesempatan Berbuat Baik, Menolong, dan Berbagi",
    range: "Nikmat ke-281 sampai dengan Nikmat ke-300",
    startNikmat: 281,
    endNikmat: 300,
    description: "Kemampuan untuk mengulurkan tangan bagi yang membutuhkan, indahnya sedekah, dan kebahagiaan saat membahagiakan orang lain.",
    media: {
      ebook: "https://drive.google.com/file/d/1d7Z58_xxRH00B0V7U4qMoRRvpR17ojHy/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1mxQnJgydOTM5PSnRyAhWVt9L8eYZpcox/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1_9HAE7Zr0uklNchoODbXp-K77rlPMhqw/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1oFYSkE2odoD5jfb1tCcEw7RuLK0Z_MLW/view?usp=sharing"
    }
  },

  // --- BAGIAN IV ---
  {
    id: 16,
    bagianId: 4,
    bagianTitle: "BAGIAN IV : NIKMAT KEKUATAN HATI DAN PERBAIKAN DIRI",
    title: "Nikmat Kesabaran, Keteguhan, dan Kemampuan Menghadapi Ujian",
    range: "Nikmat ke-301 sampai dengan Nikmat ke-320",
    startNikmat: 301,
    endNikmat: 320,
    description: "Kekuatan batin untuk berdiri tegak di tengah badai ujian, sabar sebagai perisai, dan hikmah di balik setiap cobaan.",
    media: {
      ebook: "https://drive.google.com/file/d/1B9ahOoqWz_-XMIpZZv3SYEliaqqbG25U/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1OPY5OoBtJgYTqMiryntBSIDH527SLLSD/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1W8_ZIvvzlFrGp19mYNluDM6rxAHxYdyY/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/184z14oKv7Mzt3xx77PzPnenWKxaf4htB/view?usp=sharing"
    }
  },
  {
    id: 17,
    bagianId: 4,
    bagianTitle: "BAGIAN IV : NIKMAT KEKUATAN HATI DAN PERBAIKAN DIRI",
    title: "Nikmat Ampunan, Tobat, dan Kesempatan Memperbaiki Diri",
    range: "Nikmat ke-321 sampai dengan Nikmat ke-340",
    startNikmat: 321,
    endNikmat: 340,
    description: "Pintu taubah yang selalu terbuka lebar, rahmat Allah yang melampaui murka-Nya, dan harapan baru setiap kali kita kembali.",
    media: {
      ebook: "https://drive.google.com/file/d/1zl_VreBie5Eujc3Oqe6JeMT86t9AKK19/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1uOxoxmTL-hRHUTQD9zIgnC4SRlICHoTM/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1fj5wMCX3qPApnKN2qMAhdVpLqgtQ1KmW/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1EaBpZTKViEbyET4H0Pk4VhSLWGtYSJ9I/view?usp=sharing"
    }
  },
  {
    id: 18,
    bagianId: 4,
    bagianTitle: "BAGIAN IV : NIKMAT KEKUATAN HATI DAN PERBAIKAN DIRI",
    title: "Nikmat Doa, Harapan, dan Pertolongan Allah",
    range: "Nikmat ke-341 sampai dengan Nikmat ke-360",
    startNikmat: 341,
    endNikmat: 360,
    description: "Senjata mukmin dalam setiap keadaan, keyakinan bahwa Allah senantiasa mendengar bisikan hati yang paling lirih.",
    media: {
      ebook: "https://drive.google.com/file/d/1Fun4FgdupWjNcnM6hIdSFFZDvak3Qbtu/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1hqAQPbCsKjfR1PTTTgcXED2vVqEoLXp0/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1tR7RAbpK6bay9dSpErwWTsTjRfZcCrll/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1DEwIlK5nBH3yqqCDvSYFExuIFYIit0cl/view?usp=sharing"
    }
  },
  {
    id: 19,
    bagianId: 4,
    bagianTitle: "BAGIAN IV : NIKMAT KEKUATAN HATI DAN PERBAIKAN DIRI",
    title: "Nikmat Keberanian, Kepercayaan Diri, dan Ketekunan",
    range: "Nikmat ke-361 sampai dengan Nikmat ke-380",
    startNikmat: 361,
    endNikmat: 380,
    description: "Semangat untuk terus melangkah maju, keberanian mengambil keputusan benar, dan konsistensi dalam ikhtiar.",
    media: {
      ebook: "https://drive.google.com/file/d/15VhpiJSjUMbEXjt1MYG9pnbc98xo84IV/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1-z_5XmY_uQWCWs8BToxqfJisqn9BMMej/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1yYMZddqJ4ay32aULW5dJUqZBDLyE9CKv/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/15rc9d-PoAL4aXu-NOEGOhlXnnb5PZ_bk/view?usp=sharing"
    }
  },
  {
    id: 20,
    bagianId: 4,
    bagianTitle: "BAGIAN IV : NIKMAT KEKUATAN HATI DAN PERBAIKAN DIRI",
    title: "Nikmat Impian, Tujuan, dan Kesempatan Merencanakan Masa Depan",
    range: "Nikmat ke-381 sampai dengan Nikmat ke-400",
    startNikmat: 381,
    endNikmat: 400,
    description: "Visi hidup yang terarah pada keridhaan Allah, cita-cita tinggi yang memberi energi, dan kebebasan merajut masa depan.",
    media: {
      ebook: "https://drive.google.com/file/d/1K0iO85OVHmFm8NMD-QyvIC57pJP7gS9M/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1u7nuthIJWLk8S06xUYHMo2sn3K83cWL3/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1tSgohecpsZNrkPESsWmJQGnnUD5cFlFk/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1pNIa0XH8pmpPkhrtPoCiY4ECux7Ydcsk/view?usp=sharing"
    }
  },

  // --- BAGIAN V ---
  {
    id: 21,
    bagianId: 5,
    bagianTitle: "BAGIAN V : NIKMAT IBADAH DAN KEDEKATAN KEPADA ALLAH",
    title: "Nikmat Al-Qur’an, Petunjuk, dan Cahaya Kehidupan",
    range: "Nikmat ke-401 sampai dengan Nikmat ke-420",
    startNikmat: 401,
    endNikmat: 420,
    description: "Kitab suci yang menjadi penyembuh bagi hati yang gelisah, petunjuk jalan yang lurus, dan syafaat di hari akhir kelak.",
    media: {
      ebook: "https://drive.google.com/file/d/1cbWst1tzfTjswY6377JyU_bxj0kxi_oj/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1jBzyKLcC0-EDEF2eTcHhubqOhuv2C6za/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1zJvQMUHHYko4wi8yMZ38lK0XPxwH_BNc/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/11XYgBGClclup1yEeOq-EzytLZ_QJE1rn/view?usp=sharing"
    }
  },
  {
    id: 22,
    bagianId: 5,
    bagianTitle: "BAGIAN V : NIKMAT IBADAH DAN KEDEKATAN KEPADA ALLAH",
    title: "Nikmat Shalat, Sujud, dan Ketenangan Beribadah",
    range: "Nikmat ke-421 sampai dengan Nikmat ke-440",
    startNikmat: 421,
    endNikmat: 440,
    description: "Mi'raj-nya orang mukmin, ketenangan saat dahi menyentuh bumi di hadapan Sang Pencipta alam semesta.",
    media: {
      ebook: "https://drive.google.com/file/d/1YW9BCMssjVpV2YtROr92s14P6_Iog_FL/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1D4M-PWTdwCJU1_RJA-z0MPHsUn-1WAJj/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1-rrzwma0DXY0T-lWsot568oVjOWrm_bc/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1j5M1FpHqkM_uTj7p1E6A8BYfIPEPrIZB/view?usp=sharing"
    }
  },
  {
    id: 23,
    bagianId: 5,
    bagianTitle: "BAGIAN V : NIKMAT IBADAH DAN KEDEKATAN KEPADA ALLAH",
    title: "Nikmat Zikir, Istigfar, dan Ketenangan Hati",
    range: "Nikmat ke-441 sampai dengan Nikmat ke-460",
    startNikmat: 441,
    endNikmat: 460,
    description: "'Ingatlah, hanya dengan mengingati Allah-lah hati menjadi tenteram.' Basahnya lisan dengan pujian kepada-Nya.",
    media: {
      ebook: "https://drive.google.com/file/d/1ApxJlKm9_CpPIjEaiKgrdjiK04LOcWND/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1XVuqQaBzMyp7tBcMlWE37Zwx9j_rG4tj/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1l7uvxM5d3Y4hTIcWL-_dTOpKIald2G8I/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1Jv2x-yzQSxQVQEfMehz6Zh3PLJlzwN8t/view?usp=sharing"
    }
  },
  {
    id: 24,
    bagianId: 5,
    bagianTitle: "BAGIAN V : NIKMAT IBADAH DAN KEDEKATAN KEPADA ALLAH",
    title: "Nikmat Bulan Ramadan, Puasa, dan Pengendalian Diri",
    range: "Nikmat ke-461 sampai dengan Nikmat ke-480",
    startNikmat: 461,
    endNikmat: 480,
    description: "Madrasah ibadah tahunan, pahala yang berlipat ganda, malam Lailatul Qadr, dan indahnya menahan hawa nafsu.",
    media: {
      ebook: "https://drive.google.com/file/d/1nOTchqtOBfBU5kxh77qgvMtxqa7nJnAa/view?usp=sharing",
      slide: "https://drive.google.com/file/d/13v8TQ-_j63RvUlS92pIoh7-_bfxpBSkB/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1qedcS9kU0-OGCAfXCh0RbHTPI7WFxbqv/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1eDjlU-RlXVpGpF78b2zdb4fCBMdz_7wS/view?usp=sharing"
    }
  },
  {
    id: 25,
    bagianId: 5,
    bagianTitle: "BAGIAN V : NIKMAT IBADAH DAN KEDEKATAN KEPADA ALLAH",
    title: "Nikmat Zakat, Sedekah, dan Kepedulian kepada Sesama",
    range: "Nikmat ke-481 sampai dengan Nikmat ke-500",
    startNikmat: 481,
    endNikmat: 500,
    description: "Membersihkan harta dan jiwa, menumbuhkan empati sosial, dan jaminan berkah dari Allah atas harta yang dibelanjakan.",
    media: {
      ebook: "https://drive.google.com/file/d/1JSjEN6p6zIcAXtg3myb1EecAPffaiuHo/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1CXf4UKvRABaZb9XL8hHfuhx-8Jp-jeCO/view?usp=sharing",
      audio: "https://drive.google.com/file/d/19wKZ4dF5kaO-0vRjCdN6-wAhIAoN2VKk/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1udCyVjQs5IJVK45-2NpFXNHM2pJ0Eb3I/view?usp=sharing"
    }
  },
  {
    id: 26,
    bagianId: 5,
    bagianTitle: "BAGIAN V : NIKMAT IBADAH DAN KEDEKATAN KEPADA ALLAH",
    title: "Nikmat Masjid, Ibadah Berjamaah, dan Persaudaraan Islam",
    range: "Nikmat ke-501 sampai dengan Nikmat ke-520",
    startNikmat: 501,
    endNikmat: 520,
    description: "Rumah-rumah Allah di bumi yang memancarkan cahaya, langkah kaki yang menggugurkan dosa, dan ukhuwah Islamiyah.",
    media: {
      ebook: "https://drive.google.com/file/d/1TMS-0U1kpARcYFSh_IQ6487ut9fMNNY9/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1sd3-VbyU3DoIyuQk9xE4YY970ln8AOp3/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1ZEd1J2l8IfLgZSA4yT81IycXo5xqaeRC/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1ltGbo0E3ClXpWbFiw8V2ezS6bLPiJvQt/view?usp=sharing"
    }
  },

  // --- BAGIAN VI ---
  {
    id: 27,
    bagianId: 6,
    bagianTitle: "BAGIAN VI : NIKMAT AKHLAK, KETENANGAN, DAN PENGENDALIAN DIRI",
    title: "Nikmat Akhlak Mulia, Kejujuran, dan Sikap Amanah",
    range: "Nikmat ke-521 sampai dengan Nikmat ke-540",
    startNikmat: 521,
    endNikmat: 540,
    description: "Perhiasan sejati seorang hamba, kejujuran yang membawa ketenangan hati, dan amanah yang menaikkan derajat.",
    media: {
      ebook: "https://drive.google.com/file/d/1xoLANkBB424MRr1AGUIHF8BDhmMyqiix/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1zoUxEOx4TWmWHdcQJ021yR9ovuRUUmVl/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1BiKEpDgqSRegmAwwmOrzxvkLJSPQUInL/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1WomWyanH7RE8yu2_zUsvB5aTf6clxnAM/view?usp=sharing"
    }
  },
  {
    id: 28,
    bagianId: 6,
    bagianTitle: "BAGIAN VI : NIKMAT AKHLAK, KETENANGAN, DAN PENGENDALIAN DIRI",
    title: "Nikmat Keikhlasan, Kerendahan Hati, dan Rasa Cukup",
    range: "Nikmat ke-541 sampai dengan Nikmat ke-560",
    startNikmat: 541,
    endNikmat: 560,
    description: "Rahasia amalan diterima, tawadhu yang memuliakan, dan qanaah sebagai kekayaan yang tak pernah habis.",
    media: {
      ebook: "https://drive.google.com/file/d/1Pi4aQgtp0ohdlZrSLqXQBZP4a4FYHJJu/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1eHkFdgTiwm1b3sAmV5SaRMlV8SO9WF8i/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1FjYIqCHvt3dkkgVj9nsYqUkYcHwrp3wx/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1eHkFdgTiwm1b3sAmV5SaRMlV8SO9WF8i/view?usp=sharing"
    }
  },
  {
    id: 29,
    bagianId: 6,
    bagianTitle: "BAGIAN VI : NIKMAT AKHLAK, KETENANGAN, DAN PENGENDALIAN DIRI",
    title: "Nikmat Ketenangan Hati, Kedamaian, dan Keseimbangan Emosi",
    range: "Nikmat ke-561 sampai dengan Nikmat ke-580",
    startNikmat: 561,
    endNikmat: 580,
    description: "Sakinah yang turun ke dalam kalbu, kematangan dalam merespons konflik, dan kejernihan pikiran dalam bertindak.",
    media: {
      ebook: "https://drive.google.com/file/d/1dQsZgassBPGoFmkyCsyMY8BAV7reLGF0/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1YJ0fsc1kCGnAGMR3_ZYglZS64d7XD1_-/view?usp=sharing",
      audio: "https://drive.google.com/file/d/11AYyHxHWUh38AYnEYQ8x6MxeI1658B0y/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1-fyGJP8DuHI2o9mQZIxcR1j-CwPjIDNy/view?usp=sharing"
    }
  },
  {
    id: 30,
    bagianId: 6,
    bagianTitle: "BAGIAN VI : NIKMAT AKHLAK, KETENANGAN, DAN PENGENDALIAN DIRI",
    title: "Nikmat Kemampuan Mengendalikan Diri dan Menjaga Sikap",
    range: "Nikmat ke-581 sampai dengan Nikmat ke-600",
    startNikmat: 581,
    endNikmat: 600,
    description: "Kemenangan terbesar melawan ego sendiri, menahan amarah saat mampu membalas, dan menjaga lisan agar bermanfaat.",
    media: {
      ebook: "https://drive.google.com/file/d/1vRG70AcfqpWtnPGlwcFLA8NTg3a1hdq5/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1nm-qK5te4Be1JRGyEd0OYcxaSXMawG10/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1BemyZZuLPGZPfaGWX7Ses230FEce92nj/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/19zz4UxhElTo4xR8TF6XrmBR5NACaGcDH/view?usp=sharing"
    }
  },

  // --- BAGIAN VII ---
  {
    id: 31,
    bagianId: 7,
    bagianTitle: "BAGIAN VII : NIKMAT KARYA, KEINDAHAN, DAN PEMULIHAN DIRI",
    title: "Nikmat Kreativitas, Bakat, dan Kemampuan Berkarya",
    range: "Nikmat ke-601 sampai dengan Nikmat ke-620",
    startNikmat: 601,
    endNikmat: 620,
    description: "Potensi unik yang dititipkan Allah pada setiap manusia untuk melahirkan inovasi dan kemanfaatan bagi peradaban.",
    media: {
      ebook: "https://drive.google.com/file/d/1F4-51rWNAUX5FO_xWembjiRywL6yKDxD/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1Ktg7CvG05uIKYGOJ6bvlBvGakcf5h7AS/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1V10C1GsEhGXMiCCp_JK-Jgzz5GcZMDGs/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1ymuXF3GpoGugbIh-wxJi2EsuqwGmImDA/view?usp=sharing"
    }
  },
  {
    id: 32,
    bagianId: 7,
    bagianTitle: "BAGIAN VII : NIKMAT KARYA, KEINDAHAN, DAN PEMULIHAN DIRI",
    title: "Nikmat Keindahan, Seni, dan Kemampuan Menghargai Karya",
    range: "Nikmat ke-621 sampai dengan Nikmat ke-640",
    startNikmat: 621,
    endNikmat: 640,
    description: "'Sesungguhnya Allah itu Maha Indah dan mencintai keindahan.' Kepekaan rasa untuk menikmati keharmonisan ciptaan-Nya.",
    media: {
      ebook: "https://drive.google.com/file/d/1DMBzO5sU2lOpPmPoI6FogG33HAHleVSD/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1aB2OC-F8cZSvqJnwgov3x-5jIozTVMns/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1RsXo9Tp0eMB6cLX-6M37pBlAFoTBbtYY/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1QkYbrjc6HHpGJALv8ogKDpy1p-EfS9bd/view?usp=sharing"
    }
  },
  {
    id: 33,
    bagianId: 7,
    bagianTitle: "BAGIAN VII : NIKMAT KARYA, KEINDAHAN, DAN PEMULIHAN DIRI",
    title: "Nikmat Istirahat, Tidur, dan Pemulihan Tenaga",
    range: "Nikmat ke-641 sampai dengan Nikmat ke-660",
    startNikmat: 641,
    endNikmat: 660,
    description: "Malam sebagai pakaian dan tidur sebagai istirahat, keajaiban biologis yang meregenerasi sel fisik dan mental kita.",
    media: {
      ebook: "https://drive.google.com/file/d/1CdWUbVEm44fzGvZLUDNPDv7EMUz3VwgQ/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1s8dbFbh4crf6vAOEdHQg-r9L7vmKaqBp/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1wEPb1gIqDgG22B-xKXiqxIDfFHeoxq--/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1GNERhJy_4201tQ6ngGb7-5ab5tqwFGN8/view?usp=sharing"
    }
  },
  {
    id: 34,
    bagianId: 7,
    bagianTitle: "BAGIAN VII : NIKMAT KARYA, KEINDAHAN, DAN PEMULIHAN DIRI",
    title: "Nikmat Kebersihan, Kesucian, dan Kerapian",
    range: "Nikmat ke-661 sampai dengan Nikmat ke-680",
    startNikmat: 661,
    endNikmat: 680,
    description: "Kebersihan sebagian dari iman, wudhu yang menggugurkan kesalahan, dan kenyamanan hidup dalam lingkungan yang tertata rapi.",
    media: {
      ebook: "https://drive.google.com/file/d/1ecidVul-MamW1AS3hVNVB35P8V12WPqr/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1MqtaYxOZs0TAxGokQXzxrD-x6_X6WGN5/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1o0_kJ7YcjWh54LPqo6LL0VMgaKSypPVP/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/15_pq7tpQF_z8WQnQXh1yD1s2eO6ZfmPE/view?usp=sharing"
    }
  },
  {
    id: 35,
    bagianId: 7,
    bagianTitle: "BAGIAN VII : NIKMAT KARYA, KEINDAHAN, DAN PEMULIHAN DIRI",
    title: "Nikmat Pengobatan, Perawatan, dan Tenaga Kesehatan",
    range: "Nikmat ke-681 sampai dengan Nikmat ke-700",
    startNikmat: 681,
    endNikmat: 700,
    description: "Setiap penyakit ada obatnya kecuali kematian, dedikasi para dokter dan perawat, serta ikhtiar kesembuhan yang diberkahi.",
    media: {
      ebook: "https://drive.google.com/file/d/16ov6oE35PvoYt_EnsN9-wvb8RmGVqIYD/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1ydsaYUdr3RsuI-qPpxubSYzk9T55zDkx/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1NfVQgXJ7IE7CWzLaWZ6iePfI-gxIFPHD/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1-RS-zOmibo5BeDRIgBzorXxEWKr2w8Eo/view?usp=sharing"
    }
  },
  {
    id: 36,
    bagianId: 7,
    bagianTitle: "BAGIAN VII : NIKMAT KARYA, KEINDAHAN, DAN PEMULIHAN DIRI",
    title: "Nikmat Rekreasi, Permainan, dan Hiburan yang Bermanfaat",
    range: "Nikmat ke-701 sampai dengan Nikmat ke-720",
    startNikmat: 701,
    endNikmat: 720,
    description: "Keseimbangan hidup dalam menyegarkan kembali jiwa yang penat dengan hiburan halal, olahraga, dan tadabbur alam.",
    media: {
      ebook: "https://drive.google.com/file/d/1bvPCjilRjSFKqsUKnHmELtWJgfToRRmg/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1vlP2_hJO4wCUx8DFLP3T-2pctjsjwwMr/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1AXaA6_lAKtO8p9ipo2LVSj09Iuw2binK/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1xwBrdWepIYOM1VYxpDqnZ1HSaXK4UFKU/view?usp=sharing"
    }
  },

  // --- BAGIAN VIII ---
  {
    id: 37,
    bagianId: 8,
    bagianTitle: "BAGIAN VIII : NIKMAT PELAYANAN, EKONOMI, DAN SUMBER KEHIDUPAN",
    title: "Nikmat Pelayanan, Profesi, dan Orang-Orang yang Membantu Kehidupan",
    range: "Nikmat ke-721 sampai dengan Nikmat ke-740",
    startNikmat: 721,
    endNikmat: 740,
    description: "Rantai kebaikan dari petugas kebersihan, kurir, sopir, hingga pelayan publik yang memudahkan urusan harian kita.",
    media: {
      ebook: "https://drive.google.com/file/d/1y0LcN4Fb8SQY8G0wJFjsF0xVi5ECOgwh/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1kB3DiqBBO-VSaVGwm98CyYFOUs6orEwE/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1WcMOwscHWwtM-3F4Z74ki4SGcNKZRVR4/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1z0fzXMsMKkfEF8FnvFLAs3xan2OABXQl/view?usp=sharing"
    }
  },
  {
    id: 38,
    bagianId: 8,
    bagianTitle: "BAGIAN VIII : NIKMAT PELAYANAN, EKONOMI, DAN SUMBER KEHIDUPAN",
    title: "Nikmat Pasar, Perdagangan, dan Kemudahan Memenuhi Kebutuhan",
    range: "Nikmat ke-741 sampai dengan Nikmat ke-760",
    startNikmat: 741,
    endNikmat: 760,
    description: "Perniagaan yang diberkahi, kemudahan transaksi ekonomi, dan tersedianya berbagai kebutuhan hidup dengan mudah.",
    media: {
      ebook: "https://drive.google.com/file/d/1_ZjTfcIPYqhPc15HQBHjffHY9Tdiu_za/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1aTaEnkkEMuWTS1xLj4UE26zrC-FPz6M5/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1_ZjTfcIPYqhPc15HQBHjffHY9Tdiu_za/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1kIGUllS5iDLtlbfHxz7MwXI_A4lmPrM0/view?usp=sharing"
    }
  },
  {
    id: 39,
    bagianId: 8,
    bagianTitle: "BAGIAN VIII : NIKMAT PELAYANAN, EKONOMI, DAN SUMBER KEHIDUPAN",
    title: "Nikmat Pertanian, Perkebunan, dan Hasil Bumi",
    range: "Nikmat ke-761 sampai dengan Nikmat ke-780",
    startNikmat: 761,
    endNikmat: 780,
    description: "Benih yang tumbuh menjadi bulir gandum dan buah-buahan manis, kesuburan tanah, dan berkah hujan dari langit.",
    media: {
      ebook: "https://drive.google.com/file/d/1Ok-0NJNO50RpyB-CsLwmZy0Ygx-mrSyp/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1TmVB0K-PPin0bwWStNF8cAAgYxIT0409/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1LOTtjxpqSea41uIwsg3K5azGBEAmKOUr/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1HyLHWXqwzmVigiF15eqvW7exPPjk5LO7/view?usp=sharing"
    }
  },
  {
    id: 40,
    bagianId: 8,
    bagianTitle: "BAGIAN VIII : NIKMAT PELAYANAN, EKONOMI, DAN SUMBER KEHIDUPAN",
    title: "Nikmat Peternakan, Perikanan, dan Sumber Pangan Hewani",
    range: "Nikmat ke-781 sampai dengan Nikmat ke-800",
    startNikmat: 781,
    endNikmat: 800,
    description: "Hewan ternak yang memberikan susu murni, daging yang halal, serta kekayaan samudra yang tak terhingga.",
    media: {
      ebook: "https://drive.google.com/file/d/1rFUHFr2bcXA_HwXx_y24vOQ56YkKJb4w/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1RNX37ykAuWAFCUkeEOj6b_X4HJpBXvI1/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1JHQEZbQivacJRHpEQGOm8MriFtWQiRtK/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1EjwaEXpR7GIH8oQrYxhVHxcLuubuiYLs/view?usp=sharing"
    }
  },
  {
    id: 41,
    bagianId: 8,
    bagianTitle: "BAGIAN VIII : NIKMAT PELAYANAN, EKONOMI, DAN SUMBER KEHIDUPAN",
    title: "Nikmat Peralatan, Mesin, dan Kemudahan Produksi",
    range: "Nikmat ke-801 sampai dengan Nikmat ke-820",
    startNikmat: 801,
    endNikmat: 820,
    description: "Ilmu teknik yang memudahkan pekerjaan berat, efisiensi waktu dengan teknologi mesin, dan inovasi alat bantu manusia.",
    media: {
      ebook: "https://drive.google.com/file/d/1mL7bUgDRLuNI45C7rlJHmFdCe0wTQXOd/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1KmqD0fHSGUb1TaFaXcwsk7LygOA-6wps/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1mOjvHR3pj5w_nKN_Vm9uPIipsutrNvtF/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1GiAyc4F2KxF3yj3hUq-dmtxMzM_wGFKI/view?usp=sharing"
    }
  },
  {
    id: 42,
    bagianId: 8,
    bagianTitle: "BAGIAN VIII : NIKMAT PELAYANAN, EKONOMI, DAN SUMBER KEHIDUPAN",
    title: "Nikmat Pembangunan, Fasilitas Umum, dan Pelayanan Masyarakat",
    range: "Nikmat ke-821 sampai dengan Nikmat ke-840",
    startNikmat: 821,
    endNikmat: 840,
    description: "Jalan raya, rumah sakit, jembatan, taman kota, dan fasilitas publik yang dibangun untuk kenyamanan bersama.",
    media: {
      ebook: "https://drive.google.com/file/d/1k4WZm6VDS3826wl9wiNExmBkVtq0o7PT/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1vUEOmpseo3MDMPDVruB2r3DG0vLXhm_t/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1PohlBaNt-XiXiwlffW1RkVm0GL9Q3-Hp/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1TnQhViJXgBD4T6jgOW-4XkevCE2CQy6i/view?usp=sharing"
    }
  },

  // --- BAGIAN IX ---
  {
    id: 43,
    bagianId: 9,
    bagianTitle: "BAGIAN IX : NIKMAT NEGERI, MASYARAKAT, DAN WARISAN KEHIDUPAN",
    title: "Nikmat Negeri, Tanah Air, dan Kehidupan yang Damai",
    range: "Nikmat ke-841 sampai dengan Nikmat ke-860",
    startNikmat: 841,
    endNikmat: 860,
    description: "Kemerdekaan beribadah, keamanan negeri dari peperangan, dan kecintaan pada tanah air sebagai tempat bertumbuh.",
    media: {
      ebook: "https://drive.google.com/file/d/1dXVvREhFDQ3iijhsQmCGqfZ6OA43TPSn/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1XAjjch04T3uKQZoXj-bNp-oa15jIg7ER/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1QGSgCvi6tw0eBgbXr3VkPleOOrioGi5P/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1J-cvbidrA8p2Bh1Kim9gJVnztL27rdt8/view?usp=sharing"
    }
  },
  {
    id: 44,
    bagianId: 9,
    bagianTitle: "BAGIAN IX : NIKMAT NEGERI, MASYARAKAT, DAN WARISAN KEHIDUPAN",
    title: "Nikmat Pemimpin, Keadilan, dan Ketertiban Masyarakat",
    range: "Nikmat ke-861 sampai dengan Nikmat ke-880",
    startNikmat: 861,
    endNikmat: 880,
    description: "Hukum yang menjaga hak yang lemah, ketertiban sosial yang teratur, dan doa untuk kebaikan para pengambil kebijakan.",
    media: {
      ebook: "https://drive.google.com/file/d/1_ZyR2kdutbgaJs6zAHbKMvmWM0uPNLgj/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1l0pt-0YV8gu9RgCC0osKVvsi6PL-XA3g/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1ARffoDOnFv4lw9urts4LtQZcVrFfli6e/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/17ByYzrIiXFzPoP8hwBb4tiRvsg5jdsxs/view?usp=sharing"
    }
  },
  {
    id: 45,
    bagianId: 9,
    bagianTitle: "BAGIAN IX : NIKMAT NEGERI, MASYARAKAT, DAN WARISAN KEHIDUPAN",
    title: "Nikmat Keberagaman Suku, Bahasa, dan Budaya",
    range: "Nikmat ke-881 sampai dengan Nikmat ke-900",
    startNikmat: 881,
    endNikmat: 900,
    description: "'Kami jadikan kamu berbangsa-bangsa dan bersuku-suku supaya kamu saling mengenal.' Keindahan dalam toleransi.",
    media: {
      ebook: "https://drive.google.com/file/d/1gT0Wp0JdyEsYi-N71AHxvoP1630bDPyh/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1q5STJCpZuoduz77LEziYxtg1GSFlZFss/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1qB1dO7DsQYVoky3X0ak0EL3oo6bidSSX/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1f3sQDcqZ4_dEs-Ep2t7DCAMNBWCbZcJd/view?usp=sharing"
    }
  },
  {
    id: 46,
    bagianId: 9,
    bagianTitle: "BAGIAN IX : NIKMAT NEGERI, MASYARAKAT, DAN WARISAN KEHIDUPAN",
    title: "Nikmat Sejarah, Warisan, dan Pelajaran dari Masa Lalu",
    range: "Nikmat ke-901 sampai dengan Nikmat ke-920",
    startNikmat: 901,
    endNikmat: 920,
    description: "Jejak peradaban orang-orang shalih terdahulu, ibrah dari kejayaan dan keruntuhan, serta warisan nilai luhur.",
    media: {
      ebook: "https://drive.google.com/file/d/1jnf-EqydaSSdqcIISSZawaROonhz_wSG/view?usp=sharing",
      slide: "https://drive.google.com/file/d/14m1ednYutmzoBqfrvW_jXslpq38ShEti/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1SWiksxD8VOb0rh41CfdNAfnxYrrcBuA5/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1Dva1JPCKZz2cP3Uoivjoglyr2iTqM8kQ/view?usp=sharing"
    }
  },

  // --- BAGIAN X ---
  {
    id: 47,
    bagianId: 10,
    bagianTitle: "BAGIAN X : NIKMAT PERJALANAN HIDUP DAN KESADARAN BERSYUKUR",
    title: "Nikmat Pengalaman, Kenangan, dan Pelajaran Kehidupan",
    range: "Nikmat ke-921 sampai dengan Nikmat ke-940",
    startNikmat: 921,
    endNikmat: 940,
    description: "Setiap tawa dan air mata yang membentuk karakter kita hari ini, memori indah yang menghangatkan masa tua.",
    media: {
      ebook: "https://drive.google.com/file/d/1HGbcu3mW0GxY4hs2x1n9TtvIZz8B0TwC/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1iJ9fveozb-UMKDYAZjBcYTxQSUWKGmjx/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1TH6P0Ggz_5bJEJwMOqy1pWv8PqhwynQ-/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1YAal0XbIUkrk-EMPgSD35YJOwsK5Lmuv/view?usp=sharing"
    }
  },
  {
    id: 48,
    bagianId: 10,
    bagianTitle: "BAGIAN X : NIKMAT PERJALANAN HIDUP DAN KESADARAN BERSYUKUR",
    title: "Nikmat Pertumbuhan, Kedewasaan, dan Kebijaksanaan",
    range: "Nikmat ke-941 sampai dengan Nikmat ke-960",
    startNikmat: 941,
    endNikmat: 960,
    description: "Kematangan berpikir seiring bertambahnya usia, kelembutan menyikapi perbedaan, dan kedalaman pemahaman.",
    media: {
      ebook: "https://drive.google.com/file/d/1yvEHlZaNeVEp0wF6UW_Y5N5hFNu4Q533/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1f8CN4k3zFrnnyM-qqIsrAij94Cwe6PcN/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1VPdtGnBtHFldhBjl93ssK-5CTv84MUuj/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1zLFWyjKbX_jy7JYrrH3fwUzzm46QD3Oc/view?usp=sharing"
    }
  },
  {
    id: 49,
    bagianId: 10,
    bagianTitle: "BAGIAN X : NIKMAT PERJALANAN HIDUP DAN KESADARAN BERSYUKUR",
    title: "Nikmat Generasi Penerus, Harapan, dan Kesempatan Mewariskan Kebaikan",
    range: "Nikmat ke-961 sampai dengan Nikmat ke-980",
    startNikmat: 961,
    endNikmat: 980,
    description: "Anak cucu yang mendoakan, ilmu yang bermanfaat bagi orang sesudah kita, dan amal jariyah yang terus mengalir.",
    media: {
      ebook: "https://drive.google.com/file/d/13Eupgk5gJkQeK60rsCbRGnj5vL-K2dTh/view?usp=sharing",
      slide: "https://drive.google.com/file/d/1tFoZEE14av27_9sdAxXRVJXMNzHvOVNP/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1V7qFBywV-0iV3f7RZrCyNy4ylfkZ_36o/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/1aEBvOG1J3JUzx4XVeTx1SKRJ0JK2U1We/view?usp=sharing"
    }
  },
  {
    id: 50,
    bagianId: 10,
    bagianTitle: "BAGIAN X : NIKMAT PERJALANAN HIDUP DAN KESADARAN BERSYUKUR",
    title: "Nikmat Kesadaran, Muhasabah, dan Kesempatan Menjadi Hamba yang Bersyukur",
    range: "Nikmat ke-981 sampai dengan Nikmat ke-1000",
    startNikmat: 981,
    endNikmat: 1000,
    description: "Puncak kebahagiaan ketika kita mampu menyadari, mengakui, dan mensyukuri sekecil apapun nikmat dari Allah Ta'ala.",
    media: {
      ebook: "https://drive.google.com/file/d/1O4jpHGlkeWKoXxo9fzAsrlDBVWiCnVvF/view?usp=sharing",
      slide: "https://drive.google.com/file/d/14wA36OeyK6692Dz1ChqnMq6vHGZTTsPD/view?usp=sharing",
      audio: "https://drive.google.com/file/d/1NBoaewGgF3vPmcrgKelZaDGmLnRSU-9D/view?usp=sharing",
      jurnal: "https://drive.google.com/file/d/15fWK7NZ_eD_doQfonL428BafiDlfUitn/view?usp=sharing"
    }
  }
];
