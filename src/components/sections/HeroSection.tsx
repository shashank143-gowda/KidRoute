import { motion } from 'framer-motion';
import { ArrowRight, Download, ShieldCheck, Sparkles } from 'lucide-react';
import { siteContent } from '../../config/siteContent';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { HeroBusScene } from '../illustrations/HeroBusScene';
import { AIVideo } from '../ui/AIVideo';
import { MagneticButton } from '../ui/MagneticButton';

export function HeroSection() {
  const reducedMotion = usePrefersReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gradient-to-br from-[#061332] via-[#0B1F4B] to-[#132D6B] pb-20 pt-10 text-white sm:pb-24 sm:pt-14 lg:pb-28 lg:pt-16"
    >
      {/* Subtle AI Video Ambient Background Panel */}
      <div className="pointer-events-none absolute inset-0 opacity-25">
        <AIVideo
          slot="hero-bus"
          priority
          aspectClass="h-full w-full"
          className="h-full w-full"
          overlayClassName="bg-gradient-to-r from-[#061332] via-[#0B1F4B]/85 to-[#0B1F4B]/70"
        />
      </div>

      {/* Decorative Soft Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-[#FFC20E]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-8 h-80 w-80 rounded-full bg-[#38BDF8]/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Copy Column */}
        <motion.div
          className="lg:col-span-6"
          variants={reducedMotion ? undefined : containerVariants}
          initial={reducedMotion ? undefined : 'hidden'}
          animate={reducedMotion ? undefined : 'visible'}
        >
          <motion.div
            variants={reducedMotion ? undefined : itemVariants}
            className="inline-flex items-center gap-2 rounded-full border border-[#FFC20E]/30 bg-[#FFC20E]/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#FFC20E]"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {siteContent.hero.eyebrow}
          </motion.div>

          <motion.h1
            variants={reducedMotion ? undefined : itemVariants}
            className="mt-5 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]"
          >
            Every child.{' '}
            <span className="text-[#FFC20E]">Every ride.</span>{' '}
            <span className="block sm:inline">Always safe.</span>
          </motion.h1>

          <motion.p
            variants={reducedMotion ? undefined : itemVariants}
            className="mt-5 max-w-xl text-base leading-relaxed text-sky-100/90 sm:text-lg"
          >
            {siteContent.hero.subheading}
          </motion.p>

          {/* Capability Chips */}
          <motion.div
            variants={reducedMotion ? undefined : itemVariants}
            className="mt-6 flex flex-wrap gap-2.5"
          >
            {siteContent.hero.chips.map((chip) => (
              <span
                key={chip}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-[#FFC20E]" aria-hidden="true" />
                {chip}
              </span>
            ))}
          </motion.div>

          {/* Dual CTAs */}
          <motion.div
            variants={reducedMotion ? undefined : itemVariants}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticButton>
              <a
                href="#demo"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#FFC20E] px-7 py-3.5 text-sm font-bold text-[#0B1F4B] shadow-xl shadow-[#FFC20E]/25 transition-all hover:bg-[#FFD24C]"
              >
                {siteContent.ctas.primary}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </MagneticButton>

            <MagneticButton strength={0.14}>
              <a
                href="#download"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-[#FFC20E] hover:bg-white/15"
              >
                <Download className="h-4 w-4 text-[#FFC20E]" aria-hidden="true" />
                {siteContent.ctas.secondary}
              </a>
            </MagneticButton>
          </motion.div>

          {/* AI Video Loop Preview Strip */}
          <motion.div
            variants={reducedMotion ? undefined : itemVariants}
            className="mt-8 flex items-center gap-4 rounded-2xl border border-white/15 bg-white/5 p-3 backdrop-blur-md max-w-md"
          >
            <div className="w-28 shrink-0 overflow-hidden rounded-xl border border-white/20">
              <AIVideo slot="hero-bus" priority aspectClass="aspect-video" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#FFC20E]">
                Morning Route Preview
              </p>
              <p className="mt-0.5 text-xs leading-snug text-sky-100/85">
                Live GPS tracking, QR boarding verification &amp; instant family alerts from doorstep to school gate.
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Animated Bus Scene */}
        <motion.div
          className="lg:col-span-6"
          initial={reducedMotion ? undefined : { opacity: 0, scale: 0.96, y: 16 }}
          animate={reducedMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15 }}
        >
          <HeroBusScene />
        </motion.div>
      </div>
    </section>
  );
}
