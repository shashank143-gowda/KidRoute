import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Mail, MessageSquareQuote, PhoneCall } from 'lucide-react';
import { siteContent } from '../../config/siteContent';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export function TestimonialsAndFaqSection() {
  const [openId, setOpenId] = useState<string>(siteContent.faqs[0].id);
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section id="faq" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Testimonials */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-[#FFF7D6] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0B1F4B]">
            Trusted by School Communities
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#0B1F4B] sm:text-4xl">
            Loved by <span className="text-[#E5A900]">Principals, Parents &amp; Drivers</span>
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {siteContent.testimonials.map((t, idx) => (
            <motion.blockquote
              key={t.id}
              initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="flex flex-col justify-between rounded-3xl border border-[#0B1F4B]/10 bg-[#F4F9FF]/70 p-6 shadow-sm"
            >
              <div>
                <MessageSquareQuote className="h-7 w-7 text-[#FFC20E]" aria-hidden="true" />
                <p className="mt-4 text-sm leading-relaxed text-[#0B1F4B]/90">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <footer className="mt-6 border-t border-[#0B1F4B]/10 pt-4">
                <p className="font-display text-sm font-bold text-[#0B1F4B]">{t.name}</p>
                <p className="text-xs text-slate-600">
                  {t.role} • {t.school}
                </p>
              </footer>
            </motion.blockquote>
          ))}
        </div>

        {/* FAQ Accordion */}
        <div className="mx-auto mt-20 max-w-3xl">
          <div className="text-center">
            <span className="inline-flex items-center rounded-full bg-[#E5F2FF] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0B1F4B]">
              FAQ
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#0B1F4B] sm:text-4xl">
              Questions? <span className="text-[#E5A900]">We have clear answers.</span>
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {siteContent.faqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`overflow-hidden rounded-2xl border transition-colors ${
                    isOpen
                      ? 'border-[#FFC20E] bg-[#FFFBEB]/60'
                      : 'border-[#0B1F4B]/10 bg-white hover:border-[#0B1F4B]/25'
                  }`}
                >
                  <button
                    type="button"
                    id={`faq-btn-${faq.id}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                    onClick={() => setOpenId(isOpen ? '' : faq.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-display text-sm font-bold text-[#0B1F4B] sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#0B1F4B] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${faq.id}`}
                        role="region"
                        aria-labelledby={`faq-btn-${faq.id}`}
                        initial={reducedMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reducedMotion ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Direct Support Strip (inspired by ParentsEye) */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="flex items-center justify-between rounded-2xl border border-[#0B1F4B]/10 bg-[#F4F9FF] p-5">
              <div>
                <p className="font-display text-sm font-bold text-[#0B1F4B]">
                  Have school-specific questions?
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Our team is happy to walk your school through KidRoute.
                </p>
              </div>
              <a
                href="#demo"
                className="shrink-0 rounded-full bg-[#0B1F4B] px-4 py-2 text-xs font-bold text-white hover:bg-[#132D6B]"
              >
                {siteContent.ctas.contact}
              </a>
            </div>

            <div className="flex items-center gap-3.5 rounded-2xl border border-[#0B1F4B]/10 bg-[#F4F9FF] p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFC20E] text-[#0B1F4B]">
                <PhoneCall className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold text-slate-500">Direct School Desk</p>
                <a
                  href={`mailto:${siteContent.brand.contactEmail}`}
                  className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-[#0B1F4B] hover:underline"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  {siteContent.brand.contactEmail}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
