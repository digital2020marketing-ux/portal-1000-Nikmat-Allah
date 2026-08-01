import React, { useState } from 'react';
import { JournalEntry } from '../types/nikmat';
import { Sparkles, HeartHandshake, Copy, Check, PenTool, Volume2, Bookmark, Heart } from 'lucide-react';

interface DoaSectionProps {
  onSaveToJournal: (entry: Omit<JournalEntry, 'id'>) => void;
}

interface DoaItem {
  id: string;
  category: 'nabi' | 'rasulullah' | 'rida' | 'pagi-petang';
  categoryLabel: string;
  title: string;
  arabic: string;
  latin: string;
  translation: string;
  context: string;
  bestTime: string;
  tags: string[];
}

const DOA_COLLECTION: DoaItem[] = [
  {
    id: 'doa-sulaiman',
    category: 'nabi',
    categoryLabel: 'Doa Para Nabi',
    title: 'Doa Nabi Sulaiman AS: Agar Tetap Pandai Bersyukur',
    arabic: 'رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَىٰ وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ وَأَدْخِلْنِي بِرَحْمَتِكَ فِي عِبَادِكَ الصَّالِحِينَ',
    latin: "Rabbi awzi'nī an asykura ni'matakal-latī an'amta 'alayya wa-'alā wālidayya wa-an a'mala shālihan tardhāhu wa-adkhilnī bi-rahmatika fī 'ibādikas-shālihīn.",
    translation: "Ya Tuhanku, berilah aku ilham untuk tetap mensyukuri nikmat-Mu yang telah Engkau anugerahkan kepadaku dan kepada kedua orang tuaku dan untuk mengerjakan amal saleh yang Engkau ridai; dan masukkanlah aku dengan rahmat-Mu ke dalam golongan hamba-hamba-Mu yang saleh. (QS. An-Naml: 19)",
    context: "Doa ini diucapkan oleh Nabi Sulaiman tatkala beliau tersenyum mendengar percakapan semut yang takut terinjak tentaranya. Meskipun memiliki kekuasaan, kekayaan, dan ilmu yang luar biasa, beliau tidak takabur dan segera memohon ilham agar tetap bersyukur dan tidak lupa diri.",
    bestTime: "Dibaca setiap sujud terakhir, setelah shalat wajib, atau saat menerima rezeki dan kebahagiaan.",
    tags: ["NabiSulaiman", "SyukurNikmat", "OrangTua"]
  },
  {
    id: 'doa-rasul-syukur',
    category: 'rasulullah',
    categoryLabel: 'Doa Rasulullah SAW',
    title: 'Doa yang Diajarkan Rasulullah kepada Muadz bin Jabal',
    arabic: 'اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ',
    latin: "Allāhumma a'innī 'alā dzikrika wa syukrika wa husni 'ibādatik.",
    translation: "Ya Allah, bantulah aku untuk senantiasa mengingat-Mu, bersyukur kepada-Mu, dan memperbagus ibadah kepada-Mu. (HR. Abu Dawud & An-Nasa'i)",
    context: "Rasulullah memegang tangan Muadz bin Jabal dan bersabda: 'Demi Allah, aku benar-benar mencintaimu wahai Muadz. Maka janganlah engkau tinggalkan doa ini di setiap akhir shalatmu.' Doa ini adalah pengakuan bahwa kita tidak akan mampu bersyukur tanpa pertolongan dan taufik dari Allah.",
    bestTime: "Dibaca sebelum atau sesudah salam pada setiap shalat lima waktu.",
    tags: ["Zikir", "PertolonganAllah", "Shalat"]
  },
  {
    id: 'doa-rida-takdir',
    category: 'rida',
    categoryLabel: 'Rida & Ketenangan Jiwa',
    title: 'Doa Mohon Ketenangan & Rida Atas Ketetapan Allah',
    arabic: 'رَضِيتُ بِاللَّهِ رَبًّا وَبِالْإِسْلَامِ دِينًا وَبِمُحَمَّدٍ نَبِيًّا وَرَسُولًا',
    latin: "Radhītu billāhi rabban, wa bil-islāmi dīnan, wa bi-muhammadin nabiyyan wa rasūlā.",
    translation: "Aku rida Allah sebagai Tuhanku, Islam sebagai agamaku, dan Nabi Muhammad sebagai nabi dan rasulku. (HR. Tirmidzi & Abu Dawud)",
    context: "Barangsiapa membaca doa ini tiga kali di waktu pagi dan tiga kali di waktu petang, maka Allah berjanji akan meridakannya (membuat hatinya tenang dan puas atas segala ketetapan hidupnya) pada hari kiamat kelak.",
    bestTime: "Dibaca 3 kali setiap pagi (setelah Subuh) dan 3 kali setiap petang (setelah Ashar).",
    tags: ["Rida", "Ketenangan", "PagiPetang"]
  },
  {
    id: 'doa-penghilang-gelisah',
    category: 'rasulullah',
    categoryLabel: 'Doa Rasulullah SAW',
    title: 'Doa Penghilang Gelisah, Sedih, dan Beban Berat',
    arabic: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَأَعُوذُ بِكَ مِنَ الْعَجْزِ وَالْكَسَلِ، وَأَعُوذُ بِكَ مِنَ الْجُبْنِ وَالْبُخْلِ، وَأَعُوذُ بِكَ مِنْ غَلَبَةِ الدَّيْنِ وَقَهْرِ الرِّجَالِ',
    latin: "Allāhumma innī a'ūdzu bika minal-hammi wal-hazani, wa a'ūdzu bika minal-'ajzi wal-kasali, wa a'ūdzu bika minal-jubni wal-bukhli, wa a'ūdzu bika min ghalabatid-dayni wa qahrir-rijāl.",
    translation: "Ya Allah, sesungguhnya aku berlindung kepada-Mu dari rasa gelisah dan sedih, dari kelemahan dan kemalasan, dari sifat pengecut dan kikir, serta dari lilitan hutang dan penindasan orang lain. (HR. Bukhari)",
    context: "Doa ini diajarkan oleh Rasulullah kepada Abu Umamah Al-Bahili yang sedang duduk termenung di masjid di luar waktu shalat karena dililit hutang dan kesedihan berat. Doa ini adalah benteng mental bagi seorang Muslim menghadapi tekanan hidup modern.",
    bestTime: "Dibaca saat hati merasa sumpek, cemas, atau saat menghadapi tekanan ekonomi dan pekerjaan.",
    tags: ["AntiGelisah", "MentalHealth", "DoaHarian"]
  },
  {
    id: 'doa-ibrahim',
    category: 'nabi',
    categoryLabel: 'Doa Para Nabi',
    title: 'Doa Nabi Ibrahim AS: Untuk Ketenangan Rumah Tangga & Keturunan',
    arabic: 'رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاهِ وَمِن ذُرِّيَّتِي ۚ رَبَّنَا وَتَقَبَّلْ دُعَاءِ ﴿٤٠﴾ رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ ﴿٤١﴾',
    latin: "Rabbij'alnī muqīmash-shalāti wa min dzurriyyatī, rabbanā wa taqabbal du'ā'(i). Rabbanaghfir lī wa li-wālidayya wa lil-mu'minīna yawma yaqūmul-hisāb.",
    translation: "Ya Tuhanku, jadikanlah aku dan anak cucuku orang-orang yang tetap mendirikan shalat, ya Tuhan kami, perkenankanlah doaku. Ya Tuhan kami, beri ampunlah aku dan kedua ibu bapaku dan sekalian orang-orang mukmin pada hari terjadinya hisab (hari kiamat). (QS. Ibrahim: 40-41)",
    context: "Doa agung Nabi Ibrahim setelah beliau meletakkan keluarganya di lembah tandus Mekkah. Beliau menyadari bahwa nikmat terbesar bagi sebuah keluarga bukanlah kemewahan materi, melainkan keistiqamahan mendirikan shalat dan saling mendoakan ampunan.",
    bestTime: "Dibaca setiap selesai shalat berjamaah bersama keluarga atau saat mendoakan anak-anak.",
    tags: ["Keluarga", "AnakCucu", "Shalat"]
  },
  {
    id: 'doa-yunus',
    category: 'nabi',
    categoryLabel: 'Doa Para Nabi',
    title: 'Doa Nabi Yunus AS (Dzun Nun): Pembuka Jalan Kesulitan',
    arabic: 'لَا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ',
    latin: "Lā ilāha illā anta subhānaka innī kuntu minazh-zhālimīn.",
    translation: "Tidak ada Tuhan selain Engkau. Maha Suci Engkau, sesungguhnya aku adalah termasuk orang-orang yang zalim. (QS. Al-Anbiya: 87)",
    context: "Doa yang dipanjatkan Nabi Yunus dari dalam kegelapan perut ikan paus di dasar samudra. Rasulullah SAW bersabda bahwa tidaklah seorang Muslim berdoa dengan kalimat ini untuk masalah apa pun, melainkan Allah pasti akan mengabulkan doanya.",
    bestTime: "Dibaca sebanyak 40 kali atau dalam sujud saat menghadapi jalan buntu dan cobaan berat.",
    tags: ["Taubat", "Pertolongan", "Cobaan"]
  }
];

export const DoaSection: React.FC<DoaSectionProps> = ({
  onSaveToJournal
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [savedSuccessId, setSavedSuccessId] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: '🌟 Semua Doa Pilihan' },
    { id: 'nabi', label: '🕋 Doa Para Nabi' },
    { id: 'rasulullah', label: '📜 Doa Rasulullah SAW' },
    { id: 'rida', label: '🌿 Rida & Ketenangan' }
  ];

  const filteredDoa = selectedCategory === 'all'
    ? DOA_COLLECTION
    : DOA_COLLECTION.filter(d => d.category === selectedCategory);

  const handleCopyDoa = (d: DoaItem) => {
    const text = `${d.title}\n\n${d.arabic}\n(${d.latin})\n\nArtinya:\n"${d.translation}"`;
    navigator.clipboard.writeText(text);
    setCopiedId(d.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleReflectToJournal = (d: DoaItem) => {
    onSaveToJournal({
      date: new Date().toISOString().split('T')[0],
      chapterTitle: 'Doa & Munajat',
      title: `Munajat: ${d.title}`,
      reflection: `Doa yang saya panjatkan hari ini:\n${d.arabic}\n"${d.translation}"\n\nHayat batin & harapan saya kepada Allah:\nYa Allah, karuniakanlah kepadaku keikhlasan dan ketenangan seperti makna dalam doa ini...`,
      gratitudeRating: 5,
      tags: [...d.tags, 'DoaHarian']
    });
    setSavedSuccessId(d.id);
    setTimeout(() => setSavedSuccessId(null), 3000);
  };

  return (
    <div className="w-full md:w-[90%] max-w-none mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-emerald-950 via-slate-900 to-amber-950 text-white rounded-[32px] p-6 sm:p-10 border border-amber-800/40 shadow-xl relative overflow-hidden mb-8">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-800/50 border border-amber-600/50 text-amber-200 text-xs font-bold uppercase tracking-widest mb-3">
            <HeartHandshake className="w-3.5 h-3.5 text-amber-400" />
            <span>Kumpulan Doa & Munajat Syukur</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-serif font-bold mb-3 leading-tight tracking-tight text-white">
            Doa Penenteram Hati & <span className="italic text-amber-400 font-normal">Pembuka Cahaya Syukur</span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
            Doa adalah senjata orang beriman dan tali penghubung paling intim antara hamba dengan Rabb-nya. Amalkan doa-doa pilihan di bawah ini, salin untuk pengingat pribadi, atau jadikan catatan munajat harian di dalam jurnal Anda.
          </p>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer ${
              selectedCategory === cat.id
                ? 'bg-amber-600 text-white shadow-md shadow-amber-600/20'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Doa Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredDoa.map(d => {
          const isSuccess = savedSuccessId === d.id;

          return (
            <div
              key={d.id}
              className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-md hover:shadow-xl transition-all flex flex-col justify-between relative overflow-hidden"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800/50">
                    {d.categoryLabel}
                  </span>
                  <button
                    onClick={() => handleCopyDoa(d)}
                    className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs transition-all flex items-center gap-1 cursor-pointer"
                    title="Salin doa ini"
                  >
                    {copiedId === d.id ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedId === d.id ? 'Tersalin' : 'Salin'}</span>
                  </button>
                </div>

                <h3 className="text-lg sm:text-xl font-serif font-bold text-slate-900 dark:text-white mb-6">
                  {d.title}
                </h3>

                {/* Arabic Text */}
                <div className="mb-6 bg-amber-50/40 dark:bg-slate-950/50 p-5 rounded-2xl border border-amber-100 dark:border-slate-800 text-right">
                  <p className="text-xl sm:text-2xl lg:text-3xl font-serif font-normal text-slate-900 dark:text-white leading-loose mb-3" style={{ direction: 'rtl', fontFamily: "'Traditional Arabic', 'Scheherazade New', serif" }}>
                    {d.arabic}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 italic font-mono text-left mb-2">
                    {d.latin}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-serif font-medium text-left leading-relaxed">
                    "{d.translation}"
                  </p>
                </div>

                {/* Context / Best Time */}
                <div className="space-y-3 mb-6 text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-light">
                  <p className="leading-relaxed">
                    <strong>💡 Asal / Makna:</strong> {d.context}
                  </p>
                  <p className="bg-emerald-50/70 dark:bg-emerald-950/30 p-3 rounded-xl border border-emerald-200/60 dark:border-emerald-800/40 text-emerald-900 dark:text-emerald-300">
                    <strong>⏰ Waktu Terbaik:</strong> {d.bestTime}
                  </p>
                </div>
              </div>

              {/* Footer Action */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => handleReflectToJournal(d)}
                  disabled={isSuccess}
                  className={`w-full py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer ${
                    isSuccess
                      ? 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-200 border border-emerald-300'
                      : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/20'
                  }`}
                >
                  {isSuccess ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-500" />
                      <span>Tersimpan di Jurnal Munajat!</span>
                    </>
                  ) : (
                    <>
                      <PenTool className="w-4 h-4 text-amber-300" />
                      <span>✍️ Jadikan Catatan Munajat Jurnal Saya</span>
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
