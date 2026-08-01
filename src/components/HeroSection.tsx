import React, { useState } from 'react';
import { DAILY_BLESSINGS_QUOTES } from '../data/pengantarData';
import { ActiveTab } from '../types/nikmat';
import { Sparkles, RefreshCw, PenTool, BookOpen, Heart, Check, ArrowRight, MessageCircleHeart } from 'lucide-react';
import { AppLogo } from './AppLogo';

interface HeroSectionProps {
  setActiveTab: (tab: ActiveTab) => void;
  onSelectChapter: (id: number) => void;
  searchTerm: string;
  onSearchChange: (val: string) => void;
  onSaveQuickJournal?: (reflection: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  setActiveTab,
  onSelectChapter,
  searchTerm,
  onSearchChange,
  onSaveQuickJournal
}) => {
  const [randomQuoteIndex, setRandomQuoteIndex] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [quickGratitude, setQuickGratitude] = useState('');
  const [hasSaved, setHasSaved] = useState(false);

  const currentBlessing = DAILY_BLESSINGS_QUOTES[randomQuoteIndex];

  const handleShuffle = () => {
    setIsSpinning(true);
    setTimeout(() => {
      const nextIndex = (randomQuoteIndex + 1 + Math.floor(Math.random() * (DAILY_BLESSINGS_QUOTES.length - 1))) % DAILY_BLESSINGS_QUOTES.length;
      setRandomQuoteIndex(nextIndex);
      setIsSpinning(false);
    }, 250);
  };

  const handleSaveQuick = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickGratitude.trim()) return;
    if (onSaveQuickJournal) {
      onSaveQuickJournal(quickGratitude.trim());
    }
    setHasSaved(true);
  };

  return (
    <div className="relative overflow-hidden bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 pt-8 sm:pt-12 pb-16 px-4 sm:px-6 lg:px-8 border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
      
      {/* Soft Spiritual Ambient Background */}
      <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 right-10 w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Top Spiritual Tag */}
        <div className="flex flex-col items-center justify-center mb-6 gap-3">
          <AppLogo size="xl" showText={false} />
          <div className="inline-flex items-center text-center gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-emerald-100/80 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-700/80 text-emerald-900 dark:text-emerald-200 text-[10px] sm:text-xs font-bold uppercase tracking-wider sm:tracking-widest shadow-xs break-words max-w-full">
            <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span>Pendamping Muhasabah Harian Berbasis Al-Qur'an</span>
          </div>
        </div>

        {/* Main Hero Title & Subheadline */}
        <div className="text-center max-w-4xl mx-auto mb-10">
          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-serif leading-[1.2] text-slate-900 dark:text-white mb-6 tracking-tight font-extrabold break-words">
            PELUKLAH NIKMATMU<br />
            <span className="text-emerald-600 dark:text-emerald-400 font-serif inline-block">SEBELUM MENJADI KENANGAN</span>
          </h1>

          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-xl leading-relaxed mb-8 max-w-2xl mx-auto font-light">
            Luangkan lima menit setiap hari untuk mengenali nikmat Allah, menenangkan hati, dan mendekat kepada-Nya.
          </p>

          {/* Three Primary CTAs */}
          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4 w-full max-w-md mx-auto sm:max-w-none mb-10">
            <button
              onClick={() => setActiveTab('jurnal')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold px-8 py-4 rounded-full shadow-lg shadow-emerald-600/20 transition-all transform hover:-translate-y-0.5 text-xs sm:text-sm uppercase tracking-wider min-h-[48px] cursor-pointer"
            >
              <PenTool className="w-4 h-4 text-amber-300 shrink-0" />
              <span>✍️ Mulai Menulis Jurnal</span>
            </button>
            
            <button
              onClick={() => setActiveTab('ai-tafakur')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-extrabold px-8 py-4 rounded-full shadow-lg shadow-amber-500/20 transition-all transform hover:-translate-y-0.5 text-xs sm:text-sm uppercase tracking-wider min-h-[48px] cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-white shrink-0" />
              <span>🤖 Mulai AI Muhasabah</span>
            </button>

            <button
              onClick={() => setActiveTab('katalog')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-bold px-8 py-4 rounded-full shadow-sm transition-all text-xs sm:text-sm uppercase tracking-wider min-h-[48px] cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>📚 50 Bab (1000 Nikmat)</span>
            </button>
          </div>

          {/* Elegant QS Ibrahim Ayat 7 */}
          <div className="max-w-2xl mx-auto bg-amber-50/70 dark:bg-slate-900/80 border border-amber-200/80 dark:border-amber-800/40 rounded-3xl p-5 sm:p-6 shadow-sm text-center backdrop-blur-xs">
            <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm leading-relaxed font-serif italic mb-2">
              “Dan (ingatlah) ketika Tuhanmu memaklumkan: 'Sesungguhnya jika kamu bersyukur, niscaya Aku akan menambah (nikmat) kepadamu, tetapi jika kamu mengingkari (nikmat-Ku), maka sungguh azab-Ku sangat pedih.'”
            </p>
            <span className="inline-block text-emerald-700 dark:text-emerald-400 text-[11px] uppercase tracking-widest font-bold not-italic">
              — QS. Ibrahim: 7
            </span>
          </div>
        </div>

        {/* REPLACEMENT SECTION: What Allah gave you today */}
        <div className="max-w-3xl mx-auto mb-10 bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-[32px] p-6 sm:p-8 shadow-xl text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 font-bold text-xs mb-4">
            <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
            <span>Renungan Kasih Sayang Allah</span>
          </div>
          
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-slate-900 dark:text-white mb-6">
            Hari ini Allah masih memberi Anda:
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-8">
            <div className="px-4 py-2 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-medium text-sm sm:text-base flex items-center gap-2 shadow-xs">
              <span className="text-rose-500">❤️</span><span>Iman</span>
            </div>
            <div className="px-4 py-2 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-medium text-sm sm:text-base flex items-center gap-2 shadow-xs">
              <span className="text-rose-500">❤️</span><span>Nafas</span>
            </div>
            <div className="px-4 py-2 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-medium text-sm sm:text-base flex items-center gap-2 shadow-xs">
              <span className="text-rose-500">❤️</span><span>Waktu</span>
            </div>
            <div className="px-4 py-2 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-medium text-sm sm:text-base flex items-center gap-2 shadow-xs">
              <span className="text-rose-500">❤️</span><span>Kesempatan</span>
            </div>
            <div className="px-4 py-2 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-medium text-sm sm:text-base flex items-center gap-2 shadow-xs">
              <span className="text-rose-500">❤️</span><span>Orang-orang yang Anda cintai</span>
            </div>
          </div>

          <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm font-light mb-6">
            Lalu, mari kita sejenak merenung dan mencatatnya. Jangan tunggu sampai nikmat tersebut berlalu baru kita menyadarinya.
          </p>

          {/* FITUR PERTAMA: Direct Gratitude Journaling */}
          <div className="bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800/80 rounded-2xl p-4 sm:p-6 text-left">
            {!hasSaved ? (
              <form onSubmit={handleSaveQuick} className="space-y-4">
                <label className="block text-sm sm:text-base font-serif font-bold text-slate-800 dark:text-slate-200">
                  Apa nikmat terbesar yang Anda rasakan hari ini?
                </label>
                <textarea
                  rows={3}
                  value={quickGratitude}
                  onChange={(e) => setQuickGratitude(e.target.value)}
                  placeholder="Tuliskan sejenak dengan jujur... (misal: Alhamdulillah hari ini saya masih bisa bangun dalam keadaan sehat dan tenang...)"
                  className="w-full bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-sm rounded-xl p-4 border border-slate-300 dark:border-slate-700 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 focus:outline-none transition-all resize-none shadow-inner"
                  required
                />
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={!quickGratitude.trim()}
                    className="bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold px-6 py-3 rounded-xl text-xs sm:text-sm uppercase tracking-wider shadow-md transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <PenTool className="w-4 h-4" />
                    <span>Simpan Kesyukuran Hari Ini</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="py-6 text-center space-y-4 animate-fadeIn">
                <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto shadow-sm">
                  <Check className="w-7 h-7" />
                </div>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-slate-900 dark:text-white">
                  MasyaAllah...
                </h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-lg mx-auto font-serif italic">
                  "Semoga Allah menambah nikmat kepada Anda karena telah mengingat-Nya hari ini."
                </p>
                <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
                  <button
                    onClick={() => setActiveTab('jurnal')}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-2.5 rounded-xl text-xs sm:text-sm flex items-center gap-2 shadow-md cursor-pointer"
                  >
                    <span>Lihat & Lengkapi di Jurnal Saya</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => { setQuickGratitude(''); setHasSaved(false); }}
                    className="bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold px-4 py-2.5 rounded-xl text-xs cursor-pointer"
                  >
                    + Tulis Kesyukuran Lainnya
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Gentle Inspiration: Renungan Nikmat Hari Ini */}
        <div className="max-w-2xl mx-auto bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-7 shadow-sm relative overflow-hidden backdrop-blur-xs">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <MessageCircleHeart className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
                Inspirasi Renungan Nikmat
              </span>
            </div>
            <button
              onClick={handleShuffle}
              disabled={isSpinning}
              className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300 hover:text-slate-900 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 px-3 py-1 rounded-full border border-slate-200 dark:border-slate-700 transition-all font-medium active:scale-95 cursor-pointer"
              title="Ganti inspirasi nikmat"
            >
              <RefreshCw className={`w-3 h-3 shrink-0 ${isSpinning ? 'animate-spin text-emerald-500' : ''}`} />
              <span>Ganti Nikmat</span>
            </button>
          </div>

          <div className={`transition-opacity duration-300 ${isSpinning ? 'opacity-30' : 'opacity-100'}`}>
            <h3 className="text-base sm:text-lg font-serif font-bold text-slate-800 dark:text-white mb-2">
              {currentBlessing.title}
            </h3>
            <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed font-serif italic mb-4">
              "{currentBlessing.desc}"
            </p>
            <div className="flex items-center justify-end">
              <button
                onClick={() => {
                  if (onSaveQuickJournal) onSaveQuickJournal(`Bersyukur atas ${currentBlessing.title}: ${currentBlessing.desc}`);
                  setActiveTab('jurnal');
                }}
                className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>Jadikan Catatan Syukur Hari Ini</span> →
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
