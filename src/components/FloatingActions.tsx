import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { PhoneCall, MessageCircle } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppLink } from '../config/siteConfig';
import { trackEvent } from '../utils/analytics';

export const FloatingActions: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [scrollPct, setScrollPct] = useState(0);
  const [showMobileBar, setShowMobileBar] = useState(false);
  const [keyboardOpen, setKeyboardOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setScrollPct(max > 0 ? (window.scrollY / max) * 100 : 0);
      setShowMobileBar(window.scrollY > 200);
    };

    const onFocusIn = (e: FocusEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
        setKeyboardOpen(true);
      }
    };
    const onFocusOut = () => setKeyboardOpen(false);

    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('focusout', onFocusOut);
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('focusout', onFocusOut);
    };
  }, []);

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 h-[3px] z-[60] bg-gradient-to-r from-teal-400 to-rose-500 transition-[width] duration-75"
        style={{ width: `${scrollPct}%` }}
      />

      {/* Desktop Floating WhatsApp & Call Buttons */}
      <div className="hidden md:flex fixed right-5 bottom-5 z-40 flex-col gap-3">
        <a
          href={getWhatsAppLink(t('hero.waMsg'), i18n.language)}
          onClick={() => trackEvent('whatsapp_click', { source: 'desktop_fab' })}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="w-14 h-14 rounded-full bg-[#25d366] hover:bg-[#1fb859] text-slate-950 shadow-xl shadow-black/50 flex items-center justify-center transition-transform hover:scale-110"
        >
          <MessageCircle className="w-6 h-6" />
        </a>
        <a
          href={`tel:${SITE_CONFIG.phoneRaw}`}
          onClick={() => trackEvent('call_click', { source: 'desktop_fab' })}
          aria-label="Call Nellore Pest Control"
          className="w-14 h-14 rounded-full bg-teal-600 hover:bg-teal-500 text-white shadow-xl shadow-black/50 flex items-center justify-center transition-transform hover:scale-110"
        >
          <PhoneCall className="w-5 h-5" />
        </a>
      </div>

      {/* Sticky Mobile Bottom Bar: 2 full-width buttons (Call + WhatsApp), min 52px tall, after 200px scroll */}
      {showMobileBar && !keyboardOpen && (
        <div
          className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-slate-950/95 backdrop-blur-xl border-t border-slate-800 px-3 pt-2.5 grid grid-cols-2 gap-2.5 shadow-2xl"
          style={{ paddingBottom: 'calc(0.625rem + env(safe-area-inset-bottom))' }}
        >
          <a
            href={`tel:${SITE_CONFIG.phoneRaw}`}
            onClick={() => trackEvent('call_click', { source: 'mobile_bar' })}
            className="min-h-[52px] flex items-center justify-center gap-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-base"
          >
            <PhoneCall className="w-5 h-5" />
            <span>{t('mobileBar.call')}</span>
          </a>
          <a
            href={getWhatsAppLink(t('hero.waMsg'), i18n.language)}
            onClick={() => trackEvent('whatsapp_click', { source: 'mobile_bar' })}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[52px] flex items-center justify-center gap-2 rounded-xl bg-[#25d366] hover:bg-[#1fb859] text-slate-950 font-bold text-base"
          >
            <MessageCircle className="w-5 h-5" />
            <span>{t('mobileBar.whatsapp')}</span>
          </a>
        </div>
      )}
    </>
  );
};
