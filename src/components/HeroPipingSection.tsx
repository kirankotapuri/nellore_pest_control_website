import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { CheckCircle2, ArrowRight, Building2, Star, MessageCircle } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppLink } from '../config/siteConfig';
import { trackEvent } from '../utils/analytics';
import { DripExplainer } from './DripExplainer';

interface HeroPipingSectionProps {
  onOpenBooking: (preselectedService?: string) => void;
}

export const HeroPipingSection: React.FC<HeroPipingSectionProps> = ({ onOpenBooking }) => {
  const { t, i18n } = useTranslation();

  return (
    <section
      id="piping-hero"
      className="relative pt-24 pb-12 lg:pt-32 lg:pb-16 overflow-hidden bg-blueprint-grid bg-slate-950"
    >
      <div className="pointer-events-none absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full bg-teal-600/15 blur-[130px]" />
      <div className="pointer-events-none absolute top-40 -right-32 w-[460px] h-[460px] rounded-full bg-rose-600/10 blur-[130px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* LEFT COLUMN: Clean Above-The-Fold Hero */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 space-y-5"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/15 border border-teal-400/40 text-teal-200 text-xs font-semibold">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-teal-400" />
              </span>
              {t('hero.eyebrow')}
            </div>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.1rem] font-extrabold tracking-tight text-white leading-[1.15]">
              {t('hero.titleStart')}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-emerald-300 to-teal-300">
                {t('hero.titleHighlight')}
              </span>{' '}
              {t('hero.titleEnd')}
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              {t('hero.lead')}
            </p>

            {/* Primary CTA + WhatsApp Secondary */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                onClick={() => onOpenBooking('Pre-Construction Piping / Drip System Installation')}
                className="group inline-flex items-center gap-2.5 px-6 py-4 rounded-xl bg-gradient-to-r from-teal-600 to-teal-500 hover:from-teal-500 hover:to-emerald-500 text-white font-bold text-base shadow-xl shadow-teal-950/60 transition-all cursor-pointer"
              >
                <Building2 className="w-5 h-5" />
                <span>{t('hero.primaryCta')}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <a
                href={getWhatsAppLink(t('hero.waMsg'), i18n.language)}
                onClick={() => trackEvent('whatsapp_click', { source: 'hero_secondary' })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-4 rounded-xl bg-[#25d366] hover:bg-[#1fb859] text-slate-950 font-bold text-base transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: 7-Step Story-Driven DripExplainer */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <DripExplainer />
          </motion.div>
        </div>

        {/* Below-The-Fold Trust & Metrics Strip */}
        <div className="mt-12 pt-8 border-t border-slate-800/80 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 items-center">
          {[
            { value: t('hero.metric1Val'), label: t('hero.metric1Label') },
            { value: t('hero.metric2Val'), label: t('hero.metric2Label') },
            { value: t('hero.metric3Val'), label: t('hero.metric3Label') },
          ].map((stat) => (
            <div
              key={stat.label}
              className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-between"
            >
              <div>
                <div className="font-display text-xl font-bold text-teal-300">{stat.value}</div>
                <div className="text-xs sm:text-sm text-slate-200">{stat.label}</div>
              </div>
              <CheckCircle2 className="w-5 h-5 text-teal-400 shrink-0" />
            </div>
          ))}

          <a
            href={SITE_CONFIG.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-2xl bg-slate-900/90 border border-amber-500/30 hover:border-amber-400 flex items-center gap-3 transition-colors"
          >
            <Star className="w-6 h-6 text-amber-400 fill-current shrink-0" />
            <div>
              <div className="font-display text-sm font-bold text-white">{t('hero.trust2')}</div>
              <div className="text-xs text-teal-300">{t('hero.trust1')}</div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};
