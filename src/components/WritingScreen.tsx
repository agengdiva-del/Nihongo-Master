import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  Eye,
  EyeOff,
  RotateCcw,
  Volume2,
} from 'lucide-react';
import { WRITING_CHAR_MAP } from '../data/japaneseData';
import { LearningProgressState, WritingScript } from '../types';
import { playChime, speakJapanese } from '../utils/audio';

interface WritingScreenProps {
  progress: LearningProgressState;
  onRecordPracticed: (char: string) => void;
  onOpenJlptQuiz: () => void;
  onBack: () => void;
}

const SCRIPT_TABS: { id: WritingScript; label: string }[] = [
  { id: 'hiragana', label: 'Hiragana' },
  { id: 'katakana', label: 'Katakana' },
  { id: 'kanji', label: 'Kanji' },
];

const TRACE_STAGES = [
  { label: 'Panduan Penuh', opacityClass: 'text-slate-900/20' },
  { label: 'Panduan Tipis', opacityClass: 'text-slate-900/10' },
  { label: 'Tulis Mandiri', opacityClass: 'text-transparent' },
];

export const WritingScreen: React.FC<WritingScreenProps> = ({
  progress,
  onRecordPracticed,
  onOpenJlptQuiz,
  onBack,
}) => {
  const [script, setScript] = useState<WritingScript>('hiragana');
  const [charIdx, setCharIdx] = useState(0);
  const [traceStage, setTraceStage] = useState(0); // 0 = dark guide, 1 = medium guide, 2 = freehand
  const [showStrokeHints, setShowStrokeHints] = useState(true);
  const [strokeSnapshots, setStrokeSnapshots] = useState<string[]>([]);
  const [hasDrawn, setHasDrawn] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);

  const chars = WRITING_CHAR_MAP[script];
  const currentChar = chars[charIdx] || chars[0];

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setStrokeSnapshots([]);
    setHasDrawn(false);
  };

  useEffect(() => {
    clearCanvas();
  }, [script, charIdx, traceStage]);

  const getPointerPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Save snapshot before new stroke for Undo
    setStrokeSnapshots((prev) => [...prev, canvas.toDataURL()]);
    canvas.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const pos = getPointerPos(e);
    lastPointRef.current = pos;

    ctx.fillStyle = '#1E2432';
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 11, 0, Math.PI * 2);
    ctx.fill();
    setHasDrawn(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !lastPointRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const pos = getPointerPos(e);
    ctx.strokeStyle = '#1E2432';
    ctx.lineWidth = 22;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();

    lastPointRef.current = pos;
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
    lastPointRef.current = null;
  };

  const handleUndo = () => {
    const canvas = canvasRef.current;
    if (!canvas || strokeSnapshots.length === 0) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const lastUrl = strokeSnapshots[strokeSnapshots.length - 1];
    const nextSnapshots = strokeSnapshots.slice(0, -1);
    setStrokeSnapshots(nextSnapshots);
    setHasDrawn(nextSnapshots.length > 0);

    const img = new Image();
    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
    };
    img.src = lastUrl;
  };

  const handleNextStep = () => {
    if (traceStage < 2) {
      playChime('tap', progress.soundEffectsEnabled);
      setTraceStage((s) => s + 1);
      return;
    }
    // Completed all 3 tracing stages for this character!
    playChime('correct', progress.soundEffectsEnabled);
    onRecordPracticed(currentChar.char);
    setTraceStage(0);
    setCharIdx((idx) => (idx + 1) % chars.length);
  };

  const arrowSymbol = (dir: string) => {
    switch (dir) {
      case 'right':
        return '→';
      case 'down':
        return '↓';
      case 'down-left':
        return '↙';
      case 'down-right':
        return '↘';
      case 'up-right':
        return '↗';
      default:
        return '↻';
    }
  };

  return (
    <div className="space-y-4 pb-6">
      {/* Top Bar matching Screen 5 */}
      <header className="flex items-center justify-between pt-1">
        <button
          type="button"
          onClick={onBack}
          className="w-10 h-10 -ml-2 rounded-full flex items-center justify-center text-[#1E2432] hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label="Kembali"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <h1 className="text-[18px] font-extrabold text-[#1E2432]">Latihan Menulis</h1>

        <button
          type="button"
          onClick={onOpenJlptQuiz}
          className="px-3 py-1.5 rounded-full bg-orange-50 hover:bg-orange-100 text-orange-700 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer"
        >
          Kuis JLPT
        </button>
      </header>

      {/* Script Segmented Tabs: Hiragana | Katakana | Kanji */}
      <div
        className="grid grid-cols-3 gap-1.5 bg-white p-1.5 rounded-full shadow-sm border border-slate-100 max-w-md mx-auto lg:mx-0"
        role="tablist"
        aria-label="Pilih jenis aksara"
      >
        {SCRIPT_TABS.map((tab) => {
          const active = script === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setScript(tab.id);
                setCharIdx(0);
                setTraceStage(0);
              }}
              className={`h-9 rounded-full text-[13px] font-bold transition-all cursor-pointer ${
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Interactive Writing Pad Card matching Screen 5 */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative bg-white rounded-[26px] p-4 shadow-[0_6px_24px_rgba(15,23,42,0.05)] border border-slate-100">
            {/* Top Controls inside Pad */}
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#DC2626]">
                  {currentChar.romaji.toUpperCase()}
                </span>
                {currentChar.meaning && (
                  <span className="text-xs font-medium text-slate-500">
                    · {currentChar.meaning}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowStrokeHints((v) => !v)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 text-[11px] font-bold cursor-pointer"
                >
                  {showStrokeHints ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>Urutan</span>
                </button>
                <button
                  type="button"
                  onClick={() => speakJapanese(currentChar.char, progress.audioSlowMode)}
                  className="w-10 h-10 rounded-full bg-rose-50 hover:bg-rose-100 text-[#DC2626] flex items-center justify-center transition-colors cursor-pointer"
                  aria-label={`Putar suara ${currentChar.romaji}`}
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Square Genkouyoushi Drawing Canvas */}
            <div className="relative w-full aspect-square max-w-[340px] mx-auto rounded-2xl bg-[#FAFAFC] border border-slate-200/80 overflow-hidden touch-none select-none">
              {/* Dashed Crosshair Guide Lines */}
              <div className="absolute inset-y-0 left-1/2 -translate-x-px border-l-2 border-dashed border-slate-200 pointer-events-none" />
              <div className="absolute inset-x-0 top-1/2 -translate-y-px border-t-2 border-dashed border-slate-200 pointer-events-none" />

              {/* Faint Tracing Guide Character */}
              <div
                className={`absolute inset-0 flex items-center justify-center font-jp text-[210px] sm:text-[230px] leading-none font-bold pointer-events-none select-none transition-colors ${TRACE_STAGES[traceStage].opacityClass}`}
              >
                {currentChar.char}
              </div>

              {/* Numbered Stroke Order Hints matching Screen 5 (① ② ③) */}
              {showStrokeHints &&
                traceStage < 2 &&
                currentChar.strokes.map((st) => (
                  <div
                    key={st.step}
                    style={{ left: `${st.x}%`, top: `${st.y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none flex items-center gap-0.5 z-10"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#DC2626] text-white text-[11px] font-extrabold flex items-center justify-center shadow-sm tabular-nums">
                      {st.step}
                    </span>
                    <span className="text-[#DC2626] text-sm font-black drop-shadow-sm">
                      {arrowSymbol(st.arrow)}
                    </span>
                  </div>
                ))}

              {/* Real Interactive HTML5 Canvas */}
              <canvas
                ref={canvasRef}
                width={600}
                height={600}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="relative z-20 w-full h-full cursor-crosshair touch-none"
                aria-label={`Kanvas latihan menulis huruf ${currentChar.char}`}
              />
            </div>

            <p className="text-center text-[11px] font-medium text-slate-400 mt-2">
              {hasDrawn
                ? 'Bagus! Tekan "Lanjut" saat selesai menulis.'
                : `Tahap ${traceStage + 1}/3: ${TRACE_STAGES[traceStage].label} — ikuti urutan goresan di kotak atas.`}
            </p>
          </div>

          {/* 3 Progressive Tracing Scaffold Boxes matching Screen 5 (dark, medium, light) */}
          <div className="grid grid-cols-3 gap-3 max-w-[340px] mx-auto lg:max-w-none">
            {[0, 1, 2].map((stageIdx) => {
              const active = traceStage === stageIdx;
              const shade =
                stageIdx === 0
                  ? 'text-[#1E2432]'
                  : stageIdx === 1
                  ? 'text-slate-400'
                  : 'text-slate-200';
              return (
                <button
                  key={stageIdx}
                  type="button"
                  onClick={() => setTraceStage(stageIdx)}
                  className={`h-20 rounded-2xl bg-white flex flex-col items-center justify-center transition-all cursor-pointer ${
                    active
                      ? 'border-2 border-[#1E2432] shadow-sm'
                      : 'border border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <span className={`font-jp text-[40px] leading-none font-bold ${shade}`}>
                    {currentChar.char}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Bottom Controls matching Screen 5: Undo, Hapus, Lanjut -> */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleUndo}
              disabled={strokeSnapshots.length === 0}
              className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[#1E2432] hover:bg-slate-50 disabled:opacity-40 shrink-0 cursor-pointer"
              aria-label="Urungkan goresan terakhir"
            >
              <RotateCcw className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={clearCanvas}
              className="h-12 px-6 rounded-full bg-white border border-slate-200 text-[#1E2432] font-bold text-sm hover:bg-slate-50 shrink-0 cursor-pointer"
            >
              Hapus
            </button>

            <button
              type="button"
              onClick={handleNextStep}
              className="flex-1 h-12 rounded-full bg-[#DC2626] hover:bg-[#B91C1C] active:scale-[0.98] text-white font-bold text-sm shadow-lg shadow-red-600/25 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <span>{traceStage < 2 ? 'Lanjut' : 'Selesai (+15 XP)'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right: Character Picker & Stroke Tips */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-[22px] p-4 border border-slate-100 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold text-[#1E2432]">Pilih Karakter</h2>
              <span className="text-xs font-semibold text-slate-500 tabular-nums">
                {progress.practicedChars.length} huruf dilatih
              </span>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {chars.map((item, idx) => {
                const selected = idx === charIdx;
                const practiced = progress.practicedChars.includes(item.char);
                return (
                  <button
                    key={item.char}
                    type="button"
                    onClick={() => {
                      setCharIdx(idx);
                      setTraceStage(0);
                    }}
                    className={`relative h-12 rounded-xl font-jp text-xl font-bold flex items-center justify-center transition-all cursor-pointer ${
                      selected
                        ? 'bg-[#DC2626] text-white shadow-sm'
                        : practiced
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : 'bg-slate-50 text-[#1E2432] hover:bg-slate-100'
                    }`}
                  >
                    {item.char}
                    {practiced && !selected && (
                      <Check className="w-3 h-3 text-emerald-600 absolute top-1 right-1" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Stroke Guide Notes */}
          <div className="bg-white rounded-[22px] p-4 border border-slate-100 shadow-sm space-y-2.5">
            <h3 className="text-sm font-extrabold text-[#1E2432]">
              Panduan Goresan 「{currentChar.char}」
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">{currentChar.mnemonic}</p>
            <div className="space-y-1.5 pt-1">
              {currentChar.strokes.map((st) => (
                <div key={st.step} className="flex items-start gap-2 text-xs text-slate-700">
                  <span className="w-5 h-5 rounded-full bg-rose-100 text-[#DC2626] font-extrabold flex items-center justify-center shrink-0 tabular-nums">
                    {st.step}
                  </span>
                  <span className="pt-0.5">{st.tip}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
