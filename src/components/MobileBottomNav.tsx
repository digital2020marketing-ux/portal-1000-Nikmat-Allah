import React from 'react';
import { ActiveTab } from '../types/nikmat';
import { Library, BookOpen, Presentation, Headphones, PenTool, LayoutList } from 'lucide-react';

interface MobileBottomNavProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  syncedChapterId: number;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  setActiveTab,
  syncedChapterId
}) => {
  const navItems = [
    {
      id: 'katalog' as ActiveTab,
      label: '50 Bab',
      icon: Library,
      badge: null
    },
    {
      id: 'ebook' as ActiveTab,
      label: 'E-Book',
      icon: BookOpen,
      badge: `#${syncedChapterId}`
    },
    {
      id: 'slide' as ActiveTab,
      label: 'Slide',
      icon: Presentation,
      badge: null
    },
    {
      id: 'audio' as ActiveTab,
      label: 'Audio',
      icon: Headphones,
      badge: null
    },
    {
      id: 'jurnal' as ActiveTab,
      label: 'Jurnal',
      icon: PenTool,
      badge: null
    }
  ];

  return (
    <nav 
      aria-label="Navigasi HP"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-2 py-1.5 shadow-lg flex items-center justify-around"
    >
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;

        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center justify-center flex-1 py-1 px-1 min-h-[48px] rounded-xl transition-all cursor-pointer active:scale-95 ${
              isActive
                ? 'text-emerald-600 dark:text-emerald-400 font-extrabold bg-emerald-50 dark:bg-emerald-950/60'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 font-medium'
            }`}
          >
            <div className="relative">
              <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5px]' : 'stroke-2'}`} />
              {item.badge && (
                <span className="absolute -top-1.5 -right-3 text-[9px] font-bold bg-amber-500 text-slate-950 px-1 py-0.2 rounded-full font-mono">
                  {item.badge}
                </span>
              )}
            </div>
            <span className="text-[10px] tracking-tight mt-0.5 truncate max-w-full">
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
