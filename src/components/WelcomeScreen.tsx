import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface WelcomeScreenProps {
  onStart: () => void;
}

const SLIDES = [
  {
    tagline: 'Belajar Jepang,\nLebih Dekat dengan\nDunia yang Baru',
  },
  {
    tagline: 'Kuasai Hiragana,\nKatakana & Kanji\ndengan Mudah',
  },
  {
    tagline: 'Raih Streak Harian\ndan Wujudkan Target\nJLPT N5 Impianmu',
  },
];

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  const [slideIndex, setSlideIndex] = useState(0);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#F4F7FA] flex flex-col items-center justify-between">
      {/* Full-bleed Japanese Mt. Fuji, Torii & Sakura Backdrop */}
      <div className="absolute inset-0">
        <img
          src="/src/assets/images/fuji_torii_sakura_bg_1795010833228.jpg"
          alt="Ilustrasi Gunung Fuji, gerbang Torii, dan bunga sakura"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />
        {/* Soft center luminous wash so title & tagline stay crystal clear */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 44%, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0.68) 38%, rgba(255,255,255,0.08) 78%)',
          }}
        />
      </div>

      {/* Top subtle spacer */}
      <div className="relative z-10 w-full max-w-md px-6 pt-12 flex justify-end">
        <button
          type="button"
          onClick={onStart}
          className="text-xs font-semibold text-slate-600 hover:text-red-600 bg-white/75 backdrop-blur-sm px-3 py-1.5 rounded-full transition-colors whitespace-nowrap"
        >
          Lewati
        </button>
      </div>

      {/* Center Brand Lockup matching Screen 1 */}
      <div className="relative z-10 flex flex-col items-center text-center px-8 max-w-md my-auto">
        <div className="mb-4 rounded-[24px] shadow-xl shadow-red-700/25 overflow-hidden ring-2 ring-white/80">
          <img
            src="/app-logo.png"
            alt="Logo Nihongo Master"
            className="w-20 h-20 object-cover block"
          />
        </div>

        <h1 className="text-[44px] sm:text-[48px] leading-[1.02] font-extrabold tracking-tight text-[#1E2432]">
          Nihongo
          <span className="block text-[#DC2626]">Master</span>
        </h1>

        <p className="font-jp mt-2.5 text-base font-bold tracking-[0.18em] text-[#334155]">
          日本語マスター
        </p>

        <p className="mt-5 text-[17px] leading-[1.45] font-medium text-[#1E2432] whitespace-pre-line min-h-[78px] transition-opacity duration-200">
          {SLIDES[slideIndex].tagline}
        </p>
      </div>

      {/* Bottom CTA & Pagination Dots */}
      <div className="relative z-10 w-full max-w-sm px-6 pb-10 flex flex-col items-center gap-5">
        <button
          type="button"
          onClick={onStart}
          className="w-full h-14 rounded-full bg-[#DC2626] hover:bg-[#B91C1C] active:scale-[0.98] text-white font-bold text-lg shadow-lg shadow-red-600/30 flex items-center justify-center gap-2.5 transition-all cursor-pointer"
        >
          <span>Mulai Sekarang</span>
          <ArrowRight className="w-5 h-5" />
        </button>

        {/* 3 Interactive Carousel Dots */}
        <div className="flex items-center justify-center gap-2.5" role="tablist" aria-label="Slide pengenalan">
          {SLIDES.map((_, idx) => {
            const active = idx === slideIndex;
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setSlideIndex(idx)}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  active ? 'w-3 bg-[#DC2626]' : 'w-2.5 bg-white/80 hover:bg-white'
                }`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};
