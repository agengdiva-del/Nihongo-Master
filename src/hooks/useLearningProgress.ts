import { useEffect, useState } from 'react';
import { BadgeItem, JlptLevel, LearningProgressState } from '../types';
import { FLASHCARDS, LESSONS } from '../data/japaneseData';

const STORAGE_KEY = 'nihongo_master_progress_v1';

const DEFAULT_PROGRESS: LearningProgressState = {
  hasCompletedOnboarding: false,
  userName: 'Pelajar Pemula',
  xp: 245,
  streakDays: 7,
  lastStudyDate: new Date().toISOString().slice(0, 10),
  weeklyCheckins: [true, true, true, true, true, true, true],
  targetJlpt: 'N5',
  audioSlowMode: false,
  soundEffectsEnabled: true,
  dailyGoalMinutes: 10,
  lessonStars: {
    'hira-1': 3,
    'hira-2': 2,
    'kata-1': 3,
    'kanji-1': 2,
    'conv-1': 3,
  },
  masteredWords: ['fc-1', 'fc-2', 'fc-3'],
  practicedChars: ['あ', 'い', 'う'],
  jlptCorrectCount: 8,
  jlptAttemptedCount: 10,
};

export function getLevelInfo(xp: number) {
  const xpPerLevel = 100;
  const level = Math.floor(xp / xpPerLevel) + 1;
  const currentLevelXp = xp % xpPerLevel;
  const nextLevelXp = xpPerLevel;
  const rankTitle =
    level <= 3
      ? 'Pemula'
      : level <= 6
      ? 'Pelajar'
      : level <= 10
      ? 'Mahir'
      : 'Master';

  return { level, currentLevelXp, nextLevelXp, rankTitle };
}

export function useLearningProgress() {
  const [progress, setProgress] = useState<LearningProgressState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_PROGRESS, ...JSON.parse(saved) };
      }
    } catch {
      // Fallback to default
    }
    return DEFAULT_PROGRESS;
  });

  const [toast, setToast] = useState<{ message: string; xp?: number } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const showToast = (message: string, xp?: number) => {
    setToast({ message, xp });
    window.setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 2800);
  };

  const completeOnboarding = () => {
    setProgress((prev) => ({ ...prev, hasCompletedOnboarding: true }));
  };

  const reopenOnboarding = () => {
    setProgress((prev) => ({ ...prev, hasCompletedOnboarding: false }));
  };

  const getTodayIndex = () => (new Date().getDay() + 6) % 7;

  const markTodayCheckin = (checkins: boolean[]) => {
    const next = [...checkins];
    next[getTodayIndex()] = true;
    return next;
  };

  const awardXp = (amount: number, reason: string) => {
    setProgress((prev) => {
      const today = new Date().toISOString().slice(0, 10);
      const streakBump = prev.lastStudyDate !== today ? 1 : 0;
      return {
        ...prev,
        xp: prev.xp + amount,
        streakDays: prev.streakDays + streakBump,
        lastStudyDate: today,
        weeklyCheckins: markTodayCheckin(prev.weeklyCheckins),
      };
    });
    showToast(reason, amount);
  };

  const completeLesson = (lessonId: string, stars: number, xpReward: number) => {
    const existingStars = progress.lessonStars[lessonId] || 0;
    const bonusXp = existingStars === 0 ? xpReward : Math.round(xpReward * 0.4);
    setProgress((prev) => {
      const currentStars = prev.lessonStars[lessonId] || 0;
      const newStars = Math.max(currentStars, stars);
      const actualBonus = currentStars === 0 ? xpReward : Math.round(xpReward * 0.4);
      const today = new Date().toISOString().slice(0, 10);
      const streakBump = prev.lastStudyDate !== today ? 1 : 0;
      return {
        ...prev,
        xp: prev.xp + actualBonus,
        streakDays: prev.streakDays + streakBump,
        lastStudyDate: today,
        weeklyCheckins: markTodayCheckin(prev.weeklyCheckins),
        lessonStars: {
          ...prev.lessonStars,
          [lessonId]: newStars,
        },
      };
    });
    showToast(`Pelajaran selesai! (${stars}★)`, bonusXp);
  };

  const toggleMasteredWord = (wordId: string) => {
    const already = progress.masteredWords.includes(wordId);
    setProgress((prev) => {
      const exists = prev.masteredWords.includes(wordId);
      if (exists) {
        return {
          ...prev,
          masteredWords: prev.masteredWords.filter((id) => id !== wordId),
        };
      }
      const today = new Date().toISOString().slice(0, 10);
      const streakBump = prev.lastStudyDate !== today ? 1 : 0;
      return {
        ...prev,
        xp: prev.xp + 10,
        streakDays: prev.streakDays + streakBump,
        lastStudyDate: today,
        weeklyCheckins: markTodayCheckin(prev.weeklyCheckins),
        masteredWords: [...prev.masteredWords, wordId],
      };
    });
    if (!already) {
      showToast('Kosakata ditandai hafal!', 10);
    }
  };

  const recordPracticedChar = (char: string) => {
    const isNew = !progress.practicedChars.includes(char);
    const xpGain = isNew ? 15 : 5;
    setProgress((prev) => {
      const charIsNew = !prev.practicedChars.includes(char);
      const actualXp = charIsNew ? 15 : 5;
      const today = new Date().toISOString().slice(0, 10);
      const streakBump = prev.lastStudyDate !== today ? 1 : 0;
      return {
        ...prev,
        xp: prev.xp + actualXp,
        streakDays: prev.streakDays + streakBump,
        lastStudyDate: today,
        weeklyCheckins: markTodayCheckin(prev.weeklyCheckins),
        practicedChars: charIsNew ? [...prev.practicedChars, char] : prev.practicedChars,
      };
    });
    showToast(`Latihan menulis "${char}" selesai!`, xpGain);
  };

  const recordJlptQuiz = (correctCount: number, totalCount: number) => {
    const xpGain = correctCount * 10 + 10;
    setProgress((prev) => {
      const today = new Date().toISOString().slice(0, 10);
      const streakBump = prev.lastStudyDate !== today ? 1 : 0;
      return {
        ...prev,
        xp: prev.xp + xpGain,
        streakDays: prev.streakDays + streakBump,
        lastStudyDate: today,
        weeklyCheckins: markTodayCheckin(prev.weeklyCheckins),
        jlptCorrectCount: prev.jlptCorrectCount + correctCount,
        jlptAttemptedCount: prev.jlptAttemptedCount + totalCount,
      };
    });
    showToast(`Kuis JLPT selesai! ${correctCount}/${totalCount} benar`, xpGain);
  };

  const setTargetJlpt = (targetJlpt: JlptLevel) => {
    setProgress((prev) => ({ ...prev, targetJlpt }));
    showToast(`Target JLPT diubah ke ${targetJlpt}`);
  };

  const updateSettings = (
    partial: Partial<Pick<LearningProgressState, 'audioSlowMode' | 'soundEffectsEnabled' | 'dailyGoalMinutes' | 'userName'>>
  ) => {
    setProgress((prev) => ({ ...prev, ...partial }));
  };

  const resetProgress = () => {
    setProgress({ ...DEFAULT_PROGRESS, hasCompletedOnboarding: true });
    showToast('Progres belajar direset ke awal');
  };

  // Derived metrics for Progres Belajar & Kursus
  const isLessonUnlocked = (lessonId: string): boolean => {
    const lesson = LESSONS.find((l) => l.id === lessonId);
    if (!lesson) return false;
    if (lesson.number === 1) return true;
    const prevLesson = LESSONS.find(
      (l) => l.category === lesson.category && l.number === lesson.number - 1
    );
    if (!prevLesson) return true;
    return (progress.lessonStars[prevLesson.id] || 0) > 0;
  };

  const completedHiragana = LESSONS.filter(
    (l) => l.category === 'hiragana' && (progress.lessonStars[l.id] || 0) > 0
  ).length;
  const totalHiragana = LESSONS.filter((l) => l.category === 'hiragana').length;

  const completedKatakana = LESSONS.filter(
    (l) => l.category === 'katakana' && (progress.lessonStars[l.id] || 0) > 0
  ).length;
  const totalKatakana = LESSONS.filter((l) => l.category === 'katakana').length;

  const completedKanji = LESSONS.filter(
    (l) => l.category === 'kanji' && (progress.lessonStars[l.id] || 0) > 0
  ).length;
  const totalKanji = LESSONS.filter((l) => l.category === 'kanji').length;

  const completedConv = LESSONS.filter(
    (l) => l.category === 'percakapan' && (progress.lessonStars[l.id] || 0) > 0
  ).length;
  const totalConv = LESSONS.filter((l) => l.category === 'percakapan').length;

  const totalCompletedLessons =
    completedHiragana + completedKatakana + completedKanji + completedConv;
  const totalLessonsCount = LESSONS.length;

  // Weighted overall completion percentage (aligned cleanly around ~62% as user grows)
  const overallPercentage = Math.min(
    100,
    Math.round(
      ((totalCompletedLessons / totalLessonsCount) * 0.55 +
        (progress.masteredWords.length / FLASHCARDS.length) * 0.25 +
        Math.min(1, progress.practicedChars.length / 10) * 0.2) *
        100
    )
  );

  const jlptTargetPercent = Math.min(
    100,
    Math.round(
      ((totalCompletedLessons * 4 + progress.jlptCorrectCount + progress.masteredWords.length) /
        42) *
        100
    )
  );

  const badges: BadgeItem[] = [
    {
      id: 'badge-streak',
      title: 'Api Semangat',
      description: 'Belajar 7 hari berturut-turut',
      requirementLabel: `${progress.streakDays}/7 hari`,
      unlocked: progress.streakDays >= 7,
    },
    {
      id: 'badge-hira',
      title: 'Pemula Hiragana',
      description: 'Selesaikan Pelajaran 1 & 2 Hiragana',
      requirementLabel: `${Math.min(2, completedHiragana)}/2 pelajaran`,
      unlocked: completedHiragana >= 2,
    },
    {
      id: 'badge-calligraphy',
      title: 'Kaligrafer Muda',
      description: 'Latih menulis 5 karakter Jepang',
      requirementLabel: `${Math.min(5, progress.practicedChars.length)}/5 huruf`,
      unlocked: progress.practicedChars.length >= 5,
    },
    {
      id: 'badge-vocab',
      title: 'Kolektor Kosakata',
      description: 'Hafalkan 5 kosakata harian',
      requirementLabel: `${Math.min(5, progress.masteredWords.length)}/5 kata`,
      unlocked: progress.masteredWords.length >= 5,
    },
    {
      id: 'badge-jlpt',
      title: 'Pejuang JLPT',
      description: 'Jawab benar 10 soal latihan JLPT',
      requirementLabel: `${Math.min(10, progress.jlptCorrectCount)}/10 soal`,
      unlocked: progress.jlptCorrectCount >= 10,
    },
    {
      id: 'badge-master',
      title: 'Penjelajah Budaya',
      description: 'Capai Level 5 di Nihongo Master',
      requirementLabel: `Lv. ${getLevelInfo(progress.xp).level}/5`,
      unlocked: getLevelInfo(progress.xp).level >= 5,
    },
  ];

  return {
    progress,
    toast,
    completeOnboarding,
    reopenOnboarding,
    awardXp,
    completeLesson,
    toggleMasteredWord,
    recordPracticedChar,
    recordJlptQuiz,
    setTargetJlpt,
    updateSettings,
    resetProgress,
    isLessonUnlocked,
    stats: {
      completedHiragana,
      totalHiragana,
      completedKatakana,
      totalKatakana,
      completedKanji,
      totalKanji,
      completedConv,
      totalConv,
      overallPercentage,
      jlptTargetPercent,
      badges,
    },
  };
}
