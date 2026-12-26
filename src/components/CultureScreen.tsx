import React, { useState } from 'react';
import { ChevronLeft, Volume2 } from 'lucide-react';
import { CULTURE_ARTICLES } from '../data/japaneseData';
import { LearningProgressState } from '../types';
import { speakJapanese } from '../utils/audio';

interface CultureScreenProps {
  progress: LearningProgressState;
  onAwardXp: (amount: number, reason: string) => void;
  onBack: () => void;
}

export const CultureScreen: React.FC<CultureScreenProps> = ({
  progress,
  onAwardXp,
  onBack,
}) => {
  const [readIds, setReadIds] = useState<string[]>([]);

  const handleMarkRead = (id: string, title: string) => {
    if (readIds.includes(id)) return;
    setReadIds((prev) => [...prev, id]);
    onAwardXp(10, `Membaca wawasan budaya: ${title}`);
  };

  return (
    <div className="space-y-4 pb-6">
      <header className="flex items-center justify-between pt-1">
        <button
          type="button"
          onClick={onBack}
          className="w-10 h-10 -ml-2 rounded-full flex items-center justify-center text-[#1E2432] hover:bg-slate-100 cursor-pointer"
          aria-label="Kembali"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-[18px] font-extrabold text-[#1E2432]">Jelajahi Budaya Jepang</h1>
        <div className="w-10" />
      </header>

      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-[22px] h-44 shadow-sm">
        <img
          src="/src/assets/images/torii_sakura_banner_1795010834251.jpg"
          alt="Gerbang Torii dan Bunga Sakura"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/25 to-transparent flex flex-col justify-end p-5 text-white">
          <p className="font-jp text-xs font-bold tracking-wider text-rose-200">日本の文化</p>
          <h2 className="text-xl font-extrabold leading-tight">
            Mengenal Tradisi & Etika Sehari-hari
          </h2>
        </div>
      </div>

      {/* Cultural Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {CULTURE_ARTICLES.map((item) => {
          const isRead = readIds.includes(item.id);
          return (
            <article
              key={item.id}
              className="bg-white rounded-[22px] p-5 border border-slate-100 shadow-sm space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-jp text-sm font-extrabold text-[#DC2626]">
                    {item.japaneseTitle} · {item.romaji}
                  </span>
                  {isRead && (
                    <span className="text-[11px] font-bold text-emerald-700">Selesai dibaca</span>
                  )}
                </div>
                <h3 className="text-base font-extrabold text-[#1E2432]">{item.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.detail}</p>
              </div>

              <div className="pt-2 space-y-2.5">
                <div
                  className={`rounded-2xl ${item.accentBg} p-3 flex items-center justify-between gap-3`}
                >
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold text-slate-500">Ungkapan Kunci</p>
                    <p className="font-jp text-sm font-extrabold text-[#1E2432]">
                      {item.keyPhrase}
                    </p>
                    <p className="text-xs text-slate-600">
                      {item.keyPhraseRomaji} — {item.keyPhraseMeaning}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakJapanese(item.keyPhrase, progress.audioSlowMode)}
                    className="w-10 h-10 rounded-full bg-white text-[#DC2626] shadow-sm flex items-center justify-center shrink-0 cursor-pointer"
                    aria-label={`Putar ${item.keyPhraseRomaji}`}
                  >
                    <Volume2 className="w-5 h-5" />
                  </button>
                </div>

                {!isRead && (
                  <button
                    type="button"
                    onClick={() => handleMarkRead(item.id, item.title)}
                    className="w-full h-10 rounded-xl bg-slate-100 hover:bg-rose-50 hover:text-[#DC2626] text-xs font-bold text-slate-700 transition-colors cursor-pointer"
                  >
                    Tandai Sudah Dibaca (+10 XP)
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
