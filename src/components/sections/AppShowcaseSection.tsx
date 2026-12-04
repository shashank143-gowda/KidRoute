import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Smartphone } from 'lucide-react';
import { siteContent } from '../../config/siteContent';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { PhoneMockup } from '../ui/PhoneMockup';

export function AppShowcaseSection() {
  const [activeRole, setActiveRole] = useState<'principal' | 'parent' | 'driver'>('parent');
  const reducedMotion = usePrefersReducedMotion();

  const current =
    siteContent.appShowcase.find((item) => item.role === activeRole) ??
    siteContent.appShowcase[0];

  return (
    <section id="app-showcase" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF7D6] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0B1F4B]">
            <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
            Inside the KidRoute App
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#0B1F4B] sm:text-4xl">
            Designed for <span className="text-[#E5A900]">clarity in every hand</span>
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Switch between the Principal, Parent, and Driver experiences below.
          </p>
        </div>

        {/* Role Segmented Tab Control */}
        <div
          role="tablist"
          aria-label="App screen role switcher"
          className="mx-auto mt-9 flex max-w-md flex-wrap justify-center gap-2 rounded-full border border-[#0B1F4B]/10 bg-[#F4F9FF] p-1.5"
        >
          {siteContent.appShowcase.map((item) => {
            const selected = item.role === activeRole;
            return (
              <button
                key={item.role}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => setActiveRole(item.role)}
                className={`flex-1 rounded-full px-4 py-2.5 text-xs font-bold transition-all sm:text-sm ${
                  selected
                    ? 'bg-[#0B1F4B] text-[#FFC20E] shadow-md'
                    : 'text-[#0B1F4B]/70 hover:text-[#0B1F4B]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Showcase Panel */}
        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12">
          {/* Left Text + Highlights */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.role}
                initial={reducedMotion ? false : { opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, x: 16 }}
                transition={{ duration: 0.3 }}
              >
                <span className="inline-block rounded-full bg-[#E5F2FF] px-3.5 py-1 text-xs font-bold text-[#0B1F4B]">
                  {current.label}
                </span>
                <h3 className="mt-3 font-display text-2xl font-extrabold text-[#0B1F4B] sm:text-3xl">
                  {current.headline}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  {current.description}
                </p>

                <div className="mt-7 space-y-4">
                  {current.highlights.map((hl) => (
                    <div
                      key={hl.title}
                      className="flex items-start gap-3.5 rounded-2xl border border-[#0B1F4B]/10 bg-[#F4F9FF]/70 p-4 transition-colors hover:border-[#FFC20E]"
                    >
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#FFC20E] text-[#0B1F4B]">
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-display text-sm font-bold text-[#0B1F4B]">{hl.title}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                          {hl.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Phone Frame displaying /public/screens/<role>.webp */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.role}
                initial={reducedMotion ? false : { opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reducedMotion ? undefined : { opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                className="relative"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFC20E]/20 blur-3xl"
                />
                <PhoneMockup headerTitle={current.label} statusTime="07:48">
                  <div className="aspect-[9/16] w-full overflow-hidden bg-slate-100">
                    <img
                      src={current.screenImage}
                      alt={`${current.label} screen preview`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </PhoneMockup>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
