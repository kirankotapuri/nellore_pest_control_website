import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Play, Pause, ChevronLeft, ChevronRight, Home, Grid } from 'lucide-react';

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
            <Home className="w-3.5 h-3.5" />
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

      {/* Interactive House Cutaway SVG */}
      <div
        onClick={advanceStep}
        title={t('drip.tapHint')}
        className="relative p-3 sm:p-5 bg-slate-950/80 cursor-pointer"
      >
        {view === 'side' ? (
          <svg
            viewBox="0 0 480 300"
            role="img"
            aria-label={t('drip.alt')}
            className="w-full h-auto select-none"
          >
            <defs>
              <linearGradient id="skyBg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0b1724" />
                <stop offset="100%" stopColor="#132638" />
              </linearGradient>
              <linearGradient id="soilEarth" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#5c3a21" />
                <stop offset="100%" stopColor="#2e1b0e" />
              </linearGradient>
            </defs>

            {/* Sky Backdrop */}
            <rect x="0" y="0" width="480" height="190" rx="12" fill="url(#skyBg)" />

            {/* Ground / Sub-Slab Soil (Brown) */}
            <rect x="0" y="190" width="480" height="110" rx="8" fill="url(#soilEarth)" />
            {/* Grass Surface Line outside house */}
            <rect x="0" y="186" width="110" height="6" fill="#15803d" />
            <rect x="420" y="186" width="60" height="6" fill="#15803d" />

            {/* Protective Chemical Barrier Zone under the House (Step >= 4) */}
            <motion.rect
              x="105"
              y="188"
              width="320"
              height="62"
              rx="16"
              fill="#2dd4bf"
              initial={false}
              animate={{ opacity: step >= 4 ? 0.34 : 0 }}
              transition={{ duration: 0.8 }}
            />

            {/* 2. HOUSE STRUCTURE (Appears solidly at Step >= 1; faint blueprint outline at Step 0) */}
            <motion.g
              initial={false}
              animate={{ opacity: step >= 1 ? 1 : 0.18 }}
              transition={{ duration: 0.6 }}
            >
              {/* Concrete Plinth Slab & Foundation */}
              <rect x="106" y="168" width="318" height="22" rx="3" fill="#64748b" stroke="#94a3b8" strokeWidth="1.5" />
              {/* Finished Interior Tile / Marble Floor */}
              <rect x="114" y="160" width="302" height="8" rx="1" fill="#e2e8f0" />

              {/* House Exterior Walls & Interior Cutaway */}
              <rect x="114" y="72" width="302" height="88" fill="#1e293b" stroke="#cbd5e1" strokeWidth="3" />
              {/* Left & Right Wall Thickness */}
              <rect x="114" y="72" width="12" height="88" fill="#94a3b8" />
              <rect x="404" y="72" width="12" height="88" fill="#94a3b8" />
              {/* Interior Room Divider Wall */}
              <rect x="260" y="82" width="6" height="78" fill="#475569" />

              {/* Pitched House Roof */}
              <polygon
                points="96,74 265,14 434,74"
                fill="#0f766e"
                stroke="#5eead4"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              {/* Roof Ridge Detail */}
              <polygon points="116,74 265,24 414,74" fill="#115e59" />

              {/* Left Room: Window + Warm Light + Door */}
              <rect x="148" y="96" width="44" height="36" rx="3" fill="#fef08a" fillOpacity="0.85" stroke="#cbd5e1" strokeWidth="2.5" />
              <line x1="170" y1="96" x2="170" y2="132" stroke="#64748b" strokeWidth="2" />
              <line x1="148" y1="114" x2="192" y2="114" stroke="#64748b" strokeWidth="2" />

              {/* Wooden Door (shows woodwork inside home) */}
              <rect x="212" y="102" width="30" height="58" rx="2" fill="#92400e" stroke="#f59e0b" strokeWidth="1.5" />
              <circle cx="236" cy="132" r="2.5" fill="#fbbf24" />

              {/* Right Room: Window + Wooden Wardrobe */}
              <rect x="292" y="96" width="46" height="34" rx="3" fill="#bae6fd" fillOpacity="0.85" stroke="#cbd5e1" strokeWidth="2.5" />
              <line x1="315" y1="96" x2="315" y2="130" stroke="#64748b" strokeWidth="2" />
              {/* Wooden Wardrobe */}
              <rect x="354" y="102" width="38" height="58" rx="2" fill="#78350f" stroke="#d97706" strokeWidth="1.5" />
              <line x1="373" y1="102" x2="373" y2="160" stroke="#d97706" strokeWidth="1.5" />
            </motion.g>

            {/* 1. SUB-SLAB RETICULATED PIPES (Always visible under the house) */}
            <path
              d="M 94 146 L 94 202 L 402 202"
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Liquid Flowing Inside Pipes (Step >= 3) */}
            <motion.path
              d="M 94 146 L 94 202 L 402 202"
              fill="none"
              stroke="#2dd4bf"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={false}
              animate={{ pathLength: step >= 3 ? 1 : 0 }}
              transition={{ duration: 2.0, ease: 'easeInOut' }}
            />

            {/* Seepage Drops from Pipe into Soil (Step >= 3) */}
            {[140, 195, 250, 305, 360].map((cx, i) => (
              <g key={cx}>
                <circle cx={cx} cy={202} r="3.5" fill="#0f766e" />
                <motion.circle
                  cx={cx}
                  cy={214}
                  r="4"
                  fill="#2dd4bf"
                  initial={false}
                  animate={{
                    opacity: step >= 3 ? [0.95, 0] : 0,
                    y: step >= 3 ? [0, 24] : 0,
                  }}
                  transition={{
                    duration: 1.7,
                    repeat: step >= 3 && !reduce ? Infinity : 0,
                    delay: i * 0.18,
                  }}
                />
              </g>
            ))}

            {/* 3. EXTERIOR JUNCTION BOX mounted on Outside Wall */}
            <rect
              x="76"
              y="124"
              width="32"
              height="36"
              rx="6"
              fill="#0f172a"
              stroke={step === 2 || step === 6 ? '#fb7185' : '#2dd4bf'}
              strokeWidth="2.5"
            />
            <circle
              cx="92"
              cy="142"
              r="7"
              fill={step === 2 || step === 6 ? '#f43f5e' : '#2dd4bf'}
            />

            {/* PUMP & HOSE OUTSIDE HOUSE (Step 2 = Initial Pump, Step 6 = 3-5 Yr Refill) */}
            <motion.g
              initial={false}
              animate={{ opacity: step === 2 || step === 6 ? 1 : 0 }}
              transition={{ duration: 0.4 }}
            >
              {/* Motorized Pump Tank on Grass Outside */}
              <rect x="14" y="146" width="34" height="40" rx="6" fill="#0d9488" stroke="#5eead4" strokeWidth="2" />
              <rect x="20" y="138" width="22" height="8" rx="2" fill="#14b8a6" />
              {/* Hose from Pump to Exterior Box */}
              <path
                d="M 48 162 C 62 162, 62 142, 76 142"
                fill="none"
                stroke="#2dd4bf"
                strokeWidth="4"
                strokeDasharray="6 4"
              />
            </motion.g>

            {/* TERMITES CRAWLING FROM DEEP SOIL & BLOCKED AT BARRIER (Step >= 5) */}
            {[155, 255, 355].map((tx, idx) => (
              <motion.g
                key={tx}
                initial={false}
                animate={{
                  opacity: step >= 5 ? 1 : 0,
                  y: step >= 5 ? -14 : 0,
                }}
                transition={{ duration: 1.1, delay: idx * 0.15 }}
              >
                {/* Termite body & head */}
                <ellipse cx={tx} cy={276} rx="6" ry="4" fill="#f97316" />
                <circle cx={tx} cy={269} r="3.5" fill="#ef4444" />
                {/* Legs */}
                <line x1={tx - 8} y1={274} x2={tx + 8} y2={274} stroke="#fb923c" strokeWidth="1.5" />
                <line x1={tx - 7} y1={278} x2={tx + 7} y2={278} stroke="#fb923c" strokeWidth="1.5" />
                {/* Red Block X */}
                <line x1={tx - 7} y1={250} x2={tx + 7} y2={260} stroke="#ef4444" strokeWidth="2.8" strokeLinecap="round" />
                <line x1={tx + 7} y1={250} x2={tx - 7} y2={260} stroke="#ef4444" strokeWidth="2.8" strokeLinecap="round" />
              </motion.g>
            ))}

            {/* Numbered Callout Circles (1=Pipes, 2=House Slab, 3=Outside Box, 4=Soil) */}
            {[
              { n: '1', x: 265, y: 202 },
              { n: '2', x: 265, y: 176 },
              { n: '3', x: 92, y: 108 },
              { n: '4', x: 446, y: 264 },
            ].map((c) => (
              <g key={c.n}>
                <circle cx={c.x} cy={c.y} r="12" fill="#0f172a" stroke="#2dd4bf" strokeWidth="2" />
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
          /* TOP HOUSE FLOOR PLAN VIEW (Living, Bedroom, Kitchen, Bath) */
          <svg
            viewBox="0 0 480 300"
            role="img"
            aria-label={t('drip.viewTop')}
            className="w-full h-auto select-none"
          >
            {/* Plot Soil */}
            <rect x="0" y="0" width="480" height="300" rx="12" fill="#452c1e" />

            {/* House Concrete Floor Footprint */}
            <motion.rect
              x="74"
              y="28"
              width="366"
              height="244"
              rx="6"
              fill={step >= 1 ? '#475569' : '#452c1e'}
              stroke="#cbd5e1"
              strokeWidth="5"
              animate={{ fillOpacity: step >= 1 ? 0.75 : 0.15 }}
            />

            {/* Room Dividers (Makes it instantly recognizable as a home floor plan) */}
            <g stroke="#94a3b8" strokeWidth="2.5" opacity={step >= 1 ? 0.85 : 0.3}>
              <line x1="255" y1="28" x2="255" y2="272" />
              <line x1="74" y1="150" x2="440" y2="150" />
            </g>
            <g fill="#e2e8f0" fontSize="11" fontWeight="600" opacity={step >= 1 ? 0.85 : 0.4}>
              <text x="164" y="92" textAnchor="middle">LIVING ROOM</text>
              <text x="348" y="92" textAnchor="middle">BEDROOM</text>
              <text x="164" y="214" textAnchor="middle">KITCHEN</text>
              <text x="348" y="214" textAnchor="middle">BATH / UTILITY</text>
            </g>

            {/* Chemical Barrier Spread under entire house */}
            <motion.rect
              x="82"
              y="36"
              width="350"
              height="228"
              rx="6"
              fill="#2dd4bf"
              initial={false}
              animate={{ opacity: step >= 4 ? 0.3 : 0 }}
              transition={{ duration: 0.8 }}
            />

            {/* Reticulated Pipe Grid under all rooms */}
            <path
              d="M 52 84 L 94 84 L 94 48 L 420 48 L 420 252 L 94 252 L 94 84 M 200 48 L 200 252 M 312 48 L 312 252 M 94 150 L 420 150"
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="6"
              strokeLinejoin="round"
            />
            <motion.path
              d="M 52 84 L 94 84 L 94 48 L 420 48 L 420 252 L 94 252 L 94 84 M 200 48 L 200 252 M 312 48 L 312 252 M 94 150 L 420 150"
              fill="none"
              stroke="#2dd4bf"
              strokeWidth="3.5"
              strokeLinejoin="round"
              initial={false}
              animate={{ pathLength: step >= 3 ? 1 : 0 }}
              transition={{ duration: 2.0, ease: 'easeInOut' }}
            />

            {/* Exterior Refill Box Outside House Wall */}
            <rect
              x="28"
              y="66"
              width="30"
              height="36"
              rx="5"
              fill="#0f172a"
              stroke={step === 2 || step === 6 ? '#fb7185' : '#2dd4bf'}
              strokeWidth="2.5"
            />
            <circle
              cx="43"
              cy="84"
              r="6.5"
              fill={step === 2 || step === 6 ? '#f43f5e' : '#2dd4bf'}
            />
          </svg>
        )}
      </div>

      {/* Caption & Controls */}
      <div className="p-4 sm:p-5 bg-slate-950 border-t border-slate-800 space-y-4">
        <figcaption aria-live="polite" className="min-h-[3.2rem] flex items-center">
          <p className="text-base sm:text-lg font-semibold text-white leading-snug">
            {t(`drip.step${step + 1}`)}
          </p>
        </figcaption>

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

        <div className="pt-3 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-slate-200">
          <span>{t('drip.legend1')}</span>
          <span>{t('drip.legend2')}</span>
          <span>{t('drip.legend3')}</span>
          <span>{t('drip.legend4')}</span>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-[#5c3a21] border border-slate-600" />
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
