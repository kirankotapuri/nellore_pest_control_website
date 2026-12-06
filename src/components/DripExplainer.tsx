import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Play, Pause, ChevronLeft, ChevronRight, Layers, Grid } from 'lucide-react';

const STEPS = ['laid', 'poured', 'pump', 'spread', 'barrier', 'blocked', 'refill'] as const;

export const DripExplainer: React.FC = () => {
  const { t } = useTranslation();
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [view, setView] = useState<'side' | 'top'>('side');
  const [compareMode, setCompareMode] = useState<'piping' | 'normal'>('piping');
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!playing || reduce) return;
    // Pause slightly longer on step 5 (barrier) and step 7 (refill)
    const delay = step === 4 || step === 6 ? 4500 : 3400;
    const id = setTimeout(() => {
      setStep((s) => (s + 1) % STEPS.length);
    }, delay);
    return () => clearTimeout(id);
  }, [step, playing, reduce]);

  const advanceStep = () => {
    setPlaying(false);
    setStep((s) => (s + 1) % STEPS.length);
  };

  return (
    <figure
      aria-label={t('drip.title')}
      className="rounded-3xl bg-slate-900 border border-teal-500/40 shadow-2xl overflow-hidden"
    >
      {/* Top Bar: View Switcher + Step Counter */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3 bg-slate-950 border-b border-slate-800">
        <div className="flex items-center gap-1.5 bg-slate-900 p-1 rounded-xl border border-slate-800">
          <button
            type="button"
            onClick={() => setView('side')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              view === 'side' ? 'bg-teal-600 text-white' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{t('drip.viewSide')}</span>
          </button>
          <button
            type="button"
            onClick={() => setView('top')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              view === 'top' ? 'bg-teal-600 text-white' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Grid className="w-3.5 h-3.5" />
            <span>{t('drip.viewTop')}</span>
          </button>
        </div>

        <span className="font-mono-tech text-xs font-semibold text-teal-300">
          {t('drip.stepCounter', { current: step + 1, total: STEPS.length })}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="h-1 bg-slate-800 w-full">
        <div
          className="h-full bg-gradient-to-r from-teal-400 to-emerald-400 transition-all duration-300"
          style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
        />
      </div>

      {/* Interactive SVG Canvas (Tap anywhere to advance 1 step) */}
      <div
        onClick={advanceStep}
        title={t('drip.tapHint')}
        className="relative p-3 sm:p-5 bg-slate-950/80 cursor-pointer"
      >
        {view === 'side' ? (
          <svg
            viewBox="0 0 440 270"
            role="img"
            aria-label={t('drip.alt')}
            className="w-full h-auto select-none"
          >
            {/* Sky / Room background */}
            <rect x="0" y="0" width="440" height="270" rx="12" fill="#0b1218" />

            {/* 4. Sub-Slab Soil (Brown) */}
            <rect x="64" y="160" width="356" height="96" rx="6" fill="#452c1e" />

            {/* Barrier Zone (Step >= 4: barrier, blocked, refill) */}
            <motion.rect
              x="76"
              y="150"
              width="332"
              height="68"
              rx="14"
              fill="#2dd4bf"
              initial={false}
              animate={{ opacity: step >= 4 ? 0.28 : 0 }}
              transition={{ duration: 0.8 }}
            />

            {/* 2. Concrete Floor Slab + Wall (Grey) - appears at Step >= 1 */}
            <motion.g
              initial={false}
              animate={{ opacity: step >= 1 ? 1 : 0.12 }}
              transition={{ duration: 0.6 }}
            >
              <rect x="64" y="122" width="356" height="28" rx="3" fill="#64748b" />
              <rect x="64" y="114" width="356" height="8" rx="2" fill="#cbd5e1" />
              {/* Left Exterior Wall */}
              <rect x="64" y="34" width="22" height="88" fill="#475569" />
            </motion.g>

            {/* 1. Pipes (Light Grey / White) */}
            <path
              d="M 42 98 L 42 162 L 396 162"
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Liquid Flowing Inside Pipes (Step >= 3) */}
            <motion.path
              d="M 42 98 L 42 162 L 396 162"
              fill="none"
              stroke="#2dd4bf"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={false}
              animate={{ pathLength: step >= 3 ? 1 : 0 }}
              transition={{ duration: 2.0, ease: 'easeInOut' }}
            />

            {/* Seepage Drops into Soil (Step >= 3) */}
            {[115, 175, 235, 295, 355].map((cx, i) => (
              <g key={cx}>
                <circle cx={cx} cy={162} r="3.5" fill="#0f766e" />
                <motion.circle
                  cx={cx}
                  cy={176}
                  r="4"
                  fill="#2dd4bf"
                  initial={false}
                  animate={{
                    opacity: step >= 3 ? [0.9, 0] : 0,
                    y: step >= 3 ? [0, 24] : 0,
                  }}
                  transition={{
                    duration: 1.8,
                    repeat: step >= 3 && !reduce ? Infinity : 0,
                    delay: i * 0.2,
                  }}
                />
              </g>
            ))}

            {/* 3. Exterior Refill Box (visible outside wall) */}
            <rect
              x="24"
              y="74"
              width="36"
              height="38"
              rx="6"
              fill="#0f172a"
              stroke={step === 2 || step === 6 ? '#fb7185' : '#2dd4bf'}
              strokeWidth="2.5"
            />
            <circle
              cx="42"
              cy="93"
              r="7"
              fill={step === 2 || step === 6 ? '#f43f5e' : '#2dd4bf'}
            />

            {/* Pump Hose Connecting to Box (Step 2 = Initial Pump, Step 6 = 3-5 Yr Refill) */}
            <motion.g
              initial={false}
              animate={{ opacity: step === 2 || step === 6 ? 1 : 0 }}
              transition={{ duration: 0.4 }}
            >
              <path
                d="M 8 42 C 18 42, 32 54, 42 74"
                fill="none"
                stroke="#2dd4bf"
                strokeWidth="4"
                strokeDasharray="6 4"
              />
              <rect x="4" y="24" width="24" height="20" rx="4" fill="#0d9488" />
            </motion.g>

            {/* Termites Approaching & Blocked (Step >= 5) */}
            {[140, 240, 340].map((tx, idx) => (
              <motion.g
                key={tx}
                initial={false}
                animate={{
                  opacity: step >= 5 ? 1 : 0,
                  y: step >= 5 ? (step >= 5 ? -18 : 0) : 0,
                }}
                transition={{ duration: 1.2, delay: idx * 0.15 }}
              >
                <circle cx={tx} cy={244} r="6" fill="#f97316" />
                <circle cx={tx} cy={236} r="3.5" fill="#ef4444" />
                {/* Stop X */}
                <line
                  x1={tx - 6}
                  y1={218}
                  x2={tx + 6}
                  y2={228}
                  stroke="#ef4444"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <line
                  x1={tx + 6}
                  y1={218}
                  x2={tx - 6}
                  y2={228}
                  stroke="#ef4444"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </motion.g>
            ))}

            {/* Numbered Callout Circles (1=Pipes, 2=Slab, 3=Box, 4=Soil) */}
            {[
              { n: '1', x: 235, y: 162 },
              { n: '2', x: 235, y: 132 },
              { n: '3', x: 42, y: 58 },
              { n: '4', x: 392, y: 232 },
            ].map((c) => (
              <g key={c.n}>
                <circle cx={c.x} cy={c.y} r="11" fill="#0f172a" stroke="#2dd4bf" strokeWidth="2" />
                <text
                  x={c.x}
                  y={c.y + 4}
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="11"
                  fontWeight="700"
                >
                  {c.n}
                </text>
              </g>
            ))}
          </svg>
        ) : (
          /* TOP FLOOR PLAN VIEW */
          <svg
            viewBox="0 0 440 270"
            role="img"
            aria-label={t('drip.viewTop')}
            className="w-full h-auto select-none"
          >
            <rect x="0" y="0" width="440" height="270" rx="12" fill="#452c1e" />
            {/* Concrete Plot Outline */}
            <motion.rect
              x="56"
              y="26"
              width="344"
              height="218"
              rx="6"
              fill={step >= 1 ? '#64748b' : '#452c1e'}
              stroke="#cbd5e1"
              strokeWidth="4"
              animate={{ fillOpacity: step >= 1 ? 0.55 : 0 }}
            />
            {/* Barrier Spread Overlay */}
            <motion.rect
              x="64"
              y="34"
              width="328"
              height="202"
              rx="6"
              fill="#2dd4bf"
              initial={false}
              animate={{ opacity: step >= 4 ? 0.32 : 0 }}
              transition={{ duration: 0.8 }}
            />
            {/* Reticulated Pipe Grid across Plot */}
            <path
              d="M 42 70 L 76 70 L 76 48 L 380 48 L 380 222 L 76 222 L 76 70 M 176 48 L 176 222 M 278 48 L 278 222 M 76 135 L 380 135"
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="6"
              strokeLinejoin="round"
            />
            <motion.path
              d="M 42 70 L 76 70 L 76 48 L 380 48 L 380 222 L 76 222 L 76 70 M 176 48 L 176 222 M 278 48 L 278 222 M 76 135 L 380 135"
              fill="none"
              stroke="#2dd4bf"
              strokeWidth="3.5"
              strokeLinejoin="round"
              initial={false}
              animate={{ pathLength: step >= 3 ? 1 : 0 }}
              transition={{ duration: 2.0, ease: 'easeInOut' }}
            />
            {/* Exterior Box */}
            <rect x="20" y="52" width="26" height="36" rx="5" fill="#0f172a" stroke="#2dd4bf" strokeWidth="2.5" />
            <circle cx="33" cy="70" r="6" fill={step === 2 || step === 6 ? '#f43f5e' : '#2dd4bf'} />
          </svg>
        )}
      </div>

      {/* Caption & Controls */}
      <div className="p-4 sm:p-5 bg-slate-950 border-t border-slate-800 space-y-4">
        {/* Live Accessible Caption (>= 16px) */}
        <figcaption aria-live="polite" className="min-h-[3.2rem] flex items-center">
          <p className="text-base sm:text-lg font-semibold text-white leading-snug">
            {t(`drip.step${step + 1}`)}
          </p>
        </figcaption>

        {/* Playback Controls & Tappable Step Dots */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setStep((s) => Math.max(0, s - 1));
              }}
              aria-label="Previous step"
              className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-700 hover:border-teal-400 text-slate-100 flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? 'Pause animation' : 'Play animation'}
              className="w-10 h-10 rounded-xl bg-teal-600 hover:bg-teal-500 text-white flex items-center justify-center cursor-pointer"
            >
              {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setStep((s) => (s + 1) % STEPS.length);
              }}
              aria-label="Next step"
              className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-700 hover:border-teal-400 text-slate-100 flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center gap-1.5" role="tablist" aria-label="Animation steps">
            {STEPS.map((s, idx) => (
              <button
                key={s}
                type="button"
                role="tab"
                aria-selected={idx === step}
                aria-label={`Step ${idx + 1}`}
                onClick={() => {
                  setPlaying(false);
                  setStep(idx);
                }}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  idx === step ? 'w-7 bg-teal-400' : 'w-2.5 bg-slate-700 hover:bg-slate-500'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Numbered Legend + Color Code Legend */}
        <div className="pt-3 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-slate-200">
          <span>{t('drip.legend1')}</span>
          <span>{t('drip.legend2')}</span>
          <span>{t('drip.legend3')}</span>
          <span>{t('drip.legend4')}</span>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-[#452c1e] border border-slate-600" />
            {t('drip.colorSoil')}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-[#64748b]" />
            {t('drip.colorConcrete')}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-[#e2e8f0]" />
            {t('drip.colorPipe')}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-[#2dd4bf]" />
            {t('drip.colorChem')}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-[#f97316]" />
            {t('drip.colorTermite')}
          </span>
        </div>

        {/* Normal Spray vs Piping Comparison Toggle */}
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-3 space-y-2">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setCompareMode('piping')}
              className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                compareMode === 'piping'
                  ? 'bg-teal-500/20 text-teal-200 border border-teal-400/50'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Piping System
            </button>
            <button
              type="button"
              onClick={() => setCompareMode('normal')}
              className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                compareMode === 'normal'
                  ? 'bg-rose-500/20 text-rose-200 border border-rose-400/50'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Normal Spray
            </button>
          </div>
          <p className="text-xs sm:text-sm text-slate-200">
            {compareMode === 'piping' ? t('drip.comparePiping') : t('drip.compareNormal')}
          </p>
        </div>
      </div>
    </figure>
  );
};
