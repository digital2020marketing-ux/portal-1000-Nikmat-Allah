import React from 'react';
import { UserProgress } from '../types/nikmat';
import { X, Award, Flame, BookOpen, Headphones, PenTool, CheckCircle2, Trophy, RotateCcw } from 'lucide-react';

interface ProgressModalProps {
  isOpen: boolean;
  onClose: () => void;
  progress: UserProgress;
  journalCount: number;
  onResetProgress: () => void;
}

export const ProgressModal: React.FC<ProgressModalProps> = ({
  isOpen,
  onClose,
  progress,
  journalCount,
  onResetProgress
}) => {
  const [confirmReset, setConfirmReset] = React.useState(false);

  if (!isOpen) return null;

  const completedCount = progress.completedChapters.length;
  const audioCount = progress.listenedAudios.length;
  const percentage = Math.round((completedCount / 50) * 100);

  const achievements = [
    {
      id: 'step-1',
      title: 'Pembuka Mata Hati',
      desc: 'Telah menyelesaikan minimal 1 Bab kajian nikmat.',
      icon: BookOpen,
      unlocked: completedCount >= 1,
      color: 'text-emerald-500 bg-emerald-100 dark:bg-emerald-900/40'
    },
    {
      id: 'step-2',
      title: 'Pendengar Setia',
      desc: 'Telah mendengarkan minimal 3 audio pembahasan.',
      icon: Headphones,
      unlocked: audioCount >= 3,
      color: 'text-purple-500 bg-purple-100 dark:bg-purple-900/40'
    },
    {
      id: 'step-3',
      title: 'Abdan Syakura (Hamba yang Bersyukur)',
      desc: 'Telah menuliskan minimal 1 refleksi di Jurnal Syukur & Renungan Diri.',
      icon: PenTool,
      unlocked: journalCount >= 1,
      color: 'text-amber-500 bg-amber-100 dark:bg-amber-900/40'
    },
    {
      id: 'step-4',
      title: 'Khatam 50 Bab Rujukan Nikmat',
      desc: 'Telah menyelesaikan seluruh 50 Bab dari Bagian I hingga X.',
      icon: Trophy,
      unlocked: completedCount === 50,
      color: 'text-yellow-500 bg-yellow-100 dark:bg-yellow-900/40'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full p-5 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-800 relative overflow-y-auto max-h-[90vh] animate-slideUp">
        
        {/* Decorative Top BG */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl" />

        {/* Header */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-100 dark:border-slate-800 relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-md shadow-emerald-500/20 shrink-0">
              <Award className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-serif font-bold text-slate-900 dark:text-white leading-snug">
                Statistik & Pencapaian Belajar Anda
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">
                Pantau konsistensi dan kemajuan perjalanan muhasabah syukur Anda.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center text-slate-500 transition-all shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-6 sm:mb-8 relative z-10">
          
          <div className="bg-slate-50 dark:bg-slate-800/80 rounded-2xl p-4 text-center border border-slate-200/60 dark:border-slate-700">
            <div className="flex items-center justify-center gap-1 text-orange-500 mb-1">
              <Flame className="w-5 h-5 fill-orange-500 animate-pulse" />
              <span className="text-2xl font-serif font-bold">{progress.streakDays}</span>
            </div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Hari Konsisten
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-slate-800/80 rounded-2xl p-4 text-center border border-slate-200/60 dark:border-slate-700">
            <div className="flex items-center justify-center gap-1 text-emerald-600 dark:text-emerald-400 mb-1">
              <BookOpen className="w-5 h-5" />
              <span className="text-2xl font-serif font-bold">{completedCount}/50</span>
            </div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Bab Dipelajari
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-slate-800/80 rounded-2xl p-4 text-center border border-slate-200/60 dark:border-slate-700">
            <div className="flex items-center justify-center gap-1 text-purple-600 dark:text-purple-400 mb-1">
              <Headphones className="w-5 h-5" />
              <span className="text-2xl font-serif font-bold">{audioCount}/50</span>
            </div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Audio Didengar
            </div>
          </div>

        </div>

        {/* Progress Bar */}
        <div className="mb-8 relative z-10">
          <div className="flex items-center justify-between text-xs font-bold mb-2">
            <span className="text-slate-700 dark:text-slate-300">Progress Keseluruhan 50 Bab</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-mono">{percentage}%</span>
          </div>
          <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-200 dark:border-slate-700">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 rounded-full transition-all duration-500"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>

        {/* Lencana & Pencapaian (Achievements) */}
        <div className="mb-8 relative z-10">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
            Lencana & Pencapaian Muhasabah:
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {achievements.map((ach) => {
              const AchIcon = ach.icon;
              return (
                <div
                  key={ach.id}
                  className={`flex items-center gap-3 p-3.5 rounded-2xl border transition-all ${
                    ach.unlocked
                      ? 'bg-white dark:bg-slate-800 border-emerald-500/50 shadow-sm'
                      : 'bg-slate-50/50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 opacity-60'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${ach.color}`}>
                    <AchIcon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">{ach.title}</h4>
                      {ach.unlocked && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 ml-1" />}
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">{ach.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between relative z-10">
          {confirmReset ? (
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-rose-500">Reset?</span>
              <button
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="px-2.5 py-1 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-lg text-xs shadow"
              >
                Ya, Reset
              </button>
              <button
                onClick={() => setConfirmReset(false)}
                className="px-2.5 py-1 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold rounded-lg text-xs"
              >
                Batal
              </button>
            </div>
          ) : (
            <button
              onClick={() => setConfirmReset(true)}
              className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-rose-500 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Statistik</span>
            </button>
          )}

          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-sm rounded-xl hover:opacity-90 transition-all shadow"
          >
            Tutup
          </button>
        </div>

      </div>
    </div>
  );
};
