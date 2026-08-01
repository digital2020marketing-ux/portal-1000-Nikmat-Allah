export interface MediaLinks {
  ebook: string;
  slide?: string;
  audio: string;
  jurnal: string;
}

export interface Chapter {
  id: number;          // 1 to 50
  bagianId: number;    // 1 to 10
  bagianTitle: string; // e.g. "BAGIAN I : NIKMAT KEIMANAN, KEHIDUPAN, DAN DIRI MANUSIA"
  title: string;       // e.g. "Nikmat Iman dan Islam"
  range: string;       // e.g. "Nikmat ke-1 sampai dengan Nikmat ke-20"
  startNikmat: number; // e.g. 1
  endNikmat: number;   // e.g. 20
  description: string; // Brief summary or reflective question for this chapter
  media: MediaLinks;
}

export interface Bagian {
  id: number;
  title: string;
  subtitle: string;
  chapterRange: string;
  color: string;
  badgeBg: string;
  badgeText: string;
  iconName: string;
}

export interface JournalEntry {
  id: string;
  date: string;
  chapterId?: number;
  chapterTitle?: string;
  title: string;
  reflection: string;
  gratitudeRating: number; // 1 to 5
  tags: string[];
  worksheetData?: {
    name: string;
    dateStr: string;
    mood: string; // e.g. "Tenang", "Bahagia", "Semangat", "Lelah", "Sedih", "Penuh Harapan"
    nikmat1: string;
    nikmat2: string;
    nikmat3: string;
    muhasabahQ1: string;
    muhasabahA1: string;
    muhasabahQ2: string;
    muhasabahA2: string;
    muhasabahQ3: string;
    muhasabahA3: string;
    ibadah: string;
    akhlak: string;
    kebaikan: string;
    status: 'Sudah dilakukan' | 'Sedang dibiasakan' | 'Perlu dilanjutkan' | string;
    doa: string;
    quote?: string;
  };
}

export interface UserProgress {
  completedChapters: number[];
  listenedAudios: number[];
  downloadedMedia: string[]; // e.g. "ebook-1", "jurnal-5"
  streakDays: number;
  lastVisited: string;
}

export type ActiveTab = 'beranda' | 'ebook' | 'slide' | 'jurnal' | 'audio' | 'printable' | 'ai-tafakur' | 'katalog' | 'panduan';
