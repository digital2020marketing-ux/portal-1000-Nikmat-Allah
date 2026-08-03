import React, { useState, useEffect } from 'react';
import { Chapter, JournalEntry } from '../types/nikmat';
import { CHAPTERS } from '../data/nikmatData';
import { getWorksheetTemplate } from '../data/worksheetData';
import { WorksheetPrintModal } from './WorksheetPrintModal';
import { WorksheetGuideModal } from './WorksheetGuideModal';
import { getStoredApiKey } from '../utils/storage';
import { PenTool, Heart, Trash2, Download, Plus, Sparkles, Calendar, Tag, CheckCircle2, AlertCircle, BookOpen, CheckSquare, Square, Printer, Eye, FileText, Edit3, HelpCircle, ExternalLink, Loader2, Wand2, Key, Search, Filter, ArrowUpDown, SlidersHorizontal, RotateCcw, Volume2 } from 'lucide-react';

interface EditAiButtonProps {
  value: string;
  onUpdate: (newValue: string) => void;
  contextLabel: string;
  onOpenApiKeyModal?: () => void;
}

const EditAiButton: React.FC<EditAiButtonProps> = ({ value, onUpdate, contextLabel, onOpenApiKeyModal }) => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleRefine = async () => {
    if (!value || !value.trim()) {
      setErrorMsg('Tuliskan draf kalimat terlebih dahulu.');
      setTimeout(() => setErrorMsg(null), 3000);
      return;
    }

    setLoading(true);
    setErrorMsg(null);
    setSuccess(false);

    try {
      const apiKey = getStoredApiKey();
      const res = await fetch('/api/refine-text', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'x-gemini-api-key': apiKey
        },
        body: JSON.stringify({
          text: value,
          context: contextLabel,
          apiKey
        })
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.requiresApiKey) {
          setErrorMsg('API Key Gemini belum diisi.');
          if (onOpenApiKeyModal) onOpenApiKeyModal();
          return;
        }
        throw new Error(data.message || data.error || 'Gagal menyempurnakan kalimat.');
      }

      if (data.refinedText) {
        onUpdate(data.refinedText);
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3500);
      } else {
        throw new Error('Respons tidak valid');
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Gagal. Coba lagi.');
      setTimeout(() => setErrorMsg(null), 3000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative inline-flex items-center">
      <button
        type="button"
        onClick={handleRefine}
        disabled={loading}
        title="Perbaiki tata bahasa, diksi, dan struktur kalimat sesuai kaidah bahasa Indonesia yang baik dan benar (PUEBI/EYD)"
        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all shadow-xs active:scale-95 cursor-pointer ${
          success
            ? 'bg-emerald-500 text-white border border-emerald-600'
            : 'bg-amber-100 hover:bg-amber-200 text-amber-900 dark:bg-amber-950/80 dark:hover:bg-amber-900/90 dark:text-amber-200 border border-amber-300 dark:border-amber-700/80'
        }`}
      >
        {loading ? (
          <>
            <Loader2 className="w-3 h-3 animate-spin text-amber-700 dark:text-amber-300" />
            <span>Merapikan...</span>
          </>
        ) : success ? (
          <>
            <CheckCircle2 className="w-3 h-3 text-white" />
            <span>Tersusun Rapi!</span>
          </>
        ) : (
          <>
            <Wand2 className="w-3 h-3 text-amber-600 dark:text-amber-400" />
            <span>✨ Edit AI</span>
          </>
        )}
      </button>

      {errorMsg && (
        <span className="absolute right-0 top-full mt-1 z-20 whitespace-nowrap bg-rose-600 text-white text-[10px] font-semibold px-2 py-1 rounded-md shadow-md animate-fadeIn">
          {errorMsg}
        </span>
      )}
    </div>
  );
};

interface JournalSectionProps {
  journals: JournalEntry[];
  onAddEntry: (entry: Omit<JournalEntry, 'id'>) => void;
  onUpdateEntry?: (entry: JournalEntry) => void;
  onDeleteEntry: (id: string) => void;
  initialSelectedChapter?: Chapter | null;
  onOpenApiKeyModal?: () => void;
  syncedChapterId?: number;
  onUpdateSyncedChapter?: (id: number) => void;
  onOpenAudio?: (ch: any) => void;
  onOpenMedia?: (ch: any, type: any) => void;
}

export const JournalSection: React.FC<JournalSectionProps> = ({
  journals,
  onAddEntry,
  onUpdateEntry,
  onDeleteEntry,
  initialSelectedChapter,
  onOpenApiKeyModal,
  syncedChapterId,
  onUpdateSyncedChapter,
  onOpenAudio,
  onOpenMedia
}) => {
  const [isWriting, setIsWriting] = useState(true);
  const [editingEntryId, setEditingEntryId] = useState<string | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [selectedChapterId, setSelectedChapterId] = useState<number>(
    initialSelectedChapter ? initialSelectedChapter.id : (syncedChapterId || 1)
  );

  useEffect(() => {
    if (initialSelectedChapter) {
      setSelectedChapterId(initialSelectedChapter.id);
      setIsWriting(true);
    } else if (syncedChapterId && !editingEntryId) {
      setSelectedChapterId(syncedChapterId);
    }
  }, [initialSelectedChapter, syncedChapterId, editingEntryId]);

  const [showSuccess, setShowSuccess] = useState(false);

  // Structured Worksheet State
  const [wsName, setWsName] = useState('Abdan Syakura');
  const [wsDate, setWsDate] = useState(new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }));
  const [wsMood, setWsMood] = useState('Bahagia');
  const [nikmat1, setNikmat1] = useState('');
  const [nikmat2, setNikmat2] = useState('');
  const [nikmat3, setNikmat3] = useState('');
  const [muhasabahA1, setMuhasabahA1] = useState('');
  const [muhasabahA2, setMuhasabahA2] = useState('');
  const [muhasabahA3, setMuhasabahA3] = useState('');
  const [ibadah, setIbadah] = useState('');
  const [akhlak, setAkhlak] = useState('');
  const [kebaikan, setKebaikan] = useState('');
  const [status, setStatus] = useState('Sedang dibiasakan');
  const [doa, setDoa] = useState('');

  // Optimization: Form Filling Modes & Step Navigation
  const [formMode, setFormMode] = useState<'step' | 'quick' | 'all'>('step');
  const [currentStep, setCurrentStep] = useState<number>(1); // 1 to 4
  const [showApiInfo, setShowApiInfo] = useState<boolean>(false);

  // Modal State for Print Preview & Guide
  const [printModalEntry, setPrintModalEntry] = useState<JournalEntry | null>(null);
  const [showGuideModal, setShowGuideModal] = useState(false);

  // AI Batch Refine State
  const [isBatchRefining, setIsBatchRefining] = useState(false);
  const [batchRefineSuccess, setBatchRefineSuccess] = useState(false);

  // AI Generator State (Isi Otomatis Sesuai Tema Bab)
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [generateAiSuccess, setGenerateAiSuccess] = useState(false);

  // Sorting & Filtering State for Saved Journals
  const [journalSearchQuery, setJournalSearchQuery] = useState('');
  const [journalFilterType, setJournalFilterType] = useState<'all' | 'worksheet' | 'short'>('all');
  const [journalFilterChapter, setJournalFilterChapter] = useState<number | 'all'>('all');
  const [journalFilterMood, setJournalFilterMood] = useState<string | 'all'>('all');
  const [journalSortBy, setJournalSortBy] = useState<'date-desc' | 'date-asc' | 'title-asc' | 'title-desc' | 'chapter-asc' | 'chapter-desc'>('date-desc');

  // Filter and Sort journals
  const filteredJournals = journals.filter((entry) => {
    const isWorksheet = !!entry.worksheetData;
    const wData = entry.worksheetData;
    
    // Search match
    const q = journalSearchQuery.toLowerCase();
    const matchesSearch = 
      !q ||
      entry.title.toLowerCase().includes(q) ||
      (entry.chapterTitle && entry.chapterTitle.toLowerCase().includes(q)) ||
      entry.reflection.toLowerCase().includes(q) ||
      entry.tags.some(t => t.toLowerCase().includes(q)) ||
      entry.date.toLowerCase().includes(q) ||
      (wData && (
        wData.name.toLowerCase().includes(q) ||
        wData.dateStr.toLowerCase().includes(q) ||
        wData.mood.toLowerCase().includes(q) ||
        wData.nikmat1.toLowerCase().includes(q) ||
        wData.nikmat2.toLowerCase().includes(q) ||
        wData.nikmat3.toLowerCase().includes(q) ||
        wData.muhasabahA1.toLowerCase().includes(q) ||
        wData.muhasabahA2.toLowerCase().includes(q) ||
        wData.muhasabahA3.toLowerCase().includes(q) ||
        wData.ibadah.toLowerCase().includes(q) ||
        wData.akhlak.toLowerCase().includes(q) ||
        wData.kebaikan.toLowerCase().includes(q) ||
        wData.doa.toLowerCase().includes(q)
      ));
    
    // Type match
    const matchesType = 
      journalFilterType === 'all' ||
      (journalFilterType === 'worksheet' && isWorksheet) ||
      (journalFilterType === 'short' && !isWorksheet);
    
    // Chapter match
    const matchesChapter = 
      journalFilterChapter === 'all' ||
      entry.chapterId === journalFilterChapter;

    // Mood match
    const matchesMood = 
      journalFilterMood === 'all' ||
      (wData && wData.mood === journalFilterMood);

    return matchesSearch && matchesType && matchesChapter && matchesMood;
  }).sort((a, b) => {
    if (journalSortBy === 'date-desc') {
      return new Date(b.date).getTime() - new Date(a.date).getTime() || b.id.localeCompare(a.id);
    }
    if (journalSortBy === 'date-asc') {
      return new Date(a.date).getTime() - new Date(b.date).getTime() || a.id.localeCompare(b.id);
    }
    if (journalSortBy === 'title-asc') {
      const titleA = a.worksheetData ? `${a.worksheetData.name} - ${a.chapterTitle}` : a.title;
      const titleB = b.worksheetData ? `${b.worksheetData.name} - ${b.chapterTitle}` : b.title;
      return titleA.localeCompare(titleB, 'id');
    }
    if (journalSortBy === 'title-desc') {
      const titleA = a.worksheetData ? `${a.worksheetData.name} - ${a.chapterTitle}` : a.title;
      const titleB = b.worksheetData ? `${b.worksheetData.name} - ${b.chapterTitle}` : b.title;
      return titleB.localeCompare(titleA, 'id');
    }
    if (journalSortBy === 'chapter-asc') {
      return (a.chapterId || 999) - (b.chapterId || 999);
    }
    if (journalSortBy === 'chapter-desc') {
      return (b.chapterId || -1) - (a.chapterId || -1);
    }
    return 0;
  });

  const hasActiveJournalFilters = journalSearchQuery.trim() !== '' || journalFilterType !== 'all' || journalFilterChapter !== 'all' || journalFilterMood !== 'all' || journalSortBy !== 'date-desc';

  const handleResetJournalFilters = () => {
    setJournalSearchQuery('');
    setJournalFilterType('all');
    setJournalFilterChapter('all');
    setJournalFilterMood('all');
    setJournalSortBy('date-desc');
  };

  const handleRefineAllFields = async () => {
    const hasAnyContent = Boolean(
      nikmat1.trim() || nikmat2.trim() || nikmat3.trim() ||
      muhasabahA1.trim() || muhasabahA2.trim() || muhasabahA3.trim() ||
      ibadah.trim() || akhlak.trim() || kebaikan.trim() || doa.trim()
    );

    if (!hasAnyContent) {
      alert('Mohon ketikkan atau isi minimal satu kolom tulisan terlebih dahulu sebelum merapikan dengan AI.');
      return;
    }

    setIsBatchRefining(true);
    setBatchRefineSuccess(false);

    try {
      const payloadFields = {
        nikmat1,
        nikmat2,
        nikmat3,
        muhasabahA1,
        muhasabahA2,
        muhasabahA3,
        ibadah,
        akhlak,
        kebaikan,
        doa
      };

      const apiKey = getStoredApiKey();
      const res = await fetch('/api/refine-text', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'x-gemini-api-key': apiKey
        },
        body: JSON.stringify({ fields: payloadFields, apiKey })
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.requiresApiKey) {
          if (onOpenApiKeyModal) {
            onOpenApiKeyModal();
          } else {
            alert('API Key Gemini belum diisi. Silakan isi API Key Gemini pada menu Pengaturan.');
          }
          return;
        }
        throw new Error(data.message || data.error || 'Gagal merapikan seluruh kolom.');
      }

      if (data.nikmat1) setNikmat1(data.nikmat1);
      if (data.nikmat2) setNikmat2(data.nikmat2);
      if (data.nikmat3) setNikmat3(data.nikmat3);
      if (data.muhasabahA1) setMuhasabahA1(data.muhasabahA1);
      if (data.muhasabahA2) setMuhasabahA2(data.muhasabahA2);
      if (data.muhasabahA3) setMuhasabahA3(data.muhasabahA3);
      if (data.ibadah) setIbadah(data.ibadah);
      if (data.akhlak) setAkhlak(data.akhlak);
      if (data.kebaikan) setKebaikan(data.kebaikan);
      if (data.doa) setDoa(data.doa);

      setBatchRefineSuccess(true);
      setTimeout(() => setBatchRefineSuccess(false), 5000);
    } catch (err) {
      console.error(err);
      alert('Terjadi kesalahan saat menyempurnakan kalimat. Coba lagi.');
    } finally {
      setIsBatchRefining(false);
    }
  };

  const ch = CHAPTERS.find(c => c.id === Number(selectedChapterId));
  const template = getWorksheetTemplate(Number(selectedChapterId), ch?.title);

  const handleGenerateAiWorksheet = async (customChId?: number) => {
    const targetId = customChId || Number(selectedChapterId) || 1;
    const targetCh = CHAPTERS.find(c => c.id === targetId) || CHAPTERS[0];
    const targetTpl = getWorksheetTemplate(targetId, targetCh.title);

    setIsGeneratingAi(true);
    setGenerateAiSuccess(false);

    try {
      const apiKey = getStoredApiKey();
      if (apiKey) {
        const res = await fetch('/api/generate-worksheet', {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'x-gemini-api-key': apiKey
          },
          body: JSON.stringify({
            chapterId: targetId,
            chapterTitle: targetCh.title,
            subtitle: targetTpl.subtitle,
            q1: targetTpl.q1,
            q2: targetTpl.q2,
            q3: targetTpl.q3,
            doaPrompt: targetTpl.doaPrompt,
            apiKey
          })
        });

        if (res.ok) {
          const data = await res.json();
          if (data.nikmat1) setNikmat1(data.nikmat1);
          if (data.nikmat2) setNikmat2(data.nikmat2);
          if (data.nikmat3) setNikmat3(data.nikmat3);
          if (data.muhasabahA1) setMuhasabahA1(data.muhasabahA1);
          if (data.muhasabahA2) setMuhasabahA2(data.muhasabahA2);
          if (data.muhasabahA3) setMuhasabahA3(data.muhasabahA3);
          if (data.ibadah) setIbadah(data.ibadah);
          if (data.akhlak) setAkhlak(data.akhlak);
          if (data.kebaikan) setKebaikan(data.kebaikan);
          if (data.doa) setDoa(data.doa);
          if (!wsName) setWsName('Abdan Syakura');
          if (!wsMood) setWsMood('Bahagia');
          
          setGenerateAiSuccess(true);
          setTimeout(() => setGenerateAiSuccess(false), 5000);
          setIsWriting(true);
          window.scrollTo({ top: 380, behavior: 'smooth' });
          return;
        }
      }

      // Intelligent Local Thematic Fallback (Works offline or without API Key for all 50 chapters!)
      const chTitle = targetCh.title || `Bab #${targetId}`;
      const chSub = targetTpl.subtitle || `Mensyukuri nikmat ${chTitle}`;
      
      setNikmat1(`Saya bersyukur kepada Allah atas karunia ${chTitle.toLowerCase()}, karena ${chSub.toLowerCase()} telah memberi ketenangan dan arti dalam hidup saya hari ini.`);
      setNikmat2(`Diberikan kesempatan dan kemudahan oleh Allah untuk terus merasakan nikmat ${chTitle.toLowerCase()} di tengah aktivitas dan tanggung jawab sehari-hari.`);
      setNikmat3(`Menyadari bahwa tidak semua orang mendapatkan kenikmatan ${chTitle.toLowerCase()}, sehingga hati ini tergerak untuk lebih pandai bersyukur dan tidak mengeluh.`);
      
      setMuhasabahA1(`Dalam merenungi pertanyaan "${targetTpl.q1}", saya menyadari bahwa terkadang saya masih lalai dan kurang bersyukur dengan tulus atas nikmat ${chTitle.toLowerCase()}.`);
      setMuhasabahA2(`Menanggapi "${targetTpl.q2}", insyaAllah saya konsisten untuk lebih menjaga shalat fardhu awal waktu, berzikir, dan melatih keikhlasan di dalam hati.`);
      setMuhasabahA3(`Untuk "${targetTpl.q3}", saya berusaha memperbaiki sikap hati, menahan amarah dan ego, serta lebih peduli, santun, dan empati kepada keluarga dan sesama.`);
      
      setIbadah(`Menjaga shalat fardhu awal waktu, rutin shalat Dhuha/Tahajud, dan meluangkan waktu tadabbur Al-Qur'an sebagai wujud nyata syukur atas nikmat ${chTitle.toLowerCase()}.`);
      setAkhlak(`Menunjukkan akhlak yang lembut, murah senyum, jujur, serta senantiasa menjaga lisan dalam berinteraksi dengan siapa pun.`);
      setKebaikan(`Berbagi rezeki, bersedekah subuh, dan memberikan bantuan nyata atau perhatian kepada orang terdekat dan yang membutuhkan.`);
      setStatus('Sedang dibiasakan');
      setDoa(targetTpl.doaPrompt || `Ya Allah, limpahkanlah keberkahan atas nikmat ${chTitle}. Jadikanlah hamba pribadi yang senantiasa pandai bersyukur, taat beribadah, dan bermanfaat bagi sesama. Aamiin.`);
      
      if (!wsName) setWsName('Abdan Syakura');
      if (!wsMood) setWsMood('Bahagia');
      
      setGenerateAiSuccess(true);
      setTimeout(() => setGenerateAiSuccess(false), 5000);
      setIsWriting(true);
      window.scrollTo({ top: 380, behavior: 'smooth' });
    } catch (err) {
      console.error("Error generating AI worksheet:", err);
      alert('Terjadi kesalahan saat membuat inspirasi otomatis. Coba lagi.');
    } finally {
      setIsGeneratingAi(false);
    }
  };

  const handleApplySimulation = () => {
    handleGenerateAiWorksheet(Number(selectedChapterId));
  };

  const moodsList = ['Tenang', 'Bahagia', 'Semangat', 'Lelah', 'Sedih', 'Penuh Harapan'];
  const statusList = ['Sudah dilakukan', 'Sedang dibiasakan', 'Perlu dilanjutkan'];

  const quickNikmatChips = [
    `Karunia dan keberkahan nyata atas ${ch?.title || 'nikmat hari ini'}`,
    `Kemudahan dan ketenangan merasakan ${ch?.title || 'nikmat Allah'}`,
    "Kesehatan tubuh dan nafas yang tenang pagi ini",
    "Keluarga yang sehat, rukun, dan saling menyayangi",
    "Rezeki yang halal dan kecukupan hari ini"
  ];

  const quickMuhasabahChips = [
    `Menyadari bahwa nikmat ${ch?.title || 'Allah'} adalah amanah yang wajib disyukuri`,
    "Alhamdulillah shalat 5 waktu sudah terjaga tepat waktu",
    "Belajar untuk lebih sabar, ikhlas, dan menahan emosi kepada sesama",
    "Masih perlu meningkatkan khusyuk dalam shalat dan zikir harian"
  ];

  const quickActionChips = {
    ibadah: ["Shalat Dhuha 2 rakaat dan shalat tepat waktu", "Tilawah Al-Qur'an minimal 1 juz setiap hari", "Rutin zikir pagi dan petang"],
    akhlak: ["Menjaga tutur kata agar selalu lembut dan santun", "Lebih sabar dan tidak mudah marah di rumah/tempat kerja", "Menebar senyum dan berprasangka baik (husnuzan)"],
    kebaikan: ["Rutin bersedekah subuh setiap hari", "Membantu meringankan pekerjaan orang tua / pasangan di rumah", "Membagi makanan atau kebahagiaan kepada tetangga/rekan kerja"]
  };

  const handleStartEdit = (entry: JournalEntry) => {
    setEditingEntryId(entry.id);
    setCurrentStep(1);
    const wData = entry.worksheetData;
    if (entry.chapterId) {
      setSelectedChapterId(entry.chapterId);
    }
    if (wData) {
      setWsName(wData.name || 'Abdan Syakura');
      setWsDate(wData.dateStr || new Date().toLocaleDateString('id-ID'));
      setWsMood(wData.mood || 'Bahagia');
      setNikmat1(wData.nikmat1 || '');
      setNikmat2(wData.nikmat2 || '');
      setNikmat3(wData.nikmat3 || '');
      setMuhasabahA1(wData.muhasabahA1 || '');
      setMuhasabahA2(wData.muhasabahA2 || '');
      setMuhasabahA3(wData.muhasabahA3 || '');
      setIbadah(wData.ibadah || '');
      setAkhlak(wData.akhlak || '');
      setKebaikan(wData.kebaikan || '');
      setStatus(wData.status || 'Sedang dibiasakan');
      setDoa(wData.doa || '');
    } else {
      setNikmat1(entry.reflection || '');
    }
    setIsWriting(true);
    window.scrollTo({ top: 320, behavior: 'smooth' });
  };

  const resetForm = () => {
    setEditingEntryId(null);
    setCurrentStep(1);
    setNikmat1('');
    setNikmat2('');
    setNikmat3('');
    setMuhasabahA1('');
    setMuhasabahA2('');
    setMuhasabahA3('');
    setIbadah('');
    setAkhlak('');
    setKebaikan('');
    setDoa('');
  };

  const handleWorksheetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nikmat1.trim() && !nikmat2.trim() && !nikmat3.trim()) {
      alert('Mohon isi minimal 1 dari 3 nikmat yang paling Anda rasakan hari ini.');
      return;
    }

    const compiledReflection = [
      nikmat1 ? `1. ${nikmat1}` : '',
      nikmat2 ? `2. ${nikmat2}` : '',
      nikmat3 ? `3. ${nikmat3}` : ''
    ].filter(Boolean).join('\n');

    const entryPayload = {
      date: editingEntryId ? (journals.find(j => j.id === editingEntryId)?.date || new Date().toISOString().split('T')[0]) : new Date().toISOString().split('T')[0],
      chapterId: template.chapterId,
      chapterTitle: template.title,
      title: `Worksheet Bab ${template.chapterId}: ${ch?.title || template.title}`,
      reflection: compiledReflection || 'Mengisi Lembar Jurnal Muhasabah.',
      gratitudeRating: 5,
      tags: ['Worksheet', `Bab ${template.chapterId}`, wsMood],
      worksheetData: {
        name: wsName.trim() || 'Abdan Syakura',
        dateStr: wsDate.trim() || new Date().toLocaleDateString('id-ID'),
        mood: wsMood,
        nikmat1: nikmat1.trim(),
        nikmat2: nikmat2.trim(),
        nikmat3: nikmat3.trim(),
        muhasabahQ1: template.q1,
        muhasabahA1: muhasabahA1.trim(),
        muhasabahQ2: template.q2,
        muhasabahA2: muhasabahA2.trim(),
        muhasabahQ3: template.q3,
        muhasabahA3: muhasabahA3.trim(),
        ibadah: ibadah.trim(),
        akhlak: akhlak.trim(),
        kebaikan: kebaikan.trim(),
        status: status,
        doa: doa.trim() || template.doaPrompt,
        quote: template.quote
      }
    };

    if (editingEntryId && onUpdateEntry) {
      onUpdateEntry({
        id: editingEntryId,
        ...entryPayload
      });
    } else {
      onAddEntry(entryPayload);
    }

    resetForm();
    setIsWriting(false);
    triggerSuccess();
  };

  const triggerSuccess = () => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3500);
  };

  const handleOpenManualWorksheet = () => {
    const currentCh = CHAPTERS.find(c => c.id === Number(selectedChapterId)) || CHAPTERS[0];
    const driveUrl = currentCh.media?.jurnal || 'https://drive.google.com/file/d/1dSRBrsOq_zemS5JP_MFAiKSXP-bB6sPz/view?usp=sharing';
    window.open(driveUrl, '_blank', 'noopener,noreferrer');
  };

  const handleOpenDigitalA4Preview = () => {
    const currentCh = CHAPTERS.find(c => c.id === Number(selectedChapterId)) || CHAPTERS[0];
    const tpl = getWorksheetTemplate(currentCh.id, currentCh.title);
    const currentDateStr = wsDate || new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    
    // Check if user has entered anything in the form
    const hasUserInput = Boolean(
      nikmat1.trim() || nikmat2.trim() || nikmat3.trim() ||
      muhasabahA1.trim() || muhasabahA2.trim() || muhasabahA3.trim() ||
      ibadah.trim() || akhlak.trim() || kebaikan.trim() || doa.trim()
    );

    let finalNikmat1 = nikmat1.trim();
    let finalNikmat2 = nikmat2.trim();
    let finalNikmat3 = nikmat3.trim();
    let finalA1 = muhasabahA1.trim();
    let finalA2 = muhasabahA2.trim();
    let finalA3 = muhasabahA3.trim();
    let finalIbadah = ibadah.trim();
    let finalAkhlak = akhlak.trim();
    let finalKebaikan = kebaikan.trim();
    let finalDoa = doa.trim();
    let finalName = wsName.trim() || 'Abdan Syakura';
    let finalMood = wsMood || 'Bahagia';

    if (!hasUserInput) {
      const chTitle = currentCh.title || `Bab #${currentCh.id}`;
      finalNikmat1 = `Saya bersyukur kepada Allah atas karunia ${chTitle.toLowerCase()} hari ini, karena membawa kedamaian dan ketenangan dalam hati saya.`;
      finalNikmat2 = `Diberikan kemudahan dan kesempatan oleh Allah untuk merasakan serta memanfaatkan nikmat ${chTitle.toLowerCase()} ini secara positif.`;
      finalNikmat3 = `Menyadari betapa besarnya nikmat ini, sehingga mendorong saya untuk selalu bersyukur dan tidak mengeluh.`;
      
      finalA1 = `Merenungi pertanyaan ini, saya menyadari pentingnya menjaga rasa syukur atas nikmat ${chTitle.toLowerCase()} setiap saat.`;
      finalA2 = `Berusaha istiqamah menjaga shalat 5 waktu di awal waktu, memperbanyak doa, dan tilawah Al-Qur'an.`;
      finalA3 = `Menjaga sikap dan lisan, berhati-hati sebelum bertindak, serta berusaha bijak dalam mengambil keputusan.`;
      
      finalIbadah = `Menjaga shalat fardhu tepat waktu dan rutin membaca Al-Qur'an harian.`;
      finalAkhlak = `Menjaga sikap santun, jujur, dan memperlakukan sesama dengan penuh kelembutan.`;
      finalKebaikan = `Bersedekah, membantu anggota keluarga, dan menebar keberkahan di lingkungan sekitar.`;
      finalDoa = tpl.doaPrompt || `Ya Allah, limpahkanlah keberkahan atas nikmat ${chTitle}. Jadikanlah hamba pribadi yang senantiasa pandai bersyukur. Aamiin.`;

      // Also set form state so the user sees filled values in form
      setNikmat1(finalNikmat1);
      setNikmat2(finalNikmat2);
      setNikmat3(finalNikmat3);
      setMuhasabahA1(finalA1);
      setMuhasabahA2(finalA2);
      setMuhasabahA3(finalA3);
      setIbadah(finalIbadah);
      setAkhlak(finalAkhlak);
      setKebaikan(finalKebaikan);
      setDoa(finalDoa);
      setWsName(finalName);
      setWsMood(finalMood);
    }

    const dummyEntry: JournalEntry = {
      id: 'manual-preview-' + Date.now(),
      date: currentDateStr,
      chapterId: currentCh.id,
      chapterTitle: currentCh.title,
      title: `Worksheet Bab ${currentCh.id}: ${currentCh.title}`,
      reflection: `${finalNikmat1}\n${finalNikmat2}\n${finalNikmat3}`,
      gratitudeRating: 5,
      tags: ['Worksheet', 'Pratinjau'],
      worksheetData: {
        name: finalName,
        dateStr: currentDateStr,
        mood: finalMood,
        nikmat1: finalNikmat1,
        nikmat2: finalNikmat2,
        nikmat3: finalNikmat3,
        muhasabahQ1: tpl.q1,
        muhasabahA1: finalA1,
        muhasabahQ2: tpl.q2,
        muhasabahA2: finalA2,
        muhasabahQ3: tpl.q3,
        muhasabahA3: finalA3,
        ibadah: finalIbadah,
        akhlak: finalAkhlak,
        kebaikan: finalKebaikan,
        status: status || 'Sedang dibiasakan',
        doa: finalDoa,
        quote: tpl.quote,
      }
    };

    setPrintModalEntry(dummyEntry);
  };

  return (
    <div className="w-full md:w-[90%] max-w-none mx-auto px-3 sm:px-6 lg:px-8 py-8 animate-fadeIn">
      
      {/* Print Modal if active */}
      {printModalEntry && (
        <WorksheetPrintModal
          entry={printModalEntry}
          onClose={() => setPrintModalEntry(null)}
        />
      )}

      {/* Guide & Simulation Modal */}
      <WorksheetGuideModal
        isOpen={showGuideModal}
        onClose={() => setShowGuideModal(false)}
        onApplySimulation={handleApplySimulation}
      />

      {/* Top Intro Header */}
      <div className="bg-gradient-to-br from-amber-700 via-orange-600 to-rose-700 rounded-3xl p-6 sm:p-8 md:p-10 text-white shadow-2xl relative overflow-hidden mb-8 border border-amber-500/30">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 -mb-12 w-60 h-60 bg-amber-400/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-8">
          
          {/* Left Description Column */}
          <div className="flex-1 min-w-0">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-amber-100 text-xs font-semibold mb-3.5 shadow-sm">
              <FileText className="w-4 h-4 text-amber-300" />
              <span>50 Worksheet Digital Sesuai Lembar Cetak SmartBook.id</span>
            </div>
            
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold mb-3 leading-tight text-white tracking-tight">
              Peluklah Nikmatmu Sebelum Menjadi Kenangan<br />
              <span className="text-amber-200 font-serif font-normal text-lg sm:text-xl lg:text-2xl block mt-1">Jurnal Syukur dan Renungan Diri untuk Menyadari Nikmat Allah Sebelum Terlambat</span>
            </h1>
            
            <p className="text-amber-100/90 text-xs sm:text-sm md:text-base leading-relaxed max-w-2xl font-light">
              Tuliskan dan muhasabah syukur harian Anda menggunakan format <strong>Worksheet 50 Bab Resmi</strong> dari SmartBook.id. Siap dicetak (Print/PDF) atau diisi langsung secara digital dengan pratinjau yang indah!
            </p>
          </div>

          {/* Right Action Buttons Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 shrink-0 lg:max-w-md w-full lg:w-auto">
            {/* Primary Action Button */}
            <button
              onClick={() => {
                setIsWriting(!isWriting);
                if (!isWriting) {
                  window.scrollTo({ top: 320, behavior: 'smooth' });
                }
              }}
              className="sm:col-span-2 flex items-center justify-center gap-2 px-5 py-3.5 bg-white hover:bg-amber-50 text-orange-950 font-extrabold rounded-2xl shadow-xl transition-all text-sm transform hover:-translate-y-0.5 active:scale-95 border border-white/40"
            >
              <Plus className={`w-5 h-5 shrink-0 text-orange-600 transition-transform ${isWriting ? 'rotate-45' : ''}`} />
              <span>{isWriting ? 'Tutup Form Pengisian' : 'Isi Worksheet / Jurnal Sekarang'}</span>
            </button>

            {/* Guide & Simulation Button */}
            <button
              onClick={() => setShowGuideModal(true)}
              className="flex items-center justify-center gap-2 px-4 py-3 bg-amber-400 hover:bg-amber-300 text-slate-900 font-bold rounded-2xl shadow-md transition-all text-xs sm:text-sm active:scale-95"
            >
              <HelpCircle className="w-4 h-4 shrink-0 text-slate-950" />
              <span>Cara Pengisian & Simulasi</span>
            </button>

            {/* Open Manual Worksheet (Drive) */}
            <button
              onClick={handleOpenManualWorksheet}
              className="flex items-center justify-center gap-2 px-4 py-3 bg-white/15 hover:bg-white/25 border border-white/25 text-white font-semibold rounded-2xl backdrop-blur-md transition-all text-xs sm:text-sm active:scale-95 cursor-pointer"
              title="Buka lembar kerja worksheet manual di Google Drive"
            >
              <ExternalLink className="w-4 h-4 shrink-0 text-amber-300" />
              <span>Worksheet Drive</span>
            </button>

            {/* Print Preview Button */}
            <button
              onClick={handleOpenDigitalA4Preview}
              className="sm:col-span-2 flex items-center justify-center gap-2 px-4 py-2.5 bg-black/20 hover:bg-black/30 border border-white/20 text-amber-100 font-medium rounded-2xl backdrop-blur-md transition-all text-xs active:scale-95 cursor-pointer"
              title="Pratinjau lembar A4 digital siap cetak"
            >
              <Printer className="w-4 h-4 shrink-0 text-amber-300" />
              <span>Pratinjau Cetak Lembar A4</span>
            </button>
          </div>

        </div>
      </div>

      {/* Success Notification */}
      {showSuccess && (
        <div className="mb-6 p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-200 flex items-center gap-3 animate-bounce shadow-md">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span className="text-xs sm:text-sm font-semibold">Alhamdulillah! Worksheet / Catatan Syukur Anda berhasil disimpan dan siap dicetak/diunduh.</span>
        </div>
      )}

      {/* Writing Form Box */}
      {isWriting && (
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-5 sm:p-8 border-2 border-amber-500/40 dark:border-slate-700 shadow-2xl mb-10 animate-slideDown">
          
          {/* Top Form Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/50 text-amber-600 dark:text-amber-300 flex items-center justify-center font-bold">
                {editingEntryId ? <Edit3 className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg sm:text-xl font-serif font-bold text-slate-900 dark:text-white leading-tight">
                    {editingEntryId ? `Edit Lembar Kerja Worksheet Bab #${template.chapterId}` : 'Lembar Kerja Digital 50 Bab (Worksheet SmartBook.id)'}
                  </h2>
                  {editingEntryId && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-900/80 dark:text-amber-200 border border-amber-300">
                      Mode Edit
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Sesuai format resmi SmartBook.id (4 Bagian Evaluasi & Doa)
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowGuideModal(true)}
                className="flex items-center gap-1.5 px-3.5 py-2 bg-amber-50 dark:bg-amber-950/60 hover:bg-amber-100 dark:hover:bg-amber-900/80 text-amber-800 dark:text-amber-200 border border-amber-300 dark:border-amber-700 font-bold rounded-xl text-xs transition-all shrink-0 active:scale-95 shadow-sm"
              >
                <HelpCircle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                <span>Cara Pengisian & Simulasi</span>
              </button>
              {editingEntryId && (
                <button
                  type="button"
                  onClick={() => resetForm()}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-white underline ml-2"
                >
                  + Buat Worksheet Baru
                </button>
              )}
            </div>
          </div>

          {/* Chapter Selector */}
          <div className="mb-6 bg-amber-50/60 dark:bg-slate-900/60 p-4 sm:p-5 rounded-2xl border border-amber-200/80 dark:border-slate-700">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-amber-900 dark:text-amber-300">
                📚 Pilih Bab / Worksheet (Bab 1 - Bab 50)
              </label>
              {template.isUploadedExact ? (
                <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300">
                  ✨ Format Sesuai Worksheet Uploaded
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300">
                  ⏳ Siap Digunakan! (Disinkronkan dengan SmartBook.id)
                </span>
              )}
            </div>
            <select
              value={selectedChapterId}
              onChange={(e) => {
                const val = Number(e.target.value);
                setSelectedChapterId(val);
                onUpdateSyncedChapter?.(val);
              }}
              className="w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl px-4 py-3 border border-slate-300 dark:border-slate-600 focus:border-amber-500 focus:outline-none transition-all text-xs sm:text-sm font-semibold shadow-sm"
            >
              {CHAPTERS.map((c) => (
                <option key={c.id} value={c.id}>
                  Bab #{c.id}: {c.title} ({c.range})
                </option>
              ))}
            </select>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-amber-200/60 dark:border-slate-800 text-xs font-semibold">
              <span className="text-amber-800 dark:text-amber-300 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                <span>Bab aktif tersinkron ke semua fitur</span>
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onOpenAudio?.(ch)}
                  className="px-3 py-1.5 rounded-lg bg-purple-600 text-white font-bold hover:bg-purple-700 flex items-center gap-1 shadow-2xs transition-all cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Dengar Audio Kajian Bab #{selectedChapterId}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenMedia?.(ch, 'ebook')}
                  className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-bold hover:bg-emerald-700 flex items-center gap-1 shadow-2xs transition-all cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Baca PDF Bab #{selectedChapterId}</span>
                </button>
              </div>
            </div>

            {/* AI AUTO-FILL THEMATIC INSPIRATION BANNER */}
            <div className="mt-4 p-4 rounded-2xl bg-gradient-to-r from-amber-500/15 via-orange-500/15 to-rose-500/15 dark:from-amber-950/50 dark:via-orange-950/50 dark:to-rose-950/50 border-2 border-amber-400/60 dark:border-amber-600/50 shadow-sm flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 animate-fadeIn">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-md flex items-center justify-center shrink-0">
                  <Wand2 className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                      ✨ AI Generator Inspirasi Bab #{selectedChapterId}
                    </h4>
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-900/80 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-700">
                      Sesuai Tema: {ch?.title}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                    Bingung atau belum terpikir apa yang harus diisi? Klik tombol di kanan untuk mengisi seluruh kolom worksheet (Nikmat, Muhasabah, Ibadah, Akhlak, Doa) sesuai dengan tema bab ini secara otomatis!
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleGenerateAiWorksheet()}
                disabled={isGeneratingAi}
                className={`w-full lg:w-auto shrink-0 flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-extrabold transition-all shadow-lg active:scale-95 cursor-pointer ${
                  generateAiSuccess
                    ? 'bg-emerald-600 text-white border border-emerald-700 animate-pulse'
                    : 'bg-gradient-to-r from-amber-500 via-orange-600 to-rose-600 hover:from-amber-600 hover:via-orange-700 hover:to-rose-700 text-white border border-amber-400/50 shadow-amber-500/25 transform hover:-translate-y-0.5'
                }`}
              >
                {isGeneratingAi ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                    <span>AI Sedang Meracik Bab #{selectedChapterId}...</span>
                  </>
                ) : generateAiSuccess ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Inspirasi Bab #{selectedChapterId} Terisi!</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-amber-200 animate-bounce shrink-0" />
                    <span>✨ Buat Isi Otomatis Bab #{selectedChapterId}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* STRUCTURED WORKSHEET FORM */}
          <form onSubmit={handleWorksheetSubmit} className="space-y-6">

              {/* MODE PENGISIAN SELECTOR */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-100 dark:bg-slate-900/90 p-2 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
                <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
                  <button
                    type="button"
                    onClick={() => { setFormMode('step'); setCurrentStep(1); }}
                    className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                      formMode === 'step'
                        ? 'bg-amber-500 text-white shadow-md scale-102'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    <span>📑 Mode Step-by-Step (Fokus)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormMode('quick')}
                    className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                      formMode === 'quick'
                        ? 'bg-emerald-600 text-white shadow-md scale-102'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    <span>⚡ Mode Cepat (3 Menit)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormMode('all')}
                    className={`flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                      formMode === 'all'
                        ? 'bg-blue-600 text-white shadow-md scale-102'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>📜 Semua Kolom Sekaligus</span>
                  </button>
                </div>
                
                <button
                  type="button"
                  onClick={handleApplySimulation}
                  className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-3.5 py-2 bg-amber-100 hover:bg-amber-200 text-amber-900 dark:bg-amber-950/80 dark:hover:bg-amber-900 text-xs font-bold rounded-xl transition-all border border-amber-300 shadow-xs cursor-pointer active:scale-95 shrink-0"
                  title="Isi otomatis seluruh kolom sesuai tema bab ini"
                >
                  <Wand2 className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                  <span>✨ AI Isi Sesuai Tema Bab #{selectedChapterId}</span>
                </button>
              </div>

              {/* COMPACT & COLLAPSIBLE AI TEXT REFINEMENT BANNER */}
              <div className="bg-gradient-to-r from-amber-500/10 via-emerald-500/10 to-teal-500/10 dark:from-amber-950/40 dark:via-emerald-950/40 dark:to-teal-950/40 p-3.5 rounded-2xl border border-amber-300/80 dark:border-amber-700/60 shadow-xs">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <div className="p-1.5 rounded-lg bg-amber-500/20 text-amber-700 dark:text-amber-300 shrink-0">
                      <Wand2 className="w-4 h-4" />
                    </div>
                    <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                      <span>✨ AI Editor Kalimat & Bahasa</span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/80 text-emerald-800 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-700">
                        PUEBI / EYD
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={onOpenApiKeyModal}
                      className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-800 dark:text-amber-300 bg-amber-100 dark:bg-amber-950/80 hover:bg-amber-200 px-2.5 py-1 rounded-full border border-amber-300 dark:border-amber-700 transition-all cursor-pointer shadow-xs active:scale-95"
                      title="Atur API Key Gemini Anda"
                    >
                      <Key className="w-3 h-3 text-amber-600 dark:text-amber-400" />
                      <span>⚙️ Pengaturan API Key</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowApiInfo(!showApiInfo)}
                      className="text-[11px] font-bold text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white underline cursor-pointer ml-1"
                    >
                      {showApiInfo ? 'Tutup Petunjuk ▲' : '❓ Petunjuk API Key ▼'}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleRefineAllFields}
                    disabled={isBatchRefining}
                    className={`w-full sm:w-auto shrink-0 flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm active:scale-95 cursor-pointer ${
                      batchRefineSuccess
                        ? 'bg-emerald-600 text-white border border-emerald-700'
                        : 'bg-gradient-to-r from-amber-600 to-emerald-600 hover:from-amber-700 hover:to-emerald-700 text-white border border-amber-500/40'
                    }`}
                  >
                    {isBatchRefining ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Merapikan Semua...</span>
                      </>
                    ) : batchRefineSuccess ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Tersusun Rapi!</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5 text-amber-200 animate-pulse" />
                        <span>Perbaiki Semua Kolom (AI)</span>
                      </>
                    )}
                  </button>
                </div>

                {/* COLLAPSIBLE GUIDANCE NOTICE FOR API KEY */}
                {showApiInfo && (
                  <div className="mt-3 pt-3 border-t border-amber-200/60 dark:border-amber-800/40 bg-amber-50/50 dark:bg-amber-950/30 rounded-xl p-3 text-[11px] sm:text-xs text-amber-900 dark:text-amber-200 space-y-1.5 animate-fadeIn">
                    <div className="flex items-center gap-1.5 font-bold text-amber-800 dark:text-amber-300">
                      <HelpCircle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span>Petunjuk Penggunaan API Key Gemini:</span>
                    </div>
                    <ul className="list-disc pl-4 space-y-1 text-slate-700 dark:text-slate-300 leading-normal">
                      <li>
                        <strong>Diperlukan untuk Fitur AI:</strong> Masukkan API Key Gemini Anda melalui tombol <button type="button" onClick={onOpenApiKeyModal} className="font-bold underline text-amber-700 dark:text-amber-300 hover:text-amber-900">⚙️ Pengaturan API Key</button> di atas.
                      </li>
                      <li>
                        <strong>Sifatnya Opsional:</strong> Jika Anda <em>TIDAK</em> menggunakan fitur AI Editor & AI Tafakur, Anda <strong>TIDAK PERLU mengisinya</strong>. Fitur Jurnal manual, E-Book, Audio Playlist, dan Cetak PDF tetap berjalan 100% normal.
                      </li>
                      <li>
                        <strong>Gratis Tanpa Kartu Kredit:</strong> API Key Gemini dapat diperoleh gratis di <a href="https://aistudio.google.com" target="_blank" rel="noopener noreferrer" className="font-bold text-amber-700 dark:text-amber-300 underline">aistudio.google.com</a>. Kunci disimpan dengan aman hanya di browser lokal Anda.
                      </li>
                    </ul>
                  </div>
                )}
              </div>

              {/* STEP-BY-STEP STEPPER BAR */}
              {formMode === 'step' && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-amber-50/70 dark:bg-slate-900/70 p-2.5 rounded-2xl border border-amber-200/80 dark:border-slate-700 shadow-xs animate-fadeIn">
                  {[
                    { step: 1, label: '1. Nikmat Disadari', icon: Heart, color: 'text-rose-500' },
                    { step: 2, label: '2. Muhasabah Diri', icon: BookOpen, color: 'text-emerald-600' },
                    { step: 3, label: '3. Tindakan Syukur', icon: CheckSquare, color: 'text-indigo-600' },
                    { step: 4, label: '4. Doa & Harapan', icon: Sparkles, color: 'text-amber-500' },
                  ].map((s) => {
                    const Icon = s.icon;
                    const isActive = currentStep === s.step;
                    const isCompleted = currentStep > s.step;
                    return (
                      <button
                        type="button"
                        key={s.step}
                        onClick={() => setCurrentStep(s.step)}
                        className={`flex items-center gap-2 p-2.5 rounded-xl text-xs font-bold transition-all text-left cursor-pointer ${
                          isActive
                            ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-md border-2 border-amber-500 scale-102'
                            : isCompleted
                            ? 'bg-emerald-100/60 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-300/60 hover:bg-emerald-100'
                            : 'bg-transparent text-slate-500 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-slate-800/50'
                        }`}
                      >
                        <div className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${
                          isActive ? 'bg-amber-100 dark:bg-amber-900/80 ' + s.color : isCompleted ? 'bg-emerald-500 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-500'
                        }`}>
                          {isCompleted ? <CheckCircle2 className="w-3.5 h-3.5 text-white" /> : <Icon className="w-3.5 h-3.5" />}
                        </div>
                        <span className="leading-tight">{s.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* QUICK MODE NOTICE BANNER */}
              {formMode === 'quick' && (
                <div className="bg-emerald-50/80 dark:bg-emerald-950/40 p-3.5 rounded-2xl border border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 flex items-center justify-between gap-3 text-xs font-medium animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span><strong>Mode Refleksi Cepat (3 Menit):</strong> Anda cukup mengisi 3 Nikmat Terbesar dan Doa singkat hari ini. Cocok saat waktu terbatas!</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFormMode('step')}
                    className="text-[11px] font-bold underline text-emerald-700 dark:text-emerald-300 whitespace-nowrap hover:text-emerald-900"
                  >
                    Buka Semua Bagian ➡️
                  </button>
                </div>
              )}
              
              {/* Identity & Mood Section (Always Visible) */}
              <div className="bg-slate-50 dark:bg-slate-900/50 rounded-2xl p-4 sm:p-6 border border-slate-200 dark:border-slate-700 shadow-xs">
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-4 pb-2 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <span>👤 Identitas & Perasaan Hari Ini</span>
                  <span className="text-[10px] normal-case font-medium text-slate-400">Langkah Awal</span>
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Nama Pengisi / Santri:</label>
                    <input
                      type="text"
                      value={wsName}
                      onChange={(e) => setWsName(e.target.value)}
                      placeholder="Nama Anda"
                      className="w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl px-3.5 py-2.5 border border-slate-200 dark:border-slate-700 focus:border-amber-500 text-xs sm:text-sm shadow-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Hari & Tanggal:</label>
                    <input
                      type="text"
                      value={wsDate}
                      onChange={(e) => setWsDate(e.target.value)}
                      placeholder="Contoh: Ahad, 26 Juli 2026"
                      className="w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl px-3.5 py-2.5 border border-slate-200 dark:border-slate-700 focus:border-amber-500 text-xs sm:text-sm shadow-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">Perasaan Saya Hari Ini:</label>
                  <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 text-xs">
                    {moodsList.map((m) => {
                      const isSelected = wsMood === m;
                      return (
                        <button
                          type="button"
                          key={m}
                          onClick={() => setWsMood(m)}
                          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl border transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-emerald-500 text-white border-emerald-600 font-bold shadow-sm scale-105'
                              : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                          }`}
                        >
                          {isSelected ? <CheckSquare className="w-3.5 h-3.5 shrink-0" /> : <Square className="w-3.5 h-3.5 shrink-0 text-slate-400" />}
                          <span>{m}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* SECTION 1: NIKMAT YANG SAYA SADARI */}
              {(formMode === 'all' || formMode === 'quick' || (formMode === 'step' && currentStep === 1)) && (
                <div className="bg-blue-50/50 dark:bg-blue-950/30 rounded-2xl p-4 sm:p-6 border border-blue-200 dark:border-blue-900/60 shadow-xs animate-fadeIn">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2 text-blue-900 dark:text-blue-300 font-serif font-bold text-base sm:text-lg">
                      <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
                      <span>1. NIKMAT YANG SAYA SADARI</span>
                    </div>
                    {formMode === 'step' && <span className="text-xs font-bold text-blue-700 dark:text-blue-300 bg-blue-100 dark:bg-blue-900/60 px-2.5 py-1 rounded-full">Langkah 1 dari 4</span>}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 font-serif italic mb-3">
                    {template.subtitle}
                  </p>

                  {/* Quick Chips for Nikmat */}
                  <div className="mb-4 p-3 rounded-xl bg-blue-100/60 dark:bg-blue-900/40 border border-blue-200 dark:border-blue-800">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-blue-900 dark:text-blue-300 mb-2">
                      <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                      <span>💡 Inspirasi Cepat (Klik untuk menyalin/menambahkan ke kolom):</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {quickNikmatChips.map((chip, idx) => (
                        <button
                          type="button"
                          key={idx}
                          onClick={() => {
                            if (!nikmat1) setNikmat1(chip);
                            else if (!nikmat2) setNikmat2(chip);
                            else if (!nikmat3) setNikmat3(chip);
                            else setNikmat1((prev) => prev + '. ' + chip);
                          }}
                          className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 hover:bg-blue-600 hover:text-white text-blue-900 dark:text-blue-200 border border-blue-200 dark:border-blue-700/60 transition-all text-left shadow-2xs cursor-pointer active:scale-95"
                        >
                          + {chip}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="block text-xs font-bold text-slate-800 dark:text-slate-200">
                          1. Saya bersyukur kepada Allah karena:
                        </label>
                        <EditAiButton
                          value={nikmat1}
                          onUpdate={(refined) => setNikmat1(refined)}
                          contextLabel="Nikmat #1 yang disadari"
                        />
                      </div>
                      <textarea
                        rows={2}
                        value={nikmat1}
                        onChange={(e) => setNikmat1(e.target.value)}
                        placeholder="Contoh: Diberi keimanan di dalam hati, ketenangan beribadah, atau hidayah mengenal sunnah..."
                        className="w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl p-3 border border-slate-200 dark:border-slate-700 focus:border-blue-500 text-xs sm:text-sm font-medium shadow-xs"
                      />
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="block text-xs font-bold text-slate-800 dark:text-slate-200">
                          2. Saya bersyukur kepada Allah karena:
                        </label>
                        <EditAiButton
                          value={nikmat2}
                          onUpdate={(refined) => setNikmat2(refined)}
                          contextLabel="Nikmat #2 yang disadari"
                        />
                      </div>
                      <textarea
                        rows={2}
                        value={nikmat2}
                        onChange={(e) => setNikmat2(e.target.value)}
                        placeholder="Contoh: Diberi kesehatan badan sehingga mampu melaksanakan shalat dan berzikir..."
                        className="w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl p-3 border border-slate-200 dark:border-slate-700 focus:border-blue-500 text-xs sm:text-sm font-medium shadow-xs"
                      />
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="block text-xs font-bold text-slate-800 dark:text-slate-200">
                          3. Saya bersyukur kepada Allah karena:
                        </label>
                        <EditAiButton
                          value={nikmat3}
                          onUpdate={(refined) => setNikmat3(refined)}
                          contextLabel="Nikmat #3 yang disadari"
                        />
                      </div>
                      <textarea
                        rows={2}
                        value={nikmat3}
                        onChange={(e) => setNikmat3(e.target.value)}
                        placeholder="Contoh: Diberi keluarga muslim dan pertemanan yang saling mengingatkan dalam kebaikan..."
                        className="w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl p-3 border border-slate-200 dark:border-slate-700 focus:border-blue-500 text-xs sm:text-sm font-medium shadow-xs"
                      />
                    </div>
                  </div>

                  {formMode === 'step' && (
                    <div className="flex justify-end pt-4 mt-4 border-t border-blue-200/60 dark:border-blue-800/40">
                      <button
                        type="button"
                        onClick={() => { setCurrentStep(2); window.scrollTo({ top: 380, behavior: 'smooth' }); }}
                        className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2 cursor-pointer active:scale-95"
                      >
                        <span>Selanjutnya: 2. Muhasabah Diri</span>
                        <ArrowUpDown className="w-4 h-4 rotate-90" />
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* SECTION 2: MUHASABAH DIRI */}
              {(formMode === 'all' || (formMode === 'step' && currentStep === 2)) && (
                <div className="bg-emerald-50/50 dark:bg-emerald-950/30 rounded-2xl p-4 sm:p-6 border border-emerald-200 dark:border-emerald-900/60 shadow-xs animate-fadeIn">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2 text-emerald-900 dark:text-emerald-300 font-serif font-bold text-base sm:text-lg">
                      <BookOpen className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                      <span>2. MUHASABAH DIRI</span>
                    </div>
                    {formMode === 'step' && <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900/60 px-2.5 py-1 rounded-full">Langkah 2 dari 4</span>}
                  </div>

                  {/* Quick Chips for Muhasabah */}
                  <div className="mb-4 p-3 rounded-xl bg-emerald-100/60 dark:bg-emerald-900/40 border border-emerald-200 dark:border-emerald-800">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900 dark:text-emerald-300 mb-2">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                      <span>💡 Inspirasi Refleksi Diri (Klik untuk isi otomatis):</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {quickMuhasabahChips.map((chip, idx) => (
                        <button
                          type="button"
                          key={idx}
                          onClick={() => {
                            if (!muhasabahA1) setMuhasabahA1(chip);
                            else if (!muhasabahA2) setMuhasabahA2(chip);
                            else if (!muhasabahA3) setMuhasabahA3(chip);
                            else setMuhasabahA1((prev) => prev + '. ' + chip);
                          }}
                          className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 hover:bg-emerald-600 hover:text-white text-emerald-900 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-700/60 transition-all text-left shadow-2xs cursor-pointer active:scale-95"
                        >
                          + {chip}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="block text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
                          • {template.q1}
                        </label>
                        <EditAiButton
                          value={muhasabahA1}
                          onUpdate={(refined) => setMuhasabahA1(refined)}
                          contextLabel={`Muhasabah Pertanyaan 1: ${template.q1}`}
                        />
                      </div>
                      <textarea
                        rows={2}
                        value={muhasabahA1}
                        onChange={(e) => setMuhasabahA1(e.target.value)}
                        placeholder="Tuliskan evaluasi jujur dari hati Anda..."
                        className="w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl p-3 border border-slate-200 dark:border-slate-700 focus:border-emerald-500 text-xs sm:text-sm font-medium shadow-xs"
                      />
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="block text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
                          • {template.q2}
                        </label>
                        <EditAiButton
                          value={muhasabahA2}
                          onUpdate={(refined) => setMuhasabahA2(refined)}
                          contextLabel={`Muhasabah Pertanyaan 2: ${template.q2}`}
                        />
                      </div>
                      <textarea
                        rows={2}
                        value={muhasabahA2}
                        onChange={(e) => setMuhasabahA2(e.target.value)}
                        placeholder="Tuliskan evaluasi jujur dari hati Anda..."
                        className="w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl p-3 border border-slate-200 dark:border-slate-700 focus:border-emerald-500 text-xs sm:text-sm font-medium shadow-xs"
                      />
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="block text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
                          • {template.q3}
                        </label>
                        <EditAiButton
                          value={muhasabahA3}
                          onUpdate={(refined) => setMuhasabahA3(refined)}
                          contextLabel={`Muhasabah Pertanyaan 3: ${template.q3}`}
                        />
                      </div>
                      <textarea
                        rows={2}
                        value={muhasabahA3}
                        onChange={(e) => setMuhasabahA3(e.target.value)}
                        placeholder="Tuliskan evaluasi jujur dari hati Anda..."
                        className="w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl p-3 border border-slate-200 dark:border-slate-700 focus:border-emerald-500 text-xs sm:text-sm font-medium shadow-xs"
                      />
                    </div>
                  </div>

                  {formMode === 'step' && (
                    <div className="flex justify-between items-center pt-4 mt-4 border-t border-emerald-200/60 dark:border-emerald-800/40">
                      <button
                        type="button"
                        onClick={() => { setCurrentStep(1); window.scrollTo({ top: 380, behavior: 'smooth' }); }}
                        className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 text-slate-700 dark:text-slate-200 font-bold text-xs sm:text-sm transition-all cursor-pointer active:scale-95"
                      >
                        ⬅️ Kembali: Nikmat
                      </button>
                      <button
                        type="button"
                        onClick={() => { setCurrentStep(3); window.scrollTo({ top: 380, behavior: 'smooth' }); }}
                        className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2 cursor-pointer active:scale-95"
                      >
                        <span>Selanjutnya: 3. Tindakan Syukur</span>
                        <ArrowUpDown className="w-4 h-4 rotate-90" />
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* SECTION 3: TINDAKAN SYUKUR SAYA */}
              {(formMode === 'all' || (formMode === 'step' && currentStep === 3)) && (
                <div className="bg-indigo-50/50 dark:bg-indigo-950/30 rounded-2xl p-4 sm:p-6 border border-indigo-200 dark:border-indigo-900/60 shadow-xs animate-fadeIn">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2 text-indigo-900 dark:text-indigo-300 font-serif font-bold text-base sm:text-lg">
                      <CheckSquare className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                      <span>3. TINDAKAN SYUKUR SAYA</span>
                    </div>
                    {formMode === 'step' && <span className="text-xs font-bold text-indigo-700 dark:text-indigo-300 bg-indigo-100 dark:bg-indigo-900/60 px-2.5 py-1 rounded-full">Langkah 3 dari 4</span>}
                  </div>

                  {/* Quick Chips for Actions */}
                  <div className="mb-4 p-3 rounded-xl bg-indigo-100/60 dark:bg-indigo-900/40 border border-indigo-200 dark:border-indigo-800 space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-900 dark:text-indigo-300">
                      <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                      <span>💡 Inspirasi Tindakan Nyata (Klik untuk mengisi cepat):</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                      <div>
                        <span className="text-[10px] font-bold text-indigo-800 dark:text-indigo-300 block mb-1">📿 Ibadah:</span>
                        <div className="flex flex-col gap-1">
                          {quickActionChips.ibadah.map((chip, idx) => (
                            <button type="button" key={idx} onClick={() => setIbadah(chip)} className="text-[10px] px-2 py-1 rounded bg-white dark:bg-slate-800 hover:bg-indigo-600 hover:text-white text-left leading-tight border border-indigo-200 dark:border-indigo-700/60 cursor-pointer transition-all">
                              + {chip}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-indigo-800 dark:text-indigo-300 block mb-1">🌱 Akhlak:</span>
                        <div className="flex flex-col gap-1">
                          {quickActionChips.akhlak.map((chip, idx) => (
                            <button type="button" key={idx} onClick={() => setAkhlak(chip)} className="text-[10px] px-2 py-1 rounded bg-white dark:bg-slate-800 hover:bg-indigo-600 hover:text-white text-left leading-tight border border-indigo-200 dark:border-indigo-700/60 cursor-pointer transition-all">
                              + {chip}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-indigo-800 dark:text-indigo-300 block mb-1">🤝 Kebaikan:</span>
                        <div className="flex flex-col gap-1">
                          {quickActionChips.kebaikan.map((chip, idx) => (
                            <button type="button" key={idx} onClick={() => setKebaikan(chip)} className="text-[10px] px-2 py-1 rounded bg-white dark:bg-slate-800 hover:bg-indigo-600 hover:text-white text-left leading-tight border border-indigo-200 dark:border-indigo-700/60 cursor-pointer transition-all">
                              + {chip}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="block text-xs font-bold text-slate-800 dark:text-slate-200">{template.act1Prompt || "Ibadah yang akan saya tingkatkan:"}</label>
                        <EditAiButton
                          value={ibadah}
                          onUpdate={(refined) => setIbadah(refined)}
                          contextLabel="Komitmen Ibadah"
                        />
                      </div>
                      <input
                        type="text"
                        value={ibadah}
                        onChange={(e) => setIbadah(e.target.value)}
                        placeholder="Tuliskan komitmen / tindakan nyata Anda..."
                        className="w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl p-2.5 border border-slate-200 dark:border-slate-700 focus:border-indigo-500 text-xs sm:text-sm shadow-xs"
                      />
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="block text-xs font-bold text-slate-800 dark:text-slate-200">{template.act2Prompt || "Akhlak yang akan saya perbaiki:"}</label>
                        <EditAiButton
                          value={akhlak}
                          onUpdate={(refined) => setAkhlak(refined)}
                          contextLabel="Komitmen Perbaikan Akhlak"
                        />
                      </div>
                      <input
                        type="text"
                        value={akhlak}
                        onChange={(e) => setAkhlak(e.target.value)}
                        placeholder="Tuliskan komitmen / tindakan nyata Anda..."
                        className="w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl p-2.5 border border-slate-200 dark:border-slate-700 focus:border-indigo-500 text-xs sm:text-sm shadow-xs"
                      />
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="block text-xs font-bold text-slate-800 dark:text-slate-200">{template.act3Prompt || "Kebaikan yang akan saya lakukan:"}</label>
                        <EditAiButton
                          value={kebaikan}
                          onUpdate={(refined) => setKebaikan(refined)}
                          contextLabel="Komitmen Kebaikan"
                        />
                      </div>
                      <input
                        type="text"
                        value={kebaikan}
                        onChange={(e) => setKebaikan(e.target.value)}
                        placeholder="Tuliskan komitmen / tindakan nyata Anda..."
                        className="w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl p-2.5 border border-slate-200 dark:border-slate-700 focus:border-indigo-500 text-xs sm:text-sm shadow-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-2">Saya akan melakukannya pada status:</label>
                    <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs">
                      {statusList.map((s) => {
                        const isSelected = status === s;
                        return (
                          <button
                            type="button"
                            key={s}
                            onClick={() => setStatus(s)}
                            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl border transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-indigo-600 text-white border-indigo-700 font-bold shadow-sm'
                                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                            }`}
                          >
                            {isSelected ? <CheckSquare className="w-3.5 h-3.5 shrink-0" /> : <Square className="w-3.5 h-3.5 shrink-0 text-slate-400" />}
                            <span>{s}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {formMode === 'step' && (
                    <div className="flex justify-between items-center pt-4 mt-4 border-t border-indigo-200/60 dark:border-indigo-800/40">
                      <button
                        type="button"
                        onClick={() => { setCurrentStep(2); window.scrollTo({ top: 380, behavior: 'smooth' }); }}
                        className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 text-slate-700 dark:text-slate-200 font-bold text-xs sm:text-sm transition-all cursor-pointer active:scale-95"
                      >
                        ⬅️ Kembali: Muhasabah
                      </button>
                      <button
                        type="button"
                        onClick={() => { setCurrentStep(4); window.scrollTo({ top: 380, behavior: 'smooth' }); }}
                        className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2 cursor-pointer active:scale-95"
                      >
                        <span>Selanjutnya: 4. Doa Hari Ini</span>
                        <ArrowUpDown className="w-4 h-4 rotate-90" />
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* SECTION 4: DOA SAYA HARI INI */}
              {(formMode === 'all' || formMode === 'quick' || (formMode === 'step' && currentStep === 4)) && (
                <div className="bg-teal-50/50 dark:bg-teal-950/30 rounded-2xl p-4 sm:p-6 border border-teal-200 dark:border-teal-900/60 shadow-xs animate-fadeIn">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2 text-teal-900 dark:text-teal-300 font-serif font-bold text-base sm:text-lg">
                      <Sparkles className="w-5 h-5 text-amber-500" />
                      <span>4. DOA SAYA HARI INI</span>
                    </div>
                    {formMode === 'step' && <span className="text-xs font-bold text-teal-700 dark:text-teal-300 bg-teal-100 dark:bg-teal-900/60 px-2.5 py-1 rounded-full">Langkah 4 dari 4 (Selesai)</span>}
                  </div>

                  {/* Prayer Inspiration Prompt */}
                  <div className="mb-4 p-3.5 rounded-xl bg-teal-100/70 dark:bg-teal-900/50 border border-teal-300 dark:border-teal-800 text-xs sm:text-sm text-teal-900 dark:text-teal-200 font-serif italic">
                    🤲 <strong>Inspirasi Doa Bab Ini:</strong> "{template.doaPrompt}"
                    <button
                      type="button"
                      onClick={() => setDoa((prev) => (prev ? prev + "\n" + template.doaPrompt : template.doaPrompt))}
                      className="ml-2 not-italic inline-block px-2.5 py-1 rounded-lg bg-teal-700 text-white font-sans text-[10px] font-bold hover:bg-teal-800 transition-all cursor-pointer active:scale-95 shadow-xs"
                    >
                      + Salin ke Kolom Doa
                    </button>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-xs font-bold text-slate-800 dark:text-slate-200">
                        Ya Allah,... (Tuliskan doa pribadi Anda):
                      </label>
                      <EditAiButton
                        value={doa}
                        onUpdate={(refined) => setDoa(refined)}
                        contextLabel="Doa dan Permohonan Pribadi"
                      />
                    </div>
                    <textarea
                      rows={3}
                      value={doa}
                      onChange={(e) => setDoa(e.target.value)}
                      placeholder="Ya Allah, tetapkanlah hatiku di atas agama-Mu, mudahkanlah aku dalam mensyukuri setiap karunia-Mu..."
                      className="w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl p-3 border border-slate-200 dark:border-slate-700 focus:border-teal-500 text-xs sm:text-sm font-medium leading-relaxed shadow-xs"
                    />
                  </div>

                  {formMode === 'step' && (
                    <div className="flex justify-start pt-4 mt-4 border-t border-teal-200/60 dark:border-teal-800/40">
                      <button
                        type="button"
                        onClick={() => { setCurrentStep(3); window.scrollTo({ top: 380, behavior: 'smooth' }); }}
                        className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 text-slate-700 dark:text-slate-200 font-bold text-xs sm:text-sm transition-all cursor-pointer active:scale-95"
                      >
                        ⬅️ Kembali: 3. Tindakan Syukur
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Quote Footer Box */}
              <div className="text-center p-4 bg-amber-50/80 dark:bg-amber-950/30 rounded-2xl border border-amber-200/80 dark:border-amber-800/50 shadow-xs">
                <p className="font-serif italic font-bold text-sm sm:text-base text-amber-900 dark:text-amber-200 mb-1">
                  “{template.quote}”
                </p>
                <span className="text-[10px] uppercase tracking-widest font-bold text-amber-700 dark:text-amber-400">
                  Hal. {template.chapterId} • SmartBook.id — 1000 Nikmat Allah
                </span>
              </div>

              {/* Submit Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-700">
                <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Siap disimpan ke arsip & dapat dicetak ke format A4 PDF</span>
                </div>
                <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      resetForm();
                      setIsWriting(false);
                    }}
                    className="px-5 py-3 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs sm:text-sm font-semibold hover:bg-slate-200 transition-all cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="flex-1 sm:flex-none px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white text-xs sm:text-sm font-bold shadow-lg shadow-emerald-500/20 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer active:scale-95"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{editingEntryId ? 'Simpan Perubahan Worksheet' : `Simpan & Siap Dicetak (Worksheet Bab #${template.chapterId})`}</span>
                  </button>
                </div>
              </div>

            </form>

        </div>
      )}

      {/* List of Saved Journal & Worksheet Entries */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800 gap-2">
          <h3 className="text-base sm:text-lg font-serif font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span>Riwayat Worksheet & Muhasabah</span>
            <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-300">
              {filteredJournals.length} dari {journals.length} Catatan
            </span>
          </h3>
          <span className="text-xs text-slate-400 font-light">
            ✨ Klik tombol "Unduh PDF" pada kartu untuk mengunduh lembar A4
          </span>
        </div>

        {journals.length === 0 ? (
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 sm:p-12 text-center border border-dashed border-slate-300 dark:border-slate-700">
            <div className="w-16 h-16 rounded-full bg-amber-50 dark:bg-amber-950/40 flex items-center justify-center mx-auto mb-4 text-amber-500">
              <FileText className="w-8 h-8" />
            </div>
            <h4 className="text-lg font-serif font-bold text-slate-800 dark:text-white mb-2">
              Belum Ada Lembar Worksheet yang Diisi
            </h4>
            <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto mb-6 leading-relaxed">
              Mulai kebiasaan baik dengan mengisi <strong>Worksheet Bab 1: Nikmat Iman dan Islam</strong>. Klik tombol di bawah ini untuk memulai pengisian.
            </p>
            <button
              onClick={() => {
                setIsWriting(true);
              }}
              className="px-6 py-3.5 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 text-white font-bold rounded-xl text-xs sm:text-sm shadow-lg shadow-emerald-500/20 transition-all transform hover:-translate-y-0.5"
            >
              📝 Isi Worksheet Bab 1 Sekarang
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Control Panel Penyortiran & Pemfilteran Catatan */}
            <div className="bg-white dark:bg-slate-800/95 rounded-3xl p-5 sm:p-6 border border-slate-200 dark:border-slate-700 shadow-md space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-700/80">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
                    <SlidersHorizontal className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                    Filter & Urutkan Catatan Saya
                  </h4>
                </div>
                {hasActiveJournalFilters && (
                  <button
                    onClick={handleResetJournalFilters}
                    className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/50 hover:bg-rose-100 dark:hover:bg-rose-900/60 rounded-xl transition-all cursor-pointer border border-rose-200 dark:border-rose-800/60 shadow-2xs"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset Filter Catatan</span>
                  </button>
                )}
              </div>

              {/* Grid Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Search */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5 flex items-center gap-1">
                    <Search className="w-3.5 h-3.5 text-amber-500" />
                    <span>Cari Kata Kunci:</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Cari judul, isi, doa, tag..."
                      value={journalSearchQuery}
                      onChange={(e) => setJournalSearchQuery(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 text-xs font-medium rounded-xl pl-8 pr-7 py-2 border border-slate-200 dark:border-slate-700 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/20 focus:outline-none transition-all"
                    />
                    <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    {journalSearchQuery && (
                      <button onClick={() => setJournalSearchQuery('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 hover:text-slate-600">×</button>
                    )}
                  </div>
                </div>

                {/* Filter Tipe */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5 flex items-center gap-1">
                    <Filter className="w-3.5 h-3.5 text-amber-500" />
                    <span>Tipe Catatan:</span>
                  </label>
                  <select
                    value={journalFilterType}
                    onChange={(e) => setJournalFilterType(e.target.value as any)}
                    className="w-full bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-xs font-semibold rounded-xl px-3 py-2 border border-slate-200 dark:border-slate-700 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/20 focus:outline-none transition-all cursor-pointer"
                  >
                    <option value="all">🌟 Semua Tipe ({journals.length})</option>
                    <option value="worksheet">📄 Hanya Worksheet Lengkap ({journals.filter(j => !!j.worksheetData).length})</option>
                    <option value="short">📝 Hanya Catatan Singkat ({journals.filter(j => !j.worksheetData).length})</option>
                  </select>
                </div>

                {/* Filter Bab */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5 flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5 text-amber-500" />
                    <span>Bab Terkait:</span>
                  </label>
                  <select
                    value={journalFilterChapter}
                    onChange={(e) => setJournalFilterChapter(e.target.value === 'all' ? 'all' : Number(e.target.value))}
                    className="w-full bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-xs font-semibold rounded-xl px-3 py-2 border border-slate-200 dark:border-slate-700 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/20 focus:outline-none transition-all cursor-pointer"
                  >
                    <option value="all">📚 Semua Bab</option>
                    {CHAPTERS.map(ch => (
                      <option key={ch.id} value={ch.id}>Bab #{ch.id}: {ch.title.slice(0, 28)}...</option>
                    ))}
                  </select>
                </div>

                {/* Sort By */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5 flex items-center gap-1">
                    <ArrowUpDown className="w-3.5 h-3.5 text-amber-500" />
                    <span>Urutkan (Sort):</span>
                  </label>
                  <select
                    value={journalSortBy}
                    onChange={(e) => setJournalSortBy(e.target.value as any)}
                    className="w-full bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-xs font-bold rounded-xl px-3 py-2 border border-slate-200 dark:border-slate-700 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/20 focus:outline-none transition-all cursor-pointer"
                  >
                    <option value="date-desc">📅 Tanggal (Terbaru ke Terlama)</option>
                    <option value="date-asc">📅 Tanggal (Terlama ke Terbaru)</option>
                    <option value="title-asc">🔤 Abjad Judul (A ke Z)</option>
                    <option value="title-desc">🔤 Abjad Judul (Z ke A)</option>
                    <option value="chapter-asc">🔢 Nomor Bab Terkait (1 ke 50)</option>
                    <option value="chapter-desc">🔢 Nomor Bab Terkait (50 ke 1)</option>
                  </select>
                </div>
              </div>

              {/* Active Mood Pill Filters */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-700/80 flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 mr-1 flex items-center gap-1">
                  <Heart className="w-3.5 h-3.5 text-rose-500" />
                  <span>Filter Suasana Hati (Mood):</span>
                </span>
                <button
                  onClick={() => setJournalFilterMood('all')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    journalFilterMood === 'all'
                      ? 'bg-amber-500 text-white font-bold shadow-2xs'
                      : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  Semua Mood
                </button>
                {moodsList.map((m) => (
                  <button
                    key={m}
                    onClick={() => setJournalFilterMood(m)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      journalFilterMood === m
                        ? 'bg-emerald-500 text-white font-bold shadow-2xs'
                        : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {/* Results Grid or Empty State */}
            {filteredJournals.length === 0 ? (
              <div className="bg-white dark:bg-slate-800/90 rounded-3xl p-10 text-center border border-dashed border-slate-300 dark:border-slate-700">
                <div className="w-14 h-14 rounded-full bg-amber-50 dark:bg-amber-950/40 flex items-center justify-center mx-auto mb-3 text-amber-500">
                  <Search className="w-6 h-6" />
                </div>
                <h4 className="text-base font-serif font-bold text-slate-800 dark:text-white mb-1">
                  Catatan Tidak Ditemukan
                </h4>
                <p className="text-xs text-slate-500 max-w-sm mx-auto mb-4">
                  Tidak ada catatan yang sesuai dengan filter atau kata kunci pencarian Anda.
                </p>
                <button
                  onClick={handleResetJournalFilters}
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl text-xs shadow transition-all cursor-pointer"
                >
                  Reset Filter & Urutan
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredJournals.map((entry) => {
              const isWorksheet = !!entry.worksheetData;
              const wData = entry.worksheetData;

              return (
                <div
                  key={entry.id}
                  className={`bg-white dark:bg-slate-800/90 rounded-3xl p-6 border transition-all flex flex-col justify-between ${
                    isWorksheet
                      ? 'border-2 border-amber-500/30 dark:border-amber-700/60 shadow-md hover:shadow-xl'
                      : 'border-slate-200 dark:border-slate-700/80 hover:shadow-lg'
                  }`}
                >
                  <div>
                    {/* Card Header: Date, Chapter, Type Badge */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
                        <Calendar className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        <span>{wData?.dateStr || entry.date}</span>
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {isWorksheet ? (
                          <span className="text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 dark:bg-amber-900/60 dark:text-amber-200 flex items-center gap-1">
                            <FileText className="w-3 h-3" />
                            <span>Worksheet Bab #{entry.chapterId || 1}</span>
                          </span>
                        ) : (
                          entry.chapterId && (
                            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300">
                              Bab #{entry.chapterId}
                            </span>
                          )
                        )}
                      </div>
                    </div>

                    {/* Title & Mood/Rating */}
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <h4 className="text-base sm:text-lg font-serif font-bold text-slate-900 dark:text-white leading-snug">
                        {isWorksheet ? `${wData?.name} — ${entry.chapterTitle}` : entry.title}
                      </h4>
                      {isWorksheet ? (
                        <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 shrink-0">
                          ❤️ {wData?.mood}
                        </span>
                      ) : (
                        <div className="flex items-center gap-0.5 shrink-0 bg-rose-50 dark:bg-rose-950/40 px-2 py-1 rounded-lg">
                          {Array.from({ length: entry.gratitudeRating }).map((_, i) => (
                            <Heart key={i} className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Content Preview */}
                    {isWorksheet && wData ? (
                      <div className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300 mb-5 bg-slate-50 dark:bg-slate-900/50 p-3.5 rounded-2xl border border-slate-200/80 dark:border-slate-700/60 font-medium">
                        <div>
                          <strong className="text-slate-800 dark:text-slate-200 block mb-0.5">✨ 3 Nikmat Disadari:</strong>
                          <p className="line-clamp-2 text-slate-500 dark:text-slate-400 font-light italic">
                            1) {wData.nikmat1 || '-'} | 2) {wData.nikmat2 || '-'}
                          </p>
                        </div>
                        <div className="pt-2 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between text-[11px] text-indigo-700 dark:text-indigo-400 font-semibold">
                          <span>✅ Status: {wData.status}</span>
                          <span>🤲 Doa Tercatat</span>
                        </div>
                      </div>
                    ) : (
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-light leading-relaxed mb-4 whitespace-pre-line line-clamp-4">
                        "{entry.reflection}"
                      </p>
                    )}
                  </div>

                  {/* Card Actions Bottom */}
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-700/60 flex flex-wrap items-center justify-between gap-2.5 mt-auto">
                    <div className="flex flex-wrap items-center gap-2">
                      {isWorksheet ? (
                        <button
                          onClick={() => setPrintModalEntry(entry)}
                          className="flex items-center gap-1.5 px-3.5 py-2 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 text-white font-bold rounded-xl text-xs shadow transition-all active:scale-95"
                        >
                          <Printer className="w-3.5 h-3.5" />
                          <span>Pratinjau / Unduh PDF</span>
                        </button>
                      ) : (
                        <div className="flex flex-wrap items-center gap-1.5">
                          {entry.tags.map((tag, idx) => (
                            <span
                              key={idx}
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-medium bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                            >
                              <Tag className="w-2.5 h-2.5 opacity-60" />
                              <span>{tag}</span>
                            </span>
                          ))}
                        </div>
                      )}

                      <button
                        onClick={() => handleStartEdit(entry)}
                        className="flex items-center gap-1.5 px-3 py-2 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl text-xs shadow transition-all active:scale-95"
                        title="Edit lembar ini"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>
                    </div>

                    {deleteConfirmId === entry.id ? (
                      <div className="flex items-center gap-2 bg-rose-50 dark:bg-rose-950/60 p-1.5 rounded-xl border border-rose-200 dark:border-rose-800 animate-fadeIn ml-auto">
                        <span className="text-xs font-bold text-rose-700 dark:text-rose-300 pl-1">Hapus?</span>
                        <button
                          onClick={() => {
                            onDeleteEntry(entry.id);
                            setDeleteConfirmId(null);
                          }}
                          className="px-2.5 py-1 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-lg text-xs shadow transition-all"
                        >
                          Ya, Hapus
                        </button>
                        <button
                          onClick={() => setDeleteConfirmId(null)}
                          className="px-2.5 py-1 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold rounded-lg text-xs hover:bg-slate-300 transition-all"
                        >
                          Batal
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setDeleteConfirmId(entry.id)}
                        className="flex items-center gap-1.5 px-3 py-2 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-xl text-xs font-semibold transition-colors border border-rose-200 dark:border-rose-800/60 shrink-0 ml-auto"
                        title="Hapus catatan"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Hapus</span>
                      </button>
                    )}
                  </div>

                </div>
              );
            })}
              </div>
            )}
          </div>
        )}
      </div>

    </div>
  );
};
