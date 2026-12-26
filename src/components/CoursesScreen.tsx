import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Lock, Star } from 'lucide-react';
import { CourseCategory, LearningProgressState, Lesson } from '../types';
import { COURSE_METADATA, LESSONS } from '../data/japaneseData';
import { DarumaIllustration, SakuraBranchCorner, ToriiIcon } from './SakuraMotifs';
import { LessonModal } from './LessonModal';

interface CoursesScreenProps {
  activeCategory: CourseCategory;
  onChangeCategory: (category: CourseCategory) => void;
  progress: LearningProgressState;
  isLessonUnlocked: (lessonId: string) => boolean;
  onCompleteLesson: (lessonId: string, stars: number, xpReward: number) => void;
  onBack: () => void;
  onOpenCulture: () => void;
}

const CATEGORIES: { id: CourseCategory; label: string }[] = [
  { id: 'hiragana', label: 'Hiragana' },
  { id: 'katakana', label: 'Katakana' },
  { id: 'kanji', label: 'Kanji' },
  { id: 'percakapan', label: 'Percakapan' },
];

export const CoursesScreen: React.FC<CoursesScreenProps> = ({
  activeCategory,
  onChangeCategory,
  progress,
  isLessonUnlocked,
  onCompleteLesson,
  onBack,
  onOpenCulture,
}) => {
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [lockedHint, setLockedHint] = useState<string | null>(null);

  const meta = COURSE_METADATA[activeCategory];
  const categoryLessons = LESSONS.filter((l) => l.category === activeCategory);

  // Determine the next recommended lesson to continue
  const continueLesson =
    categoryLessons.find(
      (l) => isLessonUnlocked(l.id) && (progress.lessonStars[l.id] || 0) === 0
    ) ||
    categoryLessons.find((l) => isLessonUnlocked(l.id)) ||
    categoryLessons[0];

  const handleLessonClick = (lesson: Lesson) => {
    if (!isLessonUnlocked(lesson.id)) {
      setLockedHint(`Selesaikan Pelajaran ${lesson.number - 1} terlebih dahulu untuk membuka Pelajaran ${lesson.number}.`);
      window.setTimeout(() => setLockedHint(null), 3000);
      return;
    }
    setActiveLesson(lesson);
  };

  return (
    <div className="space-y-4 pb-24 lg:pb-8">
      {/* Top App Bar matching Screen 3 */}
      <header className="flex items-center justify-between pt-1">
        <button
          type="button"
          onClick={onBack}
          className="w-10 h-10 -ml-2 rounded-full flex items-center justify-center text-[#1E2432] hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label="Kembali ke Beranda"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <h1 className="text-[18px] font-extrabold text-[#1E2432]">Kursus</h1>

        <button
          type="button"
          onClick={onOpenCulture}
          className="w-10 h-10 rounded-full bg-rose-50 hover:bg-rose-100 flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Jelajahi Budaya Jepang"
          title="Jelajahi Budaya Jepang"
        >
          <ToriiIcon className="w-6 h-6" />
        </button>
      </header>

      {/* Category Filter Tabs */}
      <div
        className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5"
        role="tablist"
        aria-label="Kategori kursus"
      >
        {CATEGORIES.map((cat) => {
          const active = cat.id === activeCategory;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChangeCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-[13px] font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                active
                  ? 'bg-[#DC2626] text-white shadow-sm shadow-red-600/25'
                  : 'bg-white text-[#475569] border border-slate-100 hover:bg-slate-50'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Category Hero Card matching Screen 3 (Sakura + Daruma) */}
      <div
        className={`relative overflow-hidden rounded-[22px] bg-gradient-to-br ${meta.badgeBg} p-5 border border-rose-100/80 shadow-[0_2px_12px_rgba(244,63,94,0.06)] flex items-center justify-between min-h-[124px]`}
      >
        <SakuraBranchCorner className="w-28 h-28 absolute -top-2 -right-2 opacity-80 pointer-events-none" />

        <div className="relative z-10 pr-4 max-w-[70%]">
          <h2 className="text-[22px] font-extrabold text-[#DC2626] leading-tight">
            {meta.title}
          </h2>
          <p className="mt-1.5 text-[13px] leading-relaxed font-medium text-[#475569] whitespace-pre-line">
            {meta.subtitle}
          </p>
        </div>

        <div className="relative z-10 shrink-0 self-end -mb-1">
          <DarumaIllustration className="w-16 h-16 drop-shadow-sm" />
        </div>
      </div>

      {/* Locked Lesson Hint Banner */}
      {lockedHint && (
        <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-2.5 text-xs font-semibold text-amber-900">
          {lockedHint}
        </div>
      )}

      {/* Lesson List Rows matching Screen 3 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {categoryLessons.map((lesson) => {
          const unlocked = isLessonUnlocked(lesson.id);
          const stars = progress.lessonStars[lesson.id] || 0;

          return (
            <button
              key={lesson.id}
              type="button"
              onClick={() => handleLessonClick(lesson)}
              className={`w-full rounded-2xl bg-white p-3.5 shadow-[0_2px_10px_rgba(15,23,42,0.04)] border border-slate-100 flex items-center justify-between gap-3 text-left transition-all cursor-pointer ${
                unlocked
                  ? 'hover:border-rose-200 hover:shadow-md'
                  : 'opacity-75 bg-slate-50/70'
              }`}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center font-jp text-[22px] font-bold text-white shrink-0 shadow-sm"
                  style={{
                    backgroundColor: unlocked ? lesson.badgeColor : '#CBD5E1',
                  }}
                >
                  {lesson.badgeChar}
                </div>

                <div className="min-w-0">
                  <div className="text-[15px] font-extrabold text-[#1E2432] leading-snug">
                    {lesson.title}
                  </div>
                  <div className="font-jp text-[13px] font-medium text-[#64748B] truncate mt-0.5">
                    {lesson.previewText}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {unlocked ? (
                  <div className="flex items-center gap-0.5" aria-label={`${stars} dari 3 bintang`}>
                    {[1, 2, 3].map((s) => (
                      <Star
                        key={s}
                        className={`w-4 h-4 ${
                          s <= stars
                            ? 'text-[#DC2626] fill-[#DC2626]'
                            : 'text-slate-300 fill-slate-200'
                        }`}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                    <Lock className="w-4 h-4" />
                  </div>
                )}
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Bottom Sticky Primary CTA matching Screen 3 */}
      {continueLesson && (
        <div className="pt-2">
          <button
            type="button"
            onClick={() => setActiveLesson(continueLesson)}
            className="w-full h-14 rounded-full bg-[#DC2626] hover:bg-[#B91C1C] active:scale-[0.99] text-white font-bold text-[15px] shadow-lg shadow-red-600/25 flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <span>
              Lanjutkan Belajar · {continueLesson.title} ({continueLesson.badgeChar})
            </span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Interactive Lesson & Mini-Quiz Modal */}
      {activeLesson && (
        <LessonModal
          lesson={activeLesson}
          audioSlowMode={progress.audioSlowMode}
          soundEffectsEnabled={progress.soundEffectsEnabled}
          onClose={() => setActiveLesson(null)}
          onComplete={(lessonId, stars, xpReward) => {
            onCompleteLesson(lessonId, stars, xpReward);
          }}
        />
      )}
    </div>
  );
};
