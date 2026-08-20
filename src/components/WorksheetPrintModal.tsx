import React, { useRef, useState } from 'react';
import { JournalEntry } from '../types/nikmat';
import { getWorksheetTemplate } from '../data/worksheetData';
import { X, Download, Loader2, Heart, User, CheckSquare, Moon, Check, Square } from 'lucide-react';
import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';

interface WorksheetPrintModalProps {
  entry: JournalEntry;
  onClose: () => void;
}

// Corner Filigree Ornaments matching standard Islamic Book aesthetic
const CornerOrnamentTL = () => (
  <svg className="absolute top-0 left-0 w-24 h-24 pointer-events-none z-20" viewBox="0 0 120 120">
    <path d="M 0,0 L 120,0 C 75,20 20,75 0,120 Z" fill="#0d1b3e" />
    <path d="M 120,0 C 75,20 20,75 0,120" fill="none" stroke="#d97706" strokeWidth="2.5" />
    <path d="M 114,0 C 71,18 18,71 0,114" fill="none" stroke="#fbbf24" strokeWidth="1" strokeDasharray="3,2" />
    <circle cx="32" cy="32" r="13" fill="none" stroke="#fbbf24" strokeWidth="1.5" />
    <circle cx="32" cy="32" r="6" fill="#f59e0b" />
    <circle cx="32" cy="32" r="2.5" fill="#fff" />
    <path d="M 32,14 C 28,22 28,28 32,32 C 36,28 36,22 32,14 Z" fill="#d97706" />
    <path d="M 32,50 C 28,42 28,36 32,32 C 36,36 36,42 32,50 Z" fill="#d97706" />
    <path d="M 14,32 C 22,28 28,28 32,32 C 28,36 22,36 14,32 Z" fill="#d97706" />
    <path d="M 50,32 C 42,28 36,28 32,32 C 36,36 42,36 50,32 Z" fill="#d97706" />
  </svg>
);

const CornerOrnamentTR = () => (
  <svg className="absolute top-0 right-0 w-24 h-24 pointer-events-none z-20" viewBox="0 0 120 120">
    <path d="M 120,0 L 0,0 C 45,20 100,75 120,120 Z" fill="#0d1b3e" />
    <path d="M 0,0 C 45,20 100,75 120,120" fill="none" stroke="#d97706" strokeWidth="2.5" />
    <path d="M 6,0 C 49,18 102,71 120,114" fill="none" stroke="#fbbf24" strokeWidth="1" strokeDasharray="3,2" />
    <circle cx="88" cy="32" r="13" fill="none" stroke="#fbbf24" strokeWidth="1.5" />
    <circle cx="88" cy="32" r="6" fill="#f59e0b" />
    <circle cx="88" cy="32" r="2.5" fill="#fff" />
    <path d="M 88,14 C 84,22 84,28 88,32 C 92,28 92,22 88,14 Z" fill="#d97706" />
    <path d="M 88,50 C 84,42 84,36 88,32 C 92,36 92,42 88,50 Z" fill="#d97706" />
    <path d="M 70,32 C 78,28 84,28 88,32 C 84,36 78,36 70,32 Z" fill="#d97706" />
    <path d="M 106,32 C 98,28 92,28 88,32 C 92,36 98,36 106,32 Z" fill="#d97706" />
  </svg>
);

const CornerOrnamentBL = () => (
  <svg className="absolute bottom-0 left-0 w-24 h-24 pointer-events-none z-20" viewBox="0 0 120 120">
    <path d="M 0,120 L 120,120 C 75,100 20,45 0,0 Z" fill="#0d1b3e" />
    <path d="M 120,120 C 75,100 20,45 0,0" fill="none" stroke="#d97706" strokeWidth="2.5" />
    <path d="M 114,120 C 71,102 18,49 0,6" fill="none" stroke="#fbbf24" strokeWidth="1" strokeDasharray="3,2" />
    <circle cx="32" cy="88" r="13" fill="none" stroke="#fbbf24" strokeWidth="1.5" />
    <circle cx="32" cy="88" r="6" fill="#f59e0b" />
    <circle cx="32" cy="88" r="2.5" fill="#fff" />
  </svg>
);

const CornerOrnamentBR = () => (
  <svg className="absolute bottom-0 right-0 w-24 h-24 pointer-events-none z-20" viewBox="0 0 120 120">
    <path d="M 120,120 L 0,120 C 45,100 100,45 120,0 Z" fill="#0d1b3e" />
    <path d="M 0,120 C 45,100 100,45 120,0" fill="none" stroke="#d97706" strokeWidth="2.5" />
    <path d="M 6,120 C 49,102 102,49 120,6" fill="none" stroke="#fbbf24" strokeWidth="1" strokeDasharray="3,2" />
    <circle cx="88" cy="88" r="13" fill="none" stroke="#fbbf24" strokeWidth="1.5" />
    <circle cx="88" cy="88" r="6" fill="#f59e0b" />
    <circle cx="88" cy="88" r="2.5" fill="#fff" />
  </svg>
);

// High-detail Islamic Illustration Component matching Page 1 reference image
const IslamicArchIllustration = () => (
  <div className="w-full h-full min-h-[175px] flex items-center justify-center relative">
    <svg viewBox="0 0 250 215" className="w-full h-full max-h-[195px] drop-shadow-md">
      <defs>
        {/* Arch inner fill */}
        <linearGradient id="archBg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fffdf0" />
          <stop offset="100%" stopColor="#fef3c7" />
        </linearGradient>
        {/* Gold arch stroke gradient */}
        <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d97706" />
          <stop offset="50%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
      </defs>

      {/* Outer Arch Frame */}
      <path
        d="M 15,210 L 15,85 Q 15,15 125,8 Q 235,15 235,85 L 235,210 Z"
        fill="url(#archBg)"
        stroke="url(#goldGradient)"
        strokeWidth="3.5"
      />
      {/* Inner Arch Accent Line */}
      <path
        d="M 22,208 L 22,87 Q 22,23 125,16 Q 228,23 228,87 L 228,208"
        fill="none"
        stroke="#d97706"
        strokeWidth="1.2"
        strokeDasharray="3,2"
      />

      {/* Iqra Medallion Seal at Peak */}
      <circle cx="125" cy="35" r="16" fill="#fef3c7" stroke="url(#goldGradient)" strokeWidth="2" />
      <text x="125" y="39" textAnchor="middle" fontSize="11" fontFamily="serif" fontWeight="bold" fill="#78350f">
        اقْرَأْ
      </text>

      {/* Hanging Lantern (Fanoos) */}
      <line x1="125" y1="51" x2="125" y2="72" stroke="#b45309" strokeWidth="1.5" />
      {/* Lantern Top & Glass Body */}
      <path d="M 117,72 L 133,72 L 137,86 L 125,96 L 113,86 Z" fill="#f59e0b" stroke="#78350f" strokeWidth="1.2" />
      {/* Lantern Inner Flame */}
      <polygon points="125,75 128,83 125,90 122,83" fill="#ffffff" />
      <circle cx="125" cy="83" r="14" fill="#fbbf24" opacity="0.3" />

      {/* Stack of 3 Islamic Books on Right */}
      {/* Book 3 (Bottom) - Leather Brown */}
      <rect x="138" y="152" width="80" height="15" rx="2" fill="#78350f" stroke="#451a03" strokeWidth="1" />
      <rect x="140" y="154" width="76" height="11" fill="#92400e" />
      <text x="178" y="162" textAnchor="middle" fontSize="7" fontFamily="serif" fontWeight="bold" fill="#fef3c7">
        الحِكْمَة
      </text>

      {/* Book 2 (Middle) - Navy Blue */}
      <rect x="142" y="138" width="75" height="14" rx="2" fill="#1e1b4b" stroke="#0f172a" strokeWidth="1" />
      <rect x="144" y="140" width="71" height="10" fill="#312e81" />
      <text x="179.5" y="147.5" textAnchor="middle" fontSize="6.5" fontFamily="serif" fontWeight="bold" fill="#fbbf24">
        العِلْمُ نُور
      </text>

      {/* Book 1 (Top) - Dark Green Al-Qur'an */}
      <rect x="146" y="125" width="68" height="13" rx="2" fill="#064e3b" stroke="#022c22" strokeWidth="1" />
      <rect x="148" y="127" width="64" height="9" fill="#047857" />
      <text x="180" y="133.5" textAnchor="middle" fontSize="6.5" fontFamily="serif" fontWeight="bold" fill="#fef3c7">
        القُرْآن
      </text>

      {/* Rehal (X-shaped wooden bookstand) with Open Quran on Left */}
      <path d="M 32,192 L 88,150" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
      <path d="M 88,192 L 32,150" stroke="#581c87" strokeWidth="4" strokeLinecap="round" />
      
      {/* Open Quran Pages on Rehal */}
      <path d="M 28,142 C 45,136 58,142 60,146 C 62,142 75,136 92,142 L 89,162 C 75,156 62,160 60,164 C 58,160 45,156 31,162 Z" fill="#fffdf0" stroke="#d97706" strokeWidth="1.2" />
      <line x1="34" y1="148" x2="54" y2="145" stroke="#92400e" strokeWidth="0.8" />
      <line x1="34" y1="152" x2="53" y2="149" stroke="#92400e" strokeWidth="0.8" />
      <line x1="66" y1="145" x2="86" y2="148" stroke="#92400e" strokeWidth="0.8" />
      <line x1="67" y1="149" x2="86" y2="152" stroke="#92400e" strokeWidth="0.8" />

      {/* Inkpot and Quills / Pens */}
      <ellipse cx="118" cy="186" rx="9" ry="5" fill="#d97706" stroke="#78350f" strokeWidth="1" />
      <path d="M 109,186 Q 118,194 127,186 L 125,175 L 111,175 Z" fill="#b45309" stroke="#78350f" strokeWidth="1" />
      <line x1="116" y1="175" x2="108" y2="146" stroke="#451a03" strokeWidth="1.8" />
      <path d="M 108,146 C 104,138 112,140 108,146 Z" fill="#fbbf24" />
      <line x1="120" y1="175" x2="128" y2="149" stroke="#451a03" strokeWidth="1.8" />

      {/* Base Floor Shadow */}
      <ellipse cx="125" cy="202" rx="95" ry="5" fill="#d97706" opacity="0.18" />
    </svg>
  </div>
);

// Vector Praying Hands Icon for Doa Section
const PrayingHandsIcon = () => (
  <svg className="w-7 h-7 text-emerald-800 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M7 11c0-2.5 2-4.5 4.5-4.5S16 8.5 16 11v6c0 1.5-1 2.5-2.5 2.5S11 18.5 11 17v-4" />
    <path d="M12 6.5C12 4 10 2 7.5 2S3 4 3 6.5v8C3 17 5 19 7.5 19h1" />
    <path d="M16.5 19h1c2.5 0 4.5-2 4.5-4.5v-8C22 4 20 2 17.5 2S13 4 13 6.5" />
  </svg>
);

export const WorksheetPrintModal: React.FC<WorksheetPrintModalProps> = ({ entry, onClose }) => {
  const printRef = useRef<HTMLDivElement>(null);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  const rawData = entry.worksheetData;
  const chapterId = rawData?.chapterId || entry.chapterId || 1;
  const chapterTitle = rawData?.chapterTitle || entry.chapterTitle || '';
  const template = getWorksheetTemplate(chapterId, chapterTitle);

  // Helper to parse reflection lines if worksheetData fields are empty
  const reflectionLines = (entry.reflection || '')
    .split('\n')
    .map(s => s.replace(/^[0-[#\d.\s)]+/, '').trim())
    .filter(Boolean);

  const chTitle = chapterTitle || template.title || `Bab ${chapterId}`;

  const data = {
    chapterTitle: chTitle,
    name: rawData?.name?.trim() || 'Abdan Syakura',
    dateStr: rawData?.dateStr?.trim() || entry.date || new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
    mood: rawData?.mood || 'Bahagia',
    nikmat1: rawData?.nikmat1?.trim() || reflectionLines[0] || `Saya bersyukur kepada Allah atas karunia ${chTitle.toLowerCase()} hari ini, karena membawa kedamaian dan keberkahan dalam hidup.`,
    nikmat2: rawData?.nikmat2?.trim() || reflectionLines[1] || `Diberikan kemudahan oleh Allah untuk merasakan dan memanfaatkan nikmat ${chTitle.toLowerCase()} dengan sebaik-baiknya.`,
    nikmat3: rawData?.nikmat3?.trim() || reflectionLines[2] || `Menyadari betapa besarnya kasih sayang Allah melalui nikmat ini, sehingga hati tergerak untuk lebih pandai bersyukur.`,
    muhasabahQ1: rawData?.muhasabahQ1 || template.q1,
    muhasabahA1: rawData?.muhasabahA1?.trim() || `Dalam merenungi nikmat ini, saya menyadari bahwa iman dan rasa syukur harus senantiasa dijaga dan ditingkatkan.`,
    muhasabahQ2: rawData?.muhasabahQ2 || template.q2,
    muhasabahA2: rawData?.muhasabahA2?.trim() || `Berusaha istiqamah menjaga ibadah, shalat diawal waktu, dan terus belajar memperbaiki diri.`,
    muhasabahQ3: rawData?.muhasabahQ3 || template.q3,
    muhasabahA3: rawData?.muhasabahA3?.trim() || `Berpikir dengan jernih sebelum bertindak serta berusaha bijak dan empati dalam berinteraksi.`,
    ibadah: rawData?.ibadah?.trim() || `Menjaga shalat fardhu awal waktu dan meluangkan waktu tadabbur Al-Qur'an harian.`,
    akhlak: rawData?.akhlak?.trim() || `Menjaga tutur kata agar senantiasa santun, jujur, serta berprasangka baik kepada sesama.`,
    kebaikan: rawData?.kebaikan?.trim() || `Rutin bersedekah, membantu sesama, dan menebar keberkahan bagi keluarga dan masyarakat.`,
    status: rawData?.status || 'Sedang dibiasakan',
    doa: rawData?.doa?.trim() || template.doaPrompt || `Ya Allah, limpahkanlah keberkahan atas nikmat ${chTitle.toLowerCase()} ini. Jadikanlah hamba pribadi yang senantiasa pandai bersyukur, taat beribadah, dan bermanfaat bagi sesama. Aamiin.`,
    quote: rawData?.quote || template.quote,
  };

  const handleDownloadPdf = async () => {
    if (!printRef.current) return;
    setIsGeneratingPdf(true);
    try {
      const dataUrl = await toPng(printRef.current, {
        quality: 1.0,
        backgroundColor: '#ffffff',
        pixelRatio: 2.5,
        cacheBust: true,
      });

      const pdf = new jsPDF({
        orientation: 'p',
        unit: 'mm',
        format: 'a4',
      });

      const pdfWidth = pdf.internal.pageSize.getWidth(); // 210mm
      const pdfHeight = pdf.internal.pageSize.getHeight(); // 297mm

      pdf.addImage(dataUrl, 'PNG', 0, 0, pdfWidth, pdfHeight);

      const rawName = data.name || 'AbdanSyakura';
      const cleanName = rawName.replace(/[^a-zA-Z0-9]/g, '_');
      const fileName = `Worksheet_Bab_${chapterId}_${cleanName}.pdf`;

      pdf.save(fileName);
    } catch (err) {
      console.error('PDF generation error:', err);
      window.print();
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const moods = ['Tenang', 'Bahagia', 'Semangat', 'Lelah', 'Sedih', 'Penuh Harapan'];
  const statuses = ['Sudah dilakukan', 'Sedang dibiasakan', 'Perlu dilanjutkan'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto animate-fadeIn print:p-0 print:bg-white print:static print:inset-auto print:z-auto">
      
      {/* Modal Box Container */}
      <div className="bg-slate-900 text-white rounded-2xl max-w-5xl w-full max-h-[98vh] flex flex-col shadow-2xl border border-slate-700 overflow-hidden print:max-w-none print:max-h-none print:shadow-none print:border-0 print:rounded-none print:overflow-visible">
        
        {/* Top Control Bar (Hidden on Print) */}
        <div className="px-4 py-3 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800 print:hidden shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold shadow-inner">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-serif font-bold text-white leading-tight">
                Pratinjau Lembar Kerja Jurnal & Muhasabah (Format A4 Resmi)
              </h3>
              <p className="text-xs text-amber-300 font-medium">
                Desain Islami Berestetika Tinggi • Pas Ukuran Cetak A4 SmartBook.id
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={isGeneratingPdf}
              className="flex items-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-400 disabled:bg-slate-700 text-slate-950 font-bold rounded-xl shadow-lg transition-all text-xs sm:text-sm active:scale-95 cursor-pointer"
            >
              {isGeneratingPdf ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-slate-950" />
                  <span>Membuat File PDF A4...</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 text-slate-950" />
                  <span>Unduh PDF A4</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center transition-all"
              title="Tutup Pratinjau"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Worksheet Canvas (Exact Standard A4 Aspect Ratio: 800px x 1130px) */}
        <div className="flex-1 overflow-auto p-4 sm:p-6 bg-slate-950 flex justify-center items-start print:p-0 print:bg-white print:overflow-visible">
          
          {/* Main A4 Sheet Canvas Frame (Fixed Exact 800px Width x 1130px Height for Perfect A4 Rendering) */}
          <div
            ref={printRef}
            style={{ width: '800px', minHeight: '1130px', height: '1130px' }}
            className="bg-[#fffdf7] text-slate-900 border-[3px] border-slate-900 rounded-[28px] p-7 flex flex-col justify-between shadow-2xl relative overflow-hidden shrink-0 print:shadow-none print:border-[3px] print:border-slate-900 print:rounded-none"
          >
            {/* Filigree Corner Ornaments */}
            <CornerOrnamentTL />
            <CornerOrnamentTR />
            <CornerOrnamentBL />
            <CornerOrnamentBR />

            {/* Inner Double Frame Line */}
            <div className="absolute inset-3 border-[1.5px] border-amber-700/40 rounded-[22px] pointer-events-none" />

            <div>
              {/* Top Subtitle Banner */}
              <div className="text-center pt-0.5 pb-1 relative z-10">
                <span className="text-[11px] font-bold text-slate-700 uppercase tracking-[0.2em] block font-sans">
                  PELUKLAH NIKMATMU SEBELUM MENJADI KENANGAN — JURNAL SYUKUR & RENUNGAN DIRI
                </span>
                <div className="flex items-center justify-center gap-2 my-1">
                  <span className="text-amber-600 text-xs">❖</span>
                  <span className="font-serif font-bold text-amber-900 text-sm tracking-widest uppercase">
                    BAB {chapterId}
                  </span>
                  <span className="text-amber-600 text-xs">❖</span>
                </div>
              </div>

              {/* Main Header Row: Title + User Profile (Left) & Arch Illustration (Right) */}
              <div className="grid grid-cols-12 gap-4 mb-4 relative z-10 items-stretch">
                
                {/* Left Column: Title & Identity / Mood Box */}
                <div className="col-span-8 flex flex-col justify-between">
                  
                  {/* Chapter Title */}
                  <div className="mb-2.5">
                    <h1 className="text-[23px] font-serif font-extrabold text-slate-950 tracking-tight leading-[1.2] uppercase">
                      {data.chapterTitle || entry.chapterTitle || template.title || 'NIKMAT ILMU, KEBIJAKSANAAN, DAN KEMAMPUAN BERPIKIR'}
                    </h1>
                  </div>

                  {/* Identity & Mood Box */}
                  <div className="bg-[#fffbeb] border border-amber-300/80 rounded-2xl p-3.5 shadow-xs">
                    <div className="space-y-2 text-xs text-slate-900 mb-2.5">
                      <div className="flex items-center gap-2">
                        <span className="font-bold shrink-0 text-slate-950">👤 Nama:</span>
                        <span className="border-b border-dotted border-slate-600 flex-1 py-0.5 font-bold text-slate-950 px-1.5 text-sm">
                          {data.name || 'Abdan Syakura'}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold shrink-0 text-slate-950">📅 Hari/Tanggal:</span>
                        <span className="border-b border-dotted border-slate-600 flex-1 py-0.5 font-bold text-slate-950 px-1.5 text-xs sm:text-sm">
                          {data.dateStr || entry.date}
                        </span>
                      </div>
                    </div>

                    {/* Mood Checkboxes */}
                    <div className="pt-1.5 border-t border-amber-300/80">
                      <span className="font-bold text-xs text-slate-950 block mb-1.5">
                        💖 Perasaan Saya Hari Ini:
                      </span>
                      <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-xs">
                        {moods.map((m) => {
                          const isChecked = data.mood === m;
                          return (
                            <span key={m} className="inline-flex items-center gap-1.5 font-medium text-slate-900">
                              {isChecked ? (
                                <CheckSquare className="w-4 h-4 text-emerald-800 fill-emerald-200 shrink-0" />
                              ) : (
                                <Square className="w-4 h-4 text-slate-400 shrink-0" />
                              )}
                              <span className={isChecked ? 'font-bold text-emerald-950 underline decoration-2' : ''}>{m}</span>
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                </div>

                {/* Right Column: High Detail Islamic Arch Illustration */}
                <div className="col-span-4 flex items-center justify-center">
                  <IslamicArchIllustration />
                </div>

              </div>

              {/* 4 Quadrants Grid (2x2) */}
              <div className="grid grid-cols-2 gap-3.5 mb-4 relative z-10">
                
                {/* Box 1: NIKMAT YANG SAYA SADARI (Top Left) */}
                <div className="bg-white border-[2px] border-slate-900 rounded-2xl p-3.5 shadow-xs flex flex-col justify-between min-h-[265px]">
                  <div>
                    {/* Pill Badge Header */}
                    <div className="inline-flex items-center gap-1.5 bg-[#1b254b] text-white px-3.5 py-1 rounded-full text-xs font-bold shadow-xs mb-2.5">
                      <Heart className="w-3.5 h-3.5 text-rose-300 fill-rose-300" />
                      <span>1. NIKMAT YANG SAYA SADARI</span>
                    </div>

                    <p className="text-xs text-slate-800 font-semibold mb-2 leading-tight">
                      {template.section1Prompt || `Tiga nikmat ${data.chapterTitle || 'yang paling saya rasakan'} hari ini:`}
                    </p>

                    <div className="space-y-2.5 text-xs">
                      <div>
                        <span className="font-bold text-slate-950 block mb-0.5">1. Saya bersyukur kepada Allah karena:</span>
                        <div className="min-h-[28px] border-b border-dotted border-slate-500 pb-0.5 text-slate-950 font-bold leading-snug">
                          {data.nikmat1 || '........................................................................................................................'}
                        </div>
                      </div>
                      <div>
                        <span className="font-bold text-slate-950 block mb-0.5">2. Saya bersyukur kepada Allah karena:</span>
                        <div className="min-h-[28px] border-b border-dotted border-slate-500 pb-0.5 text-slate-950 font-bold leading-snug">
                          {data.nikmat2 || '........................................................................................................................'}
                        </div>
                      </div>
                      <div>
                        <span className="font-bold text-slate-950 block mb-0.5">3. Saya bersyukur kepada Allah karena:</span>
                        <div className="min-h-[28px] border-b border-dotted border-slate-500 pb-0.5 text-slate-950 font-bold leading-snug">
                          {data.nikmat3 || '........................................................................................................................'}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Box 2: MUHASABAH DIRI (Top Right) */}
                <div className="bg-white border-[2px] border-slate-900 rounded-2xl p-3.5 shadow-xs flex flex-col justify-between min-h-[265px]">
                  <div>
                    {/* Pill Badge Header */}
                    <div className="inline-flex items-center gap-1.5 bg-[#2d4030] text-white px-3.5 py-1 rounded-full text-xs font-bold shadow-xs mb-2.5">
                      <User className="w-3.5 h-3.5 text-emerald-300" />
                      <span>2. MUHASABAH DIRI</span>
                    </div>

                    <div className="space-y-3 text-xs">
                      <div>
                        <p className="font-bold text-slate-950 mb-0.5 leading-snug">
                          • {data.muhasabahQ1 || template.q1 || 'Apakah saya sudah menggunakan nikmat ini untuk hal-hal yang bermanfaat?'}
                        </p>
                        <div className="min-h-[28px] border-b border-dotted border-slate-500 pb-0.5 text-slate-950 font-bold leading-snug">
                          {data.muhasabahA1 || '........................................................................................................................'}
                        </div>
                      </div>

                      <div>
                        <p className="font-bold text-slate-950 mb-0.5 leading-snug">
                          • {data.muhasabahQ2 || template.q2 || 'Apakah saya terus belajar dan memperbaiki diri setiap hari?'}
                        </p>
                        <div className="min-h-[28px] border-b border-dotted border-slate-500 pb-0.5 text-slate-950 font-bold leading-snug">
                          {data.muhasabahA2 || '........................................................................................................................'}
                        </div>
                      </div>

                      <div>
                        <p className="font-bold text-slate-950 mb-0.5 leading-snug">
                          • {data.muhasabahQ3 || template.q3 || 'Apakah saya sudah berpikir sebelum bertindak dan mengambil keputusan yang bijak?'}
                        </p>
                        <div className="min-h-[28px] border-b border-dotted border-slate-500 pb-0.5 text-slate-950 font-bold leading-snug">
                          {data.muhasabahA3 || '........................................................................................................................'}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Box 3: TINDAKAN SYUKUR SAYA (Bottom Left) */}
                <div className="bg-white border-[2px] border-slate-900 rounded-2xl p-3.5 shadow-xs flex flex-col justify-between min-h-[265px]">
                  <div>
                    {/* Pill Badge Header */}
                    <div className="inline-flex items-center gap-1.5 bg-[#1b254b] text-white px-3.5 py-1 rounded-full text-xs font-bold shadow-xs mb-2.5">
                      <CheckSquare className="w-3.5 h-3.5 text-blue-300" />
                      <span>3. TINDAKAN SYUKUR SAYA</span>
                    </div>

                    <div className="space-y-2 text-xs">
                      <div>
                        <span className="font-bold text-slate-950 block mb-0.5">
                          • {template.act1Prompt || '1. Ibadah yang akan saya tingkatkan:'}
                        </span>
                        <div className="min-h-[22px] border-b border-dotted border-slate-500 pb-0.5 text-slate-950 font-bold leading-snug">
                          {data.ibadah}
                        </div>
                      </div>

                      <div>
                        <span className="font-bold text-slate-950 block mb-0.5">
                          • {template.act2Prompt || '2. Akhlak yang akan saya perbaiki:'}
                        </span>
                        <div className="min-h-[22px] border-b border-dotted border-slate-500 pb-0.5 text-slate-950 font-bold leading-snug">
                          {data.akhlak}
                        </div>
                      </div>

                      <div>
                        <span className="font-bold text-slate-950 block mb-0.5">
                          • {template.act3Prompt || '3. Kebaikan yang akan saya lakukan:'}
                        </span>
                        <div className="min-h-[22px] border-b border-dotted border-slate-500 pb-0.5 text-slate-950 font-bold leading-snug">
                          {data.kebaikan}
                        </div>
                      </div>

                      <div className="pt-0.5">
                        <div className="flex items-center gap-2 border-b border-dotted border-slate-500 pb-0.5 mb-1.5">
                          <span className="font-semibold text-slate-800">Hari/Tanggal:</span>
                          <span className="font-bold text-slate-950">
                            {data.dateStr}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                          {statuses.map((s) => {
                            const isChecked = data.status === s;
                            return (
                              <span key={s} className="inline-flex items-center gap-1 font-medium text-slate-900">
                                {isChecked ? (
                                  <CheckSquare className="w-3.5 h-3.5 text-indigo-900 fill-indigo-200 shrink-0" />
                                ) : (
                                  <Square className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                )}
                                <span className={isChecked ? 'font-bold text-indigo-950 underline decoration-2' : ''}>{s}</span>
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Box 4: DOA SAYA HARI INI (Bottom Right) */}
                <div className="bg-white border-[2px] border-slate-900 rounded-2xl p-3.5 shadow-xs flex flex-col justify-between min-h-[265px]">
                  <div>
                    {/* Pill Badge Header */}
                    <div className="inline-flex items-center gap-1.5 bg-[#14532d] text-white px-3.5 py-1 rounded-full text-xs font-bold shadow-xs mb-2.5">
                      <Moon className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
                      <span>4. DOA SAYA HARI INI</span>
                    </div>

                    <div className="text-xs mb-2">
                      <span className="font-bold text-slate-950 block mb-1">Ya Allah,</span>
                      <div className="min-h-[50px] border-b border-dotted border-slate-500 pb-0.5 text-slate-950 font-bold leading-relaxed">
                        {data.doa || '................................................................................................................................................................................................'}
                      </div>
                    </div>
                  </div>

                  {/* Bottom Prayer Inspiration Box with Praying Hands */}
                  <div className="bg-emerald-50 border border-emerald-300/80 rounded-xl p-2.5 flex items-center gap-2.5 shadow-2xs">
                    <PrayingHandsIcon />
                    <p className="text-[11.5px] font-serif text-emerald-950 font-medium leading-snug">
                      {template.doaPrompt || 'Mohon berikan aku ilmu yang bermanfaat, kebijaksanaan dalam setiap keputusan, dan kemampuan berpikir yang Engkau ridai.'}
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Bottom Quote Box with Golden Ornaments */}
            <div className="border-t-[2px] border-amber-600/40 pt-3 text-center relative z-10 mt-auto">
              <div className="flex items-center justify-center gap-2 mb-1.5">
                <span className="text-amber-600 text-xs">❖</span>
                <span className="text-amber-700 font-serif font-bold text-xs">“</span>
                <p className="font-serif italic font-bold text-xs sm:text-sm text-slate-950 max-w-2xl leading-relaxed">
                  {data.quote || template.quote || 'Ilmu tanpa amal bagaikan pohon tanpa buah. Ilmu dengan amal adalah cahaya yang menerangi kehidupan.'}
                </p>
                <span className="text-amber-700 font-serif font-bold text-xs">”</span>
                <span className="text-amber-600 text-xs">❖</span>
              </div>

              {/* Page & Branding Footer */}
              <div className="flex items-center justify-center gap-3 text-[11px] font-bold text-slate-700 uppercase tracking-widest pt-1 border-t border-amber-300/60 w-fit mx-auto">
                <span>HAL. {chapterId}</span>
                <span>•</span>
                <span className="text-amber-900 font-extrabold">SMARTBOOK.ID</span>
              </div>
            </div>

          </div>
        </div>

        {/* Modal Bottom Action Bar (Hidden on Print) */}
        <div className="px-5 py-3 bg-slate-900 border-t border-slate-800 text-xs text-slate-300 flex items-center justify-between print:hidden shrink-0">
          <span className="flex items-center gap-2 font-medium">
            <Check className="w-4 h-4 text-emerald-400" />
            <span>Klik <strong>Unduh PDF A4</strong> untuk menyimpan file siap cetak beresolusi tinggi.</span>
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold transition-all text-xs border border-slate-700"
          >
            Tutup Pratinjau
          </button>
        </div>

      </div>
    </div>
  );
};
