import React, { useState } from 'react';
import { AlertTriangle, Heart, BookOpen, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';

export const DisclaimerSection: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-800/60 rounded-3xl my-8 text-slate-800 dark:text-slate-200 shadow-sm overflow-hidden transition-all">
      {/* Header Dropdown Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-5 sm:p-6 flex items-center justify-between gap-3 text-left hover:bg-amber-100/50 dark:hover:bg-amber-900/20 transition-all cursor-pointer"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-2xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-md">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-serif font-extrabold text-amber-900 dark:text-amber-200 tracking-tight flex items-center gap-2">
              <span>⚠️ DISCLAIMER — MOHON DIBACA</span>
            </h3>
            <p className="text-xs text-amber-800/80 dark:text-amber-300/80 font-medium">
              1000 Nikmat Allah adalah media dan alat bantu pembelajaran. Klik untuk {isOpen ? 'menutup' : 'membaca detail'}.
            </p>
          </div>
        </div>

        <div className="shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-amber-200/60 dark:bg-amber-800/60 text-amber-900 dark:text-amber-200">
          {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </div>
      </button>

      {/* Collapsible Content */}
      {isOpen && (
        <div className="p-6 sm:p-8 pt-2 space-y-6 text-xs sm:text-sm leading-relaxed border-t border-amber-200/60 dark:border-amber-800/60 animate-fadeIn">
          
          {/* Paragraph 1 */}
          <p className="text-slate-700 dark:text-slate-300">
            Portal ini dibuat untuk membantu proses membaca, tadabbur, muhasabah, jurnal syukur, dan pembelajaran mengenai berbagai nikmat Allah.
          </p>

          <p className="bg-white/80 dark:bg-slate-900/80 p-3.5 rounded-xl border border-amber-200/60 dark:border-amber-900/60 text-slate-800 dark:text-slate-200 font-medium">
            Portal ini bukan sumber utama ajaran Islam, bukan lembaga fatwa, dan tidak menggantikan Al-Qur'an, hadis, kitab tafsir, majelis ilmu, maupun bimbingan langsung dari ustaz dan ulama yang kompeten.
          </p>

          {/* Section 1: AI */}
          <div className="space-y-2 pt-2">
            <div className="flex items-center gap-2 font-bold text-amber-900 dark:text-amber-300 text-sm">
              <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span>🤖 Tentang Teman Muhasabah & Teknologi AI</span>
            </div>
            <p className="text-slate-600 dark:text-slate-400">
              Fitur Teman Muhasabah dan teknologi AI di aplikasi ini <strong className="font-semibold text-slate-800 dark:text-slate-200">hanya digunakan untuk mengsinkronkan pembahasan dengan bab materi yang ada</strong> serta sebagai alat bantu belajar dan refleksi.
            </p>
            <p className="text-slate-600 dark:text-slate-400">
              AI dapat melakukan kesalahan, salah memahami konteks, atau memberikan informasi yang kurang tepat.
            </p>
            <p className="text-slate-700 dark:text-slate-300 italic">
              Karena itu, informasi penting mengenai ayat Al-Qur'an, hadis, tafsir, akidah, dan hukum agama wajib diperiksa kembali kepada sumber yang terpercaya dan, apabila diperlukan, dikonsultasikan kepada ustaz atau ulama yang kompeten.
            </p>
          </div>

          {/* Section 2: Health */}
          <div className="space-y-2 pt-2">
            <div className="flex items-center gap-2 font-bold text-amber-900 dark:text-amber-300 text-sm">
              <Heart className="w-4 h-4 text-rose-500" />
              <span>❤️ Kesehatan Fisik & Mental</span>
            </div>
            <p className="text-slate-600 dark:text-slate-400">
              Materi refleksi dan Teman Muhasabah bukan layanan medis atau psikologis dan tidak menggantikan dokter, psikolog, psikiater, maupun tenaga profesional lainnya.
            </p>
            <p className="text-slate-600 dark:text-slate-400">
              Apabila Anda mengalami kondisi yang membutuhkan pertolongan profesional, silakan mencari bantuan dari tenaga yang sesuai.
            </p>
          </div>

          {/* Section 3: Name */}
          <div className="space-y-2 pt-2">
            <div className="flex items-center gap-2 font-bold text-amber-900 dark:text-amber-300 text-sm">
              <BookOpen className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>📚 Tentang Nama “1000 Nikmat Allah”</span>
            </div>
            <p className="text-slate-600 dark:text-slate-400">
              Angka 1000 bukan berarti nikmat Allah hanya berjumlah seribu. Allah telah menegaskan:
            </p>
            <blockquote className="bg-amber-100/70 dark:bg-amber-900/40 p-3 rounded-xl border-l-4 border-amber-500 font-serif text-slate-800 dark:text-amber-100 italic my-2">
              “Dan jika kamu menghitung nikmat Allah, niscaya kamu tidak akan mampu menghitungnya.”
              <span className="block text-xs font-sans not-italic font-bold text-amber-900 dark:text-amber-300 mt-1">QS. Ibrahim: 34</span>
            </blockquote>
            <p className="text-slate-600 dark:text-slate-400">
              Angka tersebut digunakan sebagai konsep pembelajaran untuk mengajak kita menyadari sebagian dari begitu banyak nikmat Allah yang tidak mampu kita hitung secara sempurna.
            </p>
          </div>

          {/* Section 4: Principles */}
          <div className="space-y-2 pt-2 border-t border-amber-200/80 dark:border-amber-800/80">
            <div className="flex items-center gap-2 font-bold text-emerald-800 dark:text-emerald-300 text-sm">
              <span>🌱 Prinsip Kami</span>
            </div>
            <p className="text-slate-700 dark:text-slate-300 font-medium">
              Gunakan portal ini sebagai teman untuk mengingat, bukan sebagai satu-satunya tempat mencari ilmu.
            </p>
            <p className="text-slate-600 dark:text-slate-400">
              Semoga apa yang benar di dalamnya memberikan manfaat. Apabila terdapat kekeliruan, kami terbuka terhadap koreksi dan perbaikan.
            </p>
          </div>

          {/* Footer Brand inside disclaimer */}
          <div className="text-center pt-4 border-t border-amber-200 dark:border-amber-800/60">
            <p className="font-serif font-extrabold text-slate-900 dark:text-white text-base">
              🌿 1000 NIKMAT ALLAH
            </p>
            <p className="italic text-xs text-amber-800 dark:text-amber-300 font-medium mb-1">
              Peluklah Nikmatmu Sebelum Menjadi Kenangan
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Media Bantu Tadabbur • Muhasabah • Jurnal Syukur • Pembelajaran
            </p>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-2">
              © 2026 Portal 1000 Nikmat Allah
            </p>
          </div>

        </div>
      )}
    </div>
  );
};
