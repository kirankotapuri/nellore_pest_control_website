import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  PhoneCall,
  SearchCheck,
  SprayCan,
  RefreshCw,
  Building2,
  Award,
  Leaf,
  Clock,
  Wrench,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Star,
  ShieldCheck,
  FileCheck2,
  X,
  ExternalLink,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { trackEvent } from '../utils/analytics';
import { BeforeAfterCompare } from './BeforeAfterCompare';

const HOW_ICONS = [PhoneCall, SearchCheck, SprayCan, RefreshCw];
const WHY_ICONS = [Building2, Award, Leaf, Clock, Wrench, PhoneCall];

const SITE_GALLERY = [
  {
    src: '/images/piping-site.jpg',
    title: 'Pre-Slab HDPE Piping Grid',
    loc: 'Magunta Layout, Nellore',
    alt: 'Technician laying pre-construction anti-termite piping grid on sand bed before concrete pour',
  },
  {
    src: '/images/termite-before-after.jpg',
    title: 'Mud-Tube Damage vs Protected Wood',
    loc: 'Dargamitta, Nellore',
    alt: 'Comparison of termite mud tube damage on wooden frame versus protected modern wardrobe',
  },
  {
    src: '/images/technician-inspection.jpg',
    title: 'Odorless Kitchen Perimeter Inspection',
    loc: 'Vedayapalem, Nellore',
    alt: 'Uniformed technician inspecting modern kitchen cabinet perimeter with flashlight and sprayer',
  },
];

const CERTIFICATES = [
  {
    id: 'warranty',
    title: '10-Year Structural Protection Bond',
    issuer: 'Nellore Pest Control Quality Assurance',
    summary:
      'Digital pressure-test log and as-built piping blueprint issued upon completion of every pre-construction installation.',
    code: 'NPC-WARRANTY-10Y',
  },
];

const REVIEWS = [
  {
    name: 'Srinivasulu Reddy',
    area: 'Magunta Layout, Nellore',
    text: 'They coordinated directly with our site engineer right before PCC pouring. The reticulated piping and external junction box were installed cleanly in one day.',
  },
  {
    name: 'Lakshmi Narayana',
    area: 'Dargamitta, Nellore',
    text: 'Zero odor and no need to shut down our restaurant kitchen. Their preventive cockroach control program keeps our dining and prep zones completely pest-free.',
  },
  {
    name: 'Prasad Builders & Developers',
    area: 'Gudur Road, Nellore',
    text: 'We use Nellore Pest Control across our villa projects for pre-construction anti-termite piping. Punctual, clean pressure-testing, and proper handover certificates.',
  },
];

export const ProcessStatsFaqSection: React.FC = () => {
  const { t } = useTranslation();
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [activeCert, setActiveCert] = useState<(typeof CERTIFICATES)[number] | null>(null);
  const revRef = useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!activeCert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCert(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeCert]);

  const howSteps = t('how.steps', { returnObjects: true }) as { title: string; desc: string }[];
  const whyItems = t('how.why', { returnObjects: true }) as { title: string; desc: string }[];
  const faqs = t('faq.items', { returnObjects: true }) as { q: string; a: string }[];

  const scrollReviews = (dir: -1 | 1) => {
    revRef.current?.scrollBy({ left: dir * 380, behavior: 'smooth' });
  };

  return (
    <>
      <section className="py-20 bg-slate-950 text-slate-100 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-mono-tech uppercase tracking-widest text-teal-300">
                {t('trust.kicker')}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-2">
                {t('trust.title')}
              </h2>
              <p className="text-slate-200 mt-2 text-base">{t('trust.sub')}</p>
            </div>

            <a
              href={SITE_CONFIG.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white text-slate-950 font-bold text-sm shadow-lg hover:bg-slate-100 transition-colors shrink-0"
            >
              <Star className="w-4 h-4 text-amber-500 fill-current" />
              <span>{t('trust.googleBadge')}</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-600" />
            </a>
          </div>

          <div className="mb-10">
            <BeforeAfterCompare
              beforeSrc="/images/termite-before-after.jpg"
              afterSrc="/images/piping-site.jpg"
              alt="Interactive comparison of unprotected termite-damaged wood versus protected piping structure"
            />
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {SITE_GALLERY.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 shadow-lg"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-56 object-cover"
                />
                <div className="p-5">
                  <h3 className="font-display font-bold text-white text-base sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-teal-300 mt-1">{item.loc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="max-w-lg mx-auto">
            {CERTIFICATES.map((cert) => (
              <button
                key={cert.id}
                type="button"
                onClick={() => {
                  setActiveCert(cert);
                  trackEvent('certificate_open', { certId: cert.id });
                }}
                className="text-left p-5 rounded-2xl bg-slate-900/90 border border-teal-500/30 hover:border-teal-400 transition-all cursor-pointer flex items-start justify-between gap-4"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-teal-500/15 text-teal-300 flex items-center justify-center shrink-0">
                    <FileCheck2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-white text-base">{cert.title}</div>
                    <div className="text-xs text-slate-300 mt-0.5">{cert.issuer}</div>
                    <span className="inline-block text-xs font-semibold text-teal-300 mt-2 underline underline-offset-4">
                      {t('trust.viewCert')}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="how" className="py-20 bg-slate-900/60 text-slate-100 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-mono-tech uppercase tracking-widest text-teal-300">
              {t('how.kicker')}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-2">
              {t('how.title')}
            </h2>
            <p className="text-slate-200 mt-2.5 text-base">{t('how.sub')}</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {howSteps.map((h, i) => {
              const Icon = HOW_ICONS[i % HOW_ICONS.length];
              return (
                <motion.div
                  key={h.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="text-center p-6 rounded-3xl bg-slate-950 border border-slate-800"
                >
                  <div className="w-14 h-14 mx-auto rounded-full bg-teal-500/15 border border-teal-500/40 text-teal-300 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-white text-lg">{h.title}</h3>
                  <p className="text-sm text-slate-200 mt-2 leading-relaxed">{h.desc}</p>
                </motion.div>
              );
            })}
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
            {SITE_CONFIG.stats.map((s) => (
              <div
                key={s.labelKey}
                className="p-6 rounded-3xl bg-slate-950 border border-slate-800 text-center"
              >
                <div className="font-display text-3xl sm:text-4xl font-extrabold text-teal-300">
                  {s.value.toLocaleString()}
                  {s.suffix}
                </div>
                <div className="text-xs sm:text-sm text-slate-200 mt-1.5 font-medium">
                  {t(s.labelKey, s.fallbackLabel)}
                </div>
              </div>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
            {whyItems.map((w, i) => {
              const Icon = WHY_ICONS[i % WHY_ICONS.length];
              return (
                <div
                  key={w.title}
                  className="p-6 rounded-3xl bg-slate-950/80 border border-slate-800"
                >
                  <div className="w-11 h-11 rounded-2xl bg-teal-500/15 text-teal-300 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-white text-lg">{w.title}</h3>
                  <p className="text-sm text-slate-200 mt-1.5 leading-relaxed">{w.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-mono-tech uppercase tracking-widest text-teal-300">
                {t('how.reviewsKicker')}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-1">
                {t('how.reviewsTitle')}
              </h2>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => scrollReviews(-1)}
                className="w-10 h-10 rounded-full border border-slate-700 hover:border-teal-400 text-slate-200 flex items-center justify-center cursor-pointer"
                aria-label="Previous review"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => scrollReviews(1)}
                className="w-10 h-10 rounded-full border border-slate-700 hover:border-teal-400 text-slate-200 flex items-center justify-center cursor-pointer"
                aria-label="Next review"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div ref={revRef} className="flex gap-5 overflow-x-auto pb-2 snap-x snap-mandatory">
            {REVIEWS.map((r) => (
              <div
                key={r.name}
                className="min-w-[300px] sm:min-w-[370px] flex-1 snap-start p-6 rounded-3xl bg-slate-950 border border-slate-800 flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 text-amber-400 mb-3">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed">“{r.text}”</p>
                </div>
                <div className="flex items-center gap-3 mt-5 pt-4 border-t border-slate-800">
                  <div className="w-10 h-10 rounded-full bg-teal-600 text-white font-bold flex items-center justify-center">
                    {r.name[0]}
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-white">{r.name}</div>
                    <div className="text-xs text-teal-300">{r.area}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="py-20 bg-slate-50 text-slate-900 border-t border-slate-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-mono-tech uppercase tracking-widest text-teal-700 font-bold">
              {t('faq.kicker')}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-950 mt-2">
              {t('faq.title')}
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((item, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl border transition-colors bg-white ${
                    isOpen ? 'border-teal-600 shadow-md' : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <button
                    id={`faq-btn-${i}`}
                    onClick={() => setOpenFaq(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left cursor-pointer"
                  >
                    <span className="font-display font-bold text-base text-slate-950">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-teal-700 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${i}`}
                        role="region"
                        aria-labelledby={`faq-btn-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 text-sm sm:text-base text-slate-700 leading-relaxed">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCert(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="cert-title"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl bg-white text-slate-900 p-7 shadow-2xl border-4 border-teal-600 relative"
            >
              <button
                onClick={() => setActiveCert(null)}
                aria-label="Close certificate"
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="w-14 h-14 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center mb-4 border border-teal-200">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <div className="text-xs font-mono-tech uppercase text-teal-700 font-bold">
                {activeCert.code}
              </div>
              <h3 id="cert-title" className="font-display text-2xl font-extrabold text-slate-950 mt-1">
                {activeCert.title}
              </h3>
              <div className="text-xs font-semibold text-slate-600 mt-1">{activeCert.issuer}</div>
              <p className="text-sm sm:text-base text-slate-700 mt-4 leading-relaxed">
                {activeCert.summary}
              </p>
              <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
                <span>Verified by Nellore Pest Control</span>
                <span className="font-mono-tech font-bold text-teal-700">ACTIVE</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
