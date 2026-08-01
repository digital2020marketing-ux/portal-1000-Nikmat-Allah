import React, { useState, useEffect } from 'react';
import { Chapter, UserProgress } from '../types/nikmat';
import { CHAPTERS, BAGIAN_LIST } from '../data/nikmatData';
import { Headphones, Play, Pause, CheckCircle2, Circle, ExternalLink, Search, Volume2, Sparkles, Award, Presentation, BookOpen, FileText, ChevronDown, ChevronUp, Eye, AlertTriangle, Filter, ArrowUpDown, SlidersHorizontal, RotateCcw, CheckSquare, Square } from 'lucide-react';

interface AudioPlaylistPlayerProps {
  progress: UserProgress;
  onMarkListened: (chapterId: number) => void;
  onSelectChapterToView: (chapter: Chapter) => void;
  syncedChapterId?: number;
  onUpdateSyncedChapter?: (id: number) => void;
  onOpenJournal?: (ch: any) => void;
  onOpenAi?: (ch: any) => void;
}

export const AudioPlaylistPlayer: React.FC<AudioPlaylistPlayerProps> = ({
  progress,
  onMarkListened,
  onSelectChapterToView,
  syncedChapterId,
  onUpdateSyncedChapter,
  onOpenJournal,
  onOpenAi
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
  const [activeDocTab, setActiveDocTab] = useState<'slide' | 'ebook' | 'jurnal'>('slide');
  const [showDocViewer, setShowDocViewer] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBagian, setSelectedBagian] = useState<number | 'all'>('all');
  const [filterListened, setFilterListened] = useState<'all' | 'listened' | 'unlistened'>('all');
  const [filterDoc, setFilterDoc] = useState<'all' | 'slide' | 'ebook' | 'jurnal'>('all');
  const [sortBy, setSortBy] = useState<'id-asc' | 'id-desc' | 'title-asc' | 'title-desc' | 'bagian-asc' | 'bagian-desc'>('id-asc');

  const filteredChapters = CHAPTERS.filter((ch) => {
    const matchesSearch = 
      ch.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ch.range.toLowerCase().includes(searchQuery.toLowerCase()) ||
      `bab ${ch.id}`.includes(searchQuery.toLowerCase());
    const matchesBagian = selectedBagian === 'all' || ch.bagianId === selectedBagian;
    const isListened = progress.listenedAudios.includes(ch.id);
    const matchesListened = 
      filterListened === 'all' ||
      (filterListened === 'listened' && isListened) ||
      (filterListened === 'unlistened' && !isListened);
    const matchesDoc = 
      filterDoc === 'all' ||
      (filterDoc === 'slide' && !!ch.media.slide) ||
      (filterDoc === 'ebook' && !!ch.media.ebook) ||
      (filterDoc === 'jurnal' && !!ch.media.jurnal);

    return matchesSearch && matchesBagian && matchesListened && matchesDoc;
  }).sort((a, b) => {
    if (sortBy === 'id-asc') return a.id - b.id;
    if (sortBy === 'id-desc') return b.id - a.id;
    if (sortBy === 'title-asc') return a.title.localeCompare(b.title, 'id');
    if (sortBy === 'title-desc') return b.title.localeCompare(a.title, 'id');
    if (sortBy === 'bagian-asc') return a.bagianId - b.bagianId || a.id - b.id;
    if (sortBy === 'bagian-desc') return b.bagianId - a.bagianId || a.id - b.id;
    return 0;
  });

  const hasActiveFilters = searchQuery.trim() !== '' || selectedBagian !== 'all' || filterListened !== 'all' || filterDoc !== 'all' || sortBy !== 'id-asc';

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedBagian('all');
    setFilterListened('all');
    setFilterDoc('all');
    setSortBy('id-asc');
  };

  const previewAudioUrl = currentChapter.media.audio
    ? currentChapter.media.audio.replace('/view?usp=sharing', '/preview').replace('/view', '/preview')
    : '';

  const activeDocRawUrl = currentChapter.media[activeDocTab] || currentChapter.media.slide || '';
  const previewDocUrl = activeDocRawUrl
    ? activeDocRawUrl.replace('/view?usp=sharing', '/preview').replace('/view', '/preview')
    : '';

  return (
    <div className="w-full md:w-[90%] max-w-none mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn">
      
      {/* Top Intro Card */}
      <div className="bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden mb-8">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/30 border border-purple-400/40 text-purple-200 text-xs font-semibold mb-4">
            <Headphones className="w-4 h-4 text-purple-300" />
            <span>Bahan Dukungan Audio & Slide (Rujukan Muhasabah)</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-serif font-bold mb-3 leading-tight">
            Menyelami Kedalaman Syukur Lewat Audio & Slide
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
            Dengarkan pembahasan audio mendalam selagi Anda <strong>bisa membuka & membalik slide visual / e-book</strong> secara bersamaan di layar ini.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-purple-200 mb-4">
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg backdrop-blur">
              <Volume2 className="w-4 h-4 text-purple-400" />
              50 Rekaman Audio & Slide Visual
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg backdrop-blur">
              <Award className="w-4 h-4 text-emerald-400" />
              {progress.listenedAudios.length}/50 Telah Didengarkan
            </span>
          </div>

          {/* Safety Warning Notice Banner */}
          <div className="bg-amber-500/20 border border-amber-400/40 rounded-2xl p-3.5 text-amber-200 text-xs sm:text-sm flex items-start gap-3 shadow-inner">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div className="leading-relaxed">
              <strong className="text-amber-300 font-bold block mb-0.5">⚠️ Peringatan Keselamatan Berkendara:</strong>
              Jangan mendengarkan audio atau mengoperasikan layar saat Anda sedang fokus mengemudi / berkendara. Utamakan keselamatan lalu lintas dan pastikan Anda mendengarkan dalam kondisi yang aman dan berhenti.
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Left/Top is Audio Player + Dual Slide Viewer, Right is Playlist */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left / Top: Active Audio Player + Slide Container */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div id="audio-player-box" className="bg-white dark:bg-slate-800/90 rounded-3xl p-5 sm:p-6 border border-slate-200 dark:border-slate-700 shadow-xl sticky top-20">
            
            <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
              <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-900/50 text-purple-800 dark:text-purple-300 flex items-center gap-1.5">
                <Volume2 className="w-3.5 h-3.5 animate-pulse text-purple-600 dark:text-purple-400" />
                <span>Sedang Diputar — Bab #{currentChapter.id}</span>
              </span>
              <button
                onClick={() => onMarkListened(currentChapter.id)}
                className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full transition-all ${
                  progress.listenedAudios.includes(currentChapter.id)
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-emerald-50 hover:text-emerald-700'
                }`}
              >
                <CheckCircle2 className={`w-3.5 h-3.5 ${progress.listenedAudios.includes(currentChapter.id) ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'}`} />
                <span>{progress.listenedAudios.includes(currentChapter.id) ? 'Sudah Didengar' : 'Tandai Selesai'}</span>
              </button>
            </div>

            {/* Google Drive Audio Player Embed - Sleek Dark Studio Deck */}
            <div className="bg-gradient-to-r from-slate-900 via-purple-950 to-indigo-950 rounded-2xl p-4 sm:p-5 text-white mb-5 shadow-xl border border-purple-500/30 relative overflow-hidden">
              <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-[11px] font-mono font-bold text-emerald-300 tracking-wider uppercase">
                    PEMUTAR AUDIO RESMI BAB #{currentChapter.id}
                  </span>
                </div>
                <a
                  href={currentChapter.media.audio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-semibold text-purple-200 hover:text-white flex items-center gap-1.5 bg-white/10 hover:bg-white/20 px-3 py-1 rounded-lg transition-all border border-white/10"
                >
                  <span>Buka di Google Drive</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Title & Info */}
              <div className="mb-3">
                <span className="text-[10px] font-bold text-purple-300 uppercase tracking-widest block mb-0.5">
                  {currentChapter.bagianTitle.split(':')[0]}
                </span>
                <h3 className="text-lg sm:text-2xl font-serif font-bold text-white leading-snug">
                  {currentChapter.title}
                </h3>
                <p className="text-xs font-mono text-purple-300 mt-1">
                  {currentChapter.range}
                </p>
              </div>

              {/* Google Drive Iframe Box - Height set to 140px-150px for perfect vertical centering of amplitude wave & audio controls */}
              <div className="bg-black rounded-xl overflow-hidden border border-slate-800 shadow-2xl p-1 flex items-center justify-center">
                {previewAudioUrl ? (
                  <iframe
                    src={previewAudioUrl}
                    className="w-full h-[140px] sm:h-[150px] rounded-lg border-0 bg-black"
                    allow="autoplay"
                    title={`Audio Bab ${currentChapter.id}`}
                  />
                ) : (
                  <div className="text-center py-6 text-xs text-slate-400">
                    Audio belum tersedia untuk bab ini.
                  </div>
                )}
              </div>
            </div>

            {/* Integrated Slide & Document Viewer Panel */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-200 dark:border-slate-800 shadow-lg">
              
              {/* Header Controls for Document Viewer */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                    <Presentation className="w-4 h-4 text-blue-500" />
                    <span>Slide Visual & Dokumen:</span>
                  </span>
                  
                  {/* Selector Tabs: Slide | E-Book | Jurnal */}
                  <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-xl border border-slate-200 dark:border-slate-700/60">
                    <button
                      onClick={() => { setActiveDocTab('slide'); setShowDocViewer(true); }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                        activeDocTab === 'slide' && showDocViewer
                          ? 'bg-blue-600 text-white shadow-sm'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      <Presentation className="w-3.5 h-3.5" />
                      <span>Slide</span>
                    </button>

                    <button
                      onClick={() => { setActiveDocTab('ebook'); setShowDocViewer(true); }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                        activeDocTab === 'ebook' && showDocViewer
                          ? 'bg-emerald-600 text-white shadow-sm'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>E-Book</span>
                    </button>

                    <button
                      onClick={() => { setActiveDocTab('jurnal'); setShowDocViewer(true); }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                        activeDocTab === 'jurnal' && showDocViewer
                          ? 'bg-amber-600 text-white shadow-sm'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Jurnal</span>
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowDocViewer(!showDocViewer)}
                    className="text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-purple-600 flex items-center gap-1 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 transition-all shadow-sm"
                  >
                    {showDocViewer ? (
                      <>
                        <ChevronUp className="w-3.5 h-3.5 text-purple-500" />
                        <span>Sembunyikan Slide</span>
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-3.5 h-3.5 text-purple-500" />
                        <span>Tampilkan Slide</span>
                      </>
                    )}
                  </button>

                  {activeDocRawUrl && (
                    <a
                      href={activeDocRawUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-purple-600 rounded-lg border border-slate-200 dark:border-slate-700 transition-all shadow-sm"
                      title="Buka dokumen di tab baru"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

              {/* Informational Banner */}
              <div className="text-[11px] sm:text-xs bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-900/50 text-purple-900 dark:text-purple-200 px-3.5 py-2 rounded-xl mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-500 shrink-0" />
                <span>Audio di atas tetap diputar aktif selagi Anda membalik slide visual di bawah ini.</span>
              </div>

              {/* Document Embed Iframe Area */}
              {showDocViewer && (
                <div className="w-full bg-slate-950 rounded-xl overflow-hidden shadow-inner border border-slate-200 dark:border-slate-800 relative">
                  {previewDocUrl ? (
                    <iframe
                      src={previewDocUrl}
                      className="w-full h-[400px] sm:h-[480px] border-0 bg-slate-900"
                      title={`Preview ${activeDocTab} Bab ${currentChapter.id}`}
                      allow="autoplay"
                    />
                  ) : (
                    <div className="text-center py-16 text-slate-400 text-xs">
                      Dokumen {activeDocTab} untuk bab ini belum tersedia.
                    </div>
                  )}
                </div>
              )}

            </div>

            {/* Additional Actions */}
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <button
                onClick={() => onSelectChapterToView(currentChapter)}
                className="w-full py-3 px-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl text-xs transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer text-center"
              >
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>📖 E-Book Materi</span>
              </button>
              <button
                onClick={() => { onUpdateSyncedChapter?.(currentChapter.id); onOpenJournal?.(currentChapter); }}
                className="w-full py-3 px-2 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-xl text-xs transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer text-center"
              >
                <FileText className="w-4 h-4 shrink-0" />
                <span>✍️ Worksheet Jurnal</span>
              </button>
              <button
                onClick={() => { onUpdateSyncedChapter?.(currentChapter.id); onOpenAi?.(currentChapter); }}
                className="w-full py-3 px-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-xs transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer text-center"
              >
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>💬 Tanya AI Teman</span>
              </button>
            </div>

          </div>
        </div>

        {/* Right: Playlist Catalog */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Search & Filter Controls */}
          <div className="bg-white dark:bg-slate-800/90 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 shadow-sm space-y-3.5">
            <div className="flex items-center justify-between pb-2.5 border-b border-slate-100 dark:border-slate-700/80">
              <div className="flex items-center gap-2">
                <div className="p-1 rounded-md bg-purple-500/10 text-purple-600 dark:text-purple-400">
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                  Filter & Urutkan Audio
                </span>
              </div>
              {hasActiveFilters && (
                <button
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/50 hover:bg-rose-100 dark:hover:bg-rose-900/60 rounded-lg transition-all cursor-pointer border border-rose-200 dark:border-rose-800/60 shadow-2xs"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset Filter</span>
                </button>
              )}
            </div>

            {/* Search Input */}
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Cari judul bab atau nomor bab..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 text-xs sm:text-sm rounded-xl pl-9 pr-7 py-2 border border-transparent focus:border-purple-500 focus:bg-white dark:focus:bg-slate-950 focus:outline-none transition-all font-medium"
              />
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="absolute right-2.5 top-2.5 text-xs font-bold text-slate-400 hover:text-slate-600">×</button>
              )}
            </div>

            {/* Grid of Dropdowns */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {/* Filter Bagian */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Bagian Buku:
                </label>
                <select
                  value={selectedBagian}
                  onChange={(e) => setSelectedBagian(e.target.value === 'all' ? 'all' : Number(e.target.value))}
                  className="w-full bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 text-xs rounded-xl px-3 py-2 border border-transparent focus:border-purple-500 focus:outline-none transition-all font-semibold cursor-pointer"
                >
                  <option value="all">📚 Semua Bagian (I - X)</option>
                  {BAGIAN_LIST.map((bg) => (
                    <option key={bg.id} value={bg.id}>
                      {bg.title}: {bg.badgeText}
                    </option>
                  ))}
                </select>
              </div>

              {/* Filter Status Simak */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Status Simak:
                </label>
                <select
                  value={filterListened}
                  onChange={(e) => setFilterListened(e.target.value as any)}
                  className="w-full bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 text-xs rounded-xl px-3 py-2 border border-transparent focus:border-purple-500 focus:outline-none transition-all font-semibold cursor-pointer"
                >
                  <option value="all">🎧 Semua Audio ({CHAPTERS.length})</option>
                  <option value="listened">✅ Sudah Disimak ({progress.listenedAudios.length})</option>
                  <option value="unlistened">⭕ Belum Disimak ({CHAPTERS.length - progress.listenedAudios.length})</option>
                </select>
              </div>

              {/* Filter Kelengkapan Dokumen */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Ketersediaan Dokumen:
                </label>
                <select
                  value={filterDoc}
                  onChange={(e) => setFilterDoc(e.target.value as any)}
                  className="w-full bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 text-xs rounded-xl px-3 py-2 border border-transparent focus:border-purple-500 focus:outline-none transition-all font-semibold cursor-pointer"
                >
                  <option value="all">📁 Semua Dokumen</option>
                  <option value="slide">🖥️ Memiliki Visual Slide ({CHAPTERS.filter(c => !!c.media.slide).length})</option>
                  <option value="ebook">📖 Memiliki Ebook PDF ({CHAPTERS.filter(c => !!c.media.ebook).length})</option>
                  <option value="jurnal">📝 Memiliki Worksheet PDF ({CHAPTERS.filter(c => !!c.media.jurnal).length})</option>
                </select>
              </div>

              {/* Urutkan */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Urutkan (Sort):
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="w-full bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 text-xs rounded-xl px-3 py-2 border border-transparent focus:border-purple-500 focus:outline-none transition-all font-bold cursor-pointer"
                >
                  <option value="id-asc">🔢 Nomor Bab (1 ke 50)</option>
                  <option value="id-desc">🔢 Nomor Bab (50 ke 1)</option>
                  <option value="title-asc">🔤 Abjad Judul (A ke Z)</option>
                  <option value="title-desc">🔤 Abjad Judul (Z ke A)</option>
                  <option value="bagian-asc">📑 Bagian Buku (I ke X)</option>
                  <option value="bagian-desc">📑 Bagian Buku (X ke I)</option>
                </select>
              </div>
            </div>
          </div>

          {/* List of Tracks or Empty State */}
          {filteredChapters.length === 0 ? (
            <div className="bg-white dark:bg-slate-800/90 rounded-2xl p-8 text-center border border-dashed border-slate-300 dark:border-slate-700">
              <div className="w-12 h-12 rounded-full bg-purple-50 dark:bg-purple-950/40 flex items-center justify-center mx-auto mb-3 text-purple-500">
                <Search className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-serif font-bold text-slate-800 dark:text-white mb-1">
                Audio Tidak Ditemukan
              </h4>
              <p className="text-[11px] text-slate-500 max-w-xs mx-auto mb-3">
                Tidak ada bab audio yang sesuai dengan kombinasi filter Anda saat ini.
              </p>
              <button
                onClick={handleResetFilters}
                className="px-3.5 py-1.5 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl text-xs shadow transition-all cursor-pointer"
              >
                Reset Semua Filter
              </button>
            </div>
          ) : (
            <div className="space-y-3 max-h-[750px] overflow-y-auto pr-1">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400 px-2 sticky top-0 bg-slate-50/90 dark:bg-slate-900/90 backdrop-blur py-1.5 z-10 border-b border-slate-200/60 dark:border-slate-800/60">
                <span className="text-purple-600 dark:text-purple-400 font-bold">Menampilkan {filteredChapters.length} Audio</span>
                <span>Klik untuk memutar</span>
              </div>

              {filteredChapters.map((ch) => {
              const isSelected = currentChapter.id === ch.id;
              const isListened = progress.listenedAudios.includes(ch.id);
              const bgBadge = BAGIAN_LIST.find(b => b.id === ch.bagianId);

              return (
                <div
                  key={ch.id}
                  onClick={() => {
                    setCurrentChapter(ch);
                    onUpdateSyncedChapter?.(ch.id);
                    const playerBox = document.getElementById('audio-player-box');
                    if (playerBox && window.innerWidth < 1024) {
                      playerBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                  className={`group flex items-center justify-between p-3.5 rounded-2xl border transition-all cursor-pointer min-h-[52px] active:scale-98 ${
                    isSelected
                      ? 'bg-purple-50 dark:bg-purple-950/40 border-purple-500 shadow-md scale-101'
                      : isListened
                      ? 'bg-emerald-50/20 dark:bg-emerald-950/10 border-slate-200 dark:border-slate-800 hover:border-purple-300'
                      : 'bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-700/80 hover:border-purple-300 hover:shadow-sm'
                  }`}
                >
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <button className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
                      isSelected
                        ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                        : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 group-hover:bg-purple-100 dark:group-hover:bg-purple-900/60 group-hover:text-purple-600'
                    }`}>
                      {isSelected ? <Volume2 className="w-4 h-4 animate-pulse" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
                    </button>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-[11px] font-mono font-bold text-slate-500 dark:text-slate-400">
                          #{ch.id}
                        </span>
                        {bgBadge && (
                          <span className={`text-[10px] font-semibold px-2 py-0.2 rounded-full ${bgBadge.badgeBg}`}>
                            {bgBadge.badgeText}
                          </span>
                        )}
                      </div>
                      <h4 className={`text-xs sm:text-sm font-serif font-bold leading-snug ${
                        isSelected ? 'text-purple-700 dark:text-purple-300' : 'text-slate-900 dark:text-white'
                      }`}>
                        {ch.title}
                      </h4>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {ch.range}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 ml-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onMarkListened(ch.id);
                      }}
                      className="p-1.5 text-slate-400 hover:text-emerald-600 transition-colors"
                      title={isListened ? "Sudah didengar" : "Tandai sudah didengar"}
                    >
                      {isListened ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 fill-emerald-100 dark:fill-emerald-950" />
                      ) : (
                        <Circle className="w-4 h-4" />
                      )}
                    </button>

                    <a
                      href={ch.media.audio}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="p-1.5 bg-slate-100 dark:bg-slate-700 hover:bg-purple-600 hover:text-white text-slate-600 dark:text-slate-300 rounded-lg transition-all text-xs flex items-center gap-1"
                      title="Unduh / Buka Audio"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                </div>
              );
            })}
            </div>
          )}

        </div>

      </div>

    </div>
  );
};

