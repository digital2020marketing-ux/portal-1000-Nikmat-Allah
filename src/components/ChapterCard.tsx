import React from 'react';
import { Chapter } from '../types/nikmat';
import { BookOpen, Presentation, Headphones, FileText, CheckCircle2, Circle, ArrowUpRight } from 'lucide-react';

interface ChapterCardProps {
  chapter: Chapter;
  isCompleted: boolean;
  onToggleComplete: (id: number) => void;
  onOpenMedia: (chapter: Chapter, type: 'ebook' | 'slide' | 'audio' | 'jurnal') => void;
  onOpenExplanation: (chapter: Chapter) => void;
  badgeBg: string;
  badgeText: string;
  isSynced?: boolean;
  onSync?: () => void;
  onOpenAudio?: () => void;
  onOpenJournal?: () => void;
  onOpenAi?: () => void;
}

export const ChapterCard: React.FC<ChapterCardProps> = ({
  chapter,
  isCompleted,
  onToggleComplete,
  onOpenMedia,
  onOpenExplanation,
  badgeBg,
  badgeText,
  isSynced,
  onSync,
  onOpenAudio,
  onOpenJournal,
  onOpenAi
}) => {
  const hasSlide = chapter.media.slide && chapter.media.slide.trim() !== '-' && chapter.media.slide.trim() !== '';

  return (
    <div className={`group relative bg-white dark:bg-slate-800/90 rounded-2xl p-5 sm:p-6 border transition-all duration-300 hover:shadow-xl flex flex-col justify-between ${
      isSynced
        ? 'border-2 border-amber-500 dark:border-amber-400 bg-amber-50/20 dark:bg-amber-950/20 shadow-lg ring-2 ring-amber-400/20'
        : isCompleted 
        ? 'border-emerald-500/50 dark:border-emerald-500/40 bg-emerald-50/30 dark:bg-emerald-950/20' 
        : 'border-slate-200 dark:border-slate-700/80 hover:border-slate-300 dark:hover:border-slate-600'
    }`}>
      
      {/* Top Header: Bab Number & Section Badge */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-900 dark:bg-slate-700 text-white font-serif font-bold text-xs sm:text-sm">
              #{chapter.id}
            </span>
            <span className={`px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide uppercase ${badgeBg}`}>
              {badgeText}
            </span>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleComplete(chapter.id);
            }}
            className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-lg transition-all focus:outline-none"
            title={isCompleted ? "Tandai belum selesai" : "Tandai sudah dipelajari"}
          >
            {isCompleted ? (
              <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/50 px-2 py-0.5 rounded-full">
                <CheckCircle2 className="w-4 h-4 fill-emerald-600 dark:fill-emerald-400 text-white" />
                <span>Selesai</span>
              </span>
            ) : (
              <span className="flex items-center gap-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                <Circle className="w-4 h-4" />
                <span>Belum</span>
              </span>
            )}
          </button>
        </div>

        {/* Range Label */}
        <div className="text-xs font-mono font-medium text-emerald-600 dark:text-emerald-400 mb-1">
          {chapter.range}
        </div>

        {/* Title */}
        <h3 className="text-lg sm:text-xl font-serif font-bold text-slate-900 dark:text-white mb-2 leading-snug group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
          {chapter.title}
        </h3>

        {/* Description */}
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3 mb-5 font-light">
          {chapter.description}
        </p>
      </div>

      {/* Bottom Actions: Primary Explanation Button + 4 Media Buttons */}
      <div className="pt-4 border-t border-slate-100 dark:border-slate-700/60 mt-auto space-y-2.5">
        {/* Primary Action Button */}
        <button
          onClick={() => onOpenExplanation(chapter)}
          className="w-full py-2.5 px-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-xl text-xs sm:text-sm font-bold tracking-wide transition-all shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2 group/main active:scale-[0.98] text-center"
        >
          <BookOpen className="w-4 h-4 text-emerald-200 group-hover/main:scale-110 transition-transform shrink-0" />
          <span className="leading-tight">📖 Baca Materi & Penjelasan Bab</span>
        </button>

        <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider pt-0.5">
          4 File Media (Unduh / Tampilan Asli):
        </div>
        <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
          {/* E-Book Button */}
          <button
            onClick={() => onOpenMedia(chapter, 'ebook')}
            className="flex items-center justify-center gap-1.5 py-2 px-2 bg-slate-100 dark:bg-slate-700/80 hover:bg-emerald-600 hover:text-white dark:hover:bg-emerald-600 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-semibold transition-all group/btn shadow-sm min-h-[38px] active:scale-95"
          >
            <BookOpen className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 group-hover/btn:text-white shrink-0" />
            <span>E-Book</span>
            <ArrowUpRight className="w-3 h-3 opacity-60 ml-auto shrink-0" />
          </button>

          {/* Audio Pembahasan Button */}
          <button
            onClick={() => onOpenMedia(chapter, 'audio')}
            className="flex items-center justify-center gap-1.5 py-2.5 px-2 bg-slate-100 dark:bg-slate-700/80 hover:bg-purple-600 hover:text-white dark:hover:bg-purple-600 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-semibold transition-all group/btn shadow-sm min-h-[42px] active:scale-95"
          >
            <Headphones className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400 group-hover/btn:text-white shrink-0" />
            <span>Audio</span>
            <ArrowUpRight className="w-3 h-3 opacity-60 ml-auto shrink-0" />
          </button>

          {/* Slide Presentasi Button */}
          <button
            onClick={() => hasSlide && onOpenMedia(chapter, 'slide')}
            disabled={!hasSlide}
            className={`flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-xs font-semibold transition-all shadow-sm min-h-[42px] active:scale-95 ${
              hasSlide 
                ? 'bg-slate-100 dark:bg-slate-700/80 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 text-slate-700 dark:text-slate-200 cursor-pointer group/btn' 
                : 'bg-slate-50 dark:bg-slate-800/40 text-slate-400 dark:text-slate-600 cursor-not-allowed border border-dashed border-slate-200 dark:border-slate-800'
            }`}
            title={hasSlide ? "Lihat Slide Visual" : "Slide visual untuk bab ini belum tersedia"}
          >
            <Presentation className={`w-3.5 h-3.5 shrink-0 ${hasSlide ? 'text-blue-600 dark:text-blue-400 group-hover/btn:text-white' : 'text-slate-400'}`} />
            <span>{hasSlide ? 'Slide' : 'Slide (-)'}</span>
            {hasSlide && <ArrowUpRight className="w-3 h-3 opacity-60 ml-auto shrink-0" />}
          </button>

          {/* Lembar Jurnal Printable Button */}
          <button
            onClick={() => onOpenMedia(chapter, 'jurnal')}
            className="flex items-center justify-center gap-1.5 py-2.5 px-2 bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-500 hover:text-white text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800/60 rounded-xl text-xs font-semibold transition-all group/btn shadow-sm min-h-[42px] active:scale-95"
          >
            <FileText className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 group-hover/btn:text-white shrink-0" />
            <span>Jurnal</span>
            <ArrowUpRight className="w-3 h-3 opacity-60 ml-auto shrink-0" />
          </button>

        </div>

        {/* SYNC ACTIONS ROW */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 mt-1">
          {isSynced ? (
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-700/60 animate-fadeIn">
              <span className="text-xs font-extrabold text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                <span className="leading-tight">✓ Bab Aktif Tersinkron</span>
              </span>
              <button
                onClick={onOpenAi}
                className="px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold flex items-center gap-1 shadow-xs transition-all active:scale-95 cursor-pointer shrink-0 ml-2"
                title="Diskusikan bab ini dengan AI Teman Muhasabah"
              >
                <span>💬 Tanya AI</span>
              </button>
            </div>
          ) : (
            <button
              onClick={onSync}
              className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-600 hover:text-white text-slate-700 dark:text-slate-300 text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-2xs active:scale-95 cursor-pointer group/sync"
            >
              <span className="group-hover/sync:scale-110 transition-transform">⚡</span>
              <span>Jadikan Bab Aktif & Sinkronkan</span>
            </button>
          )}
        </div>
      </div>

    </div>
  );
};

