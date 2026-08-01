import React from 'react';
import { ActiveTab, UserProgress } from '../types/nikmat';
import { CHAPTERS } from '../data/nikmatData';
import { 
  ChevronRight, 
  Award
} from 'lucide-react';

interface SingleColumnDashboardMenuProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  syncedChapterId: number;
  onUpdateSyncedChapter: (id: number) => void;
  progress: UserProgress;
  onOpenProgress?: () => void;
  onCloseDrawer?: () => void;
}

export const SingleColumnDashboardMenu: React.FC<SingleColumnDashboardMenuProps> = ({
  activeTab,
  setActiveTab,
  syncedChapterId,
  onUpdateSyncedChapter,
  progress,
  onOpenProgress,
  onCloseDrawer
}) => {
  const activeChapter = CHAPTERS.find(c => c.id === syncedChapterId) || CHAPTERS[0];

  const handleNavigate = (tab: ActiveTab) => {
    setActiveTab(tab);
    if (onCloseDrawer) onCloseDrawer();
  };

  const handleSelectChapter = (chapterId: number) => {
    onUpdateSyncedChapter(chapterId);
    // Directly go to ebook/materi reading view for that chapter
    handleNavigate('ebook');
  };

  const directMenuItems = [
    { id: 'beranda', title: 'Beranda Utama', emoji: '🏠', tab: 'beranda' as ActiveTab },
    { id: 'katalog', title: 'Daftar 50 Bab Nikmat', emoji: '📚', tab: 'katalog' as ActiveTab },
    { id: 'ebook', title: `E-Book PDF (Bab #${syncedChapterId})`, emoji: '📖', tab: 'ebook' as ActiveTab },
    { id: 'slide', title: `Slide Presentasi (Bab #${syncedChapterId})`, emoji: '📊', tab: 'slide' as ActiveTab },
    { id: 'audio', title: `Kajian Audio (Bab #${syncedChapterId})`, emoji: '🎧', tab: 'audio' as ActiveTab },
    { id: 'jurnal', title: 'Worksheet Digital (Jurnal Syukur)', emoji: '✍️', tab: 'jurnal' as ActiveTab },
    { id: 'printable', title: 'Worksheet Printable (PDF)', emoji: '🖨️', tab: 'printable' as ActiveTab },
    { id: 'ai-tafakur', title: 'Teman Muhasabah AI', emoji: '🌿', tab: 'ai-tafakur' as ActiveTab },
  ];

  return (
    <div className="w-full max-w-md mx-auto space-y-3 font-sans">
      
      {/* Direct Chapter Dropdown Selector */}
      <div className="bg-emerald-800 dark:bg-slate-900 text-white p-3.5 rounded-2xl shadow-md border border-emerald-700 dark:border-slate-800 space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-[11px] font-bold text-emerald-200 dark:text-emerald-400 uppercase tracking-wider block">
            📖 Langsung Ke Bab Materi:
          </label>
          <span className="text-[10px] bg-emerald-700 dark:bg-slate-800 text-emerald-100 font-mono px-2 py-0.5 rounded">
            50 Bab
          </span>
        </div>

        <select
          value={syncedChapterId}
          onChange={(e) => handleSelectChapter(Number(e.target.value))}
          className="w-full bg-white dark:bg-slate-950 text-slate-900 dark:text-white font-bold text-xs p-3 rounded-xl border border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-300 cursor-pointer shadow-xs"
        >
          {CHAPTERS.map(ch => (
            <option key={ch.id} value={ch.id}>
              Bab #{ch.id}: {ch.title} ({ch.range})
            </option>
          ))}
        </select>
        
        <p className="text-[10px] text-emerald-100/90 dark:text-slate-400 pt-0.5">
          Dipilih: <strong>Bab #{activeChapter.id} - {activeChapter.title}</strong>
        </p>
      </div>

      {/* Simple Single Column Direct Navigation Menu */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800/80 shadow-sm overflow-hidden">
        {directMenuItems.map((item) => {
          const isActive = activeTab === item.tab;

          return (
            <button
              key={item.id}
              onClick={() => handleNavigate(item.tab)}
              className={`w-full p-3.5 flex items-center justify-between text-left text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                isActive
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 font-extrabold border-l-4 border-emerald-500 pl-3'
                  : 'text-slate-800 dark:text-slate-200 hover:bg-emerald-50/50 dark:hover:bg-slate-800/50'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0 pr-2">
                <span className="text-base leading-none shrink-0">{item.emoji}</span>
                <span className="truncate">{item.title}</span>
              </div>

              <div className="shrink-0 flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold text-xs">
                <span>Langsung</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </button>
          );
        })}

        {/* Progress Report Button */}
        <button
          onClick={() => {
            if (onOpenProgress) onOpenProgress();
            if (onCloseDrawer) onCloseDrawer();
          }}
          className="w-full p-3.5 flex items-center justify-between text-left text-xs sm:text-sm font-bold bg-amber-50 dark:bg-amber-950/30 text-amber-900 dark:text-amber-200 hover:bg-amber-100/80 transition-all cursor-pointer"
        >
          <div className="flex items-center gap-3 min-w-0 pr-2">
            <span className="text-base leading-none shrink-0">📊</span>
            <span className="truncate">Progress & Streak ({progress.completedChapters.length}/50 Bab)</span>
          </div>
          <div className="shrink-0 flex items-center gap-1 text-amber-700 dark:text-amber-400 font-bold text-xs">
            <Award className="w-4 h-4" />
          </div>
        </button>
      </div>

    </div>
  );
};
