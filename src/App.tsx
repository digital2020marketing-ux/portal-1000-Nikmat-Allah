import React, { useState, useEffect, Suspense, lazy } from 'react';
import { ActiveTab, Chapter, JournalEntry, UserProgress } from './types/nikmat';
import { getProgress, toggleChapterCompletion, markAudioListened, getJournals, addJournalEntry, deleteJournalEntry, updateJournalEntry, saveProgress, getSyncedChapterId, saveSyncedChapterId } from './utils/storage';
import { Navbar } from './components/Navbar';
import { SpiritualHomeView } from './components/SpiritualHomeView';
import { MobileBottomNav } from './components/MobileBottomNav';
import { CHAPTERS } from './data/nikmatData';
import { Moon, Sun, Loader2 } from 'lucide-react';

// Code-split heavy views & modals for optimal mobile load performance
const CatalogSection = lazy(() => import('./components/CatalogSection').then(m => ({ default: m.CatalogSection })));
const AudioPlaylistPlayer = lazy(() => import('./components/AudioPlaylistPlayer').then(m => ({ default: m.AudioPlaylistPlayer })));
const JournalSection = lazy(() => import('./components/JournalSection').then(m => ({ default: m.JournalSection })));
const AiGratitudeAssistant = lazy(() => import('./components/AiGratitudeAssistant').then(m => ({ default: m.AiGratitudeAssistant })));
const GuideSection = lazy(() => import('./components/GuideSection').then(m => ({ default: m.GuideSection })));
const DocumentTabView = lazy(() => import('./components/DocumentTabView').then(m => ({ default: m.DocumentTabView })));
const ProgressModal = lazy(() => import('./components/ProgressModal').then(m => ({ default: m.ProgressModal })));
const ChapterExplanationModal = lazy(() => import('./components/ChapterExplanationModal').then(m => ({ default: m.ChapterExplanationModal })));
const MediaViewerModal = lazy(() => import('./components/MediaViewerModal').then(m => ({ default: m.MediaViewerModal })));
const ApiKeyModal = lazy(() => import('./components/ApiKeyModal').then(m => ({ default: m.ApiKeyModal })));

const ComponentLoader = () => (
  <div className="flex flex-col items-center justify-center min-h-[300px] py-16 px-4 text-center">
    <Loader2 className="w-8 h-8 animate-spin text-emerald-600 dark:text-emerald-400 mb-3" />
    <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">Memuat modul materi...</span>
  </div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('beranda');
  const [progress, setProgress] = useState<UserProgress>(getProgress());
  const [journals, setJournals] = useState<JournalEntry[]>(getJournals());
  const [searchTerm, setSearchTerm] = useState('');
  
  // Theme state (Dark/Light)
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);

  // Modal states
  const [selectedMediaChapter, setSelectedMediaChapter] = useState<Chapter | null>(null);
  const [selectedMediaType, setSelectedMediaType] = useState<'ebook' | 'slide' | 'audio' | 'jurnal' | null>(null);
  const [selectedExplanationChapter, setSelectedExplanationChapter] = useState<Chapter | null>(null);
  const [isProgressModalOpen, setIsProgressModalOpen] = useState(false);
  const [isApiKeyModalOpen, setIsApiKeyModalOpen] = useState(false);
  const [journalSelectedChapter, setJournalSelectedChapter] = useState<Chapter | null>(null);
  const [syncedChapterId, setSyncedChapterId] = useState<number>(getSyncedChapterId());

  const handleUpdateSyncedChapter = (id: number) => {
    setSyncedChapterId(id);
    saveSyncedChapterId(id);
    const ch = CHAPTERS.find(c => c.id === id);
    if (ch) setJournalSelectedChapter(ch);
  };

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleToggleComplete = (chapterId: number) => {
    const updated = toggleChapterCompletion(chapterId);
    setProgress({ ...updated });
  };

  const handleMarkAudioListened = (chapterId: number) => {
    const updated = markAudioListened(chapterId);
    setProgress({ ...updated });
  };

  const handleOpenMedia = (chapter: Chapter, type: 'ebook' | 'slide' | 'audio' | 'jurnal') => {
    handleUpdateSyncedChapter(chapter.id);
    if (type === 'ebook') {
      setActiveTab('ebook');
    } else if (type === 'slide') {
      setActiveTab('slide');
    } else if (type === 'audio') {
      handleMarkAudioListened(chapter.id);
      setActiveTab('audio');
    } else if (type === 'jurnal') {
      setActiveTab('printable');
    }
  };

  const handleCloseMedia = () => {
    setSelectedMediaChapter(null);
    setSelectedMediaType(null);
  };

  const handleOpenExplanation = (chapter: Chapter) => {
    handleUpdateSyncedChapter(chapter.id);
    setSelectedExplanationChapter(chapter);
  };

  const handleAddJournal = (entry: Omit<JournalEntry, 'id'>) => {
    const updated = addJournalEntry(entry);
    setJournals([...updated]);
  };

  const handleDeleteJournal = (id: string) => {
    const updated = deleteJournalEntry(id);
    setJournals([...updated]);
  };

  const handleUpdateJournal = (entry: JournalEntry) => {
    const updated = updateJournalEntry(entry);
    setJournals([...updated]);
  };

  const handleResetProgress = () => {
    const fresh: UserProgress = {
      completedChapters: [],
      listenedAudios: [],
      downloadedMedia: [],
      streakDays: 1,
      lastVisited: new Date().toISOString()
    };
    saveProgress(fresh);
    setProgress(fresh);
    setIsProgressModalOpen(false);
  };

  return (
    <div className={`min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300 selection:bg-emerald-500 selection:text-white`}>
      
      {/* Top Header with Left Off-Canvas Drawer Menu */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        progress={progress}
        onOpenProgress={() => setIsProgressModalOpen(true)}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
        syncedChapterId={syncedChapterId}
        onUpdateSyncedChapter={handleUpdateSyncedChapter}
      />

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 pb-20 md:pb-8">
        
        {/* Tab 1: Beranda / Hero (Spiritual Sanctuary) - Rendered directly for instant LCP/FCP */}
        {activeTab === 'beranda' && (
          <SpiritualHomeView
            setActiveTab={setActiveTab}
            syncedChapterId={syncedChapterId}
            onUpdateSyncedChapter={handleUpdateSyncedChapter}
            onOpenAudio={(ch) => { handleUpdateSyncedChapter(ch.id); setActiveTab('audio'); }}
            onOpenJournal={(ch) => { handleUpdateSyncedChapter(ch.id); setJournalSelectedChapter(ch); setActiveTab('jurnal'); }}
            onOpenAi={(ch) => { handleUpdateSyncedChapter(ch.id); setActiveTab('ai-tafakur'); }}
            onOpenCatalog={() => setActiveTab('katalog')}
            onSelectChapter={(id) => {
              const ch = CHAPTERS.find(c => c.id === id);
              if (ch) handleOpenMedia(ch, 'ebook');
            }}
            progress={progress}
            journals={journals}
            onSaveQuickJournal={(reflection) => {
              handleAddJournal({
                date: new Date().toISOString(),
                chapterId: syncedChapterId,
                chapterTitle: CHAPTERS.find(c => c.id === syncedChapterId)?.title || "Nikmat Iman dan Kehidupan",
                title: `Syukur & Muhasabah Bab #${syncedChapterId}`,
                reflection: reflection,
                gratitudeRating: 5,
                tags: ['syukur-harian', `bab-${syncedChapterId}`]
              });
            }}
          />
        )}

        {/* Lazy Loaded Sub-Views */}
        <Suspense fallback={<ComponentLoader />}>
          {/* Menu 2: E-Book */}
          {activeTab === 'ebook' && (
            <DocumentTabView
              mode="ebook"
              syncedChapterId={syncedChapterId}
              onUpdateSyncedChapter={handleUpdateSyncedChapter}
              onOpenAudio={(ch) => { handleUpdateSyncedChapter(ch.id); setActiveTab('audio'); }}
              onOpenJournal={(ch) => { handleUpdateSyncedChapter(ch.id); setJournalSelectedChapter(ch); setActiveTab('jurnal'); }}
              onOpenAi={(ch) => { handleUpdateSyncedChapter(ch.id); setActiveTab('ai-tafakur'); }}
              onOpenExplanation={handleOpenExplanation}
            />
          )}

          {/* Menu 3: Slide */}
          {activeTab === 'slide' && (
            <DocumentTabView
              mode="slide"
              syncedChapterId={syncedChapterId}
              onUpdateSyncedChapter={handleUpdateSyncedChapter}
              onOpenAudio={(ch) => { handleUpdateSyncedChapter(ch.id); setActiveTab('audio'); }}
              onOpenJournal={(ch) => { handleUpdateSyncedChapter(ch.id); setJournalSelectedChapter(ch); setActiveTab('jurnal'); }}
              onOpenAi={(ch) => { handleUpdateSyncedChapter(ch.id); setActiveTab('ai-tafakur'); }}
              onOpenExplanation={handleOpenExplanation}
            />
          )}

          {/* Tab 2: 50 Bab Katalog */}
          {activeTab === 'katalog' && (
            <CatalogSection
              progress={progress}
              syncedChapterId={syncedChapterId}
              onUpdateSyncedChapter={handleUpdateSyncedChapter}
              onOpenAudio={(ch) => { handleUpdateSyncedChapter(ch.id); setActiveTab('audio'); }}
              onOpenJournal={(ch) => { handleUpdateSyncedChapter(ch.id); setJournalSelectedChapter(ch); setActiveTab('jurnal'); }}
              onOpenAi={(ch) => { handleUpdateSyncedChapter(ch.id); setActiveTab('ai-tafakur'); }}
              onToggleComplete={handleToggleComplete}
              onOpenMedia={handleOpenMedia}
              onOpenExplanation={handleOpenExplanation}
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
            />
          )}

          {/* Tab 3: Audio Pembahasan */}
          {activeTab === 'audio' && (
            <AudioPlaylistPlayer
              progress={progress}
              syncedChapterId={syncedChapterId}
              onUpdateSyncedChapter={handleUpdateSyncedChapter}
              onOpenJournal={(ch) => { handleUpdateSyncedChapter(ch.id); setJournalSelectedChapter(ch); setActiveTab('jurnal'); }}
              onOpenAi={(ch) => { handleUpdateSyncedChapter(ch.id); setActiveTab('ai-tafakur'); }}
              onMarkListened={handleMarkAudioListened}
              onSelectChapterToView={(ch) => handleOpenMedia(ch, 'audio')}
            />
          )}

          {/* Tab 4: Jurnal Muhasabah */}
          {activeTab === 'jurnal' && (
            <JournalSection
              journals={journals}
              syncedChapterId={syncedChapterId}
              onUpdateSyncedChapter={handleUpdateSyncedChapter}
              onOpenAudio={(ch) => { handleUpdateSyncedChapter(ch.id); setActiveTab('audio'); }}
              onOpenMedia={(ch, type) => handleOpenMedia(ch, type)}
              onAddEntry={handleAddJournal}
              onUpdateEntry={handleUpdateJournal}
              onDeleteEntry={handleDeleteJournal}
              initialSelectedChapter={journalSelectedChapter}
              onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
            />
          )}

          {/* Menu 6: Worksheet Printable */}
          {activeTab === 'printable' && (
            <DocumentTabView
              mode="printable"
              syncedChapterId={syncedChapterId}
              onUpdateSyncedChapter={handleUpdateSyncedChapter}
              onOpenAudio={(ch) => { handleUpdateSyncedChapter(ch.id); setActiveTab('audio'); }}
              onOpenJournal={(ch) => { handleUpdateSyncedChapter(ch.id); setJournalSelectedChapter(ch); setActiveTab('jurnal'); }}
              onOpenAi={(ch) => { handleUpdateSyncedChapter(ch.id); setActiveTab('ai-tafakur'); }}
              onOpenExplanation={handleOpenExplanation}
            />
          )}

          {/* Tab 5: AI Tafakur */}
          {activeTab === 'ai-tafakur' && (
            <AiGratitudeAssistant
              syncedChapterId={syncedChapterId}
              onUpdateSyncedChapter={handleUpdateSyncedChapter}
              onOpenAudio={(ch) => { handleUpdateSyncedChapter(ch.id); setActiveTab('audio'); }}
              onOpenJournal={(ch) => { handleUpdateSyncedChapter(ch.id); setJournalSelectedChapter(ch); setActiveTab('jurnal'); }}
              onOpenChapter={(ch) => {
                handleOpenMedia(ch, 'ebook');
              }}
              onSaveToJournal={(entry) => {
                handleAddJournal(entry);
                setActiveTab('jurnal');
              }}
              onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
            />
          )}

          {/* Tab 6: Panduan & Pengantar */}
          {activeTab === 'panduan' && (
            <GuideSection />
          )}
        </Suspense>

      </main>

      {/* Floating Theme Toggle */}
      <div className="fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col gap-2">
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white dark:bg-slate-800 text-slate-800 dark:text-amber-400 border border-slate-200 dark:border-slate-700 shadow-xl hover:scale-110 transition-all flex items-center justify-center cursor-pointer active:scale-95"
          aria-label={isDarkMode ? "Ganti ke Mode Terang" : "Ganti ke Mode Gelap"}
          title={isDarkMode ? "Ganti ke Mode Terang (Light Mode)" : "Ganti ke Mode Gelap (Dark Mode)"}
        >
          {isDarkMode ? <Sun className="w-5 h-5 fill-amber-400" /> : <Moon className="w-5 h-5 text-slate-700" />}
        </button>
      </div>

      {/* Mobile Ergonomic Bottom Navigation Bar (< md) */}
      <MobileBottomNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        syncedChapterId={syncedChapterId}
      />

      {/* Minimal Footer focusing purely on main content */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-6 px-4 text-center text-xs text-slate-500 dark:text-slate-400">
        <p>© {new Date().getFullYear()} 1000 Nikmat Allah — Materi Pembelajaran 50 Bab Nikmat Allah</p>
      </footer>

      {/* Lazy Modals */}
      <Suspense fallback={null}>
        {selectedMediaChapter && (
          <MediaViewerModal
            chapter={selectedMediaChapter}
            mediaType={selectedMediaType}
            onClose={handleCloseMedia}
            onOpenDigitalJournal={(ch) => {
              setJournalSelectedChapter(ch);
              setActiveTab('jurnal');
            }}
            onOpenExplanation={handleOpenExplanation}
            onToggleComplete={(id) => {
              handleToggleComplete(id);
            }}
            isCompleted={selectedMediaChapter ? progress.completedChapters.includes(selectedMediaChapter.id) : false}
          />
        )}
        {selectedExplanationChapter && (
          <ChapterExplanationModal
            chapter={selectedExplanationChapter}
            onClose={() => setSelectedExplanationChapter(null)}
            onOpenDigitalJournal={(ch) => {
              setJournalSelectedChapter(ch);
              setActiveTab('jurnal');
            }}
            onOpenPdfMedia={(ch) => {
              handleOpenMedia(ch, 'ebook');
            }}
            onToggleComplete={(id) => {
              handleToggleComplete(id);
            }}
            isCompleted={selectedExplanationChapter ? progress.completedChapters.includes(selectedExplanationChapter.id) : false}
          />
        )}

        {isProgressModalOpen && (
          <ProgressModal
            isOpen={isProgressModalOpen}
            onClose={() => setIsProgressModalOpen(false)}
            progress={progress}
            journalCount={journals.length}
            onResetProgress={handleResetProgress}
          />
        )}

        {isApiKeyModalOpen && (
          <ApiKeyModal
            isOpen={isApiKeyModalOpen}
            onClose={() => setIsApiKeyModalOpen(false)}
          />
        )}
      </Suspense>

    </div>
  );
}
