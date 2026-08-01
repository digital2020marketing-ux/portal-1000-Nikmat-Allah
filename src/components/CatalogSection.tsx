import React, { useState } from 'react';
import { Chapter, UserProgress } from '../types/nikmat';
import { CHAPTERS, BAGIAN_LIST } from '../data/nikmatData';
import { ChapterCard } from './ChapterCard';
import { Search, Filter, BookOpen, CheckCircle2, Layers, Sparkles, ArrowUpDown, SlidersHorizontal, RotateCcw, Headphones } from 'lucide-react';

interface CatalogSectionProps {
  progress: UserProgress;
  onToggleComplete: (id: number) => void;
  onOpenMedia: (chapter: Chapter, type: 'ebook' | 'slide' | 'audio' | 'jurnal') => void;
  onOpenExplanation: (chapter: Chapter) => void;
  searchTerm: string;
  onSearchChange: (val: string) => void;
  syncedChapterId?: number;
  onUpdateSyncedChapter?: (id: number) => void;
  onOpenAudio?: (ch: any) => void;
  onOpenJournal?: (ch: any) => void;
  onOpenAi?: (ch: any) => void;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  progress,
  onToggleComplete,
  onOpenMedia,
  onOpenExplanation,
  searchTerm,
  onSearchChange,
  syncedChapterId,
  onUpdateSyncedChapter,
  onOpenAudio,
  onOpenJournal,
  onOpenAi
}) => {
  const activeChId = syncedChapterId || 1;
  const activeCh = CHAPTERS.find(c => c.id === activeChId);
  const [viewMode, setViewMode] = useState<'stages' | 'list'>('stages');
  const [activeStageId, setActiveStageId] = useState<number | null>(null);
  const [selectedBagian, setSelectedBagian] = useState<number | 'all'>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'completed' | 'uncompleted'>('all');
  const [filterAudio, setFilterAudio] = useState<'all' | 'listened' | 'unlistened'>('all');
  const [sortBy, setSortBy] = useState<'id-asc' | 'id-desc' | 'title-asc' | 'title-desc' | 'bagian-asc' | 'bagian-desc'>('id-asc');

  const STAGES = [
    {
      id: 1,
      number: "Tahap 1",
      title: "Mengenal Allah & Keimanan",
      subtitle: "Fondasi syukur atas hidayah, iman, dan kedekatan melalui ibadah",
      icon: "🕋",
      color: "from-emerald-900 via-emerald-800 to-teal-900",
      bagianIds: [1, 5],
    },
    {
      id: 2,
      number: "Tahap 2",
      title: "Nikmat Diri & Jiwa",
      subtitle: "Menyadari keajaiban tubuh, kesehatan, akal, dan keindahan akhlak",
      icon: "🌿",
      color: "from-teal-900 via-emerald-800 to-slate-900",
      bagianIds: [2, 8],
    },
    {
      id: 3,
      number: "Tahap 3",
      title: "Nikmat Keluarga & Kasih Sayang",
      subtitle: "Kehangatan rumah tangga, anak-anak, orang tua, dan sahabat beriman",
      icon: "👨‍👩‍👧‍👦",
      color: "from-amber-900 via-amber-800 to-orange-950",
      bagianIds: [3, 7],
    },
    {
      id: 4,
      number: "Tahap 4",
      title: "Nikmat Rezeki & Waktu",
      subtitle: "Keberkahan usaha, pekerjaan yang halal, waktu luang, dan alam semesta",
      icon: "☀️",
      color: "from-sky-900 via-indigo-950 to-slate-900",
      bagianIds: [4, 9],
    },
    {
      id: 5,
      number: "Tahap 5",
      title: "Nikmat Ujian & Hikmah",
      subtitle: "Ketabahan dalam kesulitan, penggugur dosa, dan rahmat di balik cobaan",
      icon: "🌧️",
      color: "from-purple-950 via-slate-900 to-emerald-950",
      bagianIds: [6],
    },
    {
      id: 6,
      number: "Tahap 6",
      title: "Nikmat Menuju Surga",
      subtitle: "Harapan akhirat, syafaat Rasulullah, dan kenikmatan abadi di surga",
      icon: "✨",
      color: "from-amber-800 via-emerald-900 to-teal-950",
      bagianIds: [10],
    },
  ];

  const activeStage = STAGES.find(s => s.id === activeStageId);
  const stageChapters = activeStage 
    ? CHAPTERS.filter(ch => activeStage.bagianIds.includes(ch.bagianId))
    : [];

  // Filter & Sort logic
  const filteredChapters = CHAPTERS.filter((ch) => {
    // Search match
    const matchesSearch = 
      ch.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ch.range.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ch.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      `bab ${ch.id}`.includes(searchTerm.toLowerCase()) ||
      ch.bagianTitle.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Bagian match
    const matchesBagian = selectedBagian === 'all' || ch.bagianId === selectedBagian;

    // Status match
    const isCompleted = progress.completedChapters.includes(ch.id);
    const matchesStatus = 
      filterStatus === 'all' ||
      (filterStatus === 'completed' && isCompleted) ||
      (filterStatus === 'uncompleted' && !isCompleted);

    // Audio status match
    const isListened = progress.listenedAudios.includes(ch.id);
    const matchesAudio = 
      filterAudio === 'all' ||
      (filterAudio === 'listened' && isListened) ||
      (filterAudio === 'unlistened' && !isListened);

    return matchesSearch && matchesBagian && matchesStatus && matchesAudio;
  }).sort((a, b) => {
    if (sortBy === 'id-asc') return a.id - b.id;
    if (sortBy === 'id-desc') return b.id - a.id;
    if (sortBy === 'title-asc') return a.title.localeCompare(b.title, 'id');
    if (sortBy === 'title-desc') return b.title.localeCompare(a.title, 'id');
    if (sortBy === 'bagian-asc') return a.bagianId - b.bagianId || a.id - b.id;
    if (sortBy === 'bagian-desc') return b.bagianId - a.bagianId || a.id - b.id;
    return 0;
  });

  const hasActiveFilters = selectedBagian !== 'all' || filterStatus !== 'all' || filterAudio !== 'all' || searchTerm.trim() !== '' || sortBy !== 'id-asc';

  const handleResetFilters = () => {
    onSearchChange('');
    setSelectedBagian('all');
    setFilterStatus('all');
    setFilterAudio('all');
    setSortBy('id-asc');
  };

  return (
    <div className="w-full md:w-[90%] max-w-none mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn">
      
      {/* Top Section Intro */}
      <div className="bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 text-white rounded-[32px] sm:rounded-[40px] p-6 sm:p-10 border border-emerald-800/60 shadow-xl relative overflow-hidden mb-8">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-800/60 border border-emerald-600/50 text-emerald-200 text-xs font-bold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Rujukan 1000 Nikmat Allah</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-serif font-bold mb-3 leading-tight tracking-tight text-white">
            50 Bab Rujukan Material <span className="italic text-emerald-400 font-normal">Peluklah Nikmatmu Sebelum Menjadi Kenangan</span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light mb-4">
            Setiap Bab memuat 20 rincian nikmat tematik sebagai <strong>bahan dukungan & rujukan (Total 1000 Nikmat)</strong> untuk memandu Anda menyadari nikmat Allah sebelum terlambat saat mengisi <strong>Jurnal Syukur dan Renungan Diri</strong>. Gunakan filter kategori atau pencarian di bawah ini untuk menemukan bab yang relevan.
          </p>
          {activeCh && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-950/80 border-2 border-emerald-500/40 p-4 rounded-2xl shadow-lg mt-5 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 text-slate-950 font-black text-sm flex items-center justify-center shadow-md shrink-0">
                  #{activeCh.id}
                </div>
                <div>
                  <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-amber-300">
                    🎯 Bab Aktif Tersinkronisasi
                  </div>
                  <div className="text-sm sm:text-base font-bold text-white leading-tight">
                    {activeCh.title}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button onClick={() => onOpenAudio?.(activeCh)} className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold flex items-center gap-1 shadow-xs transition-all cursor-pointer">🎧 Audio</button>
                <button onClick={() => onOpenJournal?.(activeCh)} className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold flex items-center gap-1 shadow-xs transition-all cursor-pointer">✍️ Jurnal</button>
                <button onClick={() => onOpenAi?.(activeCh)} className="px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold flex items-center gap-1 shadow-xs transition-all cursor-pointer">💬 AI</button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* View Mode Switcher: 6 Stages vs List & Filter */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 bg-white dark:bg-slate-900 p-2 sm:p-3 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            onClick={() => { setViewMode('stages'); setActiveStageId(null); }}
            className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer ${
              viewMode === 'stages'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <span>🗺️ Peta Perjalanan (6 Tahap)</span>
          </button>
          <button
            onClick={() => { setViewMode('list'); }}
            className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer ${
              viewMode === 'list'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <span>📑 Daftar 50 Bab & Filter</span>
          </button>
        </div>
        {viewMode === 'stages' && activeStageId !== null && (
          <button
            onClick={() => setActiveStageId(null)}
            className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>← Kembali ke Peta 6 Tahap</span>
          </button>
        )}
      </div>

      {/* VIEW MODE 1: 6 STAGES SPIRITUAL JOURNEY */}
      {viewMode === 'stages' && (
        <div className="mb-12">
          {activeStageId === null ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {STAGES.map((stage) => {
                const chaptersInStage = CHAPTERS.filter(ch => stage.bagianIds.includes(ch.bagianId));
                const completedInStage = chaptersInStage.filter(ch => progress.completedChapters.includes(ch.id)).length;
                const percent = Math.round((completedInStage / chaptersInStage.length) * 100);

                return (
                  <div
                    key={stage.id}
                    onClick={() => setActiveStageId(stage.id)}
                    className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-7 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/80 hover:shadow-xl transition-all cursor-pointer group flex flex-col justify-between relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-emerald-500/10 to-transparent rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform" />
                    
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-2xl sm:text-3xl">{stage.icon}</span>
                        <span className="text-[11px] font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60">
                          {stage.number}
                        </span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-serif font-bold text-slate-900 dark:text-white mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                        {stage.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-light leading-relaxed mb-6">
                        {stage.subtitle}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80">
                      <div className="flex items-center justify-between text-xs mb-1.5 font-medium">
                        <span className="text-slate-500 dark:text-slate-400">Progress Tahap: {completedInStage}/{chaptersInStage.length} Bab</span>
                        <span className="text-emerald-600 dark:text-emerald-400 font-bold">{percent}%</span>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden mb-4">
                        <div className="bg-emerald-500 h-full transition-all duration-500" style={{ width: `${percent}%` }} />
                      </div>
                      <div className="flex items-center justify-between text-xs font-bold text-emerald-600 dark:text-emerald-400 group-hover:translate-x-1 transition-transform">
                        <span>Buka Tahap Ini & Mulai Renungan</span>
                        <span>→</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="space-y-8 animate-fadeIn">
              <div className={`bg-gradient-to-br ${activeStage?.color} text-white rounded-3xl p-6 sm:p-8 shadow-lg relative overflow-hidden`}>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-2xl">{activeStage?.icon}</span>
                      <span className="text-xs font-bold uppercase tracking-widest px-2.5 py-0.5 rounded bg-white/20 text-white">
                        {activeStage?.number}
                      </span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-2">
                      {activeStage?.title}
                    </h2>
                    <p className="text-slate-200 text-xs sm:text-sm max-w-2xl font-light">
                      {activeStage?.subtitle}
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveStageId(null)}
                    className="bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-all shrink-0 cursor-pointer"
                  >
                    ✕ Kembali ke Semua Tahap
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {stageChapters.map((ch) => {
                  const bgBadge = BAGIAN_LIST.find(b => b.id === ch.bagianId);
                  return (
                    <ChapterCard
                      key={ch.id}
                      chapter={ch}
                      isCompleted={progress.completedChapters.includes(ch.id)}
                      onToggleComplete={() => onToggleComplete(ch.id)}
                      onOpenMedia={(type) => onOpenMedia(ch, type)}
                      onOpenExplanation={() => onOpenExplanation(ch)}
                      badgeBg={bgBadge ? bgBadge.badgeBg : 'bg-slate-100 text-slate-800'}
                      badgeText={bgBadge ? bgBadge.badgeText : 'Kajian'}
                      isSynced={ch.id === syncedChapterId}
                      onSync={() => onUpdateSyncedChapter?.(ch.id)}
                      onOpenAudio={() => onOpenAudio?.(ch)}
                      onOpenJournal={() => onOpenJournal?.(ch)}
                      onOpenAi={() => onOpenAi?.(ch)}
                    />
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* VIEW MODE 2: LIST & COMPREHENSIVE FILTERING */}
      {viewMode === 'list' && (
        <>
          {/* Comprehensive Sorting & Filtering Control Panel */}
      <div className="bg-white dark:bg-slate-800/95 rounded-3xl p-5 sm:p-6 border border-slate-200 dark:border-slate-700 shadow-lg mb-8 space-y-5">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-700/80">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <SlidersHorizontal className="w-4 h-4" />
                </div>
                <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                  Control Panel Penyortiran & Pemfilteran Bab
                </h3>
              </div>
              {hasActiveFilters && (
                <button
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/50 hover:bg-rose-100 dark:hover:bg-rose-900/60 rounded-xl transition-all cursor-pointer border border-rose-200 dark:border-rose-800/60 shadow-2xs"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset Semua Filter & Urutan</span>
                </button>
              )}
            </div>

            {/* Row 1: Search, Bagian Dropdown, and Sort By Dropdown */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              {/* Search Bar */}
              <div className="md:col-span-4">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5 flex items-center gap-1.5">
                  <Search className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Pencarian Kata Kunci Bab:</span>
                </label>
                <div className="relative">
                  <input
                type="text"
                placeholder="Cari kata kunci (cth: shalat, rezeki, kesehatan)..."
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-medium rounded-xl pl-9 pr-8 py-2.5 border border-slate-200 dark:border-slate-700 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none transition-all shadow-2xs"
              />
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              {searchTerm && (
                <button
                  onClick={() => onSearchChange('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Dropdown Filter for Bagian / Kategori */}
          <div className="md:col-span-4">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5 flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-emerald-500" />
              <span>Filter Bagian / Kategori:</span>
            </label>
            <div className="relative">
              <select
                value={selectedBagian}
                onChange={(e) => setSelectedBagian(e.target.value === 'all' ? 'all' : Number(e.target.value))}
                className="w-full bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-xs sm:text-sm font-semibold rounded-xl pl-3.5 pr-9 py-2.5 border border-slate-200 dark:border-slate-700 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none transition-all appearance-none cursor-pointer shadow-2xs"
              >
                <option value="all">🌟 SEMUA 50 BAB (Bagian I - Bagian X)</option>
                {BAGIAN_LIST.map((bg) => (
                  <option key={bg.id} value={bg.id}>
                    {bg.title}: {bg.badgeText} ({bg.chapterRange})
                  </option>
                ))}
              </select>
              <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-xs">
                ▼
              </div>
            </div>
          </div>

          {/* Sort By Dropdown */}
          <div className="md:col-span-4">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5 flex items-center gap-1.5">
              <ArrowUpDown className="w-3.5 h-3.5 text-emerald-500" />
              <span>Urutkan Berdasarkan (Sort By):</span>
            </label>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-xs sm:text-sm font-bold rounded-xl pl-3.5 pr-9 py-2.5 border border-slate-200 dark:border-slate-700 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none transition-all appearance-none cursor-pointer shadow-2xs"
              >
                <option value="id-asc">🔢 Nomor Bab (1 ke 50) — Default</option>
                <option value="id-desc">🔢 Nomor Bab (50 ke 1) — Terakhir</option>
                <option value="title-asc">🔤 Abjad Judul Bab (A ke Z)</option>
                <option value="title-desc">🔤 Abjad Judul Bab (Z ke A)</option>
                <option value="bagian-asc">📁 Urutan Bagian (Bagian I ke X)</option>
                <option value="bagian-desc">📁 Urutan Bagian (Bagian X ke I)</option>
              </select>
              <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-xs">
                ▼
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: Status Pembacaan & Status Audio Filters */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-700/80 flex flex-wrap items-center justify-between gap-4">
          {/* Status Pembacaan */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mr-1 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              <span>Status Pembacaan:</span>
            </span>
            <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-700 shadow-2xs">
              {[
                { id: 'all', label: 'Semua' },
                { id: 'completed', label: '✓ Selesai' },
                { id: 'uncompleted', label: '⭕ Belum Selesai' }
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFilterStatus(f.id as any)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    filterStatus === f.id
                      ? 'bg-emerald-500 text-white shadow-2xs font-bold'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Status Audio */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mr-1 flex items-center gap-1">
              <Headphones className="w-3.5 h-3.5 text-purple-500" />
              <span>Status Audio:</span>
            </span>
            <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-700 shadow-2xs">
              {[
                { id: 'all', label: 'Semua Audio' },
                { id: 'listened', label: '🎧 Sudah Didengar' },
                { id: 'unlistened', label: '⭕ Belum Didengar' }
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFilterAudio(f.id as any)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    filterAudio === f.id
                      ? 'bg-purple-600 text-white shadow-2xs font-bold'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Active Filters Badges Indicator */}
        {hasActiveFilters && (
          <div className="pt-3 border-t border-slate-100 dark:border-slate-700/60 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Filter Aktif:</span>
            {selectedBagian !== 'all' && (
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-medium flex items-center gap-1 border border-emerald-200 dark:border-emerald-800">
                <span>Bagian #{selectedBagian}</span>
                <button onClick={() => setSelectedBagian('all')} className="hover:text-rose-600 font-bold ml-1">×</button>
              </span>
            )}
            {filterStatus !== 'all' && (
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-medium flex items-center gap-1 border border-emerald-200 dark:border-emerald-800">
                <span>Pembacaan: {filterStatus === 'completed' ? 'Selesai' : 'Belum Selesai'}</span>
                <button onClick={() => setFilterStatus('all')} className="hover:text-rose-600 font-bold ml-1">×</button>
              </span>
            )}
            {filterAudio !== 'all' && (
              <span className="px-2.5 py-0.5 rounded-full bg-purple-100 dark:bg-purple-950 text-purple-800 dark:text-purple-300 font-medium flex items-center gap-1 border border-purple-200 dark:border-purple-800">
                <span>Audio: {filterAudio === 'listened' ? 'Sudah Didengar' : 'Belum Didengar'}</span>
                <button onClick={() => setFilterAudio('all')} className="hover:text-rose-600 font-bold ml-1">×</button>
              </span>
            )}
            {searchTerm && (
              <span className="px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 font-medium flex items-center gap-1 border border-amber-200 dark:border-amber-800">
                <span>Kata kunci: "{searchTerm}"</span>
                <button onClick={() => onSearchChange('')} className="hover:text-rose-600 font-bold ml-1">×</button>
              </span>
            )}
            {sortBy !== 'id-asc' && (
              <span className="px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 font-medium flex items-center gap-1 border border-blue-200 dark:border-blue-800">
                <span>Urutan: {sortBy === 'id-desc' ? '50 ke 1' : sortBy === 'title-asc' ? 'Abjad A-Z' : sortBy === 'title-desc' ? 'Abjad Z-A' : 'Urutan Bagian'}</span>
                <button onClick={() => setSortBy('id-asc')} className="hover:text-rose-600 font-bold ml-1">×</button>
              </span>
            )}
          </div>
        )}

      </div>

      {/* Results Count & Current Bagian Info Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 px-2">
        <div>
          {selectedBagian !== 'all' ? (() => {
            const currentBg = BAGIAN_LIST.find(b => b.id === selectedBagian);
            return currentBg ? (
              <div>
                <h2 className="text-lg sm:text-xl font-serif font-bold text-slate-900 dark:text-white">
                  {currentBg.title} — {currentBg.subtitle}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                  {currentBg.chapterRange}
                </p>
              </div>
            ) : null;
          })() : (
            <h2 className="text-lg sm:text-xl font-serif font-bold text-slate-900 dark:text-white">
              Menampilkan Daftar Bab ({filteredChapters.length} Bab)
            </h2>
          )}
        </div>

        <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
          Ditemukan <span className="text-emerald-600 dark:text-emerald-400 font-bold">{filteredChapters.length}</span> bab materi
        </div>
      </div>

      {/* Grid of Chapter Cards */}
      {filteredChapters.length === 0 ? (
        <div className="bg-white dark:bg-slate-800/90 rounded-3xl p-12 text-center border border-dashed border-slate-300 dark:border-slate-700 my-8">
          <div className="w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-950/40 flex items-center justify-center mx-auto mb-4 text-emerald-500">
            <Search className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-serif font-bold text-slate-800 dark:text-white mb-2">
            Bab Tidak Ditemukan
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 max-w-sm mx-auto mb-6">
            Tidak ada bab yang sesuai dengan kata kunci atau filter yang Anda pilih. Coba gunakan kata kunci lain atau klik tombol reset di bawah.
          </p>
          <button
            onClick={handleResetFilters}
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-xs sm:text-sm transition-all shadow cursor-pointer"
          >
            Reset Semua Filter & Urutan
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredChapters.map((chapter) => {
            const isCompleted = progress.completedChapters.includes(chapter.id);
            const bgBadge = BAGIAN_LIST.find(b => b.id === chapter.bagianId);
            return (
              <ChapterCard
                key={chapter.id}
                chapter={chapter}
                isCompleted={isCompleted}
                onToggleComplete={onToggleComplete}
                onOpenMedia={onOpenMedia}
                onOpenExplanation={onOpenExplanation}
                badgeBg={bgBadge ? bgBadge.badgeBg : 'bg-slate-100 text-slate-800'}
                badgeText={bgBadge ? bgBadge.badgeText : 'Kajian'}
                isSynced={chapter.id === syncedChapterId}
                onSync={() => onUpdateSyncedChapter?.(chapter.id)}
                onOpenAudio={() => onOpenAudio?.(chapter)}
                onOpenJournal={() => onOpenJournal?.(chapter)}
                onOpenAi={() => onOpenAi?.(chapter)}
              />
            );
          })}
        </div>
      )}
        </>
      )}

    </div>
  );
};
