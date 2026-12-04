import { FormEvent, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Mail, Send, Smartphone } from 'lucide-react';
import { siteContent } from '../../config/siteContent';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { AIVideo } from '../ui/AIVideo';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import { MagneticButton } from '../ui/MagneticButton';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

interface DemoFormState {
  fullName: string;
  schoolName: string;
  role: 'Principal' | 'Transport Coordinator' | 'Parent' | 'Other';
  email: string;
  phone: string;
  busCount: string;
  message: string;
}

const INITIAL_FORM: DemoFormState = {
  fullName: '',
  schoolName: '',
  role: 'Principal',
  email: '',
  phone: '',
  busCount: '',
  message: '',
};

export function AppStoreBadges({ dark = false }: { dark?: boolean }) {
  const badgeStyle = dark
    ? 'border-white/20 bg-white/10 text-white hover:border-[#FFC20E] hover:bg-white/15'
    : 'border-[#0B1F4B]/15 bg-[#0B1F4B] text-white hover:bg-[#132D6B]';

  return (
    <div className="flex flex-wrap gap-3">
      <a
        href={siteContent.appStores.appleUrl}
        aria-label="Download KidRoute on the App Store"
        className={`inline-flex items-center gap-3 rounded-2xl border px-4 py-2.5 transition-all ${badgeStyle}`}
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
          <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43Zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45Z" />
        </svg>
        <span className="text-left leading-tight">
          <span className="block text-[10px] opacity-80">Download on the</span>
          <span className="font-display text-sm font-bold">App Store</span>
        </span>
      </a>

      <a
        href={siteContent.appStores.googleUrl}
        aria-label="Get KidRoute on Google Play"
        className={`inline-flex items-center gap-3 rounded-2xl border px-4 py-2.5 transition-all ${badgeStyle}`}
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
          <path d="M3.609 1.814 13.792 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.335V3.149c0-.517.224-.998.609-1.335Zm11.244 11.246 2.678 2.678-9.713 5.534 7.035-8.212Zm3.677-2.094 2.27 1.294c.747.426.747 1.504 0 1.93l-2.27 1.294-2.96-2.96 2.96-2.558Zm-3.677-.182L7.818 2.728l9.713 5.534-2.678 2.522Z" />
        </svg>
        <span className="text-left leading-tight">
          <span className="block text-[10px] opacity-80">GET IT ON</span>
          <span className="font-display text-sm font-bold">Google Play</span>
        </span>
      </a>
    </div>
  );
}

export function FinalCtaAndFormSection() {
  const reducedMotion = usePrefersReducedMotion();
  const formRef = useRef<HTMLFormElement | null>(null);
  const [form, setForm] = useState<DemoFormState>(INITIAL_FORM);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [statusNote, setStatusNote] = useState('');

  const handleWhatsAppRedirect = () => {
    if (formRef.current && !formRef.current.reportValidity()) {
      return;
    }
    const whatsappUrl = buildWhatsAppUrl(form);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setStatus('success');
    setStatusNote('Redirected to WhatsApp (+91 70190 58457) with all your demo details.');
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('submitting');
    setStatusNote('');

    const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined;
    const emailJsService = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined;
    const emailJsTemplate = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined;
    const emailJsKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;

    try {
      if (formspreeEndpoint) {
        const res = await fetch(formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            ...form,
            _replyto: form.email,
            to_email: siteContent.brand.contactEmail,
          }),
        });
        if (!res.ok) throw new Error('Submission failed');
        setStatus('success');
        setStatusNote('Thank you! Our KidRoute team will reach out shortly to schedule your walkthrough.');
        setForm(INITIAL_FORM);
        return;
      }

      if (emailJsService && emailJsTemplate && emailJsKey) {
        const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            service_id: emailJsService,
            template_id: emailJsTemplate,
            user_id: emailJsKey,
            template_params: {
              ...form,
              to_email: siteContent.brand.contactEmail,
            },
          }),
        });
        if (!res.ok) throw new Error('EmailJS failed');
        setStatus('success');
        setStatusNote('Demo request sent! Our team will connect with you shortly.');
        setForm(INITIAL_FORM);
        return;
      }

      // Clean front-end mailto fallback when no .env form endpoint is configured
      const subject = encodeURIComponent(`KidRoute Demo Request — ${form.schoolName || form.fullName}`);
      const body = encodeURIComponent(
        [
          `Name: ${form.fullName}`,
          `School / Organization: ${form.schoolName}`,
          `Role: ${form.role}`,
          `Email: ${form.email}`,
          `Phone: ${form.phone || 'Not provided'}`,
          `School Buses: ${form.busCount || 'Not specified'}`,
          `Notes: ${form.message || 'Please schedule a KidRoute walkthrough.'}`,
        ].join('\n'),
      );
      window.location.href = `mailto:${siteContent.brand.contactEmail}?subject=${subject}&body=${body}`;
      setStatus('success');
      setStatusNote(
        `Your email client has been opened to send this request to ${siteContent.brand.contactEmail}.`,
      );
      setForm(INITIAL_FORM);
    } catch {
      setStatus('error');
      setStatusNote(
        `We could not send the form automatically. Please email us directly at ${siteContent.brand.contactEmail}.`,
      );
    }
  };

  return (
    <section
      id="demo"
      className="relative overflow-hidden bg-[#061332] py-20 text-white sm:py-24"
    >
      {/* AI Video Slot f) Sunset School Gate Arrival Background */}
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <AIVideo
          slot="cta-sunset-arrival"
          aspectClass="h-full w-full"
          className="h-full w-full"
          overlayClassName="bg-gradient-to-b from-[#061332]/90 via-[#0B1F4B]/80 to-[#061332]"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Final CTA + App Download */}
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FFC20E]/30 bg-[#FFC20E]/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#FFC20E]">
              <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
              Bring KidRoute to Your Campus
            </span>

            <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
              Safer morning &amp; afternoon rides start with a{' '}
              <span className="text-[#FFC20E]">live walkthrough.</span>
            </h2>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-sky-100/90">
              See how Principals, Parents, and Drivers stay connected across every route — with live GPS, one-second QR boarding, and instant safety alerts.
            </p>

            {/* Download App Block */}
            <div id="download" className="mt-8 rounded-3xl border border-white/15 bg-white/5 p-6 backdrop-blur-md">
              <p className="font-display text-sm font-bold text-[#FFC20E]">
                {siteContent.ctas.secondary}
              </p>
              <p className="mt-1 text-xs text-sky-100/80">
                Available for school communities on iOS and Android.
              </p>
              <div className="mt-4">
                <AppStoreBadges dark />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-sky-100/80">
              <a
                href={`mailto:${siteContent.brand.contactEmail}`}
                className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#FFC20E]"
              >
                <Mail className="h-4 w-4 text-[#FFC20E]" aria-hidden="true" />
                {siteContent.ctas.contact}: {siteContent.brand.contactEmail}
              </a>
            </div>
          </motion.div>

          {/* Right Demo Request Form */}
          <motion.div
            initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="rounded-3xl border border-white/20 bg-white p-6 text-[#0B1F4B] shadow-2xl sm:p-8">
              <h3 className="font-display text-2xl font-bold text-[#0B1F4B]">
                {siteContent.ctas.primary}
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Tell us about your school and we&rsquo;ll schedule a personalized KidRoute demo.
              </p>

              <form ref={formRef} onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="demo-name" className="block text-xs font-bold text-[#0B1F4B]">
                      Your Name *
                    </label>
                    <input
                      id="demo-name"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Meera Nair"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F4F9FF]/50 px-3.5 py-2.5 text-sm text-[#0B1F4B] placeholder:text-slate-400 focus:border-[#0B1F4B] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="demo-school" className="block text-xs font-bold text-[#0B1F4B]">
                      School Name *
                    </label>
                    <input
                      id="demo-school"
                      type="text"
                      required
                      value={form.schoolName}
                      onChange={(e) => setForm({ ...form, schoolName: e.target.value })}
                      placeholder="Greenfield Academy"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F4F9FF]/50 px-3.5 py-2.5 text-sm text-[#0B1F4B] placeholder:text-slate-400 focus:border-[#0B1F4B] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="demo-email" className="block text-xs font-bold text-[#0B1F4B]">
                      Work Email *
                    </label>
                    <input
                      id="demo-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="principal@school.edu"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F4F9FF]/50 px-3.5 py-2.5 text-sm text-[#0B1F4B] placeholder:text-slate-400 focus:border-[#0B1F4B] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="demo-phone" className="block text-xs font-bold text-[#0B1F4B]">
                      Phone Number
                    </label>
                    <input
                      id="demo-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F4F9FF]/50 px-3.5 py-2.5 text-sm text-[#0B1F4B] placeholder:text-slate-400 focus:border-[#0B1F4B] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="demo-role" className="block text-xs font-bold text-[#0B1F4B]">
                      Your Role
                    </label>
                    <select
                      id="demo-role"
                      value={form.role}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          role: e.target.value as DemoFormState['role'],
                        })
                      }
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F4F9FF]/50 px-3.5 py-2.5 text-sm text-[#0B1F4B] focus:border-[#0B1F4B] focus:bg-white focus:outline-none"
                    >
                      <option value="Principal">Principal</option>
                      <option value="Transport Coordinator">Transport Coordinator</option>
                      <option value="Parent">Parent</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="demo-buses" className="block text-xs font-bold text-[#0B1F4B]">
                      Number of School Buses
                    </label>
                    <input
                      id="demo-buses"
                      type="text"
                      value={form.busCount}
                      onChange={(e) => setForm({ ...form, busCount: e.target.value })}
                      placeholder="e.g. 12 buses"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F4F9FF]/50 px-3.5 py-2.5 text-sm text-[#0B1F4B] placeholder:text-slate-400 focus:border-[#0B1F4B] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="demo-message" className="block text-xs font-bold text-[#0B1F4B]">
                    Message (optional)
                  </label>
                  <textarea
                    id="demo-message"
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share your preferred demo date or route questions..."
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F4F9FF]/50 px-3.5 py-2.5 text-sm text-[#0B1F4B] placeholder:text-slate-400 focus:border-[#0B1F4B] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <MagneticButton className="w-full">
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FFC20E] px-5 py-3.5 text-sm font-bold text-[#0B1F4B] shadow-lg shadow-[#FFC20E]/25 transition-all hover:bg-[#FFD24C] disabled:opacity-60"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      {status === 'submitting' ? 'Sending Request...' : siteContent.ctas.primary}
                    </button>
                  </MagneticButton>

                  <MagneticButton className="w-full" strength={0.16}>
                    <button
                      type="button"
                      onClick={handleWhatsAppRedirect}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#25D366]/25 transition-all hover:bg-[#20BD5A]"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      Send via WhatsApp
                    </button>
                  </MagneticButton>
                </div>

                {status === 'success' && (
                  <div
                    role="status"
                    className="flex items-start gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs font-medium text-emerald-800"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                    <span>{statusNote}</span>
                  </div>
                )}

                {status === 'error' && (
                  <div
                    role="alert"
                    className="rounded-2xl border border-rose-200 bg-rose-50 p-3.5 text-xs font-medium text-rose-800"
                  >
                    {statusNote}
                  </div>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
