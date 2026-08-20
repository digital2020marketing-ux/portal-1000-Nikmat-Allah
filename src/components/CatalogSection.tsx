import React from 'react';
import { Chapter, UserProgress } from '../types/nikmat';
import { CHAPTERS, BAGIAN_LIST } from '../data/nikmatData';
import { ChapterCard } from './ChapterCard';
import { Search, Sparkles } from 'lucide-react';

interface CatalogSectionProps {
  progress: UserProgress;
  onToggleComplete: (id: number) => void;
  onOpenMedia: (chapter: Chapter, type: 'ebook' | 'slide' | 'audio' | 'printable') => void;
  onOpenExplanation: (chapter: Chapter) => void;
  searchTerm: string;
  onSearchChange: (val: string) => void;
  syncedChapterId?: number;
  onUpdateSyncedChapter?: (id: number) => void;
  onOpenAudio?: (ch: any) => void;
  onOpenJournal?: (ch: any) => void;
  onOpenAi?: (ch: any) => void;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  progress,
  onToggleComplete,
  onOpenMedia,
  onOpenExplanation,
  searchTerm,
  onSearchChange,
  syncedChapterId,
  onUpdateSyncedChapter,
  onOpenAudio,
  onOpenJournal,
  onOpenAi
}) => {
  const activeChId = syncedChapterId || 1;
  const activeCh = CHAPTERS.find(c => c.id === activeChId);

  // Filter based on search term
  const filteredChapters = CHAPTERS.filter((ch) => {
    if (!searchTerm.trim()) return true;
    const term = searchTerm.toLowerCase();
    return (
      ch.title.toLowerCase().includes(term) ||
      ch.range.toLowerCase().includes(term) ||
      ch.description.toLowerCase().includes(term) ||
      `bab ${ch.id}`.includes(term) ||
      ch.bagianTitle.toLowerCase().includes(term)
    );
  });

  return (
    <div className="w-full md:w-[90%] max-w-none mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn">
      
      {/* Top Section Intro */}
      <div className="bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 text-white rounded-[32px] sm:rounded-[40px] p-6 sm:p-10 border border-emerald-800/60 shadow-xl relative overflow-hidden mb-8">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-800/60 border border-emerald-600/50 text-emerald-200 text-xs font-bold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Rujukan 1000 Nikmat Allah</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-serif font-bold mb-3 leading-tight tracking-tight text-white">
            50 Bab Rujukan Material <span className="italic text-emerald-400 font-normal">Peluklah Nikmatmu Sebelum Menjadi Kenangan</span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light mb-4">
            Setiap Bab memuat 20 rincian nikmat tematik sebagai <strong>bahan rujukan (Total 1000 Nikmat)</strong> untuk memandu Anda menyadari nikmat Allah sebelum terlambat saat mengisi <strong>Jurnal Syukur dan Renungan Diri</strong>.
          </p>
          {activeCh && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-950/80 border-2 border-emerald-500/40 p-4 rounded-2xl shadow-lg mt-5 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 text-slate-950 font-black text-sm flex items-center justify-center shadow-md shrink-0">
                  #{activeCh.id}
                </div>
                <div>
                  <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-amber-300">
                    🎯 Bab Aktif Tersinkronisasi
                  </div>
                  <div className="text-sm sm:text-base font-bold text-white leading-tight">
                    {activeCh.title}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button onClick={() => onOpenAudio?.(activeCh)} className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold flex items-center gap-1 shadow-xs transition-all cursor-pointer">🎧 Audio</button>
                <button onClick={() => onOpenJournal?.(activeCh)} className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold flex items-center gap-1 shadow-xs transition-all cursor-pointer">✍️ Jurnal</button>
                <button onClick={() => onOpenAi?.(activeCh)} className="px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold flex items-center gap-1 shadow-xs transition-all cursor-pointer">💬 AI</button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Results Count Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 px-2">
        <div>
          <h2 className="text-lg sm:text-xl font-serif font-bold text-slate-900 dark:text-white">
            Daftar Lengkap 50 Bab Nikmat Allah
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {searchTerm ? `Hasil pencarian "${searchTerm}" (${filteredChapters.length} bab ditemukan)` : `Menampilkan seluruh 50 bab (Total 1000 Butir Nikmat)`}
          </p>
        </div>

        <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
          Total: <span className="text-emerald-600 dark:text-emerald-400 font-bold">{filteredChapters.length}</span> Bab
        </div>
      </div>

      {/* Grid of Chapter Cards */}
      {filteredChapters.length === 0 ? (
        <div className="bg-white dark:bg-slate-800/90 rounded-3xl p-12 text-center border border-dashed border-slate-300 dark:border-slate-700 my-8">
          <div className="w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-950/40 flex items-center justify-center mx-auto mb-4 text-emerald-500">
            <Search className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-serif font-bold text-slate-800 dark:text-white mb-2">
            Bab Tidak Ditemukan
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 max-w-sm mx-auto mb-6">
            Tidak ada bab yang sesuai dengan kata kunci "{searchTerm}". Coba gunakan kata kunci lain.
          </p>
          <button
            onClick={() => onSearchChange('')}
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-xs sm:text-sm transition-all shadow cursor-pointer"
          >
            Hapus Pencarian
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredChapters.map((chapter) => {
            const isCompleted = progress.completedChapters.includes(chapter.id);
            const bgBadge = BAGIAN_LIST.find(b => b.id === chapter.bagianId);
            return (
              <ChapterCard
                key={chapter.id}
                chapter={chapter}
                isCompleted={isCompleted}
                onToggleComplete={onToggleComplete}
                onOpenMedia={onOpenMedia}
                onOpenExplanation={onOpenExplanation}
                badgeBg={bgBadge ? bgBadge.badgeBg : 'bg-slate-100 text-slate-800'}
                badgeText={bgBadge ? bgBadge.badgeText : 'Kajian'}
                isSynced={chapter.id === syncedChapterId}
                onSync={() => onUpdateSyncedChapter?.(chapter.id)}
                onOpenAudio={() => onOpenAudio?.(chapter)}
                onOpenJournal={() => onOpenJournal?.(chapter)}
                onOpenAi={() => onOpenAi?.(chapter)}
              />
            );
          })}
        </div>
      )}

    </div>
  );
};
