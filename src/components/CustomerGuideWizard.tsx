import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  Compass,
  Home,
  Hammer,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  MessageCircle,
  HelpCircle,
  Bug,
  ShieldAlert,
  Sparkles,
  BedDouble,
  Zap,
  Wind,
  Rat,
  Pipette,
} from 'lucide-react';
import { PEST_SERVICES, PestService } from '../data/services';
import { getWhatsAppLink } from '../config/siteConfig';
import { trackEvent } from '../utils/analytics';

interface CustomerGuideWizardProps {
  onSelectService: (service: PestService) => void;
  onOpenBooking: (preselectedService?: string) => void;
}

type Step = 'stage' | 'pest' | 'severity' | 'result';
type StageType = 'new' | 'existing' | null;
type SeverityType = 'spotted' | 'regular' | 'heavy' | null;

const PEST_OPTIONS = [
  { id: 'termites', icon: ShieldAlert },
  { id: 'cockroaches', icon: Bug },
  { id: 'ants', icon: Sparkles },
  { id: 'rodents', icon: Rat },
  { id: 'bedbugs', icon: BedDouble },
  { id: 'fleas', icon: Zap },
  { id: 'wasps', icon: Wind },
  { id: 'spiders', icon: Pipette },
  { id: 'unknown', icon: HelpCircle },
];

const SEVERITY_IDS: { id: Exclude<SeverityType, null>; level: 'low' | 'mid' | 'high' }[] = [
  { id: 'spotted', level: 'low' },
  { id: 'regular', level: 'mid' },
  { id: 'heavy', level: 'high' },
];

export const CustomerGuideWizard: React.FC<CustomerGuideWizardProps> = ({
  onSelectService,
  onOpenBooking,
}) => {
  const { t, i18n } = useTranslation();
  const [step, setStep] = useState<Step>('stage');
  const [history, setHistory] = useState<Step[]>([]);
  const [stage, setStage] = useState<StageType>(null);
  const [pest, setPest] = useState<string | null>(null);
  const [severity, setSeverity] = useState<SeverityType>(null);

  const go = (next: Step) => {
    setHistory((h) => [...h, step]);
    setStep(next);
    if (next === 'result') {
      trackEvent('wizard_complete', { stage, pest, severity });
    }
  };

  const back = () => {
    setHistory((h) => {
      if (h.length === 0) return h;
      const prev = h[h.length - 1];
      setStep(prev);
      return h.slice(0, -1);
    });
  };

  const reset = () => {
    setStage(null);
    setPest(null);
    setSeverity(null);
    setHistory([]);
    setStep('stage');
  };

  const resolveServiceId = (): string | null => {
    if (stage === 'new') return 'pre-construction-piping';
    if (pest === 'cockroaches') {
      return severity === 'spotted' ? 'cockroach-control' : 'cockroach-extermination';
    }
    const map: Record<string, string> = {
      termites: 'termite-treatment',
      ants: 'ant-extermination',
      bedbugs: 'bed-bug-extermination',
      fleas: 'flea-mite-extermination',
      wasps: 'hornet-wasp-extermination',
      rodents: 'rodent-extermination',
      spiders: 'spider-extermination',
    };
    return pest ? map[pest] ?? null : null;
  };

  const stepNumber = step === 'stage' ? 1 : step === 'pest' ? 2 : 3;
  const resolvedId = resolveServiceId();
  const recommendedService = resolvedId ? PEST_SERVICES.find((s) => s.id === resolvedId) : null;
  const sevMeta = SEVERITY_IDS.find((s) => s.id === severity);

  return (
    <section
      id="customer-guide"
      className="py-20 lg:py-24 bg-slate-950 text-slate-100 border-t border-slate-900"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-widest text-teal-300 mb-3">
            <Compass className="w-4 h-4" />
            {t('wizard.kicker')}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            {t('wizard.title')}
          </h2>
          <p className="text-slate-200 mt-3 text-base">{t('wizard.sub')}</p>
        </div>

        <div className="rounded-3xl bg-slate-900 border border-teal-500/40 shadow-2xl overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 bg-slate-950 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                {[1, 2, 3].map((n) => (
                  <span
                    key={n}
                    className={`h-2 w-8 rounded-full transition-colors ${
                      n <= stepNumber ? 'bg-teal-400' : 'bg-slate-800'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs font-mono-tech text-slate-200">
                {step === 'result' ? t('wizard.recLabel') : t('wizard.stepOf', { n: stepNumber })}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {history.length > 0 && (
                <button
                  onClick={back}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  {t('wizard.back')}
                </button>
              )}
              {step !== 'stage' && (
                <button
                  onClick={reset}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-slate-200 hover:text-teal-300 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  {t('wizard.startOver')}
                </button>
              )}
            </div>
          </div>

          <div className="p-6 sm:p-8 min-h-[340px]">
            <AnimatePresence mode="wait">
              {step === 'stage' && (
                <motion.div
                  key="stage"
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.25 }}
                >
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {t('wizard.qStage')}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-200 mt-1 mb-6">
                    {t('wizard.qStageSub')}
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <button
                      onClick={() => {
                        setStage('new');
                        go('result');
                      }}
                      className="group relative p-6 rounded-2xl border border-teal-400/60 bg-gradient-to-br from-teal-950/70 to-slate-950 text-left hover:border-teal-300 transition-all cursor-pointer"
                    >
                      <span className="inline-block text-xs font-mono-tech uppercase px-2.5 py-0.5 rounded-full bg-rose-600 text-white font-bold mb-3">
                        {t('wizard.mostRec')}
                      </span>
                      <div className="w-12 h-12 rounded-xl bg-teal-500/20 text-teal-300 flex items-center justify-center mb-3 group-hover:bg-teal-500 group-hover:text-slate-950 transition-colors">
                        <Hammer className="w-6 h-6" />
                      </div>
                      <div className="font-display font-bold text-lg text-white">
                        {t('wizard.newBuild')}
                      </div>
                      <p className="text-sm text-slate-200 mt-1">{t('wizard.newBuildSub')}</p>
                    </button>

                    <button
                      onClick={() => {
                        setStage('existing');
                        go('pest');
                      }}
                      className="group p-6 rounded-2xl border border-slate-700 bg-slate-950 text-left hover:border-teal-400 transition-all cursor-pointer"
                    >
                      <div className="w-12 h-12 rounded-xl bg-slate-900 text-teal-300 flex items-center justify-center mb-3 mt-7 group-hover:bg-teal-500 group-hover:text-slate-950 transition-colors">
                        <Home className="w-6 h-6" />
                      </div>
                      <div className="font-display font-bold text-lg text-white">
                        {t('wizard.existingBuild')}
                      </div>
                      <p className="text-sm text-slate-200 mt-1">{t('wizard.existingBuildSub')}</p>
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 'pest' && (
                <motion.div
                  key="pest"
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.25 }}
                >
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {t('wizard.qPest')}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-200 mt-1 mb-6">
                    {t('wizard.qPestSub')}
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {PEST_OPTIONS.map((p) => {
                      const Icon = p.icon;
                      return (
                        <button
                          key={p.id}
                          onClick={() => {
                            setPest(p.id);
                            go(p.id === 'unknown' ? 'result' : 'severity');
                          }}
                          className="group flex items-center gap-3 p-4 rounded-2xl border border-slate-700 bg-slate-950 hover:border-teal-400 text-left transition-all cursor-pointer"
                        >
                          <div className="w-10 h-10 rounded-xl bg-teal-500/15 text-teal-300 flex items-center justify-center shrink-0 group-hover:bg-teal-500 group-hover:text-slate-950 transition-colors">
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className="font-display font-bold text-sm sm:text-base text-white">
                            {t(`wizard.pests.${p.id}`)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {step === 'severity' && (
                <motion.div
                  key="severity"
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.25 }}
                >
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {t('wizard.qSev')}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-200 mt-1 mb-6">
                    {t('wizard.qSevSub')}
                  </p>
                  <div className="grid sm:grid-cols-3 gap-4">
                    {SEVERITY_IDS.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => {
                          setSeverity(s.id);
                          go('result');
                        }}
                        className="p-5 rounded-2xl border border-slate-700 bg-slate-950 hover:border-teal-400 text-left transition-all cursor-pointer"
                      >
                        <span
                          className={`inline-block text-xs font-mono-tech uppercase px-2.5 py-0.5 rounded-full mb-3 ${
                            s.level === 'high'
                              ? 'bg-rose-500/20 text-rose-200'
                              : s.level === 'mid'
                                ? 'bg-amber-500/20 text-amber-200'
                                : 'bg-emerald-500/20 text-emerald-200'
                          }`}
                        >
                          {t(`wizard.sev.${s.id}.tag`)}
                        </span>
                        <div className="font-display font-bold text-base text-white">
                          {t(`wizard.sev.${s.id}.title`)}
                        </div>
                        <p className="text-sm text-slate-200 mt-1">
                          {t(`wizard.sev.${s.id}.desc`)}
                        </p>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 'result' && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                >
                  {!recommendedService ? (
                    <div className="space-y-4">
                      <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase text-teal-200 bg-teal-500/20 px-3 py-1 rounded-full">
                        <HelpCircle className="w-4 h-4" />
                        {t('wizard.unknownTitle')}
                      </div>
                      <h3 className="font-display text-2xl font-bold text-white">
                        {t('wizard.unknownTitle')}
                      </h3>
                      <p className="text-base text-slate-200 max-w-xl">{t('wizard.unknownDesc')}</p>
                      <div className="flex flex-wrap gap-3 pt-2">
                        <a
                          href={getWhatsAppLink(
                            'Hi, I’m not sure what pest I have. Can I share a photo for identification?',
                            i18n.language
                          )}
                          onClick={() => trackEvent('whatsapp_click', { source: 'wizard_unknown' })}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25d366] hover:bg-[#1fb859] text-slate-950 font-bold text-sm"
                        >
                          <MessageCircle className="w-4 h-4" />
                          {t('wizard.waUs')}
                        </a>
                        <button
                          onClick={reset}
                          className="px-5 py-3 rounded-xl border border-slate-700 text-slate-200 text-sm font-medium cursor-pointer"
                        >
                          {t('wizard.startOver')}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-5">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <span className="text-xs font-mono-tech uppercase text-teal-300">
                            {t('wizard.recForYou')}
                          </span>
                          <h3 className="font-display text-2xl font-extrabold text-white mt-0.5">
                            {t(`services.items.${recommendedService.id}.name`, recommendedService.name)}
                          </h3>
                        </div>
                        <span
                          className={`text-xs font-semibold px-3 py-1.5 rounded-full ${
                            stage === 'new'
                              ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/40'
                              : sevMeta?.level === 'high'
                                ? 'bg-rose-500/20 text-rose-200 border border-rose-400/40'
                                : sevMeta?.level === 'mid'
                                  ? 'bg-amber-500/20 text-amber-200 border border-amber-400/40'
                                  : 'bg-teal-500/20 text-teal-200 border border-teal-400/40'
                          }`}
                        >
                          {stage === 'new'
                            ? t('wizard.preSlabBadge')
                            : severity
                              ? t(`wizard.sev.${severity}.urg`)
                              : ''}
                        </span>
                      </div>

                      <p className="text-base text-slate-200 leading-relaxed">
                        {t(`services.items.${recommendedService.id}.desc`, recommendedService.description)}
                      </p>

                      <div className="grid sm:grid-cols-3 gap-3">
                        {recommendedService.protocol.slice(0, 3).map((p, i) => (
                          <div
                            key={p}
                            className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-2.5 text-sm text-slate-200"
                          >
                            <span className="w-6 h-6 rounded-full bg-teal-500 text-slate-950 font-bold flex items-center justify-center shrink-0">
                              {i + 1}
                            </span>
                            <span>{p}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        <button
                          onClick={() => onOpenBooking(recommendedService.name)}
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-semibold text-sm sm:text-base cursor-pointer"
                        >
                          <span>{t('wizard.bookThis')}</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                        <a
                          href={getWhatsAppLink(
                            `Hi, I need help with: ${recommendedService.name}`,
                            i18n.language
                          )}
                          onClick={() =>
                            trackEvent('whatsapp_click', {
                              source: 'wizard_result',
                              service: recommendedService.id,
                            })
                          }
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25d366] hover:bg-[#1fb859] text-slate-950 font-bold text-sm sm:text-base"
                        >
                          <MessageCircle className="w-4 h-4" />
                          {t('wizard.waUs')}
                        </a>
                        <button
                          onClick={() => onSelectService(recommendedService)}
                          className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl border border-slate-700 hover:border-teal-400 text-slate-100 text-sm font-medium cursor-pointer"
                        >
                          <CheckCircle2 className="w-4 h-4 text-teal-400" />
                          {t('wizard.details')}
                        </button>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
