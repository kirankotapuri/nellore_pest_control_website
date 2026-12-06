import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  ShieldCheck,
  Award,
  Leaf,
  MapPin,
  PhoneCall,
  ArrowRight,
  Mail,
  Clock,
  X,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface TrustAndFooterProps {
  onOpenBooking: (preselectedService?: string) => void;
}

type PolicyType = 'privacy' | 'terms' | 'warranty' | null;

const POLICY_CONTENT: Record<
  Exclude<PolicyType, null>,
  { title: string; updated: string; points: string[] }
> = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Effective: December 2026',
    points: [
      'We collect only the contact details you voluntarily submit (name, phone number, locality, property type, and plot size) to schedule your site inspection or share a piping quote.',
      'Your phone number and site details are never sold, rented, or shared with third-party marketers.',
      'Language preference is stored locally in your browser (localStorage) solely to remember your chosen language.',
      'You may request deletion of your enquiry records at any time by calling +91 94409 17184 or emailing nellorepestcontrol.official@gmail.com.',
    ],
  },
  terms: {
    title: 'Terms of Service',
    updated: 'Effective: December 2026',
    points: [
      'Online estimator figures (pipe meters and chemical liters) are preliminary engineering estimates; exact specifications and pricing are finalized after physical site inspection.',
      'Pre-construction piping installations require coordination with your site contractor prior to PCC / plinth concrete pouring.',
      'For occupied premises, customers agree to follow technician safety instructions regarding ventilation, food storage, and pet isolation during treatment.',
    ],
  },
  warranty: {
    title: 'Warranty & Service Guarantee Policy',
    updated: 'Effective: December 2026',
    points: [
      'Pre-Construction Piping / Drip System installations include a 10-Year Structural Protection Plan, subject to scheduled 3–5 year external chemical recharging.',
      'Post-construction Anti-Termite treatments carry a 5-Year Written Warranty covering treated zones; general pest treatments carry 60- to 90-day service guarantees.',
      'If subterranean termite activity returns in treated zones during an active warranty period, Nellore Pest Control provides complimentary re-treatment.',
    ],
  },
};

export const TrustAndFooter: React.FC<TrustAndFooterProps> = ({ onOpenBooking }) => {
  const { t } = useTranslation();
  const [activePolicy, setActivePolicy] = useState<PolicyType>(null);

  useEffect(() => {
    if (!activePolicy) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePolicy(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activePolicy]);

  return (
    <>
      <section
        id="trust"
        className="py-20 bg-gradient-to-b from-slate-950 to-slate-900/80 border-t border-slate-900"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6 mb-14">
            {[
              {
                icon: Award,
                title: 'Engineered Sub-Slab Piping',
                desc: 'Every pre-construction piping layout is pressure-tested before slab pouring for uniform, long-lasting soil coverage.',
              },
              {
                icon: Leaf,
                title: 'Child, Pet & Kitchen Safe',
                desc: 'WHO Class-III low-toxicity, odorless gels and micro-encapsulated barriers designed for occupied homes, hospitals, and food facilities.',
              },
              {
                icon: ShieldCheck,
                title: 'Written Digital Warranties',
                desc: 'Receive an official treatment & pressure-test certificate with scheduled refill reminders for 5-year and 10-year protection plans.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-6 rounded-3xl bg-slate-900/70 border border-slate-800/90"
                >
                  <div className="w-11 h-11 rounded-2xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400 mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-white text-lg">{item.title}</h3>
                  <p className="text-sm text-slate-300 mt-2 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="rounded-3xl bg-gradient-to-r from-teal-950/90 via-slate-900 to-slate-900 border border-teal-500/40 p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-2xl">
            <div className="max-w-2xl">
              <span className="text-xs font-mono-tech uppercase tracking-widest text-teal-300">
                {t('footer.ctaKicker')}
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-2">
                {t('footer.ctaTitle')}
              </h3>
              <p className="text-slate-200 text-sm sm:text-base mt-2">{t('footer.ctaSub')}</p>
            </div>
            <button
              onClick={() => onOpenBooking('Pre-Construction Piping / Drip System Installation')}
              className="shrink-0 inline-flex items-center gap-2.5 px-6 py-4 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm sm:text-base transition-colors cursor-pointer"
            >
              <span>{t('footer.ctaBtn')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <footer className="bg-slate-950 border-t border-slate-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-12 gap-8 pb-8 border-b border-slate-900">
            {/* Brand & Service Area */}
            <div className="md:col-span-5 space-y-3">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-white p-1.5 shadow-md">
                  <img
                    src="/logo.png"
                    alt="Nellore Pest Control"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <div className="font-display font-extrabold text-white text-lg">
                    {t('brand.name')} {t('brand.sub')}
                  </div>
                  <div className="text-xs text-slate-300 flex items-center gap-1.5 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                    {SITE_CONFIG.area}
                  </div>
                </div>
              </div>
              <p className="text-sm text-slate-300 max-w-sm leading-relaxed">
                Pre-construction reticulated anti-termite piping &amp; residential/commercial pest
                management across Nellore District.
              </p>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3 space-y-2.5">
              <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider">
                Navigation
              </h4>
              <ul className="space-y-2 text-sm text-slate-300">
                <li>
                  <a href="#piping-hero" className="hover:text-teal-300 transition-colors">
                    {t('nav.piping')}
                  </a>
                </li>
                <li>
                  <a href="#piping-engineering" className="hover:text-teal-300 transition-colors">
                    {t('nav.calculator')}
                  </a>
                </li>
                <li>
                  <a href="#customer-guide" className="hover:text-teal-300 transition-colors">
                    {t('nav.finder')}
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-teal-300 transition-colors">
                    {t('nav.services')}
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-teal-300 transition-colors">
                    {t('nav.faq')}
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact & Hours */}
            <div className="md:col-span-4 space-y-2.5">
              <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider">
                Contact &amp; Hours
              </h4>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li>
                  <a
                    href={`tel:${SITE_CONFIG.phoneRaw}`}
                    className="flex items-center gap-2 text-teal-300 font-semibold hover:underline"
                  >
                    <PhoneCall className="w-4 h-4 shrink-0" />
                    {SITE_CONFIG.phone} ({t('footer.dispatch')})
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="flex items-center gap-2 hover:text-teal-300"
                  >
                    <Mail className="w-4 h-4 text-teal-400 shrink-0" />
                    {SITE_CONFIG.email}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-teal-400 shrink-0" />
                  {SITE_CONFIG.hours}
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Legal & Copyright Row */}
          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-slate-300">
            <span>© {new Date().getFullYear()} Nellore Pest Control. All rights reserved.</span>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => setActivePolicy('privacy')}
                className="hover:text-teal-300 underline underline-offset-4 cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setActivePolicy('terms')}
                className="hover:text-teal-300 underline underline-offset-4 cursor-pointer"
              >
                Terms of Service
              </button>
              <button
                type="button"
                onClick={() => setActivePolicy('warranty')}
                className="hover:text-teal-300 underline underline-offset-4 cursor-pointer"
              >
                Warranty Policy
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Legal / Policy Modal */}
      <AnimatePresence>
        {activePolicy && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePolicy(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="policy-modal-title"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl bg-slate-900 text-slate-100 border border-teal-500/40 p-6 sm:p-8 shadow-2xl relative"
            >
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                aria-label="Close policy modal"
                className="absolute top-4 right-4 p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <span className="text-xs font-mono-tech text-teal-300">
                {POLICY_CONTENT[activePolicy].updated}
              </span>
              <h3
                id="policy-modal-title"
                className="font-display text-2xl font-extrabold text-white mt-1 mb-4"
              >
                {POLICY_CONTENT[activePolicy].title}
              </h3>
              <ul className="space-y-3 text-sm sm:text-base text-slate-200 leading-relaxed">
                {POLICY_CONTENT[activePolicy].points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <span className="text-teal-400 mt-1">•</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
