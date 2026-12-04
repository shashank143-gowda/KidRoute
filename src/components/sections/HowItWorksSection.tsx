import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { Bell, CheckCircle2, Footprints, PlayCircle, QrCode, Volume2 } from 'lucide-react';
import { siteContent } from '../../config/siteContent';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { AIVideo } from '../ui/AIVideo';

gsap.registerPlugin(ScrollTrigger);

function StepMicroAnimation({ stepIndex }: { stepIndex: number }) {
  const reducedMotion = usePrefersReducedMotion();

  if (stepIndex === 0) {
    return (
      <div className="inline-flex items-center gap-2 rounded-full bg-[#E5F2FF] px-3 py-1 text-xs font-semibold text-[#0B1F4B]">
        <PlayCircle className="h-4 w-4 text-[#0284C7]" aria-hidden="true" />
        <span>Trip Active • Live GPS ON</span>
      </div>
    );
  }

  if (stepIndex === 1) {
    return (
      <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 border border-emerald-200">
        <motion.span
          animate={reducedMotion ? undefined : { x: [0, 3, 0] }}
          transition={{ duration: 1.4, repeat: Infinity }}
          className="inline-flex items-center"
        >
          <Footprints className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
        </motion.span>
        <QrCode className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
        <Volume2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
        <span>Beep! QR Verified</span>
      </div>
    );
  }

  if (stepIndex === 2) {
    return (
      <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF7D6] px-3 py-1 text-xs font-semibold text-[#0B1F4B] border border-[#FFC20E]/50">
        <Bell className="h-3.5 w-3.5 text-[#E5A900]" aria-hidden="true" />
        <span>&ldquo;Aarav boarded 🚌&rdquo;</span>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 border border-emerald-200">
      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
      <span>Safe Gate Drop-Off Logged</span>
    </div>
  );
}

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const [activeStep, setActiveStep] = useState(0);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const stepNodes = gsap.utils.toArray<HTMLElement>('.how-step-card');

      if (progressBarRef.current) {
        gsap.fromTo(
          progressBarRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 60%',
              end: 'bottom 70%',
              scrub: 0.4,
            },
          },
        );
      }

      stepNodes.forEach((node, idx) => {
        ScrollTrigger.create({
          trigger: node,
          start: 'top 62%',
          end: 'bottom 45%',
          onEnter: () => setActiveStep(idx),
          onEnterBack: () => setActiveStep(idx),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="relative bg-[#F4F9FF] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0B1F4B] shadow-sm">
            4-Step Daily Journey
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#0B1F4B] sm:text-4xl">
            How KidRoute works, <span className="text-[#E5A900]">stop by stop</span>
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Scroll through a typical morning commute — from driver ignition to safe classroom arrival.
          </p>
        </div>

        {/* Interactive Step Pill Bar */}
        <div className="mt-10 flex flex-wrap justify-center gap-2.5">
          {siteContent.howItWorks.map((step, idx) => {
            const isActive = activeStep === idx;
            return (
              <button
                key={step.stepNumber}
                type="button"
                onClick={() => {
                  setActiveStep(idx);
                  document
                    .getElementById(`how-step-${step.stepNumber}`)
                    ?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
                }}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-[#0B1F4B] text-[#FFC20E] shadow-md'
                    : 'bg-white text-[#0B1F4B]/70 hover:bg-white/90 hover:text-[#0B1F4B]'
                }`}
              >
                <span>{step.stepNumber}</span>
                <span>{step.shortTitle}</span>
              </button>
            );
          })}
        </div>

        {/* Scroll-Driven Timeline */}
        <div className="relative mt-14">
          {/* Vertical Spine (Desktop) */}
          <div
            aria-hidden="true"
            className="absolute left-6 top-6 bottom-6 hidden w-1 rounded-full bg-slate-200 lg:left-1/2 lg:block lg:-translate-x-1/2"
          >
            <div
              ref={progressBarRef}
              className="h-full w-full origin-top rounded-full bg-gradient-to-b from-[#FFC20E] to-[#0B1F4B]"
            />
          </div>

          <div className="space-y-10 lg:space-y-14">
            {siteContent.howItWorks.map((step, idx) => {
              const isEven = idx % 2 === 0;
              const isActive = activeStep === idx;

              return (
                <motion.div
                  key={step.stepNumber}
                  id={`how-step-${step.stepNumber}`}
                  initial={reducedMotion ? undefined : { opacity: 0, y: 24 }}
                  whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5 }}
                  className="how-step-card relative grid items-center gap-6 lg:grid-cols-12 lg:gap-12"
                >
                  {/* Center Timeline Node */}
                  <div
                    aria-hidden="true"
                    className={`hidden lg:flex absolute left-1/2 top-1/2 z-10 h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 font-display text-sm font-extrabold transition-all duration-300 ${
                      isActive
                        ? 'scale-110 border-[#0B1F4B] bg-[#FFC20E] text-[#0B1F4B] shadow-lg'
                        : 'border-white bg-[#0B1F4B] text-white'
                    }`}
                  >
                    {step.stepNumber}
                  </div>

                  {/* Text Card */}
                  <div
                    className={`lg:col-span-5 ${
                      isEven ? 'lg:col-start-1 lg:text-right' : 'lg:col-start-8 lg:order-2'
                    }`}
                  >
                    <div
                      className={`rounded-3xl border bg-white p-6 sm:p-7 shadow-md transition-all duration-300 ${
                        isActive
                          ? 'border-[#FFC20E] shadow-xl shadow-[#0B1F4B]/10'
                          : 'border-[#0B1F4B]/10'
                      }`}
                    >
                      <div
                        className={`flex flex-wrap items-center gap-2 ${
                          isEven ? 'lg:justify-end' : 'justify-start'
                        }`}
                      >
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FFC20E] font-display text-xs font-extrabold text-[#0B1F4B] lg:hidden">
                          {step.stepNumber}
                        </span>
                        <span className="rounded-full bg-[#0B1F4B] px-3 py-1 text-[11px] font-bold text-white">
                          {step.actor}
                        </span>
                        <StepMicroAnimation stepIndex={idx} />
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-bold text-[#0B1F4B]">
                        {step.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                        {step.description}
                      </p>
                      <p className="mt-4 text-xs font-semibold text-[#0284C7]">
                        {step.microCaption}
                      </p>
                    </div>
                  </div>

                  {/* AI Video Card */}
                  <div
                    className={`lg:col-span-5 ${
                      isEven ? 'lg:col-start-8' : 'lg:col-start-1 lg:order-1'
                    }`}
                  >
                    <div className="overflow-hidden rounded-3xl border-2 border-white bg-[#0B1F4B] shadow-xl shadow-[#0B1F4B]/15">
                      <AIVideo
                        slot={step.videoSlot}
                        badgeText={`Step ${step.stepNumber} • ${step.shortTitle}`}
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
