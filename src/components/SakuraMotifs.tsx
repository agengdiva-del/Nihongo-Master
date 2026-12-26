import React from 'react';
import { FlashcardItem } from '../types';

export const ToriiIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path
      d="M8 15C18 19 46 19 56 15L58 20C46 24 18 24 6 20L8 15Z"
      fill="#DC2626"
    />
    <rect x="12" y="25" width="40" height="5" rx="2" fill="#B91C1C" />
    <rect x="17" y="21" width="6" height="35" rx="2" fill="#DC2626" />
    <rect x="41" y="21" width="6" height="35" rx="2" fill="#DC2626" />
    <rect x="29.5" y="20" width="5" height="8" rx="1" fill="#991B1B" />
    <rect x="14" y="52" width="12" height="4" rx="1.5" fill="#7F1D1D" />
    <rect x="38" y="52" width="12" height="4" rx="1.5" fill="#7F1D1D" />
  </svg>
);

export const DarumaIllustration: React.FC<{ className?: string }> = ({ className = 'w-16 h-16' }) => (
  <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
    <ellipse cx="50" cy="91" rx="28" ry="5" fill="#F43F5E" fillOpacity="0.16" />
    <path
      d="M20 56C20 30 33 14 50 14C67 14 80 30 80 56C80 78 68 90 50 90C32 90 20 78 20 56Z"
      fill="#DC2626"
    />
    <path
      d="M25 58C25 38 35 24 50 24C65 24 75 38 75 58C75 74 65 84 50 84C35 84 25 74 25 58Z"
      fill="#B91C1C"
      fillOpacity="0.35"
    />
    {/* Face opening */}
    <ellipse cx="50" cy="43" rx="20" ry="15" fill="#FEF3C7" />
    {/* Eyebrows */}
    <path d="M35 37C38 34 43 34 46 37" stroke="#1E293B" strokeWidth="3.2" strokeLinecap="round" />
    <path d="M54 37C57 34 62 34 65 37" stroke="#1E293B" strokeWidth="3.2" strokeLinecap="round" />
    {/* Eyes */}
    <circle cx="41" cy="43" r="4.2" fill="#1E293B" />
    <circle cx="40" cy="41.8" r="1.2" fill="#FFFFFF" />
    <circle cx="59" cy="43" r="4.2" fill="#1E293B" />
    <circle cx="58" cy="41.8" r="1.2" fill="#FFFFFF" />
    {/* Mustache & smile */}
    <path d="M40 50C44 48 47 49 50 51C53 49 56 48 60 50" stroke="#1E293B" strokeWidth="2.4" strokeLinecap="round" />
    {/* Gold belly markings */}
    <path d="M37 70H63" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
    <path d="M43 77H57" stroke="#FBBF24" strokeWidth="2.6" strokeLinecap="round" />
    <circle cx="50" cy="63" r="3" fill="#FBBF24" />
  </svg>
);

export const SakuraPetalSvg: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <path
      d="M16 4C19 9 24 14 22 21C20.5 25.5 17 28 16 28C15 28 11.5 25.5 10 21C8 14 13 9 16 4Z"
      fill="#F9A8D4"
      fillOpacity="0.7"
    />
    <path d="M16 4L14.5 8L16 7L17.5 8L16 4Z" fill="#FDF2F8" />
  </svg>
);

export const SakuraBranchCorner: React.FC<{ className?: string }> = ({ className = 'w-24 h-24' }) => (
  <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
    <path d="M120 12C95 20 75 35 55 58" stroke="#9F584D" strokeWidth="3" strokeLinecap="round" />
    <path d="M88 26C82 14 70 10 60 8" stroke="#9F584D" strokeWidth="2" strokeLinecap="round" />
    {/* Blossom 1 */}
    <g transform="translate(88 26)">
      <circle cx="0" cy="-9" r="6" fill="#FBCFE8" />
      <circle cx="8.5" cy="-2.8" r="6" fill="#F9A8D4" />
      <circle cx="5.2" cy="7.2" r="6" fill="#FBCFE8" />
      <circle cx="-5.2" cy="7.2" r="6" fill="#F9A8D4" />
      <circle cx="-8.5" cy="-2.8" r="6" fill="#FBCFE8" />
      <circle cx="0" cy="0" r="3.5" fill="#F43F5E" fillOpacity="0.6" />
    </g>
    {/* Blossom 2 */}
    <g transform="translate(56 54) scale(0.8)">
      <circle cx="0" cy="-9" r="6" fill="#F9A8D4" />
      <circle cx="8.5" cy="-2.8" r="6" fill="#FBCFE8" />
      <circle cx="5.2" cy="7.2" r="6" fill="#F9A8D4" />
      <circle cx="-5.2" cy="7.2" r="6" fill="#FBCFE8" />
      <circle cx="-8.5" cy="-2.8" r="6" fill="#F9A8D4" />
      <circle cx="0" cy="0" r="3.5" fill="#F43F5E" fillOpacity="0.6" />
    </g>
    {/* Blossom 3 */}
    <g transform="translate(106 52) scale(0.72)">
      <circle cx="0" cy="-9" r="6" fill="#FBCFE8" />
      <circle cx="8.5" cy="-2.8" r="6" fill="#F9A8D4" />
      <circle cx="5.2" cy="7.2" r="6" fill="#FBCFE8" />
      <circle cx="-5.2" cy="7.2" r="6" fill="#F9A8D4" />
      <circle cx="-8.5" cy="-2.8" r="6" fill="#FBCFE8" />
      <circle cx="0" cy="0" r="3.5" fill="#F43F5E" fillOpacity="0.6" />
    </g>
  </svg>
);

export const FlashcardIllustration: React.FC<{
  type: FlashcardItem['illustrationKey'];
  className?: string;
}> = ({ type, className = 'w-40 h-40' }) => {
  if (type === 'inu') {
    return (
      <div className={`${className} flex items-center justify-center overflow-hidden rounded-2xl bg-white`}>
        <img
          src="/src/assets/images/shiba_inu_cute_1795010835194.jpg"
          alt="Ilustrasi anjing Shiba Inu"
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain"
        />
      </div>
    );
  }

  switch (type) {
    case 'neko':
      return (
        <svg viewBox="0 0 160 160" fill="none" className={className} aria-label="Ilustrasi kucing">
          <ellipse cx="80" cy="138" rx="42" ry="8" fill="#E2E8F0" />
          <path d="M46 52L36 22L64 38C69 36 74 35 80 35C86 35 91 36 96 38L124 22L114 52C122 61 126 73 126 86C126 113 106 132 80 132C54 132 34 113 34 86C34 73 38 61 46 52Z" fill="#F8FAFC" stroke="#334155" strokeWidth="4" strokeLinejoin="round" />
          <path d="M45 45L41 28L58 38" fill="#FCA5A5" />
          <path d="M115 45L119 28L102 38" fill="#FCA5A5" />
          <circle cx="62" cy="74" r="6" fill="#1E293B" />
          <circle cx="60" cy="72" r="2" fill="#FFFFFF" />
          <circle cx="98" cy="74" r="6" fill="#1E293B" />
          <circle cx="96" cy="72" r="2" fill="#FFFFFF" />
          <polygon points="80,82 75,88 85,88" fill="#FB7185" />
          <path d="M72 92C75 96 78 96 80 92C82 96 85 96 88 92" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
          <path d="M36 78H50M34 86H49M110 78H124M111 86H126" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="54" y="114" width="52" height="10" rx="5" fill="#EF4444" />
          <circle cx="80" cy="126" r="6" fill="#FBBF24" stroke="#B45309" strokeWidth="2" />
        </svg>
      );
    case 'sakura':
      return (
        <svg viewBox="0 0 160 160" fill="none" className={className} aria-label="Ilustrasi bunga sakura">
          <circle cx="80" cy="80" r="56" fill="#FFF1F2" />
          <g transform="translate(80 80)">
            {[0, 72, 144, 216, 288].map((deg) => (
              <g key={deg} transform={`rotate(${deg})`}>
                <path
                  d="M0 -8C-16 -24 -22 -44 -6 -52L0 -44L6 -52C22 -44 16 -24 0 -8Z"
                  fill="#F9A8D4"
                  stroke="#EC4899"
                  strokeWidth="2.5"
                />
              </g>
            ))}
            <circle cx="0" cy="0" r="10" fill="#FB7185" />
            <circle cx="0" cy="0" r="4" fill="#FEF08A" />
          </g>
        </svg>
      );
    case 'mizu':
      return (
        <svg viewBox="0 0 160 160" fill="none" className={className} aria-label="Ilustrasi air">
          <ellipse cx="80" cy="136" rx="38" ry="8" fill="#E0F2FE" />
          <path
            d="M80 24C80 24 40 70 40 96C40 118.091 57.9086 132 80 132C102.091 132 120 118.091 120 96C120 70 80 24 80 24Z"
            fill="#38BDF8"
            stroke="#0284C7"
            strokeWidth="4"
          />
          <path d="M58 92C58 104 64 114 74 118" stroke="#E0F2FE" strokeWidth="5" strokeLinecap="round" />
          <circle cx="66" cy="78" r="4" fill="#E0F2FE" />
        </svg>
      );
    case 'hon':
      return (
        <svg viewBox="0 0 160 160" fill="none" className={className} aria-label="Ilustrasi buku">
          <ellipse cx="80" cy="136" rx="46" ry="8" fill="#E2E8F0" />
          <rect x="40" y="30" width="80" height="100" rx="10" fill="#EF4444" stroke="#991B1B" strokeWidth="4" />
          <rect x="40" y="30" width="16" height="100" rx="4" fill="#B91C1C" />
          <rect x="64" y="48" width="44" height="32" rx="4" fill="#FEF2F2" />
          <path d="M72 58H100M72 68H94" stroke="#DC2626" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M56 122H116" stroke="#F8FAFC" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );
    case 'ringo':
      return (
        <svg viewBox="0 0 160 160" fill="none" className={className} aria-label="Ilustrasi apel">
          <ellipse cx="80" cy="138" rx="38" ry="7" fill="#FEE2E2" />
          <path d="M80 42C80 30 88 22 96 20" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
          <path d="M82 32C94 20 112 22 114 34C102 42 88 40 82 32Z" fill="#22C55E" stroke="#15803D" strokeWidth="2.5" />
          <path
            d="M80 46C64 38 40 48 40 80C40 112 60 132 76 132C79 132 80 130 80 130C80 130 81 132 84 132C100 132 120 112 120 80C120 48 96 38 80 46Z"
            fill="#EF4444"
            stroke="#991B1B"
            strokeWidth="4"
          />
          <path d="M56 68C54 78 55 90 60 98" stroke="#FCA5A5" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case 'sakana':
      return (
        <svg viewBox="0 0 160 160" fill="none" className={className} aria-label="Ilustrasi ikan">
          <circle cx="80" cy="80" r="54" fill="#EFF6FF" />
          <path
            d="M116 80L138 58V102L116 80Z"
            fill="#60A5FA"
            stroke="#1D4ED8"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <ellipse cx="76" cy="80" rx="44" ry="26" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="4" />
          <circle cx="52" cy="74" r="5" fill="#FFFFFF" />
          <circle cx="51" cy="74" r="2.5" fill="#0F172A" />
          <path d="M76 68C82 76 82 84 76 92M90 66C96 76 96 84 90 94" stroke="#93C5FD" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'tori':
      return (
        <svg viewBox="0 0 160 160" fill="none" className={className} aria-label="Ilustrasi burung">
          <ellipse cx="80" cy="134" rx="36" ry="7" fill="#E2E8F0" />
          <circle cx="80" cy="82" r="38" fill="#FDE047" stroke="#CA8A04" strokeWidth="4" />
          <path d="M112 76L132 82L112 88Z" fill="#F97316" stroke="#C2410C" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="94" cy="72" r="5" fill="#1E293B" />
          <circle cx="95" cy="70" r="1.8" fill="#FFFFFF" />
          <path d="M54 84C64 72 84 76 86 92C74 98 60 94 54 84Z" fill="#FEF08A" stroke="#CA8A04" strokeWidth="3" />
          <path d="M72 120V132M88 120V132" stroke="#EA580C" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'kuruma':
      return (
        <svg viewBox="0 0 160 160" fill="none" className={className} aria-label="Ilustrasi mobil">
          <ellipse cx="80" cy="124" rx="56" ry="8" fill="#E2E8F0" />
          <path d="M44 74L58 46H104L118 74H44Z" fill="#93C5FD" stroke="#1E3A8A" strokeWidth="4" strokeLinejoin="round" />
          <rect x="24" y="74" width="112" height="34" rx="14" fill="#EF4444" stroke="#991B1B" strokeWidth="4" />
          <circle cx="48" cy="110" r="14" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
          <circle cx="48" cy="110" r="6" fill="#E2E8F0" />
          <circle cx="112" cy="110" r="14" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
          <circle cx="112" cy="110" r="6" fill="#E2E8F0" />
          <rect x="126" y="84" width="10" height="8" rx="3" fill="#FEF08A" />
        </svg>
      );
    case 'ie':
      return (
        <svg viewBox="0 0 160 160" fill="none" className={className} aria-label="Ilustrasi rumah">
          <ellipse cx="80" cy="134" rx="52" ry="8" fill="#E2E8F0" />
          <rect x="38" y="72" width="84" height="56" rx="6" fill="#FEF3C7" stroke="#92400E" strokeWidth="4" />
          <path d="M24 76L80 28L136 76H24Z" fill="#DC2626" stroke="#7F1D1D" strokeWidth="4" strokeLinejoin="round" />
          <rect x="68" y="92" width="24" height="36" rx="4" fill="#92400E" />
          <circle cx="87" cy="110" r="2.5" fill="#FBBF24" />
          <rect x="46" y="84" width="14" height="14" rx="3" fill="#BAE6FD" stroke="#92400E" strokeWidth="2.5" />
          <rect x="100" y="84" width="14" height="14" rx="3" fill="#BAE6FD" stroke="#92400E" strokeWidth="2.5" />
        </svg>
      );
  }
};
