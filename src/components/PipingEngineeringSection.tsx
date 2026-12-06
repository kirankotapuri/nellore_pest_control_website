import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  Ruler,
  Wrench,
  CalendarClock,
  CheckCircle2,
  ArrowRight,
  HardHat,
  Layers3,
  Droplets,
  ShieldCheck,
  RefreshCw,
  ScanSearch,
  BadgeIndianRupee,
  MessageCircle,
  Info,
} from 'lucide-react';
import { getWhatsAppLink } from '../config/siteConfig';
import { trackEvent } from '../utils/analytics';

interface PipingEngineeringSectionProps {
  onOpenBooking: (preselectedService?: string, notes?: string) => void;
}

const STEP_ICONS = [Layers3, Wrench, Droplets, CalendarClock];
const BENEFIT_ICONS = [ShieldCheck, RefreshCw, ScanSearch, BadgeIndianRupee];

export const PipingEngineeringSection: React.FC<PipingEngineeringSectionProps> = ({
  onOpenBooking,
}) => {
  const { t, i18n } = useTranslation();
  const [sqFt, setSqFt] = useState<number>(2400);
  const [selectedStage, setSelectedStage] = useState<string>('excavation');

  const pipingSteps = t('piping.steps', { returnObjects: true }) as {
    title: string;
    desc: string;
  }[];
  const constructionStages = t('piping.stages', { returnObjects: true }) as {
    id: string;
    label: string;
    timing: string;
    desc: string;
  }[];
  const timelineSteps = t('piping.timeline', { returnObjects: true }) as {
    label: string;
    sub?: string;
    hot?: boolean;
  }[];
  const benefits = t('piping.benefits', { returnObjects: true }) as {
    title: string;
    desc: string;
  }[];

  const estimatedPipeLow = Math.round(sqFt * 0.125);
  const estimatedPipeHigh = Math.round(sqFt * 0.155);
  const junctionBoxes = Math.max(1, Math.ceil(sqFt / 1800));
  const chemicalLow = Math.round(sqFt * 0.11);
  const chemicalHigh = Math.round(sqFt * 0.13);

  const stageObj =
    constructionStages.find((s) => s.id === selectedStage) || constructionStages[0];

  return (
    <section
      id="piping-engineering"
      className="py-20 lg:py-24 bg-slate-50 text-slate-900 border-t border-slate-200 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-12"
        >
          <span className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-widest text-teal-700 font-bold mb-2">
            <HardHat className="w-4 h-4" />
            {t('piping.kicker')}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
            {t('piping.titleStart')}{' '}
            <span className="text-teal-700">{t('piping.titleHighlight')}</span>
          </h2>
          <p className="text-slate-700 mt-3 text-base sm:text-lg leading-relaxed">
            {t('piping.sub')}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-6 items-center p-6 sm:p-8 rounded-3xl bg-white border border-teal-200 shadow-lg mb-12">
          <div className="lg:col-span-7 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono-tech uppercase font-bold text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
              <Info className="w-3.5 h-3.5" />
              {t('whyZero.kicker')}
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950">
              {t('whyZero.title')}
            </h3>
            <p className="text-base text-slate-700 leading-relaxed">{t('whyZero.desc')}</p>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md bg-slate-100">
              <img
                src="/images/piping-site.jpg"
                alt="Technician installing pre-construction HDPE anti-termite piping grid on sand bed before concrete pour"
                loading="lazy"
                className="w-full h-56 sm:h-64 object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-4">
            {pipingSteps.map((item, idx) => {
              const Icon = STEP_ICONS[idx % STEP_ICONS.length];
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="flex gap-4 p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-teal-500 transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center shrink-0 text-teal-700">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono-tech text-xs text-teal-700 font-bold">
                        0{idx + 1}
                      </span>
                      <h3 className="font-display font-bold text-slate-950 text-base sm:text-lg">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-sm sm:text-base text-slate-700 mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 rounded-3xl bg-slate-900 text-slate-100 border border-teal-500/40 p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-xs font-mono-tech uppercase text-teal-300 tracking-wider">
                  {t('piping.estKicker')}
                </span>
                <h3 className="font-display text-2xl font-bold text-white mt-0.5">
                  {t('piping.estTitle')}
                </h3>
              </div>
              <Ruler className="w-7 h-7 text-teal-300" />
            </div>

            <div className="space-y-3 mb-7">
              <div className="flex items-center justify-between gap-3 text-sm">
                <label htmlFor="sqft-input" className="text-slate-200 font-medium">
                  {t('piping.areaLabel')}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="sqft-input"
                    type="number"
                    inputMode="numeric"
                    min={400}
                    max={50000}
                    value={sqFt}
                    onChange={(e) => {
                      const val = Math.max(400, Math.min(50000, Number(e.target.value) || 400));
                      setSqFt(val);
                      trackEvent('estimator_change', { sqFt: val, stage: selectedStage });
                    }}
                    className="w-24 px-2.5 py-1 rounded-lg bg-slate-950 border border-teal-500/40 font-mono-tech text-base font-bold text-teal-300 text-right"
                  />
                  <span className="text-xs font-mono-tech text-slate-300">sq.ft.</span>
                </div>
              </div>
              <input
                id="sqft-slider"
                type="range"
                min={800}
                max={12000}
                step={200}
                value={sqFt}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setSqFt(val);
                  trackEvent('estimator_change', { sqFt: val, stage: selectedStage });
                }}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-teal-400"
              />
              <div className="flex justify-between text-xs font-mono-tech text-slate-300">
                <span>800 sq.ft.</span>
                <span>6,000 sq.ft.</span>
                <span>12,000 sq.ft.</span>
              </div>
            </div>

            <div className="space-y-2.5 mb-7">
              <div className="text-sm text-slate-200 font-medium">{t('piping.stageLabel')}</div>
              <div className="grid sm:grid-cols-3 gap-2.5">
                {constructionStages.map((stage) => {
                  const active = stage.id === selectedStage;
                  return (
                    <button
                      key={stage.id}
                      onClick={() => {
                        setSelectedStage(stage.id);
                        trackEvent('estimator_change', { sqFt, stage: stage.id });
                      }}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        active
                          ? 'bg-teal-500/20 border-teal-400 text-white'
                          : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <div className="text-xs font-semibold leading-snug">{stage.label}</div>
                    </button>
                  );
                })}
              </div>
              <p className="text-xs sm:text-sm text-slate-200 bg-slate-950/80 p-3 rounded-xl border border-slate-800">
                <strong className="text-teal-300">{stageObj.timing}:</strong> {stageObj.desc}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
                <div className="text-xs font-mono-tech text-slate-300 uppercase">
                  {t('piping.pipeNet')}
                </div>
                <div className="font-display text-lg sm:text-xl font-bold text-white mt-1">
                  {estimatedPipeLow}–{estimatedPipeHigh} m
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
                <div className="text-xs font-mono-tech text-slate-300 uppercase">
                  {t('piping.ports')}
                </div>
                <div className="font-display text-lg sm:text-xl font-bold text-teal-300 mt-1">
                  {junctionBoxes}
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
                <div className="text-xs font-mono-tech text-slate-300 uppercase">
                  {t('piping.firstCharge')}
                </div>
                <div className="font-display text-lg sm:text-xl font-bold text-white mt-1">
                  {chemicalLow}–{chemicalHigh} L
                </div>
              </div>
            </div>
            <p className="text-xs text-slate-300 mb-5">
              * Estimate only — exact pipe meters &amp; chemical volume are confirmed during our free site inspection.
            </p>

            <div className="space-y-2 mb-6 text-xs sm:text-sm text-slate-200">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                {t('piping.certNote')}
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                {t('piping.visitNote')}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() =>
                  onOpenBooking(
                    'Pre-Construction Piping / Drip System Installation',
                    `Area: ${sqFt} sq.ft. | Stage: ${stageObj.label} | ${estimatedPipeLow}-${estimatedPipeHigh}m piping, ${junctionBoxes} port(s).`
                  )
                }
                className="flex-1 py-3.5 px-5 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-500 hover:from-teal-500 hover:to-emerald-400 text-white font-semibold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
              >
                <span>{t('piping.quoteBtn')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={getWhatsAppLink(
                  `Hi, I'm planning a new construction (${sqFt} sq.ft., ${stageObj.label}) and would like a quote for pre-construction termite piping.`,
                  i18n.language
                )}
                onClick={() => trackEvent('whatsapp_click', { source: 'estimator' })}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 px-5 rounded-xl bg-[#25d366] hover:bg-[#1fb859] text-slate-950 font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </motion.div>
        </div>

        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm">
          <h3 className="font-display text-lg sm:text-xl font-bold text-slate-950 mb-6">
            {t('piping.timelineTitle')}
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {timelineSteps.map((step, i) => (
              <div
                key={step.label}
                className={`p-4 rounded-2xl border text-center transition-all ${
                  step.hot
                    ? 'bg-rose-50 border-rose-500 ring-2 ring-rose-300 shadow-md'
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex justify-center mb-2">
                  <svg viewBox="0 0 40 32" className="w-9 h-7" aria-hidden="true">
                    {i === 0 && (
                      <rect x="6" y="6" width="28" height="20" rx="2" fill="none" stroke="#0f766e" strokeWidth="2" strokeDasharray="3 2" />
                    )}
                    {i === 1 && (
                      <path d="M4 24h32M10 24v-8h20v8" fill="none" stroke="#0f766e" strokeWidth="2" />
                    )}
                    {i === 2 && (
                      <g>
                        <path d="M4 24h32" stroke="#e11d48" strokeWidth="3" />
                        <path d="M10 20h20" stroke="#0d9488" strokeWidth="3" strokeDasharray="3 2" />
                        <circle cx="20" cy="10" r="4" fill="#e11d48" />
                      </g>
                    )}
                    {i === 3 && (
                      <rect x="6" y="16" width="28" height="10" rx="1" fill="#0f766e" opacity="0.25" stroke="#0f766e" strokeWidth="2" />
                    )}
                    {i === 4 && (
                      <path d="M8 26V14h24v12M6 14l14-9 14 9" fill="none" stroke="#0f766e" strokeWidth="2" />
                    )}
                    {i === 5 && (
                      <path d="M8 26V14h24v12M6 14l14-9 14 9M17 26v-7h6v7" fill="#0f766e" fillOpacity="0.15" stroke="#0f766e" strokeWidth="2" />
                    )}
                  </svg>
                </div>
                <div className="flex justify-center mb-1.5">
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono-tech font-bold ${
                      step.hot
                        ? 'bg-rose-600 text-white'
                        : 'bg-slate-200 text-slate-800'
                    }`}
                  >
                    {i + 1}
                  </span>
                </div>
                <div className="text-xs sm:text-sm font-bold text-slate-900">{step.label}</div>
                {step.sub && (
                  <div className="text-xs font-mono-tech text-rose-700 font-semibold mt-1">
                    {step.sub}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          {benefits.map((b, i) => {
            const Icon = BENEFIT_ICONS[i % BENEFIT_ICONS.length];
            return (
              <div
                key={b.title}
                className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-teal-400 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-3.5">
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="font-display font-bold text-slate-950 text-base">{b.title}</h4>
                <p className="text-sm text-slate-700 mt-1.5 leading-relaxed">{b.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
