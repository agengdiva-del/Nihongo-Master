import React, { useState } from 'react';
import { Award, Check, Crown, Flame, RotateCcw, Volume2 } from 'lucide-react';
import { BadgeItem, LearningProgressState } from '../types';
import { getLevelInfo } from '../hooks/useLearningProgress';
import { PWAInstallButton } from './PWAInstallButton';

interface ProfileScreenProps {
  progress: LearningProgressState;
  badges: BadgeItem[];
  onUpdateSettings: (
    partial: Partial<
      Pick<
        LearningProgressState,
        'audioSlowMode' | 'soundEffectsEnabled' | 'dailyGoalMinutes' | 'userName'
      >
    >
  ) => void;
  onReopenOnboarding: () => void;
  onResetProgress: () => void;
}

const WEEK_DAYS = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  progress,
  badges,
  onUpdateSettings,
  onReopenOnboarding,
  onResetProgress,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);
  const { level, currentLevelXp, nextLevelXp, rankTitle } = getLevelInfo(progress.xp);

  return (
    <div className="space-y-4 pb-6">
      <header className="pt-1 flex items-center justify-between">
        <h1 className="text-[20px] font-extrabold text-[#1E2432]">Profil Saya</h1>
        <button
          type="button"
          onClick={onReopenOnboarding}
          className="text-xs font-bold text-[#DC2626] hover:underline cursor-pointer"
        >
          Lihat Pengenalan
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Profile Header & XP Progress */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-[24px] p-5 border border-slate-100 shadow-sm space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full overflow-hidden ring-2 ring-rose-100 shrink-0 bg-rose-50">
                <img
                  src="/src/assets/images/sensei_kimono_portrait_1795010834145.jpg"
                  alt="Profil Nihongo Master"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="min-w-0 flex-1">
                <input
                  type="text"
                  value={progress.userName}
                  onChange={(e) => onUpdateSettings({ userName: e.target.value })}
                  aria-label="Nama Pengguna"
                  className="w-full text-lg font-extrabold text-[#1E2432] bg-transparent border-b border-transparent focus:border-red-300 focus:outline-none pb-0.5"
                />
                <p className="text-xs font-semibold text-slate-500 mt-0.5">
                  Level {level} · {rankTitle} · Target JLPT {progress.targetJlpt}
                </p>
              </div>
            </div>

            {/* XP Bar */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-600">Pengalaman (XP)</span>
                <span className="text-[#DC2626] tabular-nums">
                  {currentLevelXp} / {nextLevelXp} XP
                </span>
              </div>
              <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#DC2626] transition-all duration-300"
                  style={{ width: `${(currentLevelXp / nextLevelXp) * 100}%` }}
                />
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-2 pt-1 text-center">
              <div className="rounded-2xl bg-amber-50/70 p-2.5">
                <Flame className="w-4 h-4 text-orange-500 mx-auto" />
                <div className="text-base font-extrabold text-[#1E2432] mt-1 tabular-nums">
                  {progress.streakDays}
                </div>
                <div className="text-[10px] font-semibold text-slate-500">Hari Streak</div>
              </div>
              <div className="rounded-2xl bg-rose-50/70 p-2.5">
                <Crown className="w-4 h-4 text-amber-500 mx-auto" />
                <div className="text-base font-extrabold text-[#1E2432] mt-1 tabular-nums">
                  {progress.xp}
                </div>
                <div className="text-[10px] font-semibold text-slate-500">Total XP</div>
              </div>
              <div className="rounded-2xl bg-emerald-50/70 p-2.5">
                <Award className="w-4 h-4 text-emerald-600 mx-auto" />
                <div className="text-base font-extrabold text-[#1E2432] mt-1 tabular-nums">
                  {badges.filter((b) => b.unlocked).length}/{badges.length}
                </div>
                <div className="text-[10px] font-semibold text-slate-500">Lencana</div>
              </div>
            </div>
          </div>

          {/* 7-Day Streak Bar */}
          <div className="bg-white rounded-[22px] p-4 border border-slate-100 shadow-sm space-y-3">
            <h2 className="text-sm font-extrabold text-[#1E2432]">Aktivitas Minggu Ini</h2>
            <div className="grid grid-cols-7 gap-2 text-center">
              {WEEK_DAYS.map((day, idx) => {
                const active = progress.weeklyCheckins[idx] ?? true;
                return (
                  <div key={day} className="flex flex-col items-center gap-1.5">
                    <span className="text-[11px] font-semibold text-slate-400">{day}</span>
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                        active ? 'bg-[#DC2626] text-white' : 'bg-slate-100 text-slate-400'
                      }`}
                    >
                      {active ? <Check className="w-4 h-4" /> : idx + 1}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Settings & Preferences */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white rounded-[24px] p-5 border border-slate-100 shadow-sm space-y-4">
            <h2 className="text-base font-extrabold text-[#1E2432]">Preferensi Belajar</h2>

            {/* Audio Speed */}
            <div className="flex items-center justify-between gap-4 py-1">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-rose-50 text-[#DC2626] flex items-center justify-center shrink-0">
                  <Volume2 className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#1E2432]">Kecepatan Suara Jepang</p>
                  <p className="text-xs text-slate-500">
                    Mode lambat membantu pemula mendengar suku kata lebih jelas.
                  </p>
                </div>
              </div>

              <div className="flex items-center bg-slate-100 p-1 rounded-xl shrink-0">
                <button
                  type="button"
                  onClick={() => onUpdateSettings({ audioSlowMode: false })}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                    !progress.audioSlowMode
                      ? 'bg-white text-[#1E2432] shadow-sm'
                      : 'text-slate-500'
                  }`}
                >
                  Normal
                </button>
                <button
                  type="button"
                  onClick={() => onUpdateSettings({ audioSlowMode: true })}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                    progress.audioSlowMode
                      ? 'bg-white text-[#DC2626] shadow-sm'
                      : 'text-slate-500'
                  }`}
                >
                  Lambat
                </button>
              </div>
            </div>

            {/* Daily Goal */}
            <div className="flex items-center justify-between gap-4 py-1 border-t border-slate-100 pt-3">
              <div>
                <p className="text-sm font-bold text-[#1E2432]">Target Belajar Harian</p>
                <p className="text-xs text-slate-500">Durasi latihan yang disarankan setiap hari.</p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                {([10, 20, 30] as const).map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => onUpdateSettings({ dailyGoalMinutes: mins })}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold tabular-nums cursor-pointer ${
                      progress.dailyGoalMinutes === mins
                        ? 'bg-[#DC2626] text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {mins}m
                  </button>
                ))}
              </div>
            </div>

            {/* Sound Effects */}
            <div className="flex items-center justify-between gap-4 py-1 border-t border-slate-100 pt-3">
              <div>
                <p className="text-sm font-bold text-[#1E2432]">Efek Suara Gamifikasi</p>
                <p className="text-xs text-slate-500">Nada umpan balik saat menjawab benar atau selesai.</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onUpdateSettings({ soundEffectsEnabled: !progress.soundEffectsEnabled })
                }
                className={`px-4 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                  progress.soundEffectsEnabled
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-slate-100 text-slate-500'
                }`}
              >
                {progress.soundEffectsEnabled ? 'Aktif' : 'Nonaktif'}
              </button>
            </div>
          </div>

          {/* Reset Progress */}
          <div className="bg-white rounded-[22px] p-4 border border-slate-100 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-[#1E2432]">Reset Progres Belajar</p>
              <p className="text-xs text-slate-500">Kembalikan semua XP dan pelajaran ke awal.</p>
            </div>
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-red-50 hover:text-red-700 text-xs font-bold text-slate-700 cursor-pointer shrink-0"
              >
                Reset
              </button>
            ) : (
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-3 py-2 rounded-xl bg-slate-100 text-xs font-bold text-slate-600 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                  }}
                  className="px-3 py-2 rounded-xl bg-[#DC2626] text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Ya, Reset</span>
                </button>
              </div>
            )}
          </div>

          {/* Tentang Aplikasi & Pasang APK/PWA */}
          <div className="bg-white rounded-[22px] p-4 border border-slate-100 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src="/app-logo.png"
                alt="Logo Nihongo Master"
                className="w-11 h-11 rounded-2xl shadow-sm shrink-0"
              />
              <div className="min-w-0">
                <p className="text-sm font-extrabold text-[#1E2432] truncate">
                  Nihongo Master
                </p>
                <p className="text-xs text-slate-500 truncate">
                  Versi 1.0.0 · Siap Android APK & Offline
                </p>
              </div>
            </div>
            <PWAInstallButton />
          </div>
        </div>
      </div>
    </div>
  );
};
