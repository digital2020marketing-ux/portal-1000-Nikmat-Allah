import React, { useState, useEffect } from 'react';
import { Key, Eye, EyeOff, Check, Trash2, ExternalLink, ShieldCheck, HelpCircle, X, Sparkles, AlertCircle, Info } from 'lucide-react';
import { getStoredApiKey, saveStoredApiKey, removeStoredApiKey } from '../utils/storage';

interface ApiKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onKeyChanged?: () => void;
}

export const ApiKeyModal: React.FC<ApiKeyModalProps> = ({ isOpen, onClose, onKeyChanged }) => {
  const [inputKey, setInputKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [savedKey, setSavedKey] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (isOpen) {
      const existing = getStoredApiKey();
      setSavedKey(existing);
      setInputKey(existing);
      setSaveSuccess(false);
      setErrorMsg('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    const trimmed = inputKey.trim();
    if (!trimmed) {
      setErrorMsg('Masukkan API Key Gemini yang valid.');
      return;
    }
    saveStoredApiKey(trimmed);
    setSavedKey(trimmed);
    setSaveSuccess(true);
    setErrorMsg('');
    if (onKeyChanged) onKeyChanged();
    setTimeout(() => {
      setSaveSuccess(false);
    }, 2500);
  };

  const handleRemove = () => {
    removeStoredApiKey();
    setSavedKey('');
    setInputKey('');
    setErrorMsg('');
    setSaveSuccess(false);
    if (onKeyChanged) onKeyChanged();
  };

  const maskKey = (key: string) => {
    if (!key) return '';
    if (key.length <= 10) return '••••••••••••';
    return `${key.slice(0, 6)}••••••••••••${key.slice(-4)}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/80 backdrop-blur-sm animate-fadeIn">
      <div 
        className="bg-white dark:bg-slate-900 rounded-2xl sm:rounded-3xl max-w-xl w-full border border-amber-200/80 dark:border-amber-900/60 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-amber-500/10 dark:from-amber-950/40 dark:to-orange-950/40 px-5 sm:px-6 py-4 border-b border-amber-200/60 dark:border-amber-800/40 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white shadow-md shadow-amber-500/20 shrink-0">
              <Key className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                Pengaturan API Key Gemini
                <span className="text-[10px] uppercase font-bold bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 px-2 py-0.5 rounded-full border border-amber-300 dark:border-amber-700">
                  Opsional
                </span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Aktivasi Fitur AI Editor Kalimat & AI Tafakur
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-all active:scale-95 shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 text-slate-700 dark:text-slate-300 text-sm">
          
          {/* NOTICE BOX: Non-mandatory feature */}
          <div className="bg-emerald-50/90 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 rounded-xl p-4 flex items-start gap-3">
            <Info className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <div className="space-y-1.5 text-xs sm:text-sm">
              <h4 className="font-bold text-emerald-900 dark:text-emerald-200">
                📌 Catatan Penting: API Key Bersifat Fleksibel & Opsional
              </h4>
              <p className="text-emerald-800 dark:text-emerald-300 leading-relaxed">
                Jika Anda <strong>TIDAK</strong> menggunakan fitur <em>AI Editor Kalimat & Bahasa</em> atau <em>AI Tafakur</em>, Anda <strong>TIDAK PERLU mengisi API Key</strong> ini sama sekali.
              </p>
              <p className="text-emerald-700 dark:text-emerald-400 font-medium">
                 Seluruh fitur utama seperti E-Book 50 Bab Nikmat, Audio Playlist Pembahasan, Lembar Jurnal Syukur Manual, Cetak PDF/Worksheet, dan Progress Tracker tetap bekerja 100% GRATIS dan lancar tanpa API Key!
              </p>
            </div>
          </div>

          {/* Current Status */}
          {savedKey ? (
            <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-300/80 dark:border-amber-800/80 rounded-xl p-3.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-amber-900 dark:text-amber-200">
                    API Key Gemini Aktif di Browser Anda
                  </div>
                  <div className="text-xs font-mono text-amber-700 dark:text-amber-400 truncate">
                    {maskKey(savedKey)}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={handleRemove}
                className="inline-flex items-center gap-1 text-xs text-rose-600 dark:text-rose-400 hover:text-rose-700 font-medium bg-rose-50 dark:bg-rose-950/60 px-2.5 py-1.5 rounded-lg border border-rose-200 dark:border-rose-800/60 hover:bg-rose-100 transition-all shrink-0 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Hapus</span>
              </button>
            </div>
          ) : (
            <div className="bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 rounded-xl p-3.5 flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-400">
              <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" />
              <span>Belum ada API Key Gemini tersimpan di browser Anda. Masukkan API Key jika Anda ingin mengaktifkan fitur AI Editor.</span>
            </div>
          )}

          {/* Input API Key Form */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
              Masukkan API Key Gemini
            </label>
            <div className="relative flex items-center">
              <input
                type={showKey ? 'text' : 'password'}
                value={inputKey}
                onChange={(e) => {
                  setInputKey(e.target.value);
                  setErrorMsg('');
                }}
                placeholder="AIzaSy..."
                className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 font-mono text-sm rounded-xl pl-4 pr-10 py-3 border border-slate-300 dark:border-slate-700 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none transition-all shadow-xs"
              />
              <button
                type="button"
                onClick={() => setShowKey(!showKey)}
                className="absolute right-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 transition-colors"
                title={showKey ? 'Sembunyikan Key' : 'Tampilkan Key'}
              >
                {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {errorMsg && (
              <p className="text-xs text-rose-600 font-medium flex items-center gap-1">
                ⚠️ {errorMsg}
              </p>
            )}

            {saveSuccess && (
              <p className="text-xs text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1 animate-fadeIn">
                <Check className="w-4 h-4 text-emerald-600" /> API Key Gemini berhasil disimpan secara lokal!
              </p>
            )}
          </div>

          {/* Guide / Instructions to Get API Key */}
          <div className="bg-gradient-to-br from-amber-500/5 to-orange-500/5 dark:from-amber-950/20 dark:to-orange-950/20 border border-amber-200/80 dark:border-amber-900/40 rounded-2xl p-4 sm:p-4.5 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-xs sm:text-sm text-amber-900 dark:text-amber-200 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                Petunjuk & Cara Mendapatkan API Key Gemini Gratis:
              </h4>
              <a
                href="https://aistudio.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 dark:text-amber-300 hover:underline shrink-0"
              >
                Buka Google AI Studio <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <ol className="space-y-2 text-xs text-slate-600 dark:text-slate-300 list-decimal pl-4 leading-relaxed">
              <li>
                Buka situs <a href="https://aistudio.google.com" target="_blank" rel="noopener noreferrer" className="text-amber-600 dark:text-amber-400 font-semibold underline">aistudio.google.com</a> lalu login menggunakan akun Google / Gmail Anda.
              </li>
              <li>
                Klik tombol <strong className="text-slate-900 dark:text-slate-100">"Get API key"</strong> di pojok kiri atas / samping.
              </li>
              <li>
                Klik <strong className="text-slate-900 dark:text-slate-100">"Create API key"</strong> untuk membuat kunci baru (Gratis tanpa biaya).
              </li>
              <li>
                Salin (copy) kode kunci yang berawalan <code className="bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 px-1 py-0.5 rounded font-mono">AIzaSy...</code>
              </li>
              <li>
                Tempelkan (paste) kode kunci tersebut pada kolom di atas, lalu klik tombol <strong className="text-amber-700 dark:text-amber-300">"Simpan API Key"</strong>.
              </li>
            </ol>

            <div className="flex items-center gap-2 pt-1 border-t border-amber-200/50 dark:border-amber-800/40 text-[11px] text-slate-500 dark:text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>
                <strong>Keamanan Terjamin:</strong> API Key disimpan secara privat hanya di browser lokal Anda (localStorage) dan tidak pernah disimpan di server mana pun.
              </span>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 dark:bg-slate-900 px-5 sm:px-6 py-3.5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-3 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-all cursor-pointer"
          >
            Tutup
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 shadow-md shadow-amber-600/20 active:scale-95 transition-all cursor-pointer flex items-center gap-1.5"
          >
            <Check className="w-4 h-4" />
            <span>Simpan API Key</span>
          </button>
        </div>

      </div>
    </div>
  );
};
