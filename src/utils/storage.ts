import { JournalEntry, UserProgress } from '../types/nikmat';

const PROGRESS_KEY = 'portal_1000_nikmat_progress';
const JOURNAL_KEY = 'portal_1000_nikmat_journals';

const DEFAULT_PROGRESS: UserProgress = {
  completedChapters: [1, 2], // Default some completed to show interactivity
  listenedAudios: [1],
  downloadedMedia: [],
  streakDays: 3,
  lastVisited: new Date().toISOString()
};

const DEFAULT_JOURNALS: JournalEntry[] = [
  {
    id: 'j-101',
    date: new Date().toISOString().split('T')[0],
    chapterId: 1,
    chapterTitle: "Nikmat Iman dan Islam",
    title: "Syukur atas Ketenangan Hati",
    reflection: "Hari ini saya merenungi betapa beruntungnya dilahirkan dan dibimbing dalam keimanan. Saat mengalami kesulitan pekerjaan, keimanan membuat saya sadar bahwa semua ini adalah proses pendewasaan dari Allah.",
    gratitudeRating: 5,
    tags: ["Iman", "Ketenangan", "Kerja"]
  },
  {
    id: 'j-102',
    date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
    chapterId: 3,
    chapterTitle: "Nikmat Tubuh dan Kesehatan",
    title: "Nikmat Bernapas Tanpa Sesak",
    reflection: "Melihat teman yang sedang memulihkan diri dari sakit, saya sangat bersyukur hari ini bisa berjalan dengan lancar dan menghirup udara pagi dengan bebas.",
    gratitudeRating: 5,
    tags: ["Kesehatan", "Udara", "Syukur"]
  }
];

export function getProgress(): UserProgress {
  try {
    const saved = localStorage.getItem(PROGRESS_KEY);
    if (!saved) {
      saveProgress(DEFAULT_PROGRESS);
      return DEFAULT_PROGRESS;
    }
    return JSON.parse(saved);
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch (e) {
    console.error("Failed to save progress to localStorage", e);
  }
}

export function toggleChapterCompletion(chapterId: number): UserProgress {
  const progress = getProgress();
  const exists = progress.completedChapters.includes(chapterId);
  
  if (exists) {
    progress.completedChapters = progress.completedChapters.filter(id => id !== chapterId);
  } else {
    progress.completedChapters.push(chapterId);
  }
  
  saveProgress(progress);
  return progress;
}

export function markAudioListened(chapterId: number): UserProgress {
  const progress = getProgress();
  if (!progress.listenedAudios.includes(chapterId)) {
    progress.listenedAudios.push(chapterId);
    saveProgress(progress);
  }
  return progress;
}

export function getJournals(): JournalEntry[] {
  try {
    const saved = localStorage.getItem(JOURNAL_KEY);
    if (!saved) {
      saveJournals(DEFAULT_JOURNALS);
      return DEFAULT_JOURNALS;
    }
    return JSON.parse(saved);
  } catch {
    return DEFAULT_JOURNALS;
  }
}

export function saveJournals(entries: JournalEntry[]): void {
  try {
    localStorage.setItem(JOURNAL_KEY, JSON.stringify(entries));
  } catch (e) {
    console.error("Failed to save journals to localStorage", e);
  }
}

export function addJournalEntry(entry: Omit<JournalEntry, 'id'>): JournalEntry[] {
  const journals = getJournals();
  const newEntry: JournalEntry = {
    ...entry,
    id: 'j-' + Math.random().toString(36).substring(2, 9)
  };
  const updated = [newEntry, ...journals];
  saveJournals(updated);
  return updated;
}

export function deleteJournalEntry(id: string): JournalEntry[] {
  const journals = getJournals();
  const updated = journals.filter(j => j.id !== id);
  saveJournals(updated);
  return updated;
}

export function updateJournalEntry(updatedEntry: JournalEntry): JournalEntry[] {
  const journals = getJournals();
  const updated = journals.map(j => j.id === updatedEntry.id ? updatedEntry : j);
  saveJournals(updated);
  return updated;
}

const GEMINI_API_KEY_STORAGE = 'user_gemini_api_key';

export function getStoredApiKey(): string {
  try {
    return localStorage.getItem(GEMINI_API_KEY_STORAGE) || '';
  } catch {
    return '';
  }
}

export function saveStoredApiKey(key: string): void {
  try {
    localStorage.setItem(GEMINI_API_KEY_STORAGE, key.trim());
  } catch (e) {
    console.error("Failed to save API Key to localStorage", e);
  }
}

export function removeStoredApiKey(): void {
  try {
    localStorage.removeItem(GEMINI_API_KEY_STORAGE);
  } catch (e) {
    console.error("Failed to remove API Key from localStorage", e);
  }
}

const SYNCED_CHAPTER_KEY = 'portal_1000_nikmat_synced_chapter_id';

export function getSyncedChapterId(): number {
  try {
    const saved = localStorage.getItem(SYNCED_CHAPTER_KEY);
    const num = Number(saved);
    if (!num || isNaN(num) || num < 1 || num > 50) return 1;
    return num;
  } catch {
    return 1;
  }
}

export function saveSyncedChapterId(id: number): void {
  try {
    if (id >= 1 && id <= 50) {
      localStorage.setItem(SYNCED_CHAPTER_KEY, String(id));
    }
  } catch (e) {
    console.error("Failed to save synced chapter id", e);
  }
}


