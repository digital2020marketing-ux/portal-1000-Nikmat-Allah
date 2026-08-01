import React, { useState } from 'react';
import { ActiveTab, UserProgress } from '../types/nikmat';
import { Headphones, PenTool, Sparkles, HelpCircle, Compass, Award, Flame, Search, X, Key, Home, Library, BookOpen, Presentation, FileText, Menu, LayoutList } from 'lucide-react';
import { AppLogo } from './AppLogo';
import { SingleColumnDashboardMenu } from './SingleColumnDashboardMenu';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  progress: UserProgress;
  onOpenProgress: () => void;
  searchTerm: string;
  onSearchChange: (val: string) => void;
  onOpenApiKeyModal: () => void;
  syncedChapterId?: number;
  onUpdateSyncedChapter?: (id: number) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  progress,
  onOpenProgress,
  searchTerm,
  onSearchChange,
  onOpenApiKeyModal,
  syncedChapterId = 1,
  onUpdateSyncedChapter = () => {}
}) => {
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const completionPercentage = Math.round((progress.completedChapters.length / 50) * 100);

  return (
    <>
      {/* 1. TOP HEADER (1 Column Layout for ALL screens) */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors duration-300 shadow-xs">
        <div className="w-full md:w-[90%] max-w-none mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-18 gap-2 sm:gap-4">
            
            {/* Left Section: Menu Toggle (Dipinggir Kiri) & Logo */}
            <div className="flex items-center gap-1.5 sm:gap-4 shrink-0 min-w-0">
              <button
                onClick={() => setIsDrawerOpen(true)}
                className="flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm shadow-md shadow-emerald-500/20 active:scale-95 transition-all cursor-pointer shrink-0"
                title="Buka Menu Navigasi Satu Kolom Dropdown"
              >
                <LayoutList className="w-4 h-4 shrink-0 text-amber-300" />
                <span className="inline font-bold tracking-wide">Menu Dropdown</span>
              </button>

              <div 
                onClick={() => setActiveTab('beranda')}
                className="cursor-pointer shrink-0 min-w-0"
              >
                <AppLogo size="md" />
              </div>
            </div>

            {/* Middle Section: Quick Search Bar (PC & Tablet) */}
            <div className="hidden md:block flex-1 max-w-lg mx-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Cari bab, nikmat, atau kata kunci (cth: Shalat, Keluarga)..."
                  value={searchTerm}
                  onChange={(e) => {
                    onSearchChange(e.target.value);
                    if (activeTab !== 'katalog' && e.target.value.trim() !== '') {
                      setActiveTab('katalog');
                    }
                  }}
                  className="w-full bg-slate-100 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200 text-xs sm:text-sm rounded-full pl-9 pr-8 py-2 border border-transparent focus:border-emerald-500 focus:bg-white dark:focus:bg-slate-900 focus:outline-none transition-all shadow-inner"
                />
                <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                {searchTerm && (
                  <button
                    onClick={() => onSearchChange('')}
                    className="absolute right-3 top-2 text-xs font-bold text-slate-400 hover:text-slate-600"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>

            {/* Right Section: Progress & Streak & Mobile Search Toggle */}
            <div className="flex items-center gap-1 sm:gap-2.5 shrink-0">
              {/* Mobile Search Toggle Button (< md) */}
              <button
                onClick={() => setShowMobileSearch(!showMobileSearch)}
                className="md:hidden flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all active:scale-95 shrink-0 cursor-pointer"
                title="Cari"
              >
                {showMobileSearch ? <X className="w-4 h-4 text-rose-500" /> : <Search className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />}
              </button>

              <button
                onClick={onOpenProgress}
                className="flex items-center gap-1 sm:gap-1.5 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/40 dark:to-orange-950/40 border border-amber-200 dark:border-amber-800/60 hover:border-amber-300 px-2.5 sm:px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold text-amber-800 dark:text-amber-300 transition-all shadow-xs active:scale-95 shrink-0 cursor-pointer"
                title="Streak Belajar"
              >
                <Flame className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-orange-500 fill-orange-500 animate-pulse shrink-0" />
                <span>{progress.streakDays} Hari</span>
              </button>

              <button
                onClick={onOpenProgress}
                className="hidden lg:flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 px-3 py-1.5 rounded-full text-xs font-semibold text-slate-700 dark:text-slate-300 transition-all active:scale-95 shrink-0 cursor-pointer"
                title="Eksplorasi Bab"
              >
                <Award className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>{completionPercentage}% ({progress.completedChapters.length}/50)</span>
              </button>

              <button
                onClick={onOpenApiKeyModal}
                className="hidden sm:flex items-center gap-1 sm:gap-1.5 bg-amber-100 hover:bg-amber-200 dark:bg-amber-950/70 dark:hover:bg-amber-900/90 border border-amber-300 dark:border-amber-700/80 px-2.5 sm:px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-bold text-amber-900 dark:text-amber-200 transition-all shadow-xs active:scale-95 shrink-0 cursor-pointer"
                title="API Key Gemini"
              >
                <Key className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                <span>API Key</span>
              </button>
            </div>

          </div>

          {/* Mobile Search Bar Drawer */}
          {showMobileSearch && (
            <div className="md:hidden py-2.5 border-t border-slate-100 dark:border-slate-800 animate-slideDown">
              <div className="relative flex items-center">
                <input
                  type="text"
                  autoFocus
                  placeholder="Cari bab atau nikmat (cth: shalat, rezeki)..."
                  value={searchTerm}
                  onChange={(e) => {
                    onSearchChange(e.target.value);
                    if (activeTab !== 'katalog' && e.target.value.trim() !== '') {
                      setActiveTab('katalog');
                    }
                  }}
                  className="w-full bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-xs rounded-full pl-9 pr-8 py-2.5 border border-slate-200 dark:border-slate-700 focus:border-emerald-500 focus:outline-none"
                />
                <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                {searchTerm && (
                  <button
                    onClick={() => onSearchChange('')}
                    className="absolute right-3 top-2.5 text-xs font-bold text-slate-400 hover:text-slate-600"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* 2. FLOATING LEFT EDGE TOGGLE BUTTON (always accessible when scrolling) */}
      <button
        onClick={() => setIsDrawerOpen(true)}
        className="fixed left-4 bottom-6 z-30 bg-emerald-600 hover:bg-emerald-700 text-white shadow-xl hover:shadow-2xl rounded-full p-3 sm:px-4 sm:py-3 flex items-center gap-2 transition-all active:scale-95 border border-emerald-400/40 cursor-pointer animate-bounce sm:animate-none group"
        title="Buka Menu Navigasi Kiri"
      >
        <Menu className="w-5 h-5 group-hover:rotate-90 transition-transform" />
        <span className="hidden sm:inline text-xs font-bold tracking-wider uppercase">Menu Kiri</span>
      </button>

      {/* 3. OFF-CANVAS LEFT DRAWER (Menu Dipinggir Kiri - Satu Kolom Layout) */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex animate-fadeIn">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity cursor-pointer"
            onClick={() => setIsDrawerOpen(false)}
          />

          {/* Left Drawer Panel */}
          <div className="relative w-80 sm:w-[420px] max-w-[92vw] bg-white dark:bg-slate-900 h-full shadow-2xl z-10 flex flex-col justify-between p-4 sm:p-5 border-r border-slate-200 dark:border-slate-800 animate-slideRight overflow-y-auto">
            
            <div className="space-y-4">
              {/* Drawer Top Header: Logo & Close Button */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <div 
                  onClick={() => { setActiveTab('beranda'); setIsDrawerOpen(false); }}
                  className="cursor-pointer"
                >
                  <AppLogo size="md" />
                </div>
                <button
                  onClick={() => setIsDrawerOpen(false)}
                  className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-all cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Single Column Accordion Dashboard Menu */}
              <SingleColumnDashboardMenu
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                syncedChapterId={syncedChapterId}
                onUpdateSyncedChapter={onUpdateSyncedChapter}
                progress={progress}
                onOpenProgress={onOpenProgress}
                onCloseDrawer={() => setIsDrawerOpen(false)}
              />
            </div>

            {/* Bottom Section: Activity & Settings */}
            <div className="mt-8 pt-4 border-t border-slate-200 dark:border-slate-800/80 space-y-2 shrink-0">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 px-3 block mb-1">
                Aktivitas Belajar
              </span>
              
              {/* Streak */}
              <button
                onClick={() => { onOpenProgress(); setIsDrawerOpen(false); }}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/40 dark:to-orange-950/40 border border-amber-200 dark:border-amber-800/60 hover:border-amber-300 text-xs font-semibold text-amber-900 dark:text-amber-300 transition-all shadow-xs cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <Flame className="w-4 h-4 text-orange-500 fill-orange-500 animate-pulse shrink-0" />
                  <span>Streak Belajar</span>
                </div>
                <span className="font-bold bg-amber-200/60 dark:bg-amber-900/60 px-2 py-0.5 rounded-full">{progress.streakDays} Hari</span>
              </button>

              {/* Progress */}
              <button
                onClick={() => { onOpenProgress(); setIsDrawerOpen(false); }}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 transition-all cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>Eksplorasi Bab</span>
                </div>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">{progress.completedChapters.length}/50 ({completionPercentage}%)</span>
              </button>

              {/* API Key */}
              <button
                onClick={() => { onOpenApiKeyModal(); setIsDrawerOpen(false); }}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-amber-100/80 hover:bg-amber-200 dark:bg-amber-950/70 dark:hover:bg-amber-900/90 border border-amber-300 dark:border-amber-700/80 text-xs font-bold text-amber-900 dark:text-amber-200 transition-all cursor-pointer shadow-xs"
              >
                <div className="flex items-center gap-2">
                  <Key className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                  <span>API Key Gemini</span>
                </div>
                <span className="text-[10px] uppercase bg-amber-500/20 px-2 py-0.5 rounded-full text-amber-800 dark:text-amber-300">Set Key</span>
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
};

