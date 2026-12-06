import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  X,
  ShieldCheck,
  CheckCircle2,
  Phone,
  MapPin,
  Calendar,
  MessageCircle,
} from 'lucide-react';
import { PEST_SERVICES } from '../data/services';
import { SITE_CONFIG, getWhatsAppLink } from '../config/siteConfig';
import { trackEvent } from '../utils/analytics';

interface BookingModalProps {
  isOpen: boolean;
  initialService?: string;
  initialNotes?: string;
  onClose: () => void;
}

const PROPERTY_TYPES = [
  'New construction site',
  'Independent house / villa',
  'Apartment / flat',
  'Shop / office',
  'Restaurant / kitchen',
  'Warehouse / factory',
];

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  initialService,
  initialNotes,
  onClose,
}) => {
  const { t, i18n } = useTranslation();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('Nellore City');
  const [property, setProperty] = useState('New construction site');
  const [service, setService] = useState(
    initialService || 'Pre-Construction Piping / Drip System Installation'
  );
  const [area, setArea] = useState('');
  const [floors, setFloors] = useState('');
  const [notes, setNotes] = useState(initialNotes || '');
  const [honeypot, setHoneypot] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const isPiping =
    service.toLowerCase().includes('piping') || property === 'New construction site';

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (initialService) {
      setService(initialService);
      if (initialService.toLowerCase().includes('piping')) {
        setProperty('New construction site');
      }
    }
    if (initialNotes) setNotes(initialNotes);
    setPhoneError('');
    setSubmitted(false);
  }, [initialService, initialNotes, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot.trim() !== '') {
      setSubmitted(true);
      return;
    }
    const cleaned = phone.replace(/[\s-]/g, '').replace(/^(\+91|91|0)/, '');
    if (!/^[6-9]\d{9}$/.test(cleaned)) {
      setPhoneError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    setPhoneError('');
    setSubmitting(true);

    const payload = {
      name: name.trim(),
      phone,
      location,
      property,
      service,
      area: isPiping ? area : '',
      floors: isPiping ? floors : '',
      notes,
      lang: i18n.language,
      submittedAt: new Date().toISOString(),
    };

    try {
      const webhookUrl =
        SITE_CONFIG.webhookUrl || import.meta.env.VITE_N8N_WEBHOOK_URL;
      if (webhookUrl) {
        const isGoogleScript = webhookUrl.includes('script.google.com');
        await fetch(webhookUrl, {
          method: 'POST',
          mode: isGoogleScript ? 'no-cors' : 'cors',
          redirect: 'follow',
          headers: {
            'Content-Type': isGoogleScript ? 'text/plain;charset=utf-8' : 'application/json',
          },
          body: JSON.stringify(payload),
        });
      }
      trackEvent('lead_submit', { service, property, lang: i18n.language });
      setSubmitted(true);
    } catch (err) {
      console.error('Lead webhook error:', err);
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappSummary = [
    `Hi, I'm ${name.trim() || 'a customer'} (${phone}).`,
    `Service: ${service}`,
    `Property: ${property}`,
    isPiping && area ? `Built-up area: ${area} sq.ft.${floors ? `, ${floors} floor(s)` : ''}` : '',
    `Location: ${location}`,
    notes ? `Notes: ${notes}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-modal-title"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-3xl bg-slate-900 text-slate-100 border border-teal-500/40 shadow-2xl"
          >
            <div className="px-6 py-5 bg-slate-950 border-b border-slate-800 flex items-center justify-between sticky top-0 z-10">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-teal-400" />
                <div>
                  <h3 id="booking-modal-title" className="font-display font-bold text-white text-lg">
                    {t('booking.title')}
                  </h3>
                  <p className="text-xs text-slate-300">{t('booking.sub')}</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 cursor-pointer"
                aria-label="Close booking modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submitted ? (
              <div className="p-8 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-teal-500/15 border border-teal-400/50 flex items-center justify-center mx-auto text-teal-400">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="font-display text-2xl font-bold text-white">
                  {t('booking.successTitle')}
                </h4>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                  {name || 'Valued Customer'} ({phone}) — {location}
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <a
                    href={getWhatsAppLink(whatsappSummary, i18n.language)}
                    onClick={() => trackEvent('whatsapp_click', { source: 'booking_success' })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25d366] hover:bg-[#1fb859] text-slate-950 font-bold text-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    {t('booking.waContinue')}
                  </a>
                  <button
                    onClick={onClose}
                    className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm cursor-pointer"
                  >
                    {t('booking.done')}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                {/* Honeypot anti-spam field */}
                <input
                  type="text"
                  name="npc_hp_check"
                  tabIndex={-1}
                  autoComplete="new-password"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  style={{ position: 'absolute', left: '-9999px', opacity: 0, pointerEvents: 'none' }}
                  aria-hidden="true"
                />
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-200 mb-1.5">
                      {t('booking.name')}
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 focus:border-teal-400 focus:outline-none text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-200 mb-1.5">
                      {t('booking.phone')}
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          setPhoneError('');
                        }}
                        placeholder="+91 94409 17184"
                        className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 focus:border-teal-400 focus:outline-none text-sm text-white"
                      />
                    </div>
                    {phoneError && <p className="text-xs text-rose-400 mt-1">{phoneError}</p>}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-200 mb-1.5">
                      {t('booking.service')}
                    </label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 focus:border-teal-400 focus:outline-none text-sm text-white"
                    >
                      {PEST_SERVICES.map((s) => (
                        <option key={s.id} value={s.name}>
                          {t(`services.items.${s.id}.name`, s.name)}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-200 mb-1.5">
                      {t('booking.property')}
                    </label>
                    <select
                      value={property}
                      onChange={(e) => setProperty(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 focus:border-teal-400 focus:outline-none text-sm text-white"
                    >
                      {PROPERTY_TYPES.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {isPiping && (
                  <div className="grid sm:grid-cols-2 gap-4 p-3.5 rounded-2xl bg-teal-950/40 border border-teal-500/40">
                    <div>
                      <label className="block text-xs font-medium text-teal-200 mb-1.5">
                        {t('booking.area')}
                      </label>
                      <input
                        type="number"
                        min={100}
                        value={area}
                        onChange={(e) => setArea(e.target.value)}
                        placeholder="e.g. 2400"
                        className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 focus:border-teal-400 focus:outline-none text-sm text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-teal-200 mb-1.5">
                        {t('booking.floors')}
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={30}
                        value={floors}
                        onChange={(e) => setFloors(e.target.value)}
                        placeholder="e.g. 2"
                        className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 focus:border-teal-400 focus:outline-none text-sm text-white"
                      />
                    </div>
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-200 mb-1.5">
                      {t('booking.location')}
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <select
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 focus:border-teal-400 focus:outline-none text-sm text-white"
                      >
                        <option>Nellore City</option>
                        <option>Magunta Layout / Dargamitta</option>
                        <option>Gudur / Naidupeta</option>
                        <option>Kavali / Buchireddypalem</option>
                        <option>Sri City / Tada Industrial</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-200 mb-1.5">
                      {t('booking.date')}
                    </label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="date"
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 focus:border-teal-400 focus:outline-none text-sm text-white"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-200 mb-1.5">
                    {t('booking.notes')}
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="PCC date / pest details..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 focus:border-teal-400 focus:outline-none text-sm text-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-500 hover:from-teal-500 hover:to-emerald-400 disabled:opacity-60 text-white font-semibold text-base shadow-lg transition-all cursor-pointer"
                >
                  {submitting ? t('booking.sending') : t('booking.submit')}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
