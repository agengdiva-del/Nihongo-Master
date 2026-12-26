export type MainTab = 'beranda' | 'kursus' | 'latihan' | 'progres' | 'profil';

export type CourseCategory = 'hiragana' | 'katakana' | 'kanji' | 'percakapan';

export type WritingScript = 'hiragana' | 'katakana' | 'kanji';

export type JlptLevel = 'N5' | 'N4' | 'N3' | 'N2' | 'N1';

export type SubView =
  | null
  | { type: 'kosakata' }
  | { type: 'jlpt' }
  | { type: 'budaya' };

export interface StrokeHint {
  step: number;
  x: number; // percentage 0-100 inside canvas
  y: number; // percentage 0-100 inside canvas
  arrow: 'right' | 'down' | 'down-left' | 'down-right' | 'up-right' | 'curve';
  tip: string;
}

export interface CharacterItem {
  char: string;
  romaji: string;
  meaning?: string;
  mnemonic: string;
  exampleWord: string;
  exampleRomaji: string;
  exampleMeaning: string;
  strokes: StrokeHint[];
}

export interface LessonQuizQuestion {
  id: string;
  prompt: string;
  targetChar?: string;
  speakText?: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface Lesson {
  id: string;
  number: number;
  category: CourseCategory;
  title: string;
  badgeChar: string;
  badgeColor: string;
  previewText: string;
  description: string;
  xpReward: number;
  items: CharacterItem[];
  quiz: LessonQuizQuestion[];
}

export interface FlashcardItem {
  id: string;
  word: string;
  kanji?: string;
  romaji: string;
  meaning: string;
  category: string;
  illustrationKey:
    | 'inu'
    | 'neko'
    | 'sakura'
    | 'mizu'
    | 'hon'
    | 'ringo'
    | 'sakana'
    | 'tori'
    | 'kuruma'
    | 'ie';
  sentencePrefix: string;
  sentenceTarget: string;
  sentenceSuffix: string;
  sentenceFull: string;
  sentenceRomajiPrefix: string;
  sentenceRomajiTarget: string;
  sentenceRomajiSuffix: string;
  sentenceTranslation: string;
}

export interface JlptQuestion {
  id: string;
  category: 'Kosakata' | 'Huruf' | 'Tata Bahasa' | 'Membaca';
  question: string;
  japanese?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CultureArticle {
  id: string;
  title: string;
  japaneseTitle: string;
  romaji: string;
  summary: string;
  detail: string;
  keyPhrase: string;
  keyPhraseRomaji: string;
  keyPhraseMeaning: string;
  accentBg: string;
}

export interface BadgeItem {
  id: string;
  title: string;
  description: string;
  requirementLabel: string;
  unlocked: boolean;
}

export interface LearningProgressState {
  hasCompletedOnboarding: boolean;
  userName: string;
  xp: number;
  streakDays: number;
  lastStudyDate: string;
  weeklyCheckins: boolean[]; // 7 days Mon-Sun
  targetJlpt: JlptLevel;
  audioSlowMode: boolean;
  soundEffectsEnabled: boolean;
  dailyGoalMinutes: 10 | 20 | 30;
  lessonStars: Record<string, number>; // lessonId -> 1..3
  masteredWords: string[]; // flashcard ids
  practicedChars: string[]; // characters practiced in writing pad
  jlptCorrectCount: number;
  jlptAttemptedCount: number;
}
