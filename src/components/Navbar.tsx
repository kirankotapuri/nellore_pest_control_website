import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { PhoneCall, Menu, X, ShieldCheck, ArrowUpRight, Globe } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { LANGUAGES, SupportedLang } from '../i18n';
import { trackEvent } from '../utils/analytics';

interface NavbarProps {
  onOpenBooking: (preselectedService?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const { t, i18n } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: t('nav.piping'), href: '#piping-hero' },
    { label: t('nav.calculator'), href: '#piping-engineering' },
    { label: t('nav.finder'), href: '#customer-guide' },
    { label: t('nav.services'), href: '#services' },
    { label: t('nav.faq'), href: '#faq' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLangChange = (code: SupportedLang) => {
    i18n.changeLanguage(code);
    trackEvent('language_change', { lang: code });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-slate-950/95 backdrop-blur-xl border-b border-teal-500/25 shadow-lg shadow-black/40 py-2.5'
          : 'bg-gradient-to-b from-slate-950/95 to-transparent py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
        {/* Brand Identity */}
        <a href="#piping-hero" className="flex items-center gap-2.5 group shrink-0">
          <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white p-1 shadow-md ring-1 ring-teal-500/30 overflow-hidden transition-transform duration-300 group-hover:scale-105">
            <img
              src="/logo.png"
              alt="Nellore Pest Control Shield Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="leading-tight">
            <div className="font-display font-extrabold tracking-tight text-white text-sm sm:text-base">
              {t('brand.name')}
            </div>
            <div className="text-xs tracking-[0.16em] uppercase text-teal-300 font-semibold">
              {t('brand.sub')}
            </div>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-1 bg-slate-900/80 border border-slate-800 rounded-full px-2 py-1 backdrop-blur-md"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-1.5 text-sm font-medium text-slate-200 hover:text-white rounded-full hover:bg-teal-500/20 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions: Language Switcher + Call + Pinned CTA */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Language Switcher */}
          <div className="relative flex items-center bg-slate-900 border border-slate-700 rounded-xl px-2 py-1.5">
            <Globe className="w-4 h-4 text-teal-300 mr-1.5 shrink-0" aria-hidden="true" />
            <label htmlFor="lang-select" className="sr-only">
              Select Language
            </label>
            <select
              id="lang-select"
              value={i18n.language}
              onChange={(e) => handleLangChange(e.target.value as SupportedLang)}
              className="bg-transparent text-xs sm:text-sm font-semibold text-white focus:outline-none cursor-pointer pr-1"
            >
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code} className="bg-slate-900 text-white">
                  {l.nativeLabel}
                </option>
              ))}
            </select>
          </div>

          <a
            href={`tel:${SITE_CONFIG.phoneRaw}`}
            onClick={() => trackEvent('call_click', { location: 'navbar' })}
            className="hidden lg:flex items-center gap-2 text-xs font-semibold text-slate-200 hover:text-teal-300 transition-colors px-3 py-2 rounded-xl border border-slate-700 bg-slate-900/70"
          >
            <PhoneCall className="w-4 h-4 text-teal-400" />
            <span>{SITE_CONFIG.phone}</span>
          </a>

          <button
            onClick={() => onOpenBooking('Pre-Construction Piping / Drip System Installation')}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-teal-500 hover:from-teal-500 hover:to-emerald-500 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-teal-900/40 transition-all cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>{t('nav.bookCta')}</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>

          {/* Hamburger Toggle */}
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-100 hover:text-teal-300 cursor-pointer"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden bg-slate-950/98 backdrop-blur-xl border-b border-slate-800 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-3 rounded-xl text-base font-medium text-slate-100 hover:bg-teal-500/15 hover:text-teal-300"
                >
                  {link.label}
                </a>
              ))}
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking('Pre-Construction Piping / Drip System Installation');
                }}
                className="w-full mt-2 flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-teal-600 text-white font-semibold text-base"
              >
                <ShieldCheck className="w-5 h-5" />
                {t('nav.bookCta')}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
