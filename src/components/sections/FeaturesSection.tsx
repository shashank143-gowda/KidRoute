import { motion } from 'framer-motion';
import {
  BarChart3,
  BellRing,
  MapPinned,
  QrCode,
  Route,
  ShieldAlert,
} from 'lucide-react';
import { FeatureItem, siteContent } from '../../config/siteContent';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

function FeatureMicroVisual({ type }: { type: FeatureItem['microAnimation'] }) {
  const reducedMotion = usePrefersReducedMotion();

  if (type === 'gps') {
    return (
      <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E5F2FF] text-[#0B1F4B]">
        {!reducedMotion && (
          <motion.span
            className="absolute inset-0 rounded-2xl border-2 border-[#38BDF8]"
            animate={{ scale: [1, 1.35], opacity: [0.6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
        )}
        <MapPinned className="h-6 w-6" aria-hidden="true" />
      </div>
    );
  }

  if (type === 'qr') {
    return (
      <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-emerald-50 text-emerald-700">
        <QrCode className="h-6 w-6" aria-hidden="true" />
        {!reducedMotion && (
          <motion.span
            aria-hidden="true"
            className="absolute inset-x-1.5 h-0.5 bg-emerald-500 shadow-[0_0_8px_#10b981]"
            animate={{ top: ['20%', '80%', '20%'] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}
      </div>
    );
  }

  if (type === 'bell') {
    return (
      <motion.div
        className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF7D6] text-[#0B1F4B]"
        animate={reducedMotion ? undefined : { rotate: [0, -10, 10, -6, 6, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 2 }}
      >
        <BellRing className="h-6 w-6" aria-hidden="true" />
      </motion.div>
    );
  }

  if (type === 'route') {
    return (
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E5F2FF] text-[#0284C7]">
        <Route className="h-6 w-6" aria-hidden="true" />
      </div>
    );
  }

  if (type === 'sos') {
    return (
      <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
        {!reducedMotion && (
          <motion.span
            className="absolute inset-0 rounded-2xl bg-rose-400/20"
            animate={{ scale: [1, 1.2, 1], opacity: [0.6, 0.15, 0.6] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        )}
        <ShieldAlert className="relative h-6 w-6" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-[#0B1F4B]">
      <BarChart3 className="h-6 w-6" aria-hidden="true" />
    </div>
  );
}

export function FeaturesSection() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section id="features" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-[#FFF7D6] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0B1F4B]">
              Core Capabilities
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#0B1F4B] sm:text-4xl">
              Everything required for a{' '}
              <span className="text-[#E5A900]">worry-free school commute</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
            Thoughtful micro-workflows replace morning phone calls, paper attendance sheets, and blind spots.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {siteContent.features.map((feature, index) => (
            <motion.article
              key={feature.id}
              initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
              className="group glass-card flex flex-col justify-between rounded-3xl border border-[#0B1F4B]/10 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#FFC20E] hover:shadow-xl hover:shadow-[#0B1F4B]/5"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <FeatureMicroVisual type={feature.microAnimation} />
                  <span className="rounded-full bg-[#F4F9FF] px-3 py-1 text-[11px] font-semibold text-[#0B1F4B]">
                    {feature.tag}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-[#0B1F4B]">
                  {feature.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {feature.description}
                </p>
              </div>

              <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4 text-xs font-semibold text-[#0B1F4B]/70">
                <span className="h-2 w-2 rounded-full bg-[#FFC20E]" aria-hidden="true" />
                Included across KidRoute school deployments
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
