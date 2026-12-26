import React, { useState } from 'react';
import {
  Bell,
  BookOpen,
  ChevronRight,
  Crown,
  Flame,
  Layers,
  MessageCircle,
  Volume2,
  X,
} from 'lucide-react';
import { CourseCategory, LearningProgressState, MainTab, SubView } from '../types';
import { DAILY_QUOTES } from '../data/japaneseData';
import { getLevelInfo } from '../hooks/useLearningProgress';
import { speakJapanese } from '../utils/audio';
import { SakuraPetalSvg } from './SakuraMotifs';

interface HomeScreenProps {
  progress: LearningProgressState;
  onNavigateTab: (tab: MainTab, category?: CourseCategory) => void;
  onOpenSubView: (view: SubView) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  progress,
  onNavigateTab,
  onOpenSubView,
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [quoteIdx, setQuoteIdx] = useState(0);

  const { level, rankTitle, currentLevelXp, nextLevelXp } = getLevelInfo(progress.xp);
  const currentQuote = DAILY_QUOTES[quoteIdx];

  const handleCycleQuote = () => {
    setQuoteIdx((prev) => (prev + 1) % DAILY_QUOTES.length);
  };

  return (
    <div className="space-y-4 pb-6">
      {/* Top Header matching Screen 2 */}
      <header className="relative flex items-center justify-between pt-1">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigateTab('profil')}
            className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-rose-100 shadow-sm shrink-0 bg-rose-50 cursor-pointer"
            aria-label="Buka profil"
          >
            <img
              src="/src/assets/images/sensei_kimono_portrait_1795010834145.jpg"
              alt="Avatar Nihongo Master"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
          </button>
          <div>
            <h1 className="font-jp text-[20px] font-extrabold text-[#1E2432] leading-tight">
              こんにちは!
            </h1>
            <p className="text-[13px] font-medium text-[#64748B]">
              Ayo lanjut belajar hari ini!
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowNotifications((v) => !v)}
          className="relative w-11 h-11 rounded-full bg-white shadow-sm border border-slate-100 flex items-center justify-center text-[#1E2432] hover:bg-slate-50 transition-colors cursor-pointer"
          aria-label="Notifikasi belajar"
        >
          <Bell className="w-5 h-5" />
        </button>

        {/* Functional Notification Popover */}
        {showNotifications && (
          <div className="absolute right-0 top-14 z-30 w-72 bg-white rounded-2xl shadow-xl border border-slate-100 p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-bold text-[#1E2432]">Aktivitas & Pengingat</h2>
              <button
                type="button"
                onClick={() => setShowNotifications(false)}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                aria-label="Tutup notifikasi"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2.5 text-xs">
              <div className="p-2.5 rounded-xl bg-amber-50/70 text-slate-700">
                <p className="font-semibold text-amber-900">
                  Streak {progress.streakDays} Hari Aktif
                </p>
                <p className="mt-0.5 text-slate-600">
                  Selesaikan 1 pelajaran atau latihan menulis hari ini untuk menjaga apimu!
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-rose-50/70 text-slate-700">
                <p className="font-semibold text-rose-900">
                  Level {level} · {currentLevelXp}/{nextLevelXp} XP
                </p>
                <p className="mt-0.5 text-slate-600">
                  Butuh {nextLevelXp - currentLevelXp} XP lagi untuk naik ke Level {level + 1}.
                </p>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Two-Column Gamification Cards: Streak & Level */}
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => onNavigateTab('progres')}
          className="flex items-center gap-3 bg-white rounded-2xl p-3.5 shadow-[0_2px_10px_rgba(15,23,42,0.04)] border border-slate-100/80 text-left hover:border-amber-200 transition-colors cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">
            <Flame className="w-6 h-6 text-[#F97316] fill-[#F97316]" />
          </div>
          <div className="min-w-0">
            <div className="text-[20px] font-extrabold text-[#1E2432] leading-none tabular-nums">
              {progress.streakDays}
            </div>
            <div className="mt-1 text-[11px] font-medium text-[#64748B] truncate">
              Hari Berturut-turut!
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab('profil')}
          className="flex items-center gap-3 bg-white rounded-2xl p-3.5 shadow-[0_2px_10px_rgba(15,23,42,0.04)] border border-slate-100/80 text-left hover:border-amber-200 transition-colors cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">
            <Crown className="w-5 h-5 text-[#F59E0B] fill-[#FBBF24]" />
          </div>
          <div className="min-w-0">
            <div className="text-[20px] font-extrabold text-[#1E2432] leading-none tabular-nums">
              Lv. {level}
            </div>
            <div className="mt-1 text-[11px] font-medium text-[#64748B] truncate">
              {rankTitle} · {progress.xp} XP
            </div>
          </div>
        </button>
      </div>

      {/* Desktop 2-Col Wrapper: Quote Card + Menu Belajar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Sakura Daily Quote Banner Card */}
        <div className="lg:col-span-5 relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[#FFF5F7] via-[#FFE9EF] to-[#FFDCE5] p-5 shadow-[0_4px_16px_rgba(244,63,94,0.08)] min-h-[192px] flex items-stretch justify-between">
          {/* Decorative drifting petals */}
          <SakuraPetalSvg className="w-5 h-5 absolute top-3 left-1/2 animate-petal pointer-events-none" />
          <SakuraPetalSvg className="w-4 h-4 absolute bottom-4 left-6 opacity-60 pointer-events-none" />

          <div className="relative z-10 flex flex-col justify-between pr-2 max-w-[60%]">
            <div>
              <span className="text-2xl font-serif leading-none text-[#F43F5E]/60 select-none">
                “
              </span>
              <p className="font-jp text-[16px] sm:text-[17px] font-extrabold text-[#1E2432] leading-snug whitespace-pre-line mt-0.5">
                {currentQuote.jp}
              </p>
              <p className="mt-2.5 text-[12px] leading-relaxed font-medium text-[#475569]">
                {currentQuote.id}
              </p>
            </div>

            <div className="mt-3 flex items-center gap-2">
              <button
                type="button"
                onClick={() => speakJapanese(currentQuote.jp.replace('\n', ''), progress.audioSlowMode)}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#DC2626] bg-white/80 hover:bg-white px-2.5 py-1 rounded-full transition-colors cursor-pointer"
                aria-label="Dengarkan kutipan Jepang"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Dengar</span>
              </button>
              <button
                type="button"
                onClick={handleCycleQuote}
                className="text-[11px] font-semibold text-slate-600 hover:text-slate-900 px-2 py-1 rounded-full transition-colors cursor-pointer"
              >
                Kutipan Lain
              </button>
            </div>
          </div>

          {/* Right Anime Sensei Mentor Portrait */}
          <div className="relative w-[135px] sm:w-[150px] shrink-0 -mr-2 -mb-5 -mt-3 flex items-end justify-end">
            <img
              src="/src/assets/images/sensei_kimono_portrait_1795010834145.jpg"
              alt="Sensei Nihongo Master"
              referrerPolicy="no-referrer"
              className="w-full h-48 object-cover object-top rounded-2xl mix-blend-multiply"
            />
          </div>
        </div>

        {/* Right / Main Section: Menu Belajar 3x2 Colorful Grid */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-[17px] font-extrabold text-[#1E2432]">Menu Belajar</h2>
            <button
              type="button"
              onClick={() => onNavigateTab('kursus', 'hiragana')}
              className="inline-flex items-center gap-0.5 text-[13px] font-semibold text-[#64748B] hover:text-[#DC2626] transition-colors cursor-pointer"
            >
              <span>Lihat Semua</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {/* 1. Hiragana */}
            <button
              type="button"
              onClick={() => onNavigateTab('kursus', 'hiragana')}
              className="group bg-white rounded-2xl p-3.5 shadow-[0_2px_10px_rgba(15,23,42,0.04)] border border-slate-100 flex flex-col items-center gap-2.5 hover:border-red-200 hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#EF4444] shadow-sm shadow-red-500/25 flex items-center justify-center text-white font-jp text-[28px] font-bold group-hover:scale-105 transition-transform">
                あ
              </div>
              <span className="text-[13px] font-bold text-[#1E2432] whitespace-nowrap">
                Hiragana
              </span>
            </button>

            {/* 2. Katakana */}
            <button
              type="button"
              onClick={() => onNavigateTab('kursus', 'katakana')}
              className="group bg-white rounded-2xl p-3.5 shadow-[0_2px_10px_rgba(15,23,42,0.04)] border border-slate-100 flex flex-col items-center gap-2.5 hover:border-blue-200 hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#3B82F6] shadow-sm shadow-blue-500/25 flex items-center justify-center text-white font-jp text-[26px] font-bold group-hover:scale-105 transition-transform">
                ア
              </div>
              <span className="text-[13px] font-bold text-[#1E2432] whitespace-nowrap">
                Katakana
              </span>
            </button>

            {/* 3. Kanji */}
            <button
              type="button"
              onClick={() => onNavigateTab('kursus', 'kanji')}
              className="group bg-white rounded-2xl p-3.5 shadow-[0_2px_10px_rgba(15,23,42,0.04)] border border-slate-100 flex flex-col items-center gap-2.5 hover:border-emerald-200 hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#16A34A] shadow-sm shadow-emerald-600/25 flex items-center justify-center text-white font-jp text-[26px] font-bold group-hover:scale-105 transition-transform">
                木
              </div>
              <span className="text-[13px] font-bold text-[#1E2432] whitespace-nowrap">
                Kanji
              </span>
            </button>

            {/* 4. Percakapan */}
            <button
              type="button"
              onClick={() => onNavigateTab('kursus', 'percakapan')}
              className="group bg-white rounded-2xl p-3.5 shadow-[0_2px_10px_rgba(15,23,42,0.04)] border border-slate-100 flex flex-col items-center gap-2.5 hover:border-purple-200 hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#9333EA] shadow-sm shadow-purple-600/25 flex items-center justify-center text-white group-hover:scale-105 transition-transform">
                <MessageCircle className="w-7 h-7 fill-white/20" />
              </div>
              <span className="text-[13px] font-bold text-[#1E2432] whitespace-nowrap">
                Percakapan
              </span>
            </button>

            {/* 5. JLPT Practice */}
            <button
              type="button"
              onClick={() => onOpenSubView({ type: 'jlpt' })}
              className="group bg-white rounded-2xl p-3.5 shadow-[0_2px_10px_rgba(15,23,42,0.04)] border border-slate-100 flex flex-col items-center gap-2.5 hover:border-orange-200 hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#F97316] shadow-sm shadow-orange-500/25 flex items-center justify-center text-white group-hover:scale-105 transition-transform">
                <BookOpen className="w-7 h-7" />
              </div>
              <span className="text-[12px] sm:text-[13px] font-bold text-[#1E2432] whitespace-nowrap">
                JLPT Practice
              </span>
            </button>

            {/* 6. Flashcard (Kosakata Harian) */}
            <button
              type="button"
              onClick={() => onOpenSubView({ type: 'kosakata' })}
              className="group bg-white rounded-2xl p-3.5 shadow-[0_2px_10px_rgba(15,23,42,0.04)] border border-slate-100 flex flex-col items-center gap-2.5 hover:border-rose-200 hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#F43F5E] shadow-sm shadow-rose-500/25 flex items-center justify-center text-white group-hover:scale-105 transition-transform">
                <Layers className="w-7 h-7" />
              </div>
              <span className="text-[13px] font-bold text-[#1E2432] whitespace-nowrap">
                Flashcard
              </span>
            </button>
          </div>

          {/* Bottom Cultural Banner Card matching Screen 2 */}
          <button
            type="button"
            onClick={() => onOpenSubView({ type: 'budaya' })}
            className="w-full overflow-hidden rounded-2xl bg-gradient-to-r from-sky-50 via-white to-rose-50/70 border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.05)] flex items-center justify-between pr-3 hover:border-rose-200 transition-colors text-left cursor-pointer"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-28 h-[76px] shrink-0 overflow-hidden bg-sky-100">
                <img
                  src="/src/assets/images/torii_sakura_banner_1795010834251.jpg"
                  alt="Gerbang Torii dan pohon sakura"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="py-2 pr-2 min-w-0">
                <h3 className="text-[14px] font-extrabold text-[#1E2432] truncate">
                  Jelajahi Budaya Jepang
                </h3>
                <p className="mt-0.5 text-[12px] text-[#64748B] leading-snug line-clamp-2">
                  Bahasa, budaya, dan lebih banyak lagi menantimu!
                </p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
};
