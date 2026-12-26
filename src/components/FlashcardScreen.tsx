import React, { useState } from 'react';
import { Calendar, Check, ChevronLeft, ChevronRight, Volume2 } from 'lucide-react';
import { FLASHCARDS } from '../data/japaneseData';
import { LearningProgressState } from '../types';
import { speakJapanese } from '../utils/audio';
import { FlashcardIllustration } from './SakuraMotifs';

interface FlashcardScreenProps {
  progress: LearningProgressState;
  onToggleMastered: (wordId: string) => void;
  onBack: () => void;
}

const WEEK_DAYS = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

export const FlashcardScreen: React.FC<FlashcardScreenProps> = ({
  progress,
  onToggleMastered,
  onBack,
}) => {
  const [index, setIndex] = useState(0);
  const [showCalendar, setShowCalendar] = useState(false);

  const card = FLASHCARDS[index];
  const isMastered = progress.masteredWords.includes(card.id);

  const goPrev = () => {
    setIndex((prev) => (prev === 0 ? FLASHCARDS.length - 1 : prev - 1));
  };

  const goNext = () => {
    setIndex((prev) => (prev === FLASHCARDS.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="space-y-4 pb-6">
      {/* Top App Bar matching Screen 4 */}
      <header className="relative flex items-center justify-between pt-1">
        <button
          type="button"
          onClick={onBack}
          className="w-10 h-10 -ml-2 rounded-full flex items-center justify-center text-[#1E2432] hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label="Kembali"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <h1 className="text-[18px] font-extrabold text-[#1E2432]">Kosakata Harian</h1>

        <button
          type="button"
          onClick={() => setShowCalendar((v) => !v)}
          className="w-10 h-10 rounded-full bg-white border border-slate-100 shadow-sm flex items-center justify-center text-[#475569] hover:text-[#DC2626] transition-colors cursor-pointer"
          aria-label="Jadwal Streak Mingguan"
        >
          <Calendar className="w-5 h-5" />
        </button>

        {showCalendar && (
          <div className="absolute right-0 top-12 z-30 w-72 bg-white rounded-2xl shadow-xl border border-slate-100 p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-extrabold text-[#1E2432]">
                Streak Belajar Minggu Ini
              </span>
              <span className="text-xs font-bold text-[#DC2626] tabular-nums">
                {progress.streakDays} Hari
              </span>
            </div>
            <div className="grid grid-cols-7 gap-1.5 text-center">
              {WEEK_DAYS.map((day, idx) => {
                const checked = progress.weeklyCheckins[idx] ?? true;
                return (
                  <div key={day} className="flex flex-col items-center gap-1">
                    <span className="text-[10px] font-semibold text-slate-400">{day}</span>
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                        checked
                          ? 'bg-[#DC2626] text-white'
                          : 'bg-slate-100 text-slate-400'
                      }`}
                    >
                      {checked ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left/Center Main Flashcard Stage */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative flex items-center justify-center gap-2 sm:gap-4">
            <button
              type="button"
              onClick={goPrev}
              className="w-10 h-10 rounded-full bg-white/90 hover:bg-white shadow-sm border border-slate-100 flex items-center justify-center text-[#1E2432] shrink-0 cursor-pointer"
              aria-label="Kosakata sebelumnya"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Elevated Vocabulary Card matching Screen 4 */}
            <div className="relative flex-1 max-w-sm bg-white rounded-[26px] p-6 shadow-[0_8px_28px_rgba(15,23,42,0.06)] border border-slate-100 flex flex-col items-center text-center">
              <button
                type="button"
                onClick={() => speakJapanese(card.word, progress.audioSlowMode)}
                className="absolute top-4 right-4 w-11 h-11 rounded-full bg-rose-50 hover:bg-rose-100 text-[#DC2626] flex items-center justify-center transition-colors cursor-pointer"
                aria-label={`Putar pengucapan ${card.romaji}`}
              >
                <Volume2 className="w-5 h-5" />
              </button>

              <span className="self-start text-[11px] font-bold text-slate-400">
                {card.category} {card.kanji ? `· ${card.kanji}` : ''}
              </span>

              <div className="my-3">
                <FlashcardIllustration type={card.illustrationKey} className="w-40 h-40" />
              </div>

              <div className="font-jp text-[34px] font-extrabold text-[#1E2432] leading-tight">
                {card.word}
              </div>
              <div className="mt-1 text-[16px] font-semibold text-[#475569]">
                {card.romaji}
              </div>
              <div className="text-[15px] font-medium text-[#64748B]">
                {card.meaning}
              </div>
            </div>

            <button
              type="button"
              onClick={goNext}
              className="w-10 h-10 rounded-full bg-white/90 hover:bg-white shadow-sm border border-slate-100 flex items-center justify-center text-[#1E2432] shrink-0 cursor-pointer"
              aria-label="Kosakata berikutnya"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Card Counter Pill (1 / 10) */}
          <div className="flex items-center justify-center gap-3">
            <span className="inline-flex items-center px-4 py-1 rounded-full bg-slate-200/75 text-xs font-bold text-[#1E2432] tabular-nums">
              {index + 1} / {FLASHCARDS.length}
            </span>

            <button
              type="button"
              onClick={() => onToggleMastered(card.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                isMastered
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-emerald-300'
              }`}
            >
              <Check className="w-3.5 h-3.5" />
              <span>{isMastered ? 'Sudah Hafal' : 'Tandai Hafal (+10 XP)'}</span>
            </button>
          </div>

          {/* Primary Crimson Audio CTA matching Screen 4 */}
          <button
            type="button"
            onClick={() => speakJapanese(card.word, progress.audioSlowMode)}
            className="w-full h-13 rounded-full bg-[#DC2626] hover:bg-[#B91C1C] active:scale-[0.99] text-white font-bold text-[15px] shadow-lg shadow-red-600/25 flex items-center justify-center gap-2.5 transition-all cursor-pointer"
          >
            <Volume2 className="w-5 h-5" />
            <span>Dengarkan</span>
          </button>
        </div>

        {/* Right / Bottom Section: Contoh Kalimat Card matching Screen 4 */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-[22px] p-5 shadow-[0_4px_16px_rgba(15,23,42,0.04)] border border-slate-100 flex items-center justify-between gap-4">
            <div className="space-y-1.5 min-w-0">
              <h2 className="text-[13px] font-extrabold text-[#1E2432]">
                Contoh Kalimat
              </h2>
              <p className="font-jp text-[18px] font-bold text-[#1E2432] leading-snug">
                {card.sentencePrefix}
                <span className="text-[#DC2626]">{card.sentenceTarget}</span>
                {card.sentenceSuffix}
              </p>
              <p className="text-[13px] text-[#475569]">
                {card.sentenceRomajiPrefix}
                <strong className="font-bold text-[#1E2432]">
                  {card.sentenceRomajiTarget}
                </strong>
                {card.sentenceRomajiSuffix}
              </p>
              <p className="text-[13px] font-medium text-[#64748B]">
                {card.sentenceTranslation}
              </p>
            </div>

            <button
              type="button"
              onClick={() => speakJapanese(card.sentenceFull, progress.audioSlowMode)}
              className="w-11 h-11 rounded-full bg-rose-50 hover:bg-rose-100 text-[#DC2626] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              aria-label="Putar contoh kalimat"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Jump Word Strip */}
          <div className="bg-white rounded-2xl p-4 border border-slate-100 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[#1E2432]">Daftar Kosakata Hari Ini</span>
              <span className="font-semibold text-slate-500 tabular-nums">
                {progress.masteredWords.length}/{FLASHCARDS.length} Hafal
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {FLASHCARDS.map((item, idx) => {
                const active = idx === index;
                const done = progress.masteredWords.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setIndex(idx)}
                    className={`px-3 py-1.5 rounded-xl font-jp text-xs font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#DC2626] text-white'
                        : done
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {item.word}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
