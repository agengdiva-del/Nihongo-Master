import React, { useState } from 'react';
import { CheckCircle2, ChevronLeft, RotateCcw, Sparkles, Volume2 } from 'lucide-react';
import { JLPT_QUESTIONS } from '../data/japaneseData';
import { LearningProgressState } from '../types';
import { playChime, speakJapanese } from '../utils/audio';

interface JlptQuizScreenProps {
  progress: LearningProgressState;
  onFinishQuiz: (correctCount: number, totalCount: number) => void;
  onBack: () => void;
}

export const JlptQuizScreen: React.FC<JlptQuizScreenProps> = ({
  progress,
  onFinishQuiz,
  onBack,
}) => {
  const [index, setIndex] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = JLPT_QUESTIONS[index];

  const handleSelect = (optIdx: number) => {
    if (selectedIdx !== null) return;
    setSelectedIdx(optIdx);
    if (optIdx === question.correctIndex) {
      setCorrectCount((c) => c + 1);
      playChime('correct', progress.soundEffectsEnabled);
    } else {
      playChime('wrong', progress.soundEffectsEnabled);
    }
  };

  const handleNext = () => {
    if (index < JLPT_QUESTIONS.length - 1) {
      setIndex((i) => i + 1);
      setSelectedIdx(null);
    } else {
      playChime('success', progress.soundEffectsEnabled);
      onFinishQuiz(correctCount, JLPT_QUESTIONS.length);
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setIndex(0);
    setSelectedIdx(null);
    setCorrectCount(0);
    setFinished(false);
  };

  return (
    <div className="space-y-4 pb-6 max-w-2xl mx-auto">
      <header className="flex items-center justify-between pt-1">
        <button
          type="button"
          onClick={onBack}
          className="w-10 h-10 -ml-2 rounded-full flex items-center justify-center text-[#1E2432] hover:bg-slate-100 cursor-pointer"
          aria-label="Kembali"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <h1 className="text-[18px] font-extrabold text-[#1E2432]">
          Latihan JLPT {progress.targetJlpt}
        </h1>

        <span className="text-xs font-extrabold text-[#DC2626] tabular-nums">
          {index + 1}/{JLPT_QUESTIONS.length}
        </span>
      </header>

      {!finished ? (
        <div className="space-y-4">
          {/* Progress Bar */}
          <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#DC2626] transition-all duration-300"
              style={{ width: `${((index + 1) / JLPT_QUESTIONS.length) * 100}%` }}
            />
          </div>

          <div className="bg-white rounded-[24px] p-6 shadow-sm border border-slate-100 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-orange-600">{question.category}</span>
              <span className="text-xs font-bold text-slate-500 tabular-nums">
                Benar: {correctCount}
              </span>
            </div>

            <p className="text-base font-extrabold text-[#1E2432] leading-snug">
              {question.question}
            </p>

            {question.japanese && (
              <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                <span className="font-jp text-2xl font-bold text-[#1E2432]">
                  {question.japanese}
                </span>
                <button
                  type="button"
                  onClick={() => speakJapanese(question.japanese!, progress.audioSlowMode)}
                  className="w-10 h-10 rounded-full bg-rose-50 text-[#DC2626] flex items-center justify-center cursor-pointer"
                  aria-label="Dengarkan soal"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>
            )}

            <div className="space-y-2.5 pt-1">
              {question.options.map((opt, idx) => {
                const isSelected = selectedIdx === idx;
                const isCorrect = idx === question.correctIndex;
                let style =
                  'bg-white border-slate-200 text-[#1E2432] hover:border-red-300 hover:bg-rose-50/40';
                if (selectedIdx !== null) {
                  if (isCorrect) style = 'bg-emerald-50 border-emerald-500 text-emerald-900';
                  else if (isSelected) style = 'bg-red-50 border-red-500 text-red-900';
                  else style = 'bg-slate-50 border-slate-100 text-slate-400';
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={selectedIdx !== null}
                    onClick={() => handleSelect(idx)}
                    className={`w-full min-h-[50px] rounded-2xl border-2 px-4 py-3 text-left font-jp text-sm font-bold transition-all cursor-pointer ${style}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {selectedIdx !== null && (
              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-3">
                <div className="flex items-center gap-2 text-sm font-bold">
                  <CheckCircle2
                    className={`w-5 h-5 ${
                      selectedIdx === question.correctIndex
                        ? 'text-emerald-600'
                        : 'text-red-600'
                    }`}
                  />
                  <span
                    className={
                      selectedIdx === question.correctIndex
                        ? 'text-emerald-700'
                        : 'text-red-700'
                    }
                  >
                    {selectedIdx === question.correctIndex ? 'Tepat sekali!' : 'Kurang tepat'}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{question.explanation}</p>
                <button
                  type="button"
                  onClick={handleNext}
                  className="w-full h-11 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white font-bold text-sm cursor-pointer"
                >
                  {index < JLPT_QUESTIONS.length - 1 ? 'Soal Berikutnya' : 'Selesaikan Kuis'}
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-[26px] p-7 text-center border border-slate-100 shadow-sm space-y-5">
          <div className="w-16 h-16 mx-auto rounded-full bg-orange-50 flex items-center justify-center">
            <Sparkles className="w-8 h-8 text-orange-500" />
          </div>
          <div>
            <h2 className="text-2xl font-extrabold text-[#1E2432]">Latihan JLPT Selesai!</h2>
            <p className="text-sm text-slate-500 mt-1">
              Skor kamu: <strong className="text-[#1E2432]">{correctCount}</strong> dari{' '}
              {JLPT_QUESTIONS.length} soal benar.
            </p>
          </div>
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-rose-50 text-[#DC2626] font-extrabold text-sm tabular-nums">
            +{correctCount * 10 + 10} XP
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleRestart}
              className="flex-1 h-12 rounded-2xl border border-slate-200 font-bold text-sm text-[#1E2432] flex items-center justify-center gap-2 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Ulangi</span>
            </button>
            <button
              type="button"
              onClick={onBack}
              className="flex-1 h-12 rounded-2xl bg-[#DC2626] hover:bg-[#B91C1C] font-bold text-sm text-white cursor-pointer"
            >
              Selesai
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
