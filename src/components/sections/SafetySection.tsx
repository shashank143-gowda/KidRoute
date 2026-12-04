import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, Bell, CheckCircle2, Gauge, Radio, ShieldCheck, Siren } from 'lucide-react';
import { SafetyAlertBubble, siteContent } from '../../config/siteContent';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { AIVideo } from '../ui/AIVideo';
import { PhoneMockup } from '../ui/PhoneMockup';

function bubbleAccent(severity: SafetyAlertBubble['severity']) {
  switch (severity) {
    case 'safe':
      return {
        border: 'border-emerald-200 bg-emerald-50/90',
        badge: 'bg-emerald-600 text-white',
        Icon: CheckCircle2,
      };
    case 'info':
      return {
        border: 'border-sky-200 bg-sky-50/90',
        badge: 'bg-[#0284C7] text-white',
        Icon: Bell,
      };
    case 'warning':
      return {
        border: 'border-amber-200 bg-amber-50/90',
        badge: 'bg-[#FFC20E] text-[#0B1F4B]',
        Icon: AlertTriangle,
      };
    case 'sos':
      return {
        border: 'border-rose-300 bg-rose-50/95',
        badge: 'bg-rose-600 text-white',
        Icon: Siren,
      };
  }
}

export function SafetySection() {
  const reducedMotion = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % siteContent.safety.liveBubbles.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  // Show a rotating window of 3 live alert bubbles inside the phone screen
  const visibleBubbles = [0, 1, 2].map((offset) => {
    const idx = (activeIndex + offset) % siteContent.safety.liveBubbles.length;
    return siteContent.safety.liveBubbles[idx];
  });

  const HIGHLIGHT_ICONS = [Radio, Gauge, Siren, ShieldCheck];

  return (
    <section
      id="safety"
      className="relative overflow-hidden bg-[#0B1F4B] py-20 text-white sm:py-24"
    >
      {/* Subtle radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-[#FFC20E]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-10 h-96 w-96 rounded-full bg-[#38BDF8]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left: Safety Highlights + SOS AI Video */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FFC20E]/30 bg-[#FFC20E]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#FFC20E]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {siteContent.safety.eyebrow}
            </span>

            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {siteContent.safety.headline}
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-sky-100/90">
              {siteContent.safety.subheading}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {siteContent.safety.highlights.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                return (
                  <motion.div
                    key={item.id}
                    initial={reducedMotion ? undefined : { opacity: 0, y: 16 }}
                    whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="glass-dark rounded-2xl p-5"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFC20E] text-[#0B1F4B]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-3.5 font-display text-base font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-sky-100/80">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* AI Video Slot e) Safety SOS -> Principal Reacts */}
            <div className="mt-8 overflow-hidden rounded-3xl border border-white/15 bg-[#061332] shadow-2xl">
              <AIVideo
                slot="safety-sos"
                badgeText="SOS Alert → Principal Immediate Response"
              />
            </div>
          </div>

          {/* Right: Phone Mockup with Animated Notification Bubbles */}
          <div className="lg:col-span-5">
            <PhoneMockup headerTitle="Safety Feed" statusTime="08:04">
              <div className="bg-gradient-to-b from-[#F4F9FF] to-white p-4">
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-[#0B1F4B]">Live Safety Stream</p>
                    <p className="text-[10px] text-slate-500">Bus #14 • Northwood Corridor</p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Protected
                  </span>
                </div>

                <div className="space-y-2.5 min-h-[300px]">
                  <AnimatePresence mode="popLayout">
                    {visibleBubbles.map((bubble) => {
                      const style = bubbleAccent(bubble.severity);
                      const BubbleIcon = style.Icon;
                      return (
                        <motion.div
                          key={bubble.id}
                          layout
                          initial={reducedMotion ? false : { opacity: 0, y: -14, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={reducedMotion ? undefined : { opacity: 0, y: 12, scale: 0.95 }}
                          transition={{ duration: 0.35 }}
                          className={`rounded-2xl border p-3 shadow-sm ${style.border}`}
                        >
                          <div className="flex items-start gap-2.5">
                            <span
                              className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl ${style.badge}`}
                            >
                              <BubbleIcon className="h-3.5 w-3.5" aria-hidden="true" />
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-2">
                                <p className="truncate text-xs font-bold text-[#0B1F4B]">
                                  {bubble.title}
                                </p>
                                <span className="shrink-0 text-[10px] font-medium text-slate-500">
                                  {bubble.time}
                                </span>
                              </div>
                              <p className="mt-1 text-[11px] leading-snug text-slate-700">
                                {bubble.message}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>

                {/* One-Tap SOS Indicator Preview */}
                <div className="mt-4 flex items-center justify-between rounded-2xl bg-[#0B1F4B] p-3 text-white">
                  <div>
                    <p className="text-[11px] font-bold text-[#FFC20E]">One-Tap SOS Ready</p>
                    <p className="text-[10px] text-sky-100/80">
                      Direct alert channel to School Principal
                    </p>
                  </div>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-rose-600 text-[10px] font-extrabold text-white shadow-md">
                    SOS
                  </span>
                </div>
              </div>
            </PhoneMockup>
          </div>
        </div>
      </div>
    </section>
  );
}
