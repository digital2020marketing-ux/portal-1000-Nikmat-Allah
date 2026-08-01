import React from 'react';
import { Sparkles, ExternalLink } from 'lucide-react';
import { DisclaimerSection } from './DisclaimerSection';
import { Chapter, JournalEntry } from '../types/nikmat';

interface AiGratitudeAssistantProps {
  onOpenChapter?: (chapter: Chapter) => void;
  onSaveToJournal?: (entry: Omit<JournalEntry, 'id'>) => void;
  onOpenApiKeyModal?: () => void;
  syncedChapterId?: number;
  onUpdateSyncedChapter?: (id: number) => void;
  onOpenAudio?: (ch: any) => void;
  onOpenJournal?: (ch: any) => void;
}

export const AiGratitudeAssistant: React.FC<AiGratitudeAssistantProps> = () => {
  return (
    <div className="w-full md:w-[90%] max-w-none mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn">
      
      {/* Hero Banner with Custom GPT Link */}
      <div className="bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 text-white rounded-[32px] p-8 sm:p-12 border border-emerald-800/60 shadow-2xl relative overflow-hidden mb-10 text-center">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-800/80 border border-emerald-600/60 text-emerald-200 text-xs font-bold uppercase tracking-widest mb-4 shadow-sm">
            <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
            <span>Pendamping Muhasabah Digital Interaktif</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold mb-4 leading-tight tracking-tight text-white">
            Teman Muhasabah <span className="text-emerald-400 font-serif font-normal italic">1000 Nikmat Allah</span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-lg leading-relaxed font-light mb-8 max-w-2xl mx-auto">
            Di sini Anda didengar tanpa dihakimi. Kami menghadirkan <strong>Custom GPT "Teman Muhasabah"</strong> di platform OpenAI ChatGPT untuk menjadi pendamping dialog muhasabah Anda kapan saja.
          </p>

          <a
            href="https://chatgpt.com/g/g-6a67256a26788191965af500d66fdc67-teman-muhasabah/c/6a6725a7-d830-83ec-8a4f-2760279d995a"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-400 hover:to-teal-500 text-white font-extrabold rounded-2xl shadow-xl shadow-emerald-600/30 transition-all text-sm sm:text-base uppercase tracking-wider hover:scale-105 active:scale-95 cursor-pointer border border-emerald-300/40"
          >
            <span className="text-xl">💬</span>
            <span>Buka Teman Muhasabah di ChatGPT Sekarang</span>
            <ExternalLink className="w-5 h-5 text-emerald-200 animate-bounce" />
          </a>
        </div>
      </div>

      {/* Disclaimer Section */}
      <div className="mt-8">
        <DisclaimerSection />
      </div>

    </div>
  );
};
