import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  Compass,
  ShieldAlert,
  ShieldCheck,
  Bug,
  Sparkles,
  BedDouble,
  Rat,
  Zap,
  Wind,
  Pipette,
  ArrowUpRight,
  Clock,
  X,
  CheckCircle2,
  AlertTriangle,
  ChevronDown,
} from 'lucide-react';
import { PEST_SERVICES, PestService, ServiceCategory } from '../data/services';

interface ServicesShowcaseProps {
  selectedService: PestService | null;
  onSelectService: (service: PestService | null) => void;
  onOpenBooking: (preselectedService?: string) => void;
}

const ICON_MAP = {
  Compass,
  ShieldAlert,
  ShieldCheck,
  Bug,
  Sparkles,
  BedDouble,
  Rat,
  Zap,
  Wind,
  Pipette,
};

export const ServicesShowcase: React.FC<ServicesShowcaseProps> = ({
  selectedService,
  onSelectService,
  onOpenBooking,
}) => {
  const { t } = useTranslation();
  const [filter, setFilter] = useState<'all' | ServiceCategory>('all');
  const [expanded, setExpanded] = useState(false);

  React.useEffect(() => {
    if (!selectedService) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSelectService(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedService, onSelectService]);

  const filters: { id: 'all' | ServiceCategory; label: string }[] = [
    { id: 'all', label: t('services.filters.all') },
    { id: 'structural', label: t('services.filters.structural') },
    { id: 'crawling', label: t('services.filters.crawling') },
    { id: 'rodent-stinging', label: t('services.filters.rodent-stinging') },
  ];

  const filtered =
    filter === 'all' ? PEST_SERVICES : PEST_SERVICES.filter((s) => s.category === filter);

  const displayed = filter === 'all' && !expanded ? filtered.slice(0, 4) : filtered;

  return (
    <section id="services" className="py-20 lg:py-24 bg-white text-slate-900 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="text-xs font-mono-tech uppercase tracking-widest text-teal-700 font-bold">
              {t('services.kicker')}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-950 mt-2">
              {t('services.title')}
            </h2>
            <p className="text-slate-700 mt-2.5 text-base">{t('services.sub')}</p>
          </div>

          <div className="flex flex-wrap gap-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
            {filters.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-teal-700 text-white shadow-sm'
                      : 'text-slate-700 hover:text-slate-950'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-5">
          {displayed.map((service) => {
            const Icon = ICON_MAP[service.iconName];
            const localizedName = t(`services.items.${service.id}.name`, service.name);
            const localizedDesc = t(`services.items.${service.id}.desc`, service.description);
            return (
              <motion.button
                key={service.id}
                type="button"
                layout
                onClick={() => onSelectService(service)}
                className={`group text-left rounded-3xl overflow-hidden border transition-all cursor-pointer flex flex-col justify-between ${
                  service.isHero
                    ? 'bg-slate-950 text-white border-teal-500 shadow-xl hover:border-teal-400'
                    : 'bg-slate-50 text-slate-900 border-slate-200 hover:border-teal-500 hover:bg-white hover:shadow-lg'
                }`}
              >
                <div>
                  {/* Real Pest / Service Photo Header */}
                  <div className="relative h-44 w-full overflow-hidden bg-slate-200">
                    <img
                      src={service.image}
                      alt={localizedName}
                      loading="lazy"
                      decoding="async"
                      width={600}
                      height={360}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center border shadow-sm ${
                          service.isHero
                            ? 'bg-teal-500 text-slate-950 border-teal-400'
                            : 'bg-white/95 text-teal-700 border-white'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                    <span
                      className={`absolute bottom-3 left-3 text-xs font-mono-tech uppercase px-2.5 py-1 rounded-full border font-semibold backdrop-blur-sm ${
                        service.isHero
                          ? 'bg-teal-500/90 text-slate-950 border-teal-300'
                          : 'bg-slate-950/80 text-white border-slate-700'
                      }`}
                    >
                      {service.badge}
                    </span>
                  </div>

                  <div className="p-5 pb-0">
                    <h3
                      className={`font-display text-lg sm:text-xl font-bold ${
                        service.isHero ? 'text-white' : 'text-slate-950 group-hover:text-teal-700'
                      }`}
                    >
                      {localizedName}
                    </h3>
                    <p
                      className={`text-sm mt-2 leading-relaxed line-clamp-3 ${
                        service.isHero ? 'text-slate-200' : 'text-slate-700'
                      }`}
                    >
                      {localizedDesc}
                    </p>
                  </div>
                </div>

                <div
                  className={`mx-5 mb-5 mt-5 pt-4 border-t flex items-center justify-between text-xs font-semibold ${
                    service.isHero
                      ? 'border-slate-800 text-teal-300'
                      : 'border-slate-200 text-teal-700'
                  }`}
                >
                  <span>{service.warranty}</span>
                  <span className="inline-flex items-center gap-1">
                    {t('services.protocolLink')}
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        {filter === 'all' && (
          <div className="mt-10 text-center">
            <button
              onClick={() => setExpanded((v) => !v)}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm sm:text-base shadow-md transition-colors cursor-pointer"
            >
              <span>{expanded ? t('services.collapse') : t('services.showAll')}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`}
              />
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => onSelectService(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="service-modal-title"
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-slate-900 text-slate-100 border border-teal-500/40 shadow-2xl p-6 sm:p-8"
            >
              <div className="mb-5 rounded-2xl overflow-hidden border border-slate-800 h-48">
                <img
                  src={selectedService.image}
                  alt={t(`services.items.${selectedService.id}.name`, selectedService.name)}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <span className="text-xs font-mono-tech uppercase px-2.5 py-1 rounded-full bg-teal-500/20 text-teal-200 border border-teal-500/30">
                    {selectedService.badge}
                  </span>
                  <h3
                    id="service-modal-title"
                    className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-3"
                  >
                    {t(`services.items.${selectedService.id}.name`, selectedService.name)}
                  </h3>
                </div>
                <button
                  onClick={() => onSelectService(null)}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
                  aria-label="Close details"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-slate-200 text-base leading-relaxed mb-6">
                {t(`services.items.${selectedService.id}.desc`, selectedService.description)}
              </p>

              <div className="grid sm:grid-cols-3 gap-3 mb-6">
                <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
                  <div className="text-xs font-mono-tech uppercase text-slate-300">
                    {t('services.modal.turnaround')}
                  </div>
                  <div className="text-sm font-semibold text-white mt-1 flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-teal-400" />
                    {selectedService.turnaround}
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
                  <div className="text-xs font-mono-tech uppercase text-slate-300">
                    {t('services.modal.warranty')}
                  </div>
                  <div className="text-sm font-semibold text-teal-300 mt-1">
                    {selectedService.warranty}
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
                  <div className="text-xs font-mono-tech uppercase text-slate-300">
                    {t('services.modal.safety')}
                  </div>
                  <div className="text-sm font-semibold text-white mt-1">
                    {selectedService.safetyRating}
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5 mb-7">
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                  <div className="flex items-center gap-2 text-xs font-mono-tech uppercase text-rose-300 mb-3">
                    <AlertTriangle className="w-4 h-4" />
                    {t('services.modal.signsTitle')}
                  </div>
                  <ul className="space-y-2.5 text-sm text-slate-200">
                    {selectedService.signs.map((sign) => (
                      <li key={sign} className="flex items-start gap-2">
                        <span className="text-rose-400 mt-0.5">•</span>
                        <span>{sign}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                  <div className="flex items-center gap-2 text-xs font-mono-tech uppercase text-teal-300 mb-3">
                    <CheckCircle2 className="w-4 h-4" />
                    {t('services.modal.stepsTitle')}
                  </div>
                  <ul className="space-y-2.5 text-sm text-slate-200">
                    {selectedService.protocol.map((step, i) => (
                      <li key={step} className="flex items-start gap-2">
                        <span className="font-mono-tech text-teal-400 font-bold">{i + 1}.</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800">
                <div className="flex flex-wrap gap-1.5">
                  {selectedService.idealFor.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 rounded-lg bg-slate-800 text-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <button
                  onClick={() => {
                    const name = selectedService.name;
                    onSelectService(null);
                    onOpenBooking(name);
                  }}
                  className="px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-semibold text-sm transition-colors cursor-pointer"
                >
                  {t('services.modal.bookBtn')}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
