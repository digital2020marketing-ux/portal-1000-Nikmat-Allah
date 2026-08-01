import React, { useState, useEffect } from 'react';
import { Chapter } from '../types/nikmat';
import { CHAPTERS } from '../data/nikmatData';
import { BookOpen, Presentation, FileText, ExternalLink, Headphones, PenTool, Sparkles, CheckCircle2, AlertCircle, Download, Eye, ArrowRight } from 'lucide-react';

interface DocumentTabViewProps {
  mode: 'ebook' | 'slide' | 'printable';
  syncedChapterId?: number;
  onUpdateSyncedChapter?: (id: number) => void;
  onOpenAudio?: (ch: Chapter) => void;
  onOpenJournal?: (ch: Chapter) => void;
  onOpenAi?: (ch: Chapter) => void;
  onOpenExplanation?: (ch: Chapter) => void;
}

export const DocumentTabView: React.FC<DocumentTabViewProps> = ({
  mode,
  syncedChapterId,
  onUpdateSyncedChapter,
  onOpenAudio,
  onOpenJournal,
  onOpenAi,
  onOpenExplanation
}) => {
  const initialCh = CHAPTERS.find(c => c.id === syncedChapterId) || CHAPTERS[0];
  const [currentChapter, setCurrentChapter] = useState<Chapter>(initialCh);

  useEffect(() => {
    if (syncedChapterId) {
      const found = CHAPTERS.find(c => c.id === syncedChapterId);
      if (found && found.id !== currentChapter.id) {
        setCurrentChapter(found);
      }
    }
  }, [syncedChapterId]);

  const handleChapterChange = (id: number) => {
    const found = CHAPTERS.find(c => c.id === id);
    if (found) {
      setCurrentChapter(found);
      onUpdateSyncedChapter?.(id);
    }
  };

  const getModeConfig = () => {
    switch (mode) {
      case 'ebook':
        return {
          title: 'E-Book & Buku Digital Kajian',
          subtitle: 'Pelajari teks penjelasan lengkap, dalil Al-Qur\'an, dan untaian syukur bab kajian secara mendalam.',
          badgeText: '📖 MENU 2: E-BOOK KAJIAN',
          bgGradient: 'from-slate-900 via-emerald-950 to-slate-900',
          borderColor: 'border-emerald-500/40 dark:border-emerald-400/30',
          activeColor: 'text-emerald-400',
          badgeBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40',
          buttonBg: 'bg-emerald-600 hover:bg-emerald-700',
          icon: BookOpen,
          rawUrl: currentChapter.media.ebook || '',
          docLabel: 'E-Book PDF'
        };
      case 'slide':
        return {
          title: 'Slide Visual Presentasi Kajian',
          subtitle: 'Rangkuman grafis poin-poin utama setiap bab untuk kajian, pengingat cepat, atau presentasi visual.',
          badgeText: '📊 MENU 3: SLIDE PRESENTASI',
          bgGradient: 'from-slate-900 via-blue-950 to-slate-900',
          borderColor: 'border-blue-500/40 dark:border-blue-400/30',
          activeColor: 'text-blue-400',
          badgeBg: 'bg-blue-500/20 text-blue-300 border-blue-400/40',
          buttonBg: 'bg-blue-600 hover:bg-blue-700',
          icon: Presentation,
          rawUrl: currentChapter.media.slide || currentChapter.media.ebook || '',
          docLabel: 'Slide Presentasi'
        };
      case 'printable':
        return {
          title: 'Worksheet Printable (Siap Cetak)',
          subtitle: 'Lembar kerja harian & muhasabah berformat PDF standar cetak (A4) untuk diunduh dan diisi dengan pena.',
          badgeText: '🖨️ MENU 6: WORKSHEET PRINTABLE',
          bgGradient: 'from-slate-900 via-amber-950 to-slate-900',
          borderColor: 'border-amber-500/40 dark:border-amber-400/30',
          activeColor: 'text-amber-400',
          badgeBg: 'bg-amber-500/20 text-amber-300 border-amber-400/40',
          buttonBg: 'bg-amber-600 hover:bg-amber-700',
          icon: FileText,
          rawUrl: currentChapter.media.jurnal || currentChapter.media.ebook || '',
          docLabel: 'Worksheet Printable PDF'
        };
    }
  };

  const config = getModeConfig();
  const Icon = config.icon;
  const previewUrl = config.rawUrl.replace('/view?usp=sharing', '/preview').replace('/view', '/preview');

  return (
    <div className="w-full md:w-[90%] max-w-none mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-10 animate-fadeIn space-y-6 sm:space-y-8">
      
      {/* 1. TOP HEADER & BAB SELECTOR DECK */}
      <div className={`bg-gradient-to-br ${config.bgGradient} text-white rounded-[32px] p-6 sm:p-10 border-2 ${config.borderColor} shadow-2xl relative overflow-hidden`}>
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8 pb-6 border-b border-white/15 relative z-10">
          <div className="max-w-2xl">
            <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-bold uppercase tracking-widest mb-3 shadow-2xs ${config.badgeBg}`}>
              <Icon className="w-3.5 h-3.5 animate-pulse" />
              <span>{config.badgeText}</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-serif font-bold text-white tracking-tight leading-tight">
              {config.title}
            </h1>
            <p className="text-xs sm:text-base text-slate-300 font-light mt-2 leading-relaxed">
              {config.subtitle}
            </p>
          </div>

          {/* Bab Selector Box */}
          <div className="w-full lg:w-auto shrink-0 bg-white/10 dark:bg-white/5 border border-white/20 rounded-2xl p-4 sm:p-5 flex flex-col gap-2.5 sm:min-w-[340px] shadow-inner backdrop-blur-md">
            <label className="text-xs font-extrabold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
              <span>🎯 PILIH BAB KAJIAN AKTIF:</span>
            </label>
            <select
              value={currentChapter.id}
              onChange={(e) => handleChapterChange(Number(e.target.value))}
              className="w-full bg-slate-950 text-white font-extrabold text-xs sm:text-sm px-3 sm:px-4 py-3 rounded-xl border-2 border-emerald-400/80 focus:border-amber-400 focus:outline-none focus:ring-4 focus:ring-emerald-400/30 cursor-pointer shadow-md transition-all"
            >
              {CHAPTERS.map(c => (
                <option key={c.id} value={c.id} className="bg-slate-900 text-white py-1">
                  Bab #{c.id}: {c.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Current Active Bab Card & Sync Action Buttons */}
        <div className="bg-white/10 dark:bg-white/5 border border-white/15 rounded-2xl p-5 backdrop-blur-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-600 text-slate-950 font-black text-xl flex items-center justify-center shadow-lg shrink-0 border border-amber-200/50">
              #{currentChapter.id}
            </div>
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-md bg-amber-500/20 text-amber-300 text-[10px] font-mono font-bold uppercase tracking-widest mb-1 border border-amber-400/30">
                {currentChapter.range}
              </span>
              <h3 className="text-lg sm:text-2xl font-serif font-bold text-white leading-tight">
                {currentChapter.title}
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-end shrink-0">
            <button
              onClick={() => onOpenAudio?.(currentChapter)}
              className="px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer active:scale-95"
            >
              <Headphones className="w-4 h-4" />
              <span>🎧 Dengar Audio</span>
            </button>
            <button
              onClick={() => onOpenJournal?.(currentChapter)}
              className="px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer active:scale-95"
            >
              <PenTool className="w-4 h-4" />
              <span>✍️ Worksheet Digital</span>
            </button>
            <button
              onClick={() => onOpenAi?.(currentChapter)}
              className="px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer active:scale-95"
            >
              <Sparkles className="w-4 h-4" />
              <span>💬 Tanya AI</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. DOCUMENT VIEWER & DOWNLOAD BOX */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden flex flex-col">
        
        {/* Top Control Bar */}
        <div className="p-4 sm:p-6 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl ${config.buttonBg} text-white flex items-center justify-center shadow-md shrink-0`}>
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Dokumen Aktif Bab #{currentChapter.id}
              </div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                {currentChapter.title} — <span className="text-emerald-600 dark:text-emerald-400">{config.docLabel}</span>
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {mode === 'ebook' && onOpenExplanation && (
              <button
                onClick={() => onOpenExplanation(currentChapter)}
                className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow flex items-center gap-2 transition-all cursor-pointer active:scale-95 shrink-0"
              >
                <BookOpen className="w-4 h-4" />
                <span>Baca Teks Materi In-App</span>
              </button>
            )}

            {config.rawUrl && (
              <a
                href={config.rawUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`px-4 py-2 ${config.buttonBg} text-white font-bold text-xs sm:text-sm rounded-xl shadow flex items-center gap-2 transition-all cursor-pointer active:scale-95 shrink-0`}
              >
                <Download className="w-4 h-4" />
                <span>Buka / Unduh PDF di Tab Baru</span>
                <ExternalLink className="w-3.5 h-3.5 ml-0.5 opacity-80" />
              </a>
            )}
          </div>
        </div>

        {/* Embedded Iframe Box */}
        <div className="w-full h-[75vh] min-h-[550px] bg-slate-950 relative flex flex-col items-center justify-center">
          {previewUrl ? (
            <iframe
              src={previewUrl}
              className="w-full h-full border-0 bg-slate-900"
              title={`${config.docLabel} Bab #${currentChapter.id}`}
              allow="autoplay"
            />
          ) : (
            <div className="text-center py-20 px-4 max-w-md">
              <AlertCircle className="w-12 h-12 text-slate-600 mx-auto mb-3 animate-pulse" />
              <h3 className="text-base font-bold text-slate-300">Dokumen Belum Tersedia</h3>
              <p className="text-xs text-slate-500 mt-1">
                Maaf, berkas {config.docLabel} untuk bab ini sedang dalam proses pembaharuan. Silakan klik tombol di atas atau cek bab lainnya.
              </p>
            </div>
          )}
        </div>

        {/* Footer Helper Note for Mobile */}
        <div className="p-4 bg-slate-100 dark:bg-slate-950/80 border-t border-slate-200 dark:border-slate-800 text-center text-xs text-slate-600 dark:text-slate-400 font-medium flex items-center justify-center gap-2">
          <Eye className="w-4 h-4 text-slate-400 shrink-0" />
          <span>
            💡 Tips: Jika peramban perangkat seluler Anda tidak menampilkan pratinjau PDF di atas secara otomatis, klik tombol <strong>"Buka / Unduh PDF di Tab Baru"</strong> di atas.
          </span>
        </div>

      </div>

    </div>
  );
};
