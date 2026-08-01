import React, { useState } from 'react';
import { GUIDE_SECTIONS } from '../data/pengantarData';
import { BookOpen, HelpCircle, Eye, HeartHandshake, Quote, CheckCircle2, ArrowRight, Search, ArrowUpDown, SlidersHorizontal, RotateCcw } from 'lucide-react';

export const GuideSection: React.FC = () => {
  const [selectedSectionId, setSelectedSectionId] = useState<string>(GUIDE_SECTIONS[0].id);
  const [guideSearch, setGuideSearch] = useState('');
  const [guideSort, setGuideSort] = useState<'order-asc' | 'order-desc' | 'title-asc' | 'title-desc'>('order-asc');

  const filteredGuides = GUIDE_SECTIONS.filter((sec) => {
    const q = guideSearch.toLowerCase();
    return (
      !q ||
      sec.title.toLowerCase().includes(q) ||
      sec.subtitle.toLowerCase().includes(q) ||
      sec.content.some(p => p.toLowerCase().includes(q)) ||
      (sec.quotes && sec.quotes.some(qt => qt.text.toLowerCase().includes(q) || qt.source.toLowerCase().includes(q)))
    );
  }).sort((a, b) => {
    if (guideSort === 'order-asc') return GUIDE_SECTIONS.indexOf(a) - GUIDE_SECTIONS.indexOf(b);
    if (guideSort === 'order-desc') return GUIDE_SECTIONS.indexOf(b) - GUIDE_SECTIONS.indexOf(a);
    if (guideSort === 'title-asc') return a.title.localeCompare(b.title, 'id');
    if (guideSort === 'title-desc') return b.title.localeCompare(a.title, 'id');
    return 0;
  });

  const currentSection = GUIDE_SECTIONS.find(s => s.id === selectedSectionId) || GUIDE_SECTIONS[0];

  const getIcon = (name: string) => {
    switch (name) {
      case 'BookOpen': return BookOpen;
      case 'HelpCircle': return HelpCircle;
      case 'Eye': return Eye;
      case 'HeartHandshake': return HeartHandshake;
      default: return BookOpen;
    }
  };

  const Icon = getIcon(currentSection.icon);

  return (
    <div className="w-full md:w-[90%] max-w-none mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn">
      
      {/* Top Banner Card */}
      <div className="bg-gradient-to-r from-teal-900 via-emerald-950 to-slate-900 rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden mb-8 border border-teal-500/30">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-teal-500/20 rounded-full blur-3xl" />
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/30 border border-teal-400/40 text-teal-300 text-xs font-semibold mb-3">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Panduan Resmi Jurnal Syukur & Muhasabah</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-serif font-bold mb-3 leading-tight">
            PELUKLAH NIKMATMU SEBELUM MENJADI KENANGAN
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Panduan lengkap mengenai tata cara pengisian Jurnal Syukur & Renungan Diri untuk menyadari nikmat Allah sebelum terlambat, serta petunjuk pemanfaatan Ebook, Slide, dan Audio sebagai Bahan Dukungan.
          </p>
        </div>
      </div>

      {/* Main Layout: Tabs Sidebar (Left) & Content Reader (Right) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Sidebar Tabs */}
        <div className="md:col-span-4 space-y-3">
          {/* Search & Sort Box */}
          <div className="bg-white dark:bg-slate-800/90 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-700/80">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-600" />
                <span>Cari & Urutkan</span>
              </span>
              {(guideSearch || guideSort !== 'order-asc') && (
                <button
                  onClick={() => { setGuideSearch(''); setGuideSort('order-asc'); }}
                  className="text-[10px] font-bold text-rose-600 hover:text-rose-700 flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              )}
            </div>

            <div className="relative w-full">
              <input
                type="text"
                placeholder="Cari kata kunci dalam panduan..."
                value={guideSearch}
                onChange={(e) => setGuideSearch(e.target.value)}
                className="w-full bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 text-xs rounded-xl pl-8 pr-6 py-2 border border-transparent focus:border-emerald-500 focus:outline-none transition-all"
              />
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
              {guideSearch && (
                <button onClick={() => setGuideSearch('')} className="absolute right-2 top-2 text-xs text-slate-400 hover:text-slate-600">×</button>
              )}
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                Urutkan Materi:
              </label>
              <select
                value={guideSort}
                onChange={(e) => setGuideSort(e.target.value as any)}
                className="w-full bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-200 text-xs font-semibold rounded-xl px-3 py-2 border border-transparent focus:border-emerald-500 focus:outline-none cursor-pointer"
              >
                <option value="order-asc">🔢 Urutan Buku (Awal - Akhir)</option>
                <option value="order-desc">🔢 Urutan Buku (Akhir - Awal)</option>
                <option value="title-asc">🔤 Abjad Judul (A ke Z)</option>
                <option value="title-desc">🔤 Abjad Judul (Z ke A)</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-400 px-2 pt-1">
            <span>Daftar Materi ({filteredGuides.length}):</span>
          </div>

          {filteredGuides.length === 0 ? (
            <div className="p-6 text-center bg-white dark:bg-slate-800/60 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700">
              <p className="text-xs text-slate-500 mb-2">Materi tidak ditemukan.</p>
              <button onClick={() => { setGuideSearch(''); setGuideSort('order-asc'); }} className="text-xs font-bold text-emerald-600 underline cursor-pointer">Reset Pencarian</button>
            </div>
          ) : (
            filteredGuides.map((sec) => {
              const SecIcon = getIcon(sec.icon);
              const isSelected = selectedSectionId === sec.id;
              return (
                <button
                  key={sec.id}
                  onClick={() => {
                    setSelectedSectionId(sec.id);
                    window.scrollTo({ top: 300, behavior: 'smooth' });
                  }}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center gap-3 cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-600 text-white border-emerald-500 shadow-lg font-bold scale-102'
                      : 'bg-white dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-emerald-400'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-700 text-emerald-600 dark:text-emerald-400'
                  }`}>
                    <SecIcon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-serif font-bold truncate">{sec.title}</h4>
                    <p className={`text-[11px] truncate ${isSelected ? 'text-emerald-100' : 'text-slate-400'}`}>
                      {sec.subtitle}
                    </p>
                  </div>
                  <ArrowRight className={`w-4 h-4 shrink-0 ${isSelected ? 'text-white' : 'text-slate-400'}`} />
                </button>
              );
            })
          )}
        </div>

        {/* Content Reader */}
        <div className="md:col-span-8">
          <div className="bg-white dark:bg-slate-800/90 rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-700 shadow-xl">
            
            {/* Title Header */}
            <div className="flex items-center gap-3 pb-6 mb-6 border-b border-slate-100 dark:border-slate-700">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-serif font-bold text-slate-900 dark:text-white">
                  {currentSection.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  {currentSection.subtitle}
                </p>
              </div>
            </div>

            {/* Paragraphs */}
            <div className="space-y-4 mb-8 text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed font-light">
              {currentSection.content.map((p, idx) => (
                <p key={idx} className="first-letter:text-2xl first-letter:font-serif first-letter:font-bold first-letter:text-emerald-600 dark:first-letter:text-emerald-400">
                  {p}
                </p>
              ))}
            </div>

            {/* Quranic / Doa Quote Card */}
            {currentSection.quotes && currentSection.quotes.map((q, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/40 dark:to-teal-950/40 rounded-2xl p-6 border border-emerald-200 dark:border-emerald-800/60 relative overflow-hidden my-6"
              >
                <Quote className="w-10 h-10 text-emerald-600/10 dark:text-emerald-400/10 absolute top-3 right-3 pointer-events-none" />
                <p className="text-sm sm:text-base font-serif italic text-emerald-950 dark:text-emerald-200 leading-relaxed mb-3 relative z-10">
                  "{q.text}"
                </p>
                <div className="text-right text-xs font-bold text-emerald-700 dark:text-emerald-400 tracking-wide uppercase">
                  — {q.source}
                </div>
              </div>
            ))}

            {/* Navigation Bottom */}
            <div className="pt-6 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between">
              <span className="text-xs text-slate-400">
                1000 Nikmat Allah - Jurnal & Muhasabah
              </span>
              {(() => {
                const currentIndex = GUIDE_SECTIONS.findIndex(s => s.id === selectedSectionId);
                if (currentIndex < GUIDE_SECTIONS.length - 1) {
                  const nextSec = GUIDE_SECTIONS[currentIndex + 1];
                  return (
                    <button
                      onClick={() => {
                        setSelectedSectionId(nextSec.id);
                        window.scrollTo({ top: 300, behavior: 'smooth' });
                      }}
                      className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow transition-all"
                    >
                      <span>Lanjut: {nextSec.title}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  );
                }
                return (
                  <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Selesai Membaca Pengantar</span>
                  </span>
                );
              })()}
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
