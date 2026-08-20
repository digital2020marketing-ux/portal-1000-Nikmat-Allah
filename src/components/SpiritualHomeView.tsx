import React from 'react';
import { 
  BookOpen, 
  LayoutList,
  Sparkles,
  Bot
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
  progress,
  syncedChapterId = 1,
  onUpdateSyncedChapter = (_id: number) => {},
  onOpenAi
}) => {
  const currentChapter = CHAPTERS.find(c => c.id === syncedChapterId) || CHAPTERS[0];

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
            Pilih bab materi di bawah ini untuk langsung membaca E-Book PDF, menyimak Slide Presentasi, mendengarkan Kajian Audio, mengisi Worksheet Digital, atau berdiskusi dengan Teman Muhasabah AI.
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
            <button
              onClick={() => {
                if (onOpenAi) {
                  onOpenAi(currentChapter);
                } else {
                  setActiveTab('ai-tafakur');
                }
              }}
              className="flex items-center gap-2 bg-gradient-to-r from-teal-700 to-emerald-700 hover:from-teal-600 hover:to-emerald-600 text-white font-bold px-5 py-3 rounded-xl text-xs sm:text-sm shadow-md transition-all cursor-pointer border border-emerald-500/40"
            >
              <Bot className="w-4 h-4 text-amber-300" />
              <span>Teman Muhasabah AI</span>
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================
          2. PUSAT NAVIGASI DROPDOWN SATU KOLOM (HP NAV)
          ========================================================= */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 w-full md:w-[90%] max-w-none mx-auto">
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

      {/* 3. DISCLAIMER RESMI */}
      <section className="py-6 px-4 sm:px-6 lg:px-8 w-full md:w-[90%] max-w-none mx-auto border-t border-slate-200/60 dark:border-slate-800/60">
        <DisclaimerSection />
      </section>
    </div>
  );
};
