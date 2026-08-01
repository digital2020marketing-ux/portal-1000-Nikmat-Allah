import React, { useState } from 'react';
import { Chapter, JournalEntry } from '../types/nikmat';
import { CHAPTERS } from '../data/nikmatData';
import { BookOpen, Sparkles, PenTool, Check, ArrowRight, Heart, Share2, Copy, Bookmark, Quote, ShieldCheck } from 'lucide-react';

interface TadabburSectionProps {
  onOpenChapter: (chapter: Chapter) => void;
  onSaveToJournal: (entry: Omit<JournalEntry, 'id'>) => void;
}

interface TadabburVerse {
  id: string;
  surahName: string;
  surahNumber: number;
  ayahNumber: number;
  arabic: string;
  latin: string;
  translation: string;
  tadabbur: string;
  practicalAction: string;
  tafsirQurthubi: {
    kitabTitle: string;
    quote: string;
    explanation: string;
    scholarlyNote: string;
  };
  relatedChapterId: number;
  tags: string[];
}

const TADABBUR_VERSES: TadabburVerse[] = [
  {
    id: 'ibrahim-7',
    surahName: 'Ibrahim',
    surahNumber: 14,
    ayahNumber: 7,
    arabic: 'وَإِذْ تَأَذَّنَ رَبُّكُمْ لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ ۖ وَلَئِن كَفَرْتُمْ إِنَّ عَذَابِي لَشَدِيدٌ',
    latin: "Wa-idz ta'addzana rabbukum la'in syakartum la'azīdannakum wa-la'in kafartum inna 'adzābī lasyadīd(un).",
    translation: "Dan (ingatlah juga), tatkala Tuhanmu memaklumkan; 'Sesungguhnya jika kamu bersyukur, pasti Kami akan menambah (nikmat) kepadamu, dan jika kamu mengingkari (nikmat-Ku), maka sesungguhnya azab-Ku sangat pedih.'",
    tadabbur: "Ayat ini bukanlah sekadar ancaman atau janji biasa, melainkan hukum ketetapan Ilahi. Kata 'La'azidannakum' menggunakan penekanan ganda dalam bahasa Arab, menunjukkan kepastian yang mutlak bahwa syukur adalah kunci pembuka khazanah langit. Tambahan nikmat tidak selalu berupa materi; bisa berupa ketenangan hati, keluarga yang harmonis, atau kemudahan beribadah.",
    practicalAction: "Hari ini, catat minimal 3 nikmat sederhana yang sering Anda anggap biasa (seperti air bersih, nafas yang lancar, atau senyum keluarga), lalu ucapkan Alhamdulillah dengan penuh kesadaran di dalam hati.",
    tafsirQurthubi: {
      kitabTitle: "Tafsir Al-Qurthubi (Al-Jami' li Ahkam Al-Qur'an), Jilid 9",
      quote: "Sesungguhnya nikmat itu liar (mudah lepas dan hilang), maka ikatlah ia dengan syukur kepada Allah Ta'ala.",
      explanation: "Imam Al-Qurthubi menjelaskan bahwa lafaz 'La-azidannakum' menggunakan lam tauqid dan nun tasydid (penekanan ganda), yang berarti janji tambahan dari Allah atas rasa syukur adalah ketetapan mutlak yang tidak bersyarat (berbeda dengan pengabulan doa yang dikaitkan dengan kehendak-Nya: 'jika Dia menghendaki'). Beliau menegaskan bahwa syukur terbagi tiga: syukur hati (mengakui nikmat dari Allah), syukur lisan (memuji dengan Alhamdulillah), dan syukur anggota badan (menggunakan nikmat untuk ketaatan, bukan kemaksiatan).",
      scholarlyNote: "Diriwayatkan dari Ali bin Abi Thalib dan Hasan Al-Basri dalam tafsir ini: Barangsiapa menggunakan nikmat Allah untuk bermaksiat, maka sesungguhnya ia telah kufur nikmat ('wa la'in kafartum') dan bersiaplah menghadapi azab atau hilangnya nikmat tersebut."
    },
    relatedChapterId: 1,
    tags: ["JanjiAllah", "Syukur", "Ketenangan", "TafsirQurthubi"]
  },
  {
    id: 'ar-rahman-13',
    surahName: 'Ar-Rahman',
    surahNumber: 55,
    ayahNumber: 13,
    arabic: 'فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ',
    latin: "Fa-bi'ayyi ālā'i rabbikumā tukadzzibān(i).",
    translation: "Maka nikmat Tuhan kamu yang manakah yang kamu dustakan?",
    tadabbur: "Diulang sebanyak 31 kali dalam Surah Ar-Rahman, pertanyaan ini adalah ketukan lembut namun mendalam bagi hati manusia yang sering alpa. Allah menanyakan hal ini setelah menyebutkan nikmat keseimbangan alam, rezeki laut, buah-buahan, hingga penciptaan manusia. Mengeluh atas satu kekurangan dan melupakan ribuan nikmat lainnya adalah bentuk pendustaan halus terhadap kebaikan Allah.",
    practicalAction: "Ketika muncul rasa kecewa atau kurang puas terhadap situasi hidup hari ini, segera tanyakan pada diri sendiri ayat ini, lalu alihkan pandangan pada nikmat yang tetap utuh di sekeliling Anda.",
    tafsirQurthubi: {
      kitabTitle: "Tafsir Al-Qurthubi (Al-Jami' li Ahkam Al-Qur'an), Jilid 17",
      quote: "Ala' (آلاء) adalah nikmat-nikmat Allah yang tiada terhitung, baik yang zahir maupun yang tersembunyi, yang mengelilingi jin dan manusia sejak penciptaan hingga akhirat.",
      explanation: "Imam Al-Qurthubi menjelaskan rahasia mengapa ayat pertanyaan ini diulang hingga 31 kali dalam Surah Ar-Rahman. Pengulangan ini adalah bentuk Taqrir (penegasan dan pembuktian) sekaligus kecaman halus bagi jin dan manusia yang mudah lalai. Setiap kali Allah menyebutkan satu bukti kekuasaan atau satu nikmat (seperti lautan, buah-buahan, sarana transportasi, hingga pengampunan), Allah langsung mengetuk kesadaran hamba: 'Nikmat mana lagi yang mau kalian ingkari?' Ini mengajarkan kita untuk tidak kebas (mati rasa) terhadap kebaikan Allah yang rutin kita terima setiap hari.",
      scholarlyNote: "Diriwayatkan ketika Rasulullah SAW membacakan surah ini kepada para jin, setiap sampai pada ayat ini para jin menjawab: 'La bi-syai'in min ala'ika rabbana nukadzzibu fa-lakal hamdu' (Tidak ada satu pun dari nikmat-Mu wahai Tuhan kami yang kami dustakan, maka segala puji hanya bagi-Mu)."
    },
    relatedChapterId: 44,
    tags: ["ArRahman", "Muhasabah", "NikmatAlam", "TafsirQurthubi"]
  },
  {
    id: 'an-nahl-18',
    surahName: 'An-Nahl',
    surahNumber: 16,
    ayahNumber: 18,
    arabic: 'وَإِن تَعُدُّوا نِعْمَةَ اللَّهِ لَا تُحْصُوهَا ۗ إِنَّ اللَّهَ لَغَفُورٌ رَّحِيمٌ',
    latin: "Wa-in ta'uddū ni'matallāhi lā tuhshūhā, innallāha laghafūrur rahīm(un).",
    translation: "Dan jika kamu menghitung-hitung nikmat Allah, niscaya kamu takkan dapat menentukan jumlahnya. Sesungguhnya Allah benar-benar Maha Pengampun lagi Maha Penyayang.",
    tadabbur: "Perhatikan akhir ayat ini: mengapa Allah menutup pernyataan tentang tak terhitungnya nikmat dengan sifat 'Maha Pengampun lagi Maha Penyayang'? Karena Allah tahu manusia tidak akan pernah mampu mensyukuri seluruh nikmat-Nya dengan sempurna. Namun dengan rahmat-Nya, Allah tetap mengampuni kelemahan kita dan tidak memutus rezeki-Nya meskipun kita sering keliru dan kurang bersyukur.",
    practicalAction: "Lakukan teknik renungan 1 menit: tutup mata Anda, lalu coba hitung berapa kali jantung Anda berdetak dan nafas yang Anda hela dalam satu menit. Sadarilah bahwa itu semua terjadi secara otomatis berkat kasih sayang Allah.",
    tafsirQurthubi: {
      kitabTitle: "Tafsir Al-Qurthubi (Al-Jami' li Ahkam Al-Qur'an), Jilid 10",
      quote: "Ketidakmampuan menghitung nikmat Allah bukanlah karena keterbatasan angka, melainkan karena dalam satu nikmat yang kita rasakan, terdapat ribuan nikmat turunan yang tidak kita sadari.",
      explanation: "Imam Al-Qurthubi menyoroti keindahan penutup ayat ini: 'Innallaha la-ghafurur rahim'. Mengapa Allah menutup ayat tentang tak terhitungnya nikmat dengan sifat Maha Pengampun dan Maha Penyayang? Karena Allah mengetahui bahwa sekeras apapun usaha seorang hamba untuk bersyukur, ibadah syukurnya tidak akan pernah sebanding dengan satu nikmat saja (misalnya nikmat penglihatan atau detak jantung). Namun dengan ampunan dan rahmat-Nya, Allah memaafkan kelalaian hamba-Nya dan tetap melimpahkan rezeki tanpa henti.",
      scholarlyNote: "Imam Al-Qurthubi mengutip nasihat ulama: 'Syukur yang sejati adalah ketika engkau menyadari bahwa kemampuannmu untuk bersyukur itu sendiri adalah nikmat baru dari Allah yang juga wajib disyukuri lagi.'"
    },
    relatedChapterId: 3,
    tags: ["TakTerhitung", "MahaPengampun", "Tubuh", "TafsirQurthubi"]
  },
  {
    id: 'luqman-20',
    surahName: 'Luqman',
    surahNumber: 31,
    ayahNumber: 20,
    arabic: 'أَلَمْ تَرَوْا أَنَّ اللَّهَ سَخَّرَ لَكُم مَّا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ وَأَسْبَغَ عَلَيْكُمْ نِعَمَهُ ظَاهِرَةً وَبَاطِنَةً',
    latin: "A-lam taraw annallāha sakhkhara lakum mā fis-samāwāti wa-mā fil-ardhi wa-asbagha 'alaikum ni'amahū dhāhiratan wa-bāthinah.",
    translation: "Tidakkah kamu perhatikan sesungguhnya Allah telah menundukkan untuk (kepentingan)mu apa yang di langit dan apa yang di bumi dan menyempurnakan untukmu nikmat-Nya lahir dan batin.",
    tadabbur: "Nikmat lahir adalah apa yang bisa dilihat dan disentuh: tubuh yang sehat, makanan, rumah, dan kendaraan. Namun nikmat batin jauh lebih mulia: hidayah iman, ketenangan batin, rasa aman, serta ditutupnya aib-aib kita dari pandangan manusia. Seringkali kita hanya bersyukur atas nikmat lahir, namun lupa memeluk nikmat batin yang menjaga kehormatan hidup kita.",
    practicalAction: "Tuliskan dalam jurnal Anda 1 nikmat batin yang paling Anda syukuri hari ini (misalnya: hati yang damai, terhindar dari perbuatan buruk, atau rasa cinta dalam keluarga).",
    tafsirQurthubi: {
      kitabTitle: "Tafsir Al-Qurthubi (Al-Jami' li Ahkam Al-Qur'an), Jilid 14",
      quote: "Nikmat zahir adalah apa yang terlihat oleh mata manusia, sedangkan nikmat batin adalah perlindungan dari azab, ketenangan hati, dan ditutupnya aib-aib kita di dunia.",
      explanation: "Imam Al-Qurthubi memaparkan ikhtilaf (keragaman pendapat) para sahabat tentang makna nikmat lahir dan batin. Menurut riwayat Ibnu Abbas dan Mujahid dalam tafsir ini, nikmat lahir adalah Islam, Al-Qur'an, dan rezeki yang halal; sedangkan nikmat batin adalah ditutupnya keburukan, dosa, dan aib kita sehingga kita tidak dipermalukan di hadapan manusia. Menurut pendapat lain, nikmat batin adalah rasa aman, kesehatan organ dalam tubuh, serta ma'unah (pertolongan ghaib) dari Allah saat kita menghadapi ujian hidup.",
      scholarlyNote: "Jangan hanya menangisi satu kenikmatan zahir yang tertunda (seperti harta atau jabatan), sementara engkau tenggelam dalam samudera nikmat batin yang tak ternilai harganya."
    },
    relatedChapterId: 2,
    tags: ["NikmatBatin", "Hidayah", "AibDitutup", "TafsirQurthubi"]
  },
  {
    id: 'al-baqarah-152',
    surahName: 'Al-Baqarah',
    surahNumber: 2,
    ayahNumber: 152,
    arabic: 'فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ',
    latin: "Fadzkurūnī adzkurkum wasykurū lī wa-lā takfurūn(i).",
    translation: "Karena itu, ingatlah kamu kepada-Ku niscaya Aku ingat (pula) kepadamu, dan bersyukurlah kepada-Ku, dan janganlah kamu mengingkari (nikmat)-Ku.",
    tadabbur: "Dzikir (mengingat Allah) dan Syukur selalu bergandengan erat. Siapa yang mengingat Allah di kala senang dengan bersyukur, Allah akan mengingatnya di kala sulit dengan memberikan pertolongan dan jalan keluar. Syukur adalah bentuk ingatan tertinggi seorang hamba kepada Penciptanya.",
    practicalAction: "Basahi lidah Anda dengan kalimat 'Alhamdulillah' sehabis shalat dan di sela-sela aktivitas harian, disertai dengan penghayatan makna di dalam hati.",
    tafsirQurthubi: {
      kitabTitle: "Tafsir Al-Qurthubi (Al-Jami' li Ahkam Al-Qur'an), Jilid 2",
      quote: "Fadzkuruni bi-tha'ati adzkurkum bi-tsawabi wa al-maghfirah — Ingatlah Aku dengan ketaatan, niscaya Aku mengingatmu dengan pahala dan ampunan.",
      explanation: "Imam Al-Qurthubi menjabarkan kedalaman makna saling mengingat antara Allah dan hamba. Beliau mengutip riwayat dari Ibnu Abbas dan Sa'id bin Jubair: 'Ingatlah Aku di waktu mudah dan lapang, niscaya Aku mengingatmu (menolongmu) di waktu sulit dan sempit'. Beliau juga menegaskan bahwa lafaz 'wasykuru li wa la takfurun' adalah perintah mutlak untuk menyatukan zikir dengan syukur. Kufur yang dilarang di akhir ayat ini bukan hanya kufur ketuhanan, tetapi secara khusus adalah Kufur Nikmat (mengingkari kebaikan Allah).",
      scholarlyNote: "Zikir tanpa rasa syukur ibarat jasad tanpa roh. Ketika lisan mengucapkan Subhanallah atau Alhamdulillah, hati harus tunduk mengakui ketergantungan mutlak kepada-Nya."
    },
    relatedChapterId: 21,
    tags: ["Zikir", "IngatAllah", "Ibadah", "TafsirQurthubi"]
  },
  {
    id: 'ad-dhuha-11',
    surahName: 'Ad-Dhuha',
    surahNumber: 93,
    ayahNumber: 11,
    arabic: 'وَأَمَّا بِنِعْمَةِ رَبِّكَ فَحَدِّثْ',
    latin: "Wa-ammā bi-ni'mati rabbika fahaddits.",
    translation: "Dan terhadap nikmat Tuhanmu, maka hendaklah kamu siarkan (dengan bersyukur dan berbagi).",
    tadabbur: "Menceritakan nikmat (Tahadduts bin-ni'mah) bukanlah untuk menyombongkan diri atau pamer, melainkan untuk mengakui kelemahan diri dan menisbatkan segala kebaikan semata-mata kepada Allah. Bentuk terbaik dari menyiarkan nikmat adalah dengan membagikannya: berbagi rezeki kepada yang membutuhkan, atau berbagi ilmu dan kebahagiaan kepada sesama.",
    practicalAction: "Bagikan kebahagiaan atau sedikit rezeki kepada satu orang hari ini—baik berupa sedekah, bantuan tenaga, ataupun ucapan menyemangati yang tulus.",
    tafsirQurthubi: {
      kitabTitle: "Tafsir Al-Qurthubi (Al-Jami' li Ahkam Al-Qur'an), Jilid 20",
      quote: "Tahadduts bin-ni'mah (menceritakan nikmat) adalah ekspresi rasa syukur, selama dilakukan untuk menyanjung pemberi nikmat (Allah), bukan untuk membanggakan diri sendiri.",
      explanation: "Imam Al-Qurthubi menguraikan bahwa perintah 'Fahaddits' (maka siarkanlah / ceritakanlah) mencakup dua hal: Pertama, secara lisan dengan senantiasa memuji Allah dan mengakui rezeki-Nya di hadapan orang yang amanah dan tidak hasad. Kedua, secara perbuatan, yaitu dengan menampakkan bekas nikmat Allah melalui kedermawanan, bersedekah kepada fakir miskin, dan membantu sesama. Beliau mengutip hadits: 'Sesungguhnya Allah senang melihat bekas nikmat-Nya pada hamba-Nya'.",
      scholarlyNote: "Apabila engkau mendapatkan ilmu, ajarkanlah; apabila engkau mendapatkan harta, bagikanlah; apabila engkau mendapatkan petunjuk, bimbinglah orang lain. Itulah sebenar-benarnya syiar syukur."
    },
    relatedChapterId: 31,
    tags: ["Berbagi", "Sedekah", "Sosial", "TafsirQurthubi"]
  }
];

export const TadabburSection: React.FC<TadabburSectionProps> = ({
  onOpenChapter,
  onSaveToJournal
}) => {
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [savedSuccessId, setSavedSuccessId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'both' | 'tadabbur' | 'qurthubi'>('both');
  const [activeTabMap, setActiveTabMap] = useState<Record<string, 'tadabbur' | 'qurthubi'>>({});

  const allTags = Array.from(new Set(TADABBUR_VERSES.flatMap(v => v.tags)));

  const filteredVerses = selectedTag === 'all' 
    ? TADABBUR_VERSES 
    : TADABBUR_VERSES.filter(v => v.tags.includes(selectedTag));

  const handleCopyVerse = (v: TadabburVerse) => {
    const text = `"${v.translation}" (QS. ${v.surahName}: ${v.ayahNumber})\n\n📖 Tafsir Al-Qurthubi:\n${v.tafsirQurthubi.quote}\n\nHikmah Tadabbur:\n${v.tadabbur}`;
    navigator.clipboard.writeText(text);
    setCopiedId(v.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleReflectToJournal = (v: TadabburVerse) => {
    const ch = CHAPTERS.find(c => c.id === v.relatedChapterId);
    onSaveToJournal({
      date: new Date().toISOString().split('T')[0],
      chapterId: ch ? ch.id : undefined,
      chapterTitle: ch ? ch.title : `Tadabbur QS. ${v.surahName}: ${v.ayahNumber}`,
      title: `Tadabbur & Tafsir Al-Qurthubi QS. ${v.surahName}: ${v.ayahNumber}`,
      reflection: `Ayat yang direnungkan:\n"${v.translation}" (QS. ${v.surahName}: ${v.ayahNumber})\n\n📚 Tafsir Al-Qurthubi (Al-Jami'):\n"${v.tafsirQurthubi.quote}"\n${v.tafsirQurthubi.explanation}\n\nRefleksi & Hikmah Tadabbur:\n${v.tadabbur}\n\nAksi Nyata Saya Hari Ini:\n${v.practicalAction}`,
      gratitudeRating: 5,
      tags: [...v.tags, "TafsirAlQurthubi"]
    });
    setSavedSuccessId(v.id);
    setTimeout(() => setSavedSuccessId(null), 3000);
  };

  const getActiveTab = (verseId: string) => {
    if (viewMode === 'tadabbur') return 'tadabbur';
    if (viewMode === 'qurthubi') return 'qurthubi';
    return activeTabMap[verseId] || 'both';
  };

  const toggleTab = (verseId: string, tab: 'tadabbur' | 'qurthubi' | 'both') => {
    setActiveTabMap(prev => ({ ...prev, [verseId]: tab }));
  };

  return (
    <div className="w-full md:w-[90%] max-w-none mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn">
      
      {/* Header Banner with Tafsir Al-Qurthubi highlight */}
      <div className="bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 text-white rounded-[32px] p-6 sm:p-10 border border-emerald-800/50 shadow-xl relative overflow-hidden mb-8">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-800/60 border border-emerald-600/50 text-emerald-200 text-xs font-bold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Tadabbur & Tafsir Al-Qurthubi</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-serif font-bold mb-3 leading-tight tracking-tight text-white">
            Ayat-Ayat Syukur & <span className="italic text-emerald-400 font-normal">Tafsir Al-Qurthubi</span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light mb-4">
            Al-Qur'an adalah surat cinta dari Sang Pencipta. Bacalah ayat-ayat tematik di bawah ini dengan perlahan, pelajari kedalaman hukum dan hikmah dari kitab klasik mu'tabar <strong>Tafsir Al-Qurthubi (Al-Jami' li Ahkam Al-Qur'an)</strong>, lalu jadikan bahan renungan mendalam di dalam Catatan Jurnal Harian Anda.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-emerald-800/60 text-xs text-emerald-300 font-mono">
            <span className="flex items-center gap-1.5"><Bookmark className="w-3.5 h-3.5 text-amber-400" /> Karya: Imam Abu Abdillah Al-Qurthubi</span>
            <span className="hidden sm:inline">•</span>
            <span>Kitab: Al-Jami' li Ahkam Al-Qur'an</span>
          </div>
        </div>
      </div>

      {/* Global View Mode Switcher */}
      <div className="bg-white dark:bg-slate-900 p-3 sm:p-4 rounded-2xl border border-slate-200 dark:border-slate-800 mb-6 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-sm">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200">
          <Bookmark className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span>Mode Tampilan Pembahasan:</span>
        </div>
        <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl w-full sm:w-auto overflow-x-auto">
          <button
            onClick={() => setViewMode('both')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              viewMode === 'both'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            📖 Tampilkan Semua (Tadabbur & Tafsir)
          </button>
          <button
            onClick={() => setViewMode('qurthubi')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1 ${
              viewMode === 'qurthubi'
                ? 'bg-amber-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Quote className="w-3 h-3" />
            <span>Fokus Tafsir Al-Qurthubi</span>
          </button>
          <button
            onClick={() => setViewMode('tadabbur')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              viewMode === 'tadabbur'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            ✨ Fokus Refleksi Pragmastis
          </button>
        </div>
      </div>

      {/* Tag Filters */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
        <button
          onClick={() => setSelectedTag('all')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer ${
            selectedTag === 'all'
              ? 'bg-emerald-600 text-white shadow-md'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          Semua Ayat ({TADABBUR_VERSES.length})
        </button>
        {allTags.map(tag => (
          <button
            key={tag}
            onClick={() => setSelectedTag(tag)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              selectedTag === tag
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            #{tag}
          </button>
        ))}
      </div>

      {/* Verses Grid / List */}
      <div className="space-y-6">
        {filteredVerses.map(v => {
          const relatedCh = CHAPTERS.find(c => c.id === v.relatedChapterId);
          const isSuccess = savedSuccessId === v.id;
          const currentTab = getActiveTab(v.id);

          return (
            <div
              key={v.id}
              className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-md hover:shadow-xl transition-all relative overflow-hidden"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 flex items-center justify-center font-serif font-bold text-sm">
                    {v.surahNumber}
                  </div>
                  <div>
                    <h3 className="text-lg font-serif font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <span>QS. {v.surahName} : Ayat {v.ayahNumber}</span>
                    </h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      {v.tags.map(t => (
                        <span key={t} className={`text-[10px] font-mono px-2 py-0.5 rounded-md ${t === 'TafsirQurthubi' ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 font-bold' : 'text-slate-400 dark:text-slate-500'}`}>
                          #{t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleCopyVerse(v)}
                    className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs transition-all flex items-center gap-1 cursor-pointer"
                    title="Salin ayat, tafsir, & terjemahan"
                  >
                    {copiedId === v.id ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                    <span className="hidden sm:inline">{copiedId === v.id ? 'Tersalin' : 'Salin Ayat & Tafsir'}</span>
                  </button>
                </div>
              </div>

              {/* Arabic & Translation */}
              <div className="mb-6 text-right">
                <p className="text-2xl sm:text-3xl lg:text-4xl font-serif font-normal text-slate-900 dark:text-white leading-loose tracking-wide mb-3" style={{ direction: 'rtl', fontFamily: "'Traditional Arabic', 'Scheherazade New', serif" }}>
                  {v.arabic}
                </p>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 italic font-mono text-left mb-2">
                  {v.latin}
                </p>
                <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200 font-serif font-medium text-left leading-relaxed">
                  "{v.translation}"
                </p>
              </div>

              {/* Card Level Tab Selector (When viewMode is 'both') */}
              {viewMode === 'both' && (
                <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-100 dark:border-slate-800/60">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Pilih Kajian:</span>
                  <button
                    onClick={() => toggleTab(v.id, 'both')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      currentTab === 'both' ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                    }`}
                  >
                    ✨ Semua
                  </button>
                  <button
                    onClick={() => toggleTab(v.id, 'qurthubi')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
                      currentTab === 'qurthubi' ? 'bg-amber-600 text-white' : 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 hover:bg-amber-100'
                    }`}
                  >
                    <Quote className="w-3 h-3" />
                    <span>Tafsir Al-Qurthubi</span>
                  </button>
                  <button
                    onClick={() => toggleTab(v.id, 'tadabbur')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      currentTab === 'tadabbur' ? 'bg-emerald-600 text-white' : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100'
                    }`}
                  >
                    💡 Hikmah Tadabbur
                  </button>
                </div>
              )}

              {/* 1. Tafsir Al-Qurthubi Box */}
              {(currentTab === 'both' || currentTab === 'qurthubi') && (
                <div className="bg-gradient-to-br from-amber-50 via-amber-100/50 to-amber-50 dark:from-amber-950/40 dark:via-slate-900 dark:to-amber-950/30 border-2 border-amber-300/80 dark:border-amber-700/60 rounded-2xl p-5 sm:p-6 mb-6 text-left shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/10 rounded-full blur-2xl pointer-events-none" />
                  
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2 border-b border-amber-200/60 dark:border-amber-800/40">
                    <div className="flex items-center gap-2 text-amber-900 dark:text-amber-300 font-extrabold text-xs uppercase tracking-wider">
                      <Bookmark className="w-4 h-4 text-amber-600 dark:text-amber-400 fill-current" />
                      <span>{v.tafsirQurthubi.kitabTitle}</span>
                    </div>
                    <span className="text-[10px] font-mono bg-amber-200/70 dark:bg-amber-900/60 text-amber-900 dark:text-amber-200 px-2.5 py-0.5 rounded-full font-bold">
                      Tafsir Mu'tabar
                    </span>
                  </div>

                  {/* Quote from Imam Al-Qurthubi */}
                  <div className="bg-white/80 dark:bg-slate-900/80 border-l-4 border-amber-500 rounded-r-xl p-3.5 mb-4 italic text-slate-800 dark:text-slate-200 font-serif text-xs sm:text-sm">
                    "{v.tafsirQurthubi.quote}"
                  </div>

                  {/* Deep Explanation */}
                  <div className="mb-4">
                    <h5 className="text-xs font-bold uppercase tracking-wider text-amber-900 dark:text-amber-300 mb-1.5 flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                      <span>Kajian Hukum & Bahasa (Imam Al-Qurthubi):</span>
                    </h5>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-serif">
                      {v.tafsirQurthubi.explanation}
                    </p>
                  </div>

                  {/* Scholarly Note */}
                  <div className="pt-3 border-t border-amber-200/60 dark:border-amber-800/40 bg-amber-100/40 dark:bg-amber-900/20 -mx-5 sm:-mx-6 -mb-5 sm:-mb-6 p-4 sm:px-6 rounded-b-2xl">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-amber-900 dark:text-amber-300 block mb-1">
                      📌 Catatan Hikmah Ulama Tafsir:
                    </span>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 italic">
                      {v.tafsirQurthubi.scholarlyNote}
                    </p>
                  </div>
                </div>
              )}

              {/* 2. Tadabbur & Hikmah Box */}
              {(currentTab === 'both' || currentTab === 'tadabbur') && (
                <div className="bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-800/40 rounded-2xl p-5 mb-6 text-left">
                  <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-bold text-xs uppercase tracking-wider mb-2">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>Hikmah & Renungan Tadabbur Pragmastis</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-serif mb-4">
                    {v.tadabbur}
                  </p>
                  <div className="pt-3 border-t border-emerald-200/60 dark:border-emerald-800/40">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 block mb-1">
                      💡 Aksi Nyata Syukur Hari Ini:
                    </span>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 italic">
                      {v.practicalAction}
                    </p>
                  </div>
                </div>
              )}

              {/* Actions Footer */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                {relatedCh && (
                  <button
                    onClick={() => onOpenChapter(relatedCh)}
                    className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1.5 cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Rujukan Terkait: Bab #{relatedCh.id} — {relatedCh.title}</span>
                  </button>
                )}

                <button
                  onClick={() => handleReflectToJournal(v)}
                  disabled={isSuccess}
                  className={`w-full sm:w-auto px-6 py-3 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer ${
                    isSuccess
                      ? 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-200 border border-emerald-300'
                      : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/20'
                  }`}
                >
                  {isSuccess ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-500" />
                      <span>Tersimpan ke Jurnal!</span>
                    </>
                  ) : (
                    <>
                      <PenTool className="w-4 h-4 text-amber-300" />
                      <span>✍️ Jadikan Renungan Jurnal Saya</span>
                    </>
                  )}
                </button>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
