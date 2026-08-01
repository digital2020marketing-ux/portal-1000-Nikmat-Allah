import React from 'react';

interface AppLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  className?: string;
}

export const AppLogo: React.FC<AppLogoProps> = ({ 
  size = 'md', 
  showText = true,
  className = '' 
}) => {
  const sizeClasses = {
    sm: 'w-8 h-8 rounded-xl',
    md: 'w-10 h-10 sm:w-12 sm:h-12 rounded-2xl',
    lg: 'w-14 h-14 sm:w-16 sm:h-16 rounded-3xl',
    xl: 'w-20 h-20 sm:w-24 sm:h-24 rounded-[2rem]'
  };

  const iconSizes = {
    sm: 'w-5 h-5',
    md: 'w-6 h-6 sm:w-7 sm:h-7',
    lg: 'w-8 h-8 sm:w-10 sm:h-10',
    xl: 'w-12 h-12 sm:w-14 sm:h-14'
  };

  return (
    <div className={`flex items-center gap-2.5 sm:gap-3 group shrink-0 ${className}`}>
      {/* Emblem SVG Badge */}
      <div className={`${sizeClasses[size]} bg-gradient-to-br from-emerald-700 via-teal-800 to-slate-900 p-0.5 shadow-lg shadow-emerald-600/20 group-hover:scale-105 group-hover:shadow-emerald-600/30 transition-all duration-300 relative overflow-hidden flex items-center justify-center border border-amber-400/40`}>
        {/* Decorative background glow */}
        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 via-amber-400/10 to-transparent pointer-events-none" />
        <div className="absolute -top-3 -right-3 w-8 h-8 bg-amber-400/20 rounded-full blur-sm" />

        {/* Custom SVG Logo Mark - Book Only */}
        <svg 
          viewBox="0 0 100 100" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className={`${iconSizes[size]} relative z-10 text-amber-300 drop-shadow-md`}
        >
          {/* Subtle Circular Outer Border Accent */}
          <circle cx="50" cy="50" r="44" stroke="url(#goldGradient)" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.5" />

          {/* Book Shadow / Base Glow */}
          <path 
            d="M50 78C32 72 20 74 15 76V32C20 30 32 28 50 34C68 28 80 30 85 32V76C80 74 68 72 50 78Z" 
            fill="#064E3B" 
            opacity="0.4"
          />

          {/* Hardcover Outer Backing (Emerald & Gold Trim) */}
          <path 
            d="M50 76C32 70 20 72 14 75V29C20 27 32 25 50 31C68 25 80 27 86 29V75C80 72 68 70 50 76Z" 
            fill="url(#goldGradient)" 
          />

          {/* Open Book Left Page */}
          <path 
            d="M48 32.5C32 27 21 28.5 17 30.5V72.5C21 70.5 32 69 48 74.5V32.5Z" 
            fill="#F8FAFC" 
          />

          {/* Open Book Right Page */}
          <path 
            d="M52 32.5C68 27 79 28.5 83 30.5V72.5C79 70.5 68 69 52 74.5V32.5Z" 
            fill="#F1F5F9" 
          />

          {/* Book Spine Center Crease Line */}
          <path 
            d="M50 30V76" 
            stroke="#D97706" 
            strokeWidth="2" 
            strokeLinecap="round" 
          />

          {/* Golden Ribbon Bookmark (Pita Pembatas Buku) */}
          <path 
            d="M50 31V62L54 58L58 62V31" 
            fill="url(#ribbonGradient)" 
            className="drop-shadow-sm"
          />

          {/* Page Lines - Left Page */}
          <line x1="24" y1="40" x2="42" y2="44" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
          <line x1="23" y1="47" x2="42" y2="51" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
          <line x1="24" y1="54" x2="40" y2="58" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
          <line x1="25" y1="61" x2="36" y2="64.5" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />

          {/* Page Lines - Right Page */}
          <line x1="58" y1="44" x2="76" y2="40" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
          <line x1="58" y1="51" x2="77" y2="47" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
          <line x1="60" y1="58" x2="76" y2="54" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
          <line x1="64" y1="64.5" x2="75" y2="61" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />

          {/* Subtle Sparkle on Book Top Right */}
          <path d="M78 20L79 22.5L81.5 23.5L79 24.5L78 27L77 24.5L74.5 23.5L77 22.5L78 20Z" fill="#FDE047" />

          {/* Gradients */}
          <defs>
            <linearGradient id="goldGradient" x1="14" y1="25" x2="86" y2="76" gradientUnits="userSpaceOnUse">
              <stop stopColor="#D97706" />
              <stop offset="0.4" stopColor="#FBBF24" />
              <stop offset="0.8" stopColor="#FDE047" />
              <stop offset="1" stopColor="#B45309" />
            </linearGradient>
            <linearGradient id="ribbonGradient" x1="50" y1="31" x2="58" y2="62" gradientUnits="userSpaceOnUse">
              <stop stopColor="#EF4444" />
              <stop offset="1" stopColor="#B91C1C" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Brand Title Text */}
      {showText && (
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1 sm:gap-2">
            <span className="font-serif font-bold text-slate-800 dark:text-white text-xs sm:text-sm tracking-tight leading-tight break-words">
              <span className="sm:hidden">Peluklah Nikmatmu</span>
              <span className="hidden sm:inline">Peluklah Nikmatmu Sebelum Menjadi Kenangan</span>
            </span>
          </div>
          <p className="text-[10px] sm:text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold leading-tight break-words">
            <span className="sm:hidden">50 Bab & Jurnal AI</span>
            <span className="hidden sm:inline">Jurnal Syukur & Renungan Diri</span>
          </p>
        </div>
      )}
    </div>
  );
};
