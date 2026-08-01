import React from 'react';
import { 
  BookOpen, 
  Presentation, 
  Headphones, 
  FileText, 
  PenTool, 
  ChevronRight,
  LayoutList,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { ActiveTab, UserProgress } from '../types/nikmat';
import { CHAPTERS } from '../data/nikmatData';
import { AppLogo } from './AppLogo';
import { SingleColumnDashboardMenu } from './SingleColumnDashboardMenu';
import { DisclaimerSection } from './DisclaimerSection';

interface SpiritualHomeViewProps {
  setActiveTab: (tab: ActiveTab) => void;
  onSelectChapter?: (id: number) => void;
  progress: UserProgress;
  journals?: any[];
  onSaveQuickJournal?: (reflection: string) => void;
  syncedChapterId?: number;
  onUpdateSyncedChapter?: (id: number) => void;
  onOpenAudio?: (ch: any) => void;
  onOpenJournal?: (ch: any) => void;
  onOpenAi?: (ch: any) => void;
  onOpenCatalog?: () => void;
}

export const SpiritualHomeView: React.FC<SpiritualHomeViewProps> = ({
  setActiveTab,
  onSelectChapter,
  progress,
  syncedChapterId = 1,
  onUpdateSyncedChapter = (_id: number) => {}
}) => {
  const currentChapter = CHAPTERS.find(c => c.id === syncedChapterId) || CHAPTERS[0];

  const handleOpenChapterMedia = (chapterId: number, tab: ActiveTab) => {
    onUpdateSyncedChapter(chapterId);
    if (onSelectChapter) {
      onSelectChapter(chapterId);
    }
    setActiveTab(tab);
  };

  return (
    <div className="bg-[#FCFDFB] dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans transition-colors duration-300 min-h-screen">
      
      {/* =========================================================
          1. HEADER HERO BANNER (Direct & Simple Focus on Materi)
          ========================================================= */}
      <section className="relative overflow-hidden pt-8 sm:pt-14 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 border-b border-slate-200/60 dark:border-slate-800/60">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-b from-emerald-500/10 via-teal-500/5 to-transparent rounded-full blur-3xl pointer-events-none" />
        
        <div className="w-full md:w-[90%] max-w-none mx-auto text-center relative z-10">
          <div className="flex flex-col items-center justify-center mb-4 gap-2">
            <AppLogo size="lg" showText={false} />
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/90 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-bold tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Aplikasi 50 Bab Materi 1000 Nikmat Allah</span>
            </div>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-extrabold tracking-tight text-slate-900 dark:text-white mb-3">
            Materi Pembelajaran 1000 Nikmat Allah
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-base font-light max-w-2xl mx-auto mb-6">
            Pilih bab materi di bawah ini untuk langsung membaca E-Book PDF, menyimak Slide Presentasi, mendengarkan Kajian Audio, atau mengisi Worksheet Digital.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => setActiveTab('ebook')}
              className="flex items-center gap-2 bg-emerald-700 hover:bg-emerald-600 text-white font-bold px-5 py-3 rounded-xl text-xs sm:text-sm shadow-md transition-all cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-amber-300" />
              <span>Baca Materi Bab #{syncedChapterId}</span>
            </button>
            <button
              onClick={() => setActiveTab('katalog')}
              className="flex items-center gap-2 bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 text-white font-bold px-5 py-3 rounded-xl text-xs sm:text-sm border border-slate-700 transition-all cursor-pointer"
            >
              <LayoutList className="w-4 h-4 text-emerald-400" />
              <span>Lihat Semua 50 Bab</span>
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================
          2. PUSAT NAVIGASI DROPDOWN SATU KOLOM (HP NAV)
          ========================================================= */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 w-full md:w-[90%] max-w-none mx-auto border-b border-slate-200/60 dark:border-slate-800/60">
        <div className="text-center max-w-xl mx-auto mb-4">
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-slate-900 dark:text-white">
            Pilih & Buka Bab Materi
          </h2>
        </div>

        <SingleColumnDashboardMenu
          activeTab={'beranda'}
          setActiveTab={setActiveTab}
          syncedChapterId={syncedChapterId}
          onUpdateSyncedChapter={onUpdateSyncedChapter}
          progress={progress}
        />
      </section>

      {/* =========================================================
          3. DAFTAR LANGSUNG 50 BAB MATERI
          ========================================================= */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 w-full md:w-[90%] max-w-none mx-auto space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white font-serif">
              Daftar Materi 50 Bab Nikmat
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Pilih materi yang ingin Anda akses langsung:
            </p>
          </div>
          <span className="text-xs font-mono font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 px-3 py-1 rounded-full">
            Total 50 Bab
          </span>
        </div>

        {/* Quick Chapter Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CHAPTERS.map((ch) => {
            const isSelected = ch.id === syncedChapterId;
            const isCompleted = progress.completedChapters.includes(ch.id);

            return (
              <div
                key={ch.id}
                className={`p-4 rounded-2xl border transition-all ${
                  isSelected
                    ? 'bg-emerald-50/90 dark:bg-emerald-950/50 border-emerald-500 ring-2 ring-emerald-500/20'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-emerald-300'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <span className="text-[11px] font-mono font-bold uppercase text-emerald-700 dark:text-emerald-400">
                      Bab #{ch.id} • {ch.range}
                    </span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                      {ch.title}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mt-1 font-light">
                      {ch.description}
                    </p>
                  </div>
                  {isCompleted && (
                    <span className="shrink-0 text-[10px] font-bold bg-emerald-600 text-white px-2 py-0.5 rounded-full">
                      Selesai
                    </span>
                  )}
                </div>

                {/* Direct Action Buttons to Media Materials */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 pt-3 border-t border-slate-100 dark:border-slate-800/80">
                  <button
                    onClick={() => handleOpenChapterMedia(ch.id, 'ebook')}
                    className="flex items-center justify-center gap-1 bg-emerald-600 hover:bg-emerald-700 text-white py-2 px-2 rounded-xl text-[11px] font-bold cursor-pointer"
                    title="Baca E-Book PDF"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>E-Book</span>
                  </button>

                  <button
                    onClick={() => handleOpenChapterMedia(ch.id, 'slide')}
                    className="flex items-center justify-center gap-1 bg-purple-600 hover:bg-purple-700 text-white py-2 px-2 rounded-xl text-[11px] font-bold cursor-pointer"
                    title="Lihat Slide Presentasi"
                  >
                    <Presentation className="w-3.5 h-3.5" />
                    <span>Slide</span>
                  </button>

                  <button
                    onClick={() => handleOpenChapterMedia(ch.id, 'audio')}
                    className="flex items-center justify-center gap-1 bg-teal-600 hover:bg-teal-700 text-white py-2 px-2 rounded-xl text-[11px] font-bold cursor-pointer"
                    title="Putar Audio Kajian"
                  >
                    <Headphones className="w-3.5 h-3.5" />
                    <span>Audio</span>
                  </button>

                  <button
                    onClick={() => handleOpenChapterMedia(ch.id, 'printable')}
                    className="flex items-center justify-center gap-1 bg-sky-600 hover:bg-sky-700 text-white py-2 px-2 rounded-xl text-[11px] font-bold cursor-pointer"
                    title="Printable PDF"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Print PDF</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. DISCLAIMER RESMI */}
      <section className="py-6 px-4 sm:px-6 lg:px-8 w-full md:w-[90%] max-w-none mx-auto">
        <DisclaimerSection />
      </section>
    </div>
  );
};
