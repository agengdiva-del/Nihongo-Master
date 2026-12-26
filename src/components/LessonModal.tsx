import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Sparkles, Star, Volume2, X } from 'lucide-react';
import { Lesson } from '../types';
import { playChime, speakJapanese } from '../utils/audio';

interface LessonModalProps {
  lesson: Lesson;
  audioSlowMode: boolean;
  soundEffectsEnabled: boolean;
  onClose: () => void;
  onComplete: (lessonId: string, stars: number, xpReward: number) => void;
}

export const LessonModal: React.FC<LessonModalProps> = ({
  lesson,
  audioSlowMode,
  soundEffectsEnabled,
  onClose,
  onComplete,
}) => {
  const [phase, setPhase] = useState<'learn' | 'quiz' | 'result'>('learn');
  const [itemIdx, setItemIdx] = useState(0);
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);

  const currentItem = lesson.items[itemIdx];
  const currentQuiz = lesson.quiz[quizIdx];

  const handleNextLearn = () => {
    playChime('tap', soundEffectsEnabled);
    if (itemIdx < lesson.items.length - 1) {
      setItemIdx((i) => i + 1);
    } else {
      setPhase('quiz');
    }
  };

  const handleSelectQuiz = (option: string) => {
    if (selectedOption !== null) return;
    setSelectedOption(option);
    const isCorrect = option === currentQuiz.correctAnswer;
    if (isCorrect) {
      setCorrectCount((c) => c + 1);
      playChime('correct', soundEffectsEnabled);
    } else {
      playChime('wrong', soundEffectsEnabled);
    }
  };

  const handleNextQuiz = () => {
    if (quizIdx < lesson.quiz.length - 1) {
      setQuizIdx((q) => q + 1);
      setSelectedOption(null);
    } else {
      const total = lesson.quiz.length;
      const ratio = correctCount / total;
      const stars = ratio >= 0.9 ? 3 : ratio >= 0.5 ? 2 : 1;
      playChime('success', soundEffectsEnabled);
      onComplete(lesson.id, stars, lesson.xpReward);
      setPhase('result');
    }
  };

  const earnedStars =
    correctCount / lesson.quiz.length >= 0.9
      ? 3
      : correctCount / lesson.quiz.length >= 0.5
      ? 2
      : 1;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`${lesson.title} ${lesson.previewText}`}
    >
      <div className="w-full max-w-lg bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <div>
            <p className="text-xs font-bold text-[#DC2626]">
              {lesson.title} · {phase === 'learn' ? 'Kenali Materi' : phase === 'quiz' ? 'Kuis Singkat' : 'Hasil Belajar'}
            </p>
            <h2 className="font-jp text-base font-extrabold text-[#1E2432]">
              {lesson.previewText}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 cursor-pointer"
            aria-label="Tutup pelajaran"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Phase 1: Learn Characters / Phrases */}
        {phase === 'learn' && currentItem && (
          <div className="p-6 overflow-y-auto space-y-5">
            {/* Step Progress */}
            <div className="flex items-center gap-1.5">
              {lesson.items.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-1.5 flex-1 rounded-full transition-colors ${
                    idx <= itemIdx ? 'bg-[#DC2626]' : 'bg-slate-100'
                  }`}
                />
              ))}
            </div>

            <div className="relative rounded-3xl bg-gradient-to-b from-rose-50/70 to-white border border-rose-100 p-6 text-center">
              <button
                type="button"
                onClick={() => speakJapanese(currentItem.exampleWord || currentItem.char, audioSlowMode)}
                className="absolute top-4 right-4 w-11 h-11 rounded-full bg-[#DC2626] hover:bg-[#B91C1C] text-white flex items-center justify-center shadow-md shadow-red-600/20 cursor-pointer"
                aria-label={`Dengarkan ${currentItem.romaji}`}
              >
                <Volume2 className="w-5 h-5" />
              </button>

              <div className="font-jp text-[76px] leading-none font-bold text-[#1E2432] py-3">
                {currentItem.char}
              </div>
              <div className="text-xl font-extrabold text-[#DC2626] mt-2">
                {currentItem.romaji}
              </div>
              {currentItem.meaning && (
                <div className="text-sm font-semibold text-slate-700 mt-1">
                  Arti: {currentItem.meaning}
                </div>
              )}
            </div>

            <div className="rounded-2xl bg-slate-50 p-4 space-y-2">
              <p className="text-xs font-bold text-slate-500">Cara Mengingat</p>
              <p className="text-sm text-slate-700 leading-relaxed">{currentItem.mnemonic}</p>
            </div>

            <div className="rounded-2xl bg-white border border-slate-100 p-4 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-slate-400">Contoh Kata</p>
                <p className="font-jp text-lg font-bold text-[#1E2432] mt-0.5">
                  {currentItem.exampleWord}{' '}
                  <span className="text-sm font-medium text-slate-500">
                    ({currentItem.exampleRomaji})
                  </span>
                </p>
                <p className="text-xs font-medium text-[#DC2626]">{currentItem.exampleMeaning}</p>
              </div>
              <button
                type="button"
                onClick={() => speakJapanese(currentItem.exampleWord, audioSlowMode)}
                className="w-10 h-10 rounded-full bg-rose-50 hover:bg-rose-100 text-[#DC2626] flex items-center justify-center shrink-0 cursor-pointer"
                aria-label="Putar contoh kata"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleNextLearn}
              className="w-full h-12 rounded-2xl bg-[#DC2626] hover:bg-[#B91C1C] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md shadow-red-600/20 cursor-pointer"
            >
              <span>
                {itemIdx < lesson.items.length - 1 ? 'Huruf Berikutnya' : 'Mulai Kuis Singkat'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Phase 2: Interactive Quiz */}
        {phase === 'quiz' && currentQuiz && (
          <div className="p-6 overflow-y-auto space-y-5">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>
                Soal {quizIdx + 1} dari {lesson.quiz.length}
              </span>
              <span className="tabular-nums text-[#DC2626] font-bold">
                Skor: {correctCount}/{lesson.quiz.length}
              </span>
            </div>

            <div className="rounded-2xl bg-slate-50 p-5 text-center space-y-3">
              <p className="text-base font-bold text-[#1E2432]">{currentQuiz.prompt}</p>
              {currentQuiz.targetChar && (
                <div className="flex items-center justify-center gap-3">
                  <span className="font-jp text-5xl font-extrabold text-[#1E2432]">
                    {currentQuiz.targetChar}
                  </span>
                  {currentQuiz.speakText && (
                    <button
                      type="button"
                      onClick={() => speakJapanese(currentQuiz.speakText!, audioSlowMode)}
                      className="w-10 h-10 rounded-full bg-rose-100 text-[#DC2626] flex items-center justify-center cursor-pointer"
                      aria-label="Putar audio soal"
                    >
                      <Volume2 className="w-5 h-5" />
                    </button>
                  )}
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              {currentQuiz.options.map((opt) => {
                const isSelected = selectedOption === opt;
                const isCorrect = opt === currentQuiz.correctAnswer;
                let style =
                  'bg-white border-slate-200 text-[#1E2432] hover:border-red-300 hover:bg-rose-50/40';
                if (selectedOption !== null) {
                  if (isCorrect) {
                    style = 'bg-emerald-50 border-emerald-500 text-emerald-900';
                  } else if (isSelected) {
                    style = 'bg-red-50 border-red-500 text-red-900';
                  } else {
                    style = 'bg-slate-50 border-slate-100 text-slate-400';
                  }
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={selectedOption !== null}
                    onClick={() => handleSelectQuiz(opt)}
                    className={`min-h-[56px] rounded-2xl border-2 px-4 py-3 font-jp text-lg font-bold transition-all cursor-pointer ${style}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {selectedOption !== null && (
              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-3">
                <div className="flex items-center gap-2 text-sm font-bold">
                  <CheckCircle2
                    className={`w-5 h-5 ${
                      selectedOption === currentQuiz.correctAnswer
                        ? 'text-emerald-600'
                        : 'text-red-600'
                    }`}
                  />
                  <span
                    className={
                      selectedOption === currentQuiz.correctAnswer
                        ? 'text-emerald-700'
                        : 'text-red-700'
                    }
                  >
                    {selectedOption === currentQuiz.correctAnswer
                      ? 'Benar! Hebat!'
                      : `Kurang tepat. Jawaban: ${currentQuiz.correctAnswer}`}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {currentQuiz.explanation}
                </p>
                <button
                  type="button"
                  onClick={handleNextQuiz}
                  className="w-full h-11 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white font-bold text-sm cursor-pointer"
                >
                  {quizIdx < lesson.quiz.length - 1 ? 'Soal Berikutnya' : 'Lihat Hasil'}
                </button>
              </div>
            )}
          </div>
        )}

        {/* Phase 3: Lesson Complete Celebration */}
        {phase === 'result' && (
          <div className="p-7 text-center space-y-5">
            <div className="w-16 h-16 mx-auto rounded-full bg-amber-50 flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-amber-500" />
            </div>

            <div>
              <h3 className="text-2xl font-extrabold text-[#1E2432]">
                Sugoi! Pelajaran Selesai
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                Kamu menjawab benar {correctCount} dari {lesson.quiz.length} soal.
              </p>
            </div>

            <div className="flex items-center justify-center gap-2 py-2">
              {[1, 2, 3].map((s) => (
                <Star
                  key={s}
                  className={`w-10 h-10 ${
                    s <= earnedStars
                      ? 'text-[#F59E0B] fill-[#FBBF24]'
                      : 'text-slate-200 fill-slate-100'
                  }`}
                />
              ))}
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-50 text-[#DC2626] font-extrabold text-sm tabular-nums">
              +{lesson.xpReward} XP Didapatkan
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-full h-12 rounded-2xl bg-[#DC2626] hover:bg-[#B91C1C] text-white font-bold text-sm cursor-pointer"
            >
              Kembali ke Daftar Kursus
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
