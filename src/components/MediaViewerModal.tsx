import React, { useState } from 'react';
import { Chapter } from '../types/nikmat';
import { X, ExternalLink, BookOpen, Presentation, Headphones, FileText, Download, PenTool, CheckCircle2, ChevronDown, ChevronUp, AlertTriangle } from 'lucide-react';

interface MediaViewerModalProps {
  chapter: Chapter | null;
  mediaType: 'ebook' | 'slide' | 'audio' | 'jurnal' | null;
  onClose: () => void;
  onOpenDigitalJournal: (chapter: Chapter) => void;
  onOpenExplanation?: (chapter: Chapter) => void;
  onToggleComplete: (id: number) => void;
  isCompleted: boolean;
}

export const MediaViewerModal: React.FC<MediaViewerModalProps> = ({
  chapter,
  mediaType,
  onClose,
  onOpenDigitalJournal,
  onOpenExplanation,
  onToggleComplete,
  isCompleted
}) => {
  const [activeDocTab, setActiveDocTab] = useState<'slide' | 'ebook' | 'jurnal'>('slide');

  if (!chapter || !mediaType) return null;

  const rawUrl = chapter.media[mediaType] || '';
  // Convert Google Drive view link to embed/preview link for iframe
  const previewUrl = rawUrl.replace('/view?usp=sharing', '/preview').replace('/view', '/preview');

  // Secondary document preview URL (for when audio mode is active)
  const docRawUrl = chapter.media[activeDocTab] || chapter.media.slide || '';
  const previewDocUrl = docRawUrl.replace('/view?usp=sharing', '/preview').replace('/view', '/preview');

  const getMediaInfo = () => {
    switch (mediaType) {
      case 'ebook':
        return {
          title: 'E-Book / Buku Digital',
          icon: BookOpen,
          color: 'text-emerald-500',
          bg: 'bg-emerald-50 dark:bg-emerald-900/30',
          desc: 'Membahas rincian 20 nikmat dengan refleksi mendalam, dalil Al-Qur\'an, dan untaian syukur.'
        };
      case 'slide':
        return {
          title: 'Slide Visual Presentasi',
          icon: Presentation,
          color: 'text-blue-500',
          bg: 'bg-blue-50 dark:bg-blue-900/30',
          desc: 'Rangkuman poin-poin utama dalam bentuk grafis visual untuk kajian atau pengingat cepat.'
        };
      case 'audio':
        return {
          title: 'Audio Pembahasan & Slide Visual',
          icon: Headphones,
          color: 'text-purple-500',
          bg: 'bg-purple-50 dark:bg-purple-900/30',
          desc: 'Dengarkan penjelasan audio di atas sambil Anda leluasa melihat & membalik slide/dokumen visual di bawah ini.'
        };
      case 'jurnal':
        return {
          title: 'Lembar Jurnal & Muhasabah (Printable)',
          icon: FileText,
          color: 'text-amber-500',
          bg: 'bg-amber-50 dark:bg-amber-900/30',
          desc: 'Lembar kerja reflektif yang dapat dicetak (printable) untuk menuliskan syukur dan evaluasi harian.'
        };
    }
  };

  const info = getMediaInfo();
  const Icon = info.icon;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-5 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      
      {/* Modal Container */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-5xl w-full h-[94vh] flex flex-col shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        
        {/* Top Header Bar */}
        <div className="p-3.5 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-2xl ${info.bg} flex items-center justify-center ${info.color} shrink-0`}>
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                  Bab #{chapter.id}
                </span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {chapter.range}
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-serif font-bold text-slate-900 dark:text-white line-clamp-1">
                {chapter.title} — <span className={info.color}>{info.title}</span>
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
              className="w-9 h-9 rounded-full bg-slate-200/80 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-300 transition-all"
              title="Tutup (ESC)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Subtitle & Quick Actions */}
        <div className="px-3.5 sm:px-6 py-2.5 bg-slate-100/60 dark:bg-slate-800/30 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
          <p className="text-slate-600 dark:text-slate-400 font-medium text-[11px] sm:text-xs">
            {info.desc}
          </p>

          <div className="flex items-center gap-2 ml-auto flex-wrap">
            {mediaType === 'ebook' && onOpenExplanation && (
              <button
                onClick={() => {
                  onClose();
                  onOpenExplanation(chapter);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold rounded-lg shadow transition-all"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Baca Teks Materi (In-App)</span>
              </button>
            )}
            {mediaType === 'jurnal' && (
              <button
                onClick={() => {
                  onClose();
                  onOpenDigitalJournal(chapter);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-lg shadow transition-all"
              >
                <PenTool className="w-3.5 h-3.5" />
                <span>Isi Jurnal Digital di Sini</span>
              </button>
            )}

            <a
              href={rawUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg shadow transition-all"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Buka di Tab Baru / Unduh</span>
            </a>
          </div>
        </div>

        {/* Preview Container: Dual View for Audio + Slide, or Single View for Others */}
        <div className="flex-1 bg-slate-100 dark:bg-slate-950 relative overflow-y-auto sm:overflow-hidden flex flex-col">
          
          {mediaType === 'audio' ? (
            <div className="flex-1 flex flex-col sm:h-full overflow-y-auto sm:overflow-hidden p-2.5 sm:p-4 gap-3 bg-slate-100 dark:bg-slate-950">
              {/* Top Dark Studio Audio Deck */}
              <div className="bg-gradient-to-r from-slate-900 via-purple-950 to-indigo-950 rounded-2xl p-2.5 sm:p-4 text-white shadow-xl border border-purple-500/30 shrink-0 relative overflow-hidden">
                
                {/* Safety Alert Bar */}
                <div className="mb-2 bg-amber-500/20 border border-amber-400/40 rounded-xl p-2 text-amber-200 text-[10px] sm:text-[11px] flex items-center gap-1.5 leading-tight">
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                  <span><strong>Himbauan Keselamatan:</strong> Mohon tidak fokus mendengarkan audio/melihat layar saat berkendara. Utamakan kondisi aman.</span>
                </div>

                <div className="flex items-center justify-between mb-1.5 text-xs font-semibold text-purple-300">
                  <span className="flex items-center gap-1.5 font-bold">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span>Pemutar Audio Google Drive (Bab #{chapter.id}):</span>
                  </span>
                  <a
                    href={chapter.media.audio}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-200 hover:text-white flex items-center gap-1 font-bold text-[11px] bg-white/10 px-2.5 py-0.5 rounded-lg border border-white/10"
                  >
                    <span>Google Drive</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                {/* Google Drive Iframe Box - Height set to 120px on mobile, 150px on desktop */}
                <div className="bg-black rounded-xl overflow-hidden border border-slate-800 shadow-inner p-1 flex items-center justify-center">
                  {previewUrl ? (
                    <iframe
                      src={previewUrl}
                      className="w-full h-[120px] sm:h-[150px] rounded-lg border-0 bg-black"
                      allow="autoplay"
                      title={`Audio Bab ${chapter.id}`}
                    />
                  ) : (
                    <div className="text-center py-4 text-xs text-slate-400">
                      Audio belum tersedia.
                    </div>
                  )}
                </div>
              </div>

              {/* Integrated Slide & Document Viewer Section */}
              <div className="flex-1 min-h-[380px] sm:min-h-0 bg-white dark:bg-slate-900 rounded-2xl p-3 sm:p-4 border border-slate-200 dark:border-slate-800 shadow-lg flex flex-col overflow-hidden">
                
                {/* Header Controls for Document View inside Audio Modal */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2 pb-2 border-b border-slate-100 dark:border-slate-800 shrink-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                      <Presentation className="w-4 h-4 text-blue-500" />
                      <span>Slide & Dokumen Pendamping:</span>
                    </span>

                    <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700/60">
                      <button
                        onClick={() => setActiveDocTab('slide')}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                          activeDocTab === 'slide'
                            ? 'bg-blue-600 text-white shadow-sm'
                            : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        <Presentation className="w-3.5 h-3.5" />
                        <span>Slide</span>
                      </button>

                      <button
                        onClick={() => setActiveDocTab('ebook')}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                          activeDocTab === 'ebook'
                            ? 'bg-emerald-600 text-white shadow-sm'
                            : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>E-Book</span>
                      </button>

                      <button
                        onClick={() => setActiveDocTab('jurnal')}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                          activeDocTab === 'jurnal'
                            ? 'bg-amber-600 text-white shadow-sm'
                            : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Jurnal</span>
                      </button>
                    </div>
                  </div>

                  {docRawUrl && (
                    <a
                      href={docRawUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-blue-600 dark:text-blue-400 font-semibold hover:underline flex items-center gap-1 bg-blue-50 dark:bg-blue-950/50 px-2.5 py-1 rounded-lg border border-blue-200 dark:border-blue-900/50"
                    >
                      <span>Buka Slide Penuh</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                {/* Slide Preview Iframe */}
                <div className="flex-1 w-full min-h-[300px] sm:min-h-0 bg-slate-950 rounded-xl overflow-hidden relative shadow-inner border border-slate-200 dark:border-slate-800">
                  {previewDocUrl ? (
                    <iframe
                      src={previewDocUrl}
                      className="w-full h-full border-0 bg-slate-900"
                      title={`Preview Slide/Document Bab ${chapter.id}`}
                      allow="autoplay"
                    />
                  ) : (
                    <div className="text-center py-16 text-slate-400 text-xs">
                      Dokumen {activeDocTab} untuk bab ini belum tersedia.
                    </div>
                  )}
                </div>

              </div>
            </div>
          ) : rawUrl ? (
            <iframe
              src={previewUrl}
              className="w-full h-full border-0"
              title={`Preview ${info.title} Bab ${chapter.id}`}
              allow="autoplay"
            />
          ) : (
            <div className="text-center p-8 m-auto">
              <div className="w-16 h-16 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center mx-auto mb-4 text-slate-400">
                <X className="w-8 h-8" />
              </div>
              <p className="text-slate-600 dark:text-slate-400 font-semibold mb-2">
                Media Belum Tersedia / Tautan Kosong
              </p>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Media pembelajaran ini sedang dalam tahap pemutakhiran atau belum ditambahkan untuk bab ini.
              </p>
            </div>
          )}

        </div>

        {/* Bottom Footer Tip */}
        <div className="p-3 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 text-center text-xs text-slate-500 dark:text-slate-400 flex flex-wrap items-center justify-between gap-2">
          <span>
            💡 Tips: Anda dapat memutar audio di bagian atas sambil menggeser & membaca slide di bawahnya secara bersamaan.
          </span>
          <button
            onClick={() => onToggleComplete(chapter.id)}
            className="sm:hidden font-semibold text-emerald-600 underline"
          >
            {isCompleted ? '✓ Sudah Selesai' : 'Tandai Selesai'}
          </button>
        </div>

      </div>
    </div>
  );
};

