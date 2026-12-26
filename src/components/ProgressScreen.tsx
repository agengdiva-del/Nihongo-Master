import React, { useState } from 'react';
import { BarChart3, Check, ChevronLeft, ChevronRight, Trophy, X } from 'lucide-react';
import { BadgeItem, JlptLevel, LearningProgressState } from '../types';
import { SakuraPetalSvg } from './SakuraMotifs';

interface ProgressScreenProps {
  progress: LearningProgressState;
  stats: {
    completedHiragana: number;
    totalHiragana: number;
    completedKatakana: number;
    totalKatakana: number;
    completedKanji: number;
    totalKanji: number;
    completedConv: number;
    totalConv: number;
    overallPercentage: number;
    jlptTargetPercent: number;
    badges: BadgeItem[];
  };
  onChangeTargetJlpt: (level: JlptLevel) => void;
  onOpenJlptPractice: () => void;
  onBack: () => void;
}

type ProgressTab = 'keseluruhan' | 'jlpt' | 'keterampilan';

const JLPT_LEVELS: { level: JlptLevel; desc: string }[] = [
  { level: 'N5', desc: 'Tingkat Pemula Dasar (800 kosakata, 100 kanji)' },
  { level: 'N4', desc: 'Tingkat Pemula Lanjut (1.500 kosakata, 300 kanji)' },
  { level: 'N3', desc: 'Tingkat Menengah (3.700 kosakata, 650 kanji)' },
  { level: 'N2', desc: 'Tingkat Menengah Atas (6.000 kosakata, 1.000 kanji)' },
  { level: 'N1', desc: 'Tingkat Mahir (10.000 kosakata, 2.000+ kanji)' },
];

export const ProgressScreen: React.FC<ProgressScreenProps> = ({
  progress,
  stats,
  onChangeTargetJlpt,
  onOpenJlptPractice,
  onBack,
}) => {
  const [activeTab, setActiveTab] = useState<ProgressTab>('keseluruhan');
  const [showTargetModal, setShowTargetModal] = useState(false);

  const legendItems = [
    {
      label: 'Hiragana',
      color: '#EF4444',
      done: stats.completedHiragana,
      total: stats.totalHiragana,
    },
    {
      label: 'Katakana',
      color: '#3B82F6',
      done: stats.completedKatakana,
      total: stats.totalKatakana,
    },
    {
      label: 'Kanji',
      color: '#16A34A',
      done: stats.completedKanji,
      total: stats.totalKanji,
    },
    {
      label: 'Percakapan',
      color: '#9333EA',
      done: stats.completedConv,
      total: stats.totalConv,
    },
    {
      label: 'JLPT Practice',
      color: '#F97316',
      done: progress.jlptCorrectCount,
      total: Math.max(10, progress.jlptAttemptedCount),
    },
  ];

  // SVG Donut Calculations
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const completionRatio = Math.max(0.05, Math.min(1, stats.overallPercentage / 100));
  const filledArc = circumference * completionRatio;

  return (
    <div className="space-y-4 pb-6">
      {/* Top Bar matching Screen 6 */}
      <header className="flex items-center justify-between pt-1">
        <button
          type="button"
          onClick={onBack}
          className="w-10 h-10 -ml-2 rounded-full flex items-center justify-center text-[#1E2432] hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label="Kembali"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <h1 className="text-[18px] font-extrabold text-[#1E2432]">Progres Belajar</h1>

        <div className="w-10" />
      </header>

      {/* Segmented Tabs: Keseluruhan | JLPT | Keterampilan */}
      <div
        className="grid grid-cols-3 gap-1.5 bg-white p-1.5 rounded-full shadow-sm border border-slate-100 max-w-md mx-auto lg:mx-0"
        role="tablist"
        aria-label="Tab progres belajar"
      >
        {(
          [
            { id: 'keseluruhan', label: 'Keseluruhan' },
            { id: 'jlpt', label: 'JLPT' },
            { id: 'keterampilan', label: 'Keterampilan' },
          ] as { id: ProgressTab; label: string }[]
        ).map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`h-9 rounded-full text-[13px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-[#DC2626] text-white shadow-sm'
                  : 'text-[#64748B] hover:text-[#1E2432]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === 'keseluruhan' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Left/Top Column */}
          <div className="lg:col-span-6 space-y-4">
            {/* Target JLPT Card matching Screen 6 */}
            <div className="bg-white rounded-[22px] p-5 shadow-[0_2px_12px_rgba(15,23,42,0.04)] border border-slate-100 space-y-3.5">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-sky-50 text-[#2563EB] flex items-center justify-center shrink-0">
                    <BarChart3 className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[13px] font-bold text-[#1E2432]">Target JLPT</p>
                    <p className="text-[22px] font-extrabold text-[#1E2432] leading-tight">
                      {progress.targetJlpt}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowTargetModal(true)}
                  className="inline-flex items-center gap-0.5 text-[13px] font-semibold text-[#64748B] hover:text-[#DC2626] transition-colors cursor-pointer"
                >
                  <span>Ubah Target</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex-1 h-2.5 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#DC2626] transition-all duration-500"
                    style={{ width: `${stats.jlptTargetPercent}%` }}
                  />
                </div>
                <span className="text-xs font-bold text-[#1E2432] tabular-nums">
                  {stats.jlptTargetPercent}%
                </span>
              </div>

              <p className="text-[12px] font-medium text-[#64748B]">
                Terus belajar untuk mencapai {progress.targetJlpt}!
              </p>
            </div>

            {/* Pencapaian Materi Donut Chart Card matching Screen 6 */}
            <div className="bg-white rounded-[22px] p-5 shadow-[0_2px_12px_rgba(15,23,42,0.04)] border border-slate-100 space-y-4">
              <h2 className="text-[16px] font-extrabold text-[#1E2432]">Pencapaian Materi</h2>

              <div className="flex items-center gap-5">
                {/* Donut Ring */}
                <div className="relative w-[112px] h-[112px] shrink-0">
                  <svg viewBox="0 0 110 110" className="w-full h-full -rotate-90">
                    <circle
                      cx="55"
                      cy="55"
                      r={radius}
                      fill="none"
                      stroke="#E2E8F0"
                      strokeWidth="12"
                    />
                    <circle
                      cx="55"
                      cy="55"
                      r={radius}
                      fill="none"
                      stroke="#DC2626"
                      strokeWidth="12"
                      strokeDasharray={`${filledArc} ${circumference}`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-[20px] font-extrabold text-[#1E2432] leading-none tabular-nums">
                      {stats.overallPercentage}%
                    </span>
                    <span className="mt-1 text-[9px] font-semibold text-[#64748B] leading-tight">
                      Total
                      <br />
                      Penyelesaian
                    </span>
                  </div>
                </div>

                {/* Color-coded Legend */}
                <div className="flex-1 space-y-2.5 min-w-0">
                  {legendItems.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between gap-2 text-[13px]"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className="w-3 h-3 rounded-sm shrink-0"
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="font-semibold text-[#334155] truncate">
                          {item.label}
                        </span>
                      </div>
                      <span className="font-bold text-[#475569] tabular-nums shrink-0">
                        {item.done}/{item.total}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right/Bottom Column: Sakura Motivational Quote Card matching Screen 6 */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[#FFF5F7] via-[#FFEBF0] to-[#FFDCE5] p-6 border border-rose-100 shadow-[0_4px_16px_rgba(244,63,94,0.06)] text-center">
              <SakuraPetalSvg className="w-6 h-6 absolute top-3 left-4 opacity-70 animate-petal pointer-events-none" />
              <SakuraPetalSvg className="w-5 h-5 absolute top-5 right-6 opacity-80 pointer-events-none" />
              <SakuraPetalSvg className="w-5 h-5 absolute bottom-4 left-8 opacity-60 pointer-events-none" />
              <SakuraPetalSvg className="w-6 h-6 absolute bottom-3 right-5 opacity-75 animate-petal pointer-events-none" />

              <span className="block text-left text-2xl font-serif text-[#F43F5E]/60 leading-none">
                “
              </span>
              <p className="font-jp text-[24px] font-extrabold text-[#1E2432] tracking-wide mt-1">
                継続は力なり
              </p>
              <p className="mt-2 text-[14px] font-medium text-[#475569]">
                Keberlanjutan adalah kekuatan.
              </p>
              <span className="block mt-3 text-slate-400 text-sm">—</span>
            </div>

            <button
              type="button"
              onClick={onOpenJlptPractice}
              className="w-full rounded-2xl bg-white border border-slate-100 p-4 shadow-sm flex items-center justify-between hover:border-orange-200 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
                  <Trophy className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-extrabold text-[#1E2432]">
                    Latihan Soal JLPT {progress.targetJlpt}
                  </p>
                  <p className="text-xs text-slate-500">
                    Uji kemampuanmu untuk menaikkan persentase target!
                  </p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400" />
            </button>
          </div>
        </div>
      )}

      {activeTab === 'jlpt' && (
        <div className="space-y-3">
          {JLPT_LEVELS.map((lvl) => {
            const isTarget = progress.targetJlpt === lvl.level;
            return (
              <div
                key={lvl.level}
                className={`rounded-2xl bg-white p-4 border flex items-center justify-between gap-4 ${
                  isTarget ? 'border-red-300 shadow-sm' : 'border-slate-100'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-12 h-12 rounded-2xl font-extrabold text-lg flex items-center justify-center ${
                      isTarget
                        ? 'bg-[#DC2626] text-white'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {lvl.level}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-extrabold text-[#1E2432]">
                        JLPT {lvl.level}
                      </h3>
                      {isTarget && (
                        <span className="text-[11px] font-bold text-[#DC2626]">
                          · Target Aktif
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">{lvl.desc}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    isTarget ? onOpenJlptPractice() : onChangeTargetJlpt(lvl.level)
                  }
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer ${
                    isTarget
                      ? 'bg-rose-50 text-[#DC2626] hover:bg-rose-100'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {isTarget ? 'Mulai Kuis' : 'Pilih Target'}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {activeTab === 'keterampilan' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white rounded-[22px] p-5 border border-slate-100 space-y-4">
            <h2 className="text-base font-extrabold text-[#1E2432]">Ringkasan Keterampilan</h2>
            {[
              {
                name: 'Membaca Kana (Hiragana & Katakana)',
                pct: Math.round(
                  ((stats.completedHiragana + stats.completedKatakana) /
                    (stats.totalHiragana + stats.totalKatakana)) *
                    100
                ),
                color: 'bg-[#EF4444]',
              },
              {
                name: 'Menulis Karakter (Kaligrafi)',
                pct: Math.min(100, Math.round((progress.practicedChars.length / 10) * 100)),
                color: 'bg-[#3B82F6]',
              },
              {
                name: 'Kosakata Harian',
                pct: Math.min(100, Math.round((progress.masteredWords.length / 10) * 100)),
                color: 'bg-[#16A34A]',
              },
              {
                name: 'Pemahaman JLPT',
                pct: Math.min(
                  100,
                  Math.round(
                    (progress.jlptCorrectCount / Math.max(1, progress.jlptAttemptedCount)) *
                      100
                  )
                ),
                color: 'bg-[#F97316]',
              },
            ].map((skill) => (
              <div key={skill.name} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-[#334155]">{skill.name}</span>
                  <span className="text-[#1E2432] tabular-nums">{skill.pct}%</span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${skill.color}`}
                    style={{ width: `${skill.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-[22px] p-5 border border-slate-100 space-y-3">
            <h2 className="text-base font-extrabold text-[#1E2432]">Lencana Pencapaian</h2>
            <div className="grid grid-cols-2 gap-2.5">
              {stats.badges.map((b) => (
                <div
                  key={b.id}
                  className={`rounded-2xl p-3 border ${
                    b.unlocked
                      ? 'bg-amber-50/70 border-amber-200'
                      : 'bg-slate-50 border-slate-100 opacity-75'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <Trophy
                      className={`w-5 h-5 ${
                        b.unlocked ? 'text-amber-500' : 'text-slate-300'
                      }`}
                    />
                    <span className="text-[10px] font-bold text-slate-500 tabular-nums">
                      {b.requirementLabel}
                    </span>
                  </div>
                  <p className="mt-2 text-xs font-extrabold text-[#1E2432]">{b.title}</p>
                  <p className="text-[11px] text-slate-500 leading-snug mt-0.5">
                    {b.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Target JLPT Modal */}
      {showTargetModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Ubah Target JLPT"
        >
          <div className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-[#1E2432]">Pilih Target JLPT</h2>
              <button
                type="button"
                onClick={() => setShowTargetModal(false)}
                className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 cursor-pointer"
                aria-label="Tutup"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2">
              {JLPT_LEVELS.map((lvl) => {
                const selected = progress.targetJlpt === lvl.level;
                return (
                  <button
                    key={lvl.level}
                    type="button"
                    onClick={() => {
                      onChangeTargetJlpt(lvl.level);
                      setShowTargetModal(false);
                    }}
                    className={`w-full rounded-2xl p-3.5 border flex items-center justify-between text-left cursor-pointer ${
                      selected
                        ? 'border-[#DC2626] bg-rose-50/50'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-extrabold text-[#1E2432]">JLPT {lvl.level}</p>
                      <p className="text-xs text-slate-500">{lvl.desc}</p>
                    </div>
                    {selected && <Check className="w-5 h-5 text-[#DC2626]" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
