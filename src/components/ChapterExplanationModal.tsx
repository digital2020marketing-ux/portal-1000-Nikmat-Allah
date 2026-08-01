import React, { useState } from 'react';
import { Chapter } from '../types/nikmat';
import { getChapterExplanation } from '../data/penjelasanData';
import { 
  X, 
  BookOpen, 
  Sparkles, 
  Heart, 
  CheckCircle2, 
  PenTool, 
  ExternalLink, 
  HelpCircle, 
  ListOrdered, 
  BookMarked,
  Quote
} from 'lucide-react';

interface ChapterExplanationModalProps {
  chapter: Chapter | null;
  onClose: () => void;
  onOpenDigitalJournal: (chapter: Chapter) => void;
  onOpenPdfMedia: (chapter: Chapter) => void;
  onToggleComplete: (id: number) => void;
  isCompleted: boolean;
}

export const ChapterExplanationModal: React.FC<ChapterExplanationModalProps> = ({
  chapter,
  onClose,
  onOpenDigitalJournal,
  onOpenPdfMedia,
  onToggleComplete,
  isCompleted
}) => {
  const [activeTab, setActiveTab] = useState<'makna' | 'rincian' | 'syukur' | 'renungan'>('makna');

  if (!chapter) return null;

  const explanation = getChapterExplanation(chapter.id, chapter.title);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      {/* Modal Box */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-4xl w-full h-[90vh] flex flex-col shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        
        {/* Top Header */}
        <div className="p-4 sm:p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-500/10 dark:bg-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                  Bab #{chapter.id}
                </span>
                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  {chapter.range}
                </span>
                {explanation.isUploadedExact ? (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-300 text-[11px] font-bold">
                    <Sparkles className="w-3 h-3 text-amber-600 dark:text-amber-400" />
                    <span>Materi Resmi Sesuai Buku</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300 text-[11px] font-semibold">
                    <span>Materi & Penjelasan Bab</span>
                  </span>
                )}
              </div>
              <h2 className="text-lg sm:text-xl font-serif font-bold text-slate-900 dark:text-white line-clamp-1">
                {chapter.title}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleComplete(chapter.id)}
              className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                isCompleted 
                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300' 
                  : 'bg-slate-200/80 text-slate-700 dark:bg-slate-700 dark:text-slate-300 hover:bg-slate-300'
              }`}
            >
              <CheckCircle2 className={`w-4 h-4 ${isCompleted ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'}`} />
              <span>{isCompleted ? 'Sudah Dipelajari' : 'Tandai Selesai'}</span>
            </button>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-slate-200/80 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-300 transition-all"
              title="Tutup (ESC)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="px-4 sm:px-6 py-2.5 bg-slate-100 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveTab('makna')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
              activeTab === 'makna'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                : 'bg-white/80 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700'
            }`}
          >
            <BookMarked className="w-4 h-4" />
            <span>1. Ayat & Makna Nikmat</span>
          </button>

          <button
            onClick={() => setActiveTab('rincian')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
              activeTab === 'rincian'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                : 'bg-white/80 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700'
            }`}
          >
            <ListOrdered className="w-4 h-4" />
            <span>2. 20 Rincian Nikmat ({explanation.twentyNikmat.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('syukur')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
              activeTab === 'syukur'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                : 'bg-white/80 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700'
            }`}
          >
            <Heart className="w-4 h-4" />
            <span>3. Cara Syukur & Doa</span>
          </button>

          <button
            onClick={() => setActiveTab('renungan')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
              activeTab === 'renungan'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                : 'bg-white/80 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700'
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            <span>4. Renungan & Muhasabah</span>
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 bg-slate-50/50 dark:bg-slate-950/40">
          <div className="max-w-3xl mx-auto space-y-8 animate-fadeIn">
            
            {/* TAB 1: AYAT & MAKNA */}
            {activeTab === 'makna' && (
              <div className="space-y-6">
                {/* Ayat Pengantar Box */}
                <div className="bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-slate-100 dark:from-emerald-950/40 dark:via-teal-950/20 dark:to-slate-900 rounded-3xl p-6 sm:p-8 border border-emerald-200/80 dark:border-emerald-800/50 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 -mr-6 -mt-6 w-32 h-32 bg-emerald-500/10 rounded-full blur-xl pointer-events-none" />
                  <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 font-bold text-xs uppercase tracking-widest mb-4">
                    <Quote className="w-4 h-4" />
                    <span>Ayat Pengantar</span>
                  </div>
                  <blockquote className="text-lg sm:text-xl md:text-2xl font-serif font-medium text-slate-800 dark:text-emerald-100 leading-relaxed mb-4 italic text-center">
                    “{explanation.ayatPengantar.text}”
                  </blockquote>
                  <div className="text-right font-semibold text-xs sm:text-sm text-emerald-600 dark:text-emerald-400">
                    — {explanation.ayatPengantar.source}
                  </div>
                </div>

                {/* Makna Nikmat Section */}
                <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center gap-2">
                    <span>Makna Nikmat</span>
                  </h3>
                  {explanation.maknaNikmat.map((paragraph, index) => (
                    <p key={index} className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed text-justify">
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Next Tab Button */}
                <div className="flex justify-end pt-4">
                  <button
                    onClick={() => setActiveTab('rincian')}
                    className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-2xl text-xs sm:text-sm shadow-lg shadow-emerald-600/20 transition-all flex items-center gap-2"
                  >
                    <span>Lanjut ke 20 Rincian Nikmat</span>
                    <span>→</span>
                  </button>
                </div>
              </div>
            )}

            {/* TAB 2: 20 RINCIAN NIKMAT */}
            {activeTab === 'rincian' && (
              <div className="space-y-6">
                <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm">
                  <div className="mb-6 border-b border-slate-100 dark:border-slate-800 pb-4">
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-slate-900 dark:text-white mb-1">
                      Dua Puluh Nikmat yang Patut Disyukuri
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                      Rincian {chapter.range}. Renungkan setiap butir nikmat berikut:
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    {explanation.twentyNikmat.map((item) => (
                      <div 
                        key={item.number}
                        className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 hover:border-emerald-500/50 transition-all flex gap-4 items-start"
                      >
                        <span className="w-9 h-9 rounded-xl bg-emerald-600 text-white font-mono font-bold text-sm flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                          {item.number}
                        </span>
                        <div className="flex-1">
                          <h4 className="font-bold font-serif text-base sm:text-lg text-slate-900 dark:text-white mb-1.5 leading-snug">
                            {item.title}
                          </h4>
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                            {item.explanation}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Next Tab Button */}
                <div className="flex justify-between pt-4">
                  <button
                    onClick={() => setActiveTab('makna')}
                    className="px-5 py-3 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold rounded-2xl text-xs sm:text-sm transition-all"
                  >
                    ← Kembali
                  </button>
                  <button
                    onClick={() => setActiveTab('syukur')}
                    className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-2xl text-xs sm:text-sm shadow-lg shadow-emerald-600/20 transition-all flex items-center gap-2"
                  >
                    <span>Lanjut ke Cara Syukur & Doa</span>
                    <span>→</span>
                  </button>
                </div>
              </div>
            )}

            {/* TAB 3: CARA SYUKUR & DOA */}
            {activeTab === 'syukur' && (
              <div className="space-y-6">
                {/* Cara Mensyukuri Nikmat */}
                <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
                  <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-slate-900 dark:text-white mb-1 flex items-center gap-2">
                      <Heart className="w-6 h-6 text-emerald-500 fill-emerald-500/20" />
                      <span>Cara Mensyukuri Nikmat</span>
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                      Wujudkan syukur atas bab ini dalam kehidupan sehari-hari melalui langkah berikut:
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {explanation.caraMensyukuri.map((item) => (
                      <div key={item.number} className="p-4 rounded-2xl bg-emerald-50/40 dark:bg-emerald-950/20 border border-emerald-200/60 dark:border-emerald-800/40 space-y-2">
                        <div className="flex items-center gap-2">
                          <span className="w-6 h-6 rounded-lg bg-emerald-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                            {item.number}
                          </span>
                          <h4 className="font-bold text-sm sm:text-base text-slate-900 dark:text-emerald-300">
                            {item.title}
                          </h4>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-light pl-8">
                          {item.explanation}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Doa Section */}
                <div className="bg-gradient-to-br from-emerald-900 to-teal-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl space-y-5 relative overflow-hidden">
                  <div className="absolute top-0 right-0 -mr-10 -mt-10 w-48 h-48 bg-emerald-400/10 rounded-full blur-2xl pointer-events-none" />
                  <div className="flex items-center gap-2 text-emerald-300 font-bold text-xs uppercase tracking-widest border-b border-emerald-800/80 pb-3">
                    <span>🤲 Doa Syukur & Ketaatan Bab Ini</span>
                  </div>
                  <div className="space-y-4">
                    {explanation.doa.map((paragraph, idx) => (
                      <p key={idx} className="text-sm sm:text-base leading-relaxed text-emerald-50/90 font-serif italic text-justify">
                        "{paragraph}"
                      </p>
                    ))}
                  </div>
                </div>

                {/* Penutup */}
                <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
                  <h4 className="font-serif font-bold text-lg text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
                    Penutup
                  </h4>
                  {explanation.penutup.map((paragraph, idx) => (
                    <p key={idx} className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Next Tab Button */}
                <div className="flex justify-between pt-4">
                  <button
                    onClick={() => setActiveTab('rincian')}
                    className="px-5 py-3 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold rounded-2xl text-xs sm:text-sm transition-all"
                  >
                    ← Kembali
                  </button>
                  <button
                    onClick={() => setActiveTab('renungan')}
                    className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-2xl text-xs sm:text-sm shadow-lg shadow-emerald-600/20 transition-all flex items-center gap-2"
                  >
                    <span>Lanjut ke Renungan & Muhasabah</span>
                    <span>→</span>
                  </button>
                </div>
              </div>
            )}

            {/* TAB 4: RENUNGAN & MUHASABAH */}
            {activeTab === 'renungan' && (
              <div className="space-y-6">
                <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
                  <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-slate-900 dark:text-white mb-1 flex items-center gap-2">
                      <HelpCircle className="w-6 h-6 text-amber-500" />
                      <span>Renungan Diri (Muhasabah)</span>
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                      Renungkan dan jawablah pertanyaan berikut dengan jujur sebagai evaluasi harian:
                    </p>
                  </div>

                  <div className="space-y-3">
                    {explanation.renunganDiri.map((question, idx) => (
                      <div key={idx} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 flex items-start gap-3.5">
                        <span className="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-600 dark:text-amber-400 font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <p className="text-sm sm:text-base font-medium text-slate-800 dark:text-slate-200 leading-snug pt-0.5">
                          {question}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Direct Link to Worksheet */}
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 bg-amber-50/50 dark:bg-amber-950/20 p-5 rounded-2xl border border-amber-200/60 dark:border-amber-800/40">
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-base mb-1">
                        Siap Mencatat Syukur & Jawaban Anda?
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        Pindahkan renungan Anda ke dalam lembar kerja digital atau cetak lembar muhasabah untuk bab ini.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        onClose();
                        onOpenDigitalJournal(chapter);
                      }}
                      className="w-full sm:w-auto px-6 py-3.5 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2 text-xs sm:text-sm shrink-0"
                    >
                      <PenTool className="w-4 h-4" />
                      <span>Isi Lembar Jurnal Bab {chapter.id}</span>
                    </button>
                  </div>
                </div>

                <div className="flex justify-between pt-4">
                  <button
                    onClick={() => setActiveTab('syukur')}
                    className="px-5 py-3 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold rounded-2xl text-xs sm:text-sm transition-all"
                  >
                    ← Kembali
                  </button>
                  <button
                    onClick={() => onToggleComplete(chapter.id)}
                    className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-2xl text-xs sm:text-sm shadow-lg shadow-emerald-600/20 transition-all flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{isCompleted ? 'Sudah Dipelajari (Selesai)' : 'Tandai Selesai Dipelajari'}</span>
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>

        {/* Bottom Footer Action Bar */}
        <div className="p-4 bg-slate-100 dark:bg-slate-800/90 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
            <span>Ingin melihat versi asli dokumen buku?</span>
            <button
              onClick={() => {
                onClose();
                onOpenPdfMedia(chapter);
              }}
              className="font-semibold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
            >
              <span>Buka E-Book PDF Asli</span>
              <ExternalLink className="w-3 h-3" />
            </button>
          </div>

          <button
            onClick={() => onToggleComplete(chapter.id)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              isCompleted 
                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300' 
                : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isCompleted ? '✓ Status: Selesai Dipelajari' : 'Tandai Bab Ini Selesai'}</span>
          </button>
        </div>

      </div>
    </div>
  );
};
