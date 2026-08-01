import React, { useState } from 'react';
import { X, BookOpen, CheckCircle2, Sparkles, HelpCircle, Heart, CheckSquare, FileText, ArrowRight, Lightbulb, Copy } from 'lucide-react';

interface WorksheetGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplySimulation: () => void;
}

export const WorksheetGuideModal: React.FC<WorksheetGuideModalProps> = ({
  isOpen,
  onClose,
  onApplySimulation,
}) => {
  const [activeTab, setActiveTab] = useState<'guide' | 'simulation'>('guide');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-sm overflow-y-auto animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-3xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        
        {/* Header */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 text-white flex items-center justify-center shrink-0">
              <HelpCircle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-serif font-bold leading-tight">
                Panduan & Simulasi Pengisian Worksheet
              </h3>
              <p className="text-xs text-amber-100 font-light">
                Cara mengisi Lembar Jurnal & Renungan Diri untuk Menyadari Nikmat Allah
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all shrink-0"
            title="Tutup Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 px-4 pt-3 shrink-0 gap-2">
          <button
            onClick={() => setActiveTab('guide')}
            className={`flex items-center gap-2 px-4 py-2.5 font-bold text-xs sm:text-sm rounded-t-xl transition-all border-b-2 ${
              activeTab === 'guide'
                ? 'border-amber-600 text-amber-600 dark:text-amber-400 bg-white dark:bg-slate-800 shadow-sm'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>1. Petunjuk Langkah Demi Langkah</span>
          </button>

          <button
            onClick={() => setActiveTab('simulation')}
            className={`flex items-center gap-2 px-4 py-2.5 font-bold text-xs sm:text-sm rounded-t-xl transition-all border-b-2 ${
              activeTab === 'simulation'
                ? 'border-amber-600 text-amber-600 dark:text-amber-400 bg-white dark:bg-slate-800 shadow-sm'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>2. Contoh Simulasi Terisi Nyata</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-8 space-y-6">
          
          {activeTab === 'guide' ? (
            <div className="space-y-6">
              {/* Introduction Card */}
              <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 rounded-2xl p-4 sm:p-5 flex items-start gap-3">
                <Lightbulb className="w-6 h-6 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  <strong className="text-amber-900 dark:text-amber-200 block mb-1">
                    Tujuan Pengisian Worksheet 1000 Nikmat Allah:
                  </strong>
                  Worksheet ini dirancang agar Anda tidak hanya membaca bab materi, tetapi juga langsung mempraktikkan <strong>kesadaran syukur (Gratitude Journaling)</strong> dan <strong>perenungan diri (Muhasabah)</strong> setiap hari secara sistematis.
                </div>
              </div>

              {/* Step 1 */}
              <div className="bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-5 shadow-sm space-y-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-xl bg-amber-500 text-white font-bold text-xs flex items-center justify-center shrink-0">
                    1
                  </span>
                  <h4 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                    Pilih Bab & Isi Identitas & Suasana Hati
                  </h4>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 pl-9 leading-relaxed">
                  Pilih nomor Bab yang sedang Anda pelajari (Bab 1 - 50). Masukkan nama Anda, tanggal hari ini, serta tandai suasana hati Anda (misalnya: <em>Bahagia, Tenang, Semangat, Lelah</em>). Ini membantu melacak kondisi emosional Anda saat bersyukur.
                </p>
              </div>

              {/* Step 2 */}
              <div className="bg-white dark:bg-slate-800/80 border border-blue-200 dark:border-blue-900/60 rounded-2xl p-5 shadow-sm space-y-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-xl bg-blue-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                    2
                  </span>
                  <div className="flex items-center gap-2">
                    <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                    <h4 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                      Bagian 1: 3 Nikmat Yang Saya Sadari
                    </h4>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 pl-9 leading-relaxed">
                  Tuliskan 3 nikmat spesifik yang paling Anda rasakan hari ini. Cobalah sebutkan nikmat yang sederhana namun bermakna (misal: udara segar pagi ini, senyuman anak/keluarga, kelancaran tugas, kelapangan hati, atau nikmat shalat tepat waktu).
                </p>
              </div>

              {/* Step 3 */}
              <div className="bg-white dark:bg-slate-800/80 border border-emerald-200 dark:border-emerald-900/60 rounded-2xl p-5 shadow-sm space-y-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                    3
                  </span>
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-emerald-500" />
                    <h4 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                      Bagian 2: Muhasabah Diri (Perenungan Pertanyaan Bab)
                    </h4>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 pl-9 leading-relaxed">
                  Jawablah 3 pertanyaan refleksif yang telah disesuaikan dengan Bab pilihan Anda. Jawablah secara jujur dan tulus sebagai bahan koreksi dan evaluasi kualitas iman serta ibadah harian.
                </p>
              </div>

              {/* Step 4 */}
              <div className="bg-white dark:bg-slate-800/80 border border-indigo-200 dark:border-indigo-900/60 rounded-2xl p-5 shadow-sm space-y-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-xl bg-indigo-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                    4
                  </span>
                  <div className="flex items-center gap-2">
                    <CheckSquare className="w-4 h-4 text-indigo-500" />
                    <h4 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                      Bagian 3: Tindakan Syukur Saya
                    </h4>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 pl-9 leading-relaxed">
                  Syukur tidak hanya di lisan, tapi diwujudkan melalui perbuatan. Tuliskan komitmen konkret untuk:
                </p>
                <ul className="list-disc pl-14 text-xs sm:text-sm text-slate-600 dark:text-slate-300 space-y-1">
                  <li><strong>Ibadah:</strong> Ibadah wajib/sunnah yang ingin ditingkatkan (misal: Shalat Dhuha, Tadarus Al-Qur'an).</li>
                  <li><strong>Akhlak:</strong> Sikap baik yang ingin diperbaiki (misal: Menahan marah, berkata lembut).</li>
                  <li><strong>Kebaikan:</strong> Aksi sosial/kebajikan (misal: Bersedekah subuh, membantu sesama).</li>
                </ul>
              </div>

              {/* Step 5 */}
              <div className="bg-white dark:bg-slate-800/80 border border-teal-200 dark:border-teal-900/60 rounded-2xl p-5 shadow-sm space-y-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-xl bg-teal-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                    5
                  </span>
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    <h4 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                      Bagian 4: Doa Saya Hari Ini & Simpan/Unduh PDF
                    </h4>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 pl-9 leading-relaxed">
                  Akhiri dengan merangkaikan doa tulus kepada Allah SWT. Klik tombol <strong>Simpan & Siap Dicetak</strong>. Setelah tersimpan, Anda dapat menekan tombol <strong>Unduh PDF</strong> untuk menyimpan dokumen lembar A4 berkualitas tinggi!
                </p>
              </div>

              {/* Call to action */}
              <div className="pt-2 text-center">
                <button
                  onClick={() => setActiveTab('simulation')}
                  className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md hover:from-amber-600 hover:to-orange-700 transition-all inline-flex items-center gap-2"
                >
                  <span>Lihat Contoh Simulasi Terisi Nyata</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Simulation Banner */}
              <div className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white rounded-2xl p-5 shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white/20 text-xs font-bold mb-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    <span>Simulasi Contoh Nyata (Bab 1)</span>
                  </div>
                  <h4 className="font-serif font-bold text-base sm:text-lg">
                    Contoh Isian Worksheet Bab 1: Nikmat Iman dan Islam
                  </h4>
                  <p className="text-xs text-emerald-100 font-light">
                    Anda dapat menyalin contoh jawaban simulasi ini secara otomatis langsung ke dalam Form Pengisian Anda!
                  </p>
                </div>

                <button
                  onClick={() => {
                    onApplySimulation();
                    onClose();
                  }}
                  className="px-5 py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-900 font-bold rounded-xl text-xs sm:text-sm shadow transition-all shrink-0 flex items-center gap-2 active:scale-95"
                >
                  <Copy className="w-4 h-4" />
                  <span>Salin Simulasi ke Form</span>
                </button>
              </div>

              {/* Visual Preview Card of Filled Sample */}
              <div className="border-2 border-amber-500/40 rounded-2xl p-5 sm:p-7 bg-amber-50/20 dark:bg-slate-800/80 space-y-5">
                
                {/* Sample Header */}
                <div className="text-center pb-3 border-b border-amber-500/30">
                  <span className="text-[10px] uppercase font-bold text-amber-800 dark:text-amber-400 tracking-wider block">
                    CONTOH SIMULASI WORKSHEET
                  </span>
                  <div className="inline-block px-3 py-0.5 rounded-full bg-amber-100 dark:bg-amber-900/60 text-amber-900 dark:text-amber-200 font-serif font-bold text-xs my-1">
                    BAB 1
                  </div>
                  <h3 className="font-serif font-bold text-lg text-slate-900 dark:text-white">
                    NIKMAT IMAN DAN ISLAM
                  </h3>
                </div>

                {/* Sample Meta */}
                <div className="bg-white dark:bg-slate-800 p-3 rounded-xl border border-amber-200 dark:border-slate-700 text-xs grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div><strong>👤 Nama:</strong> Abdan Syakura</div>
                  <div><strong>📅 Tanggal:</strong> Hari Ini</div>
                  <div className="col-span-1 sm:col-span-2">
                    <strong>❤️ Perasaan:</strong> <span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-bold">Bahagia</span>
                  </div>
                </div>

                {/* Sample Grid Section 1 & 2 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Section 1 */}
                  <div className="bg-white dark:bg-slate-800 border-2 border-blue-200 dark:border-blue-900/60 rounded-xl p-3 text-xs space-y-2">
                    <div className="flex items-center gap-1.5 font-bold text-blue-900 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 p-1.5 rounded-lg">
                      <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                      <span>1. NIKMAT YANG SAYA SADARI</span>
                    </div>
                    <div>
                      <strong className="text-slate-700 dark:text-slate-300">1. Bersyukur karena:</strong>
                      <p className="p-1.5 bg-slate-50 dark:bg-slate-900 rounded border border-dashed border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 mt-0.5">
                        Diberikan kesehatan dan nikmat bernapas lega pagi ini.
                      </p>
                    </div>
                    <div>
                      <strong className="text-slate-700 dark:text-slate-300">2. Bersyukur karena:</strong>
                      <p className="p-1.5 bg-slate-50 dark:bg-slate-900 rounded border border-dashed border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 mt-0.5">
                        Dapat melaksanakan shalat Subuh berjamaah di masjid.
                      </p>
                    </div>
                    <div>
                      <strong className="text-slate-700 dark:text-slate-300">3. Bersyukur karena:</strong>
                      <p className="p-1.5 bg-slate-50 dark:bg-slate-900 rounded border border-dashed border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 mt-0.5">
                        Keluarga dalam keadaan sehat dan penuh kasih sayang.
                      </p>
                    </div>
                  </div>

                  {/* Section 2 */}
                  <div className="bg-white dark:bg-slate-800 border-2 border-emerald-200 dark:border-emerald-900/60 rounded-xl p-3 text-xs space-y-2">
                    <div className="flex items-center gap-1.5 font-bold text-emerald-900 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 p-1.5 rounded-lg">
                      <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
                      <span>2. MUHASABAH DIRI</span>
                    </div>
                    <div>
                      <strong className="text-slate-700 dark:text-slate-300">• Apakah saya menyadari nikmat iman?</strong>
                      <p className="p-1.5 bg-emerald-50/50 dark:bg-slate-900 rounded border border-dashed border-emerald-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 mt-0.5">
                        Ya, saya sadar hidayah iman adalah karunia terindah dalam hidup saya.
                      </p>
                    </div>
                    <div>
                      <strong className="text-slate-700 dark:text-slate-300">• Apakah shalat & ibadah terjaga?</strong>
                      <p className="p-1.5 bg-emerald-50/50 dark:bg-slate-900 rounded border border-dashed border-emerald-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 mt-0.5">
                        Shalat 5 waktu sudah lancar, ingin meningkatkan shalat sunnah Dhuha.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Sample Grid Section 3 & 4 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Section 3 */}
                  <div className="bg-white dark:bg-slate-800 border-2 border-indigo-200 dark:border-indigo-900/60 rounded-xl p-3 text-xs space-y-2">
                    <div className="flex items-center gap-1.5 font-bold text-indigo-900 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 p-1.5 rounded-lg">
                      <CheckSquare className="w-3.5 h-3.5 text-indigo-600" />
                      <span>3. TINDAKAN SYUKUR SAYA</span>
                    </div>
                    <div>
                      <strong>Ibadah:</strong> Rutin shalat Dhuha 2 rakaat.
                    </div>
                    <div>
                      <strong>Akhlak:</strong> Menahan amarah dan selalu tersenyum.
                    </div>
                    <div>
                      <strong>Kebaikan:</strong> Bersedekah subuh walau sedikit.
                    </div>
                  </div>

                  {/* Section 4 */}
                  <div className="bg-white dark:bg-slate-800 border-2 border-teal-200 dark:border-teal-900/60 rounded-xl p-3 text-xs space-y-2">
                    <div className="flex items-center gap-1.5 font-bold text-teal-900 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60 p-1.5 rounded-lg">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      <span>4. DOA SAYA HARI INI</span>
                    </div>
                    <p className="p-2 bg-teal-50/50 dark:bg-slate-900 rounded border border-dashed border-teal-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 italic">
                      "Ya Allah, jadikanlah hamba pribadi yang senantiasa pandai bersyukur atas nikmat Iman dan Islam, dan wafatkanlah hamba dalam keadaan husnul khatimah. Aamiin."
                    </p>
                  </div>
                </div>

                {/* Bottom Copy Action */}
                <div className="text-center pt-2">
                  <button
                    onClick={() => {
                      onApplySimulation();
                      onClose();
                    }}
                    className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs sm:text-sm shadow-md transition-all inline-flex items-center gap-2 active:scale-95"
                  >
                    <Copy className="w-4 h-4" />
                    <span>✨ Terapkan Contoh Isian Sesuai Tema Bab & Muat ke Form</span>
                  </button>
                </div>

              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-100 dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between shrink-0">
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Worksheet 50 Bab Resmi SmartBook.id
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200 font-semibold rounded-xl text-xs transition-all"
          >
            Tutup Panduan
          </button>
        </div>

      </div>
    </div>
  );
};
