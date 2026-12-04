import { motion } from 'framer-motion';
import { Bus, CheckCircle2, MapPin, ShieldAlert } from 'lucide-react';
import { siteContent } from '../../config/siteContent';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { AnimatedCounter } from '../ui/AnimatedCounter';

export function TrustStrip() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      aria-label="Platform trust metrics"
      className="relative z-20 -mt-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
    >
      <motion.div
        initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
        whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.55 }}
        className="rounded-3xl border border-[#0B1F4B]/10 bg-white p-6 shadow-xl shadow-[#0B1F4B]/10 sm:p-8"
      >
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
          {siteContent.stats.map((stat, idx) => (
            <div
              key={stat.id}
              className={`flex flex-col ${
                idx < siteContent.stats.length - 1
                  ? 'lg:border-r lg:border-slate-100 lg:pr-6'
                  : ''
              }`}
            >
              <div className="font-display text-3xl font-extrabold text-[#0B1F4B] sm:text-4xl">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                />
              </div>
              <p className="mt-1 text-sm font-bold text-[#0B1F4B]">{stat.label}</p>
              <p className="mt-0.5 text-xs text-slate-500">{stat.sublabel}</p>
            </div>
          ))}
        </div>

        {/* Bottom reassurance ribbon */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5 text-xs font-medium text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <Bus className="h-4 w-4 text-[#FFC20E]" aria-hidden="true" />
            Purpose-built for Principals, Parents &amp; Drivers
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
            Verified QR Boarding &amp; Drop-Off
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldAlert className="h-4 w-4 text-sky-600" aria-hidden="true" />
            Geofence, Overspeed &amp; SOS Ready
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-[#0B1F4B]" aria-hidden="true" />
            {siteContent.brand.geoapifyCredit}
          </span>
        </div>
      </motion.div>
    </section>
  );
}
