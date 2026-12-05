import { useState } from 'react';
import { ArrowUpRight, Briefcase, Mail, MapPin, X } from 'lucide-react';
import { siteContent } from '../../config/siteContent';
import { KidRouteLogo } from '../illustrations/KidRouteLogo';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';
import { AppStoreBadges } from './FinalCtaAndFormSection';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

type FooterModal = 'privacy' | 'terms' | 'careers' | null;

export function Footer() {
  const [activeModal, setActiveModal] = useState<FooterModal>(null);

  const careersEmailHref = `mailto:${siteContent.brand.contactEmail}?subject=${encodeURIComponent(
    `Careers Inquiry — ${siteContent.brand.companyName}`,
  )}&body=${encodeURIComponent(
    `Hello ${siteContent.brand.companyName} Team,\n\nI would like to explore open career opportunities with ${siteContent.brand.companyName} (KidRoute).\n\nName:\nRole of Interest:\nPortfolio / LinkedIn:\n`,
  )}`;

  const careersWhatsAppHref = `https://wa.me/${siteContent.brand.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${siteContent.brand.companyName} Team! I'm interested in career opportunities at ${siteContent.brand.companyName} (KidRoute).`,
  )}`;

  const hasExternalCareersUrl = Boolean(siteContent.brand.careersUrl);

  return (
    <footer className="border-t border-white/10 bg-[#061332] text-sky-100">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#hero" aria-label="KidRoute top">
              <KidRouteLogo variant="light" />
            </a>
            <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#FFC20E]/25 bg-[#FFC20E]/10 px-3 py-1 text-xs font-semibold text-[#FFC20E]">
              A product by {siteContent.brand.companyName}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-sky-100/80">
              {siteContent.brand.description}
            </p>

            {/* Social Links */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              {siteContent.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={`KidRoute on ${social.label}`}
                  className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#FFC20E] hover:text-[#FFC20E]"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#FFC20E]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteContent.nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-sky-100/80 transition-colors hover:text-white">
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#demo" className="text-sky-100/80 transition-colors hover:text-white">
                  {siteContent.ctas.primary}
                </a>
              </li>
              <li className="pt-1">
                {hasExternalCareersUrl ? (
                  <a
                    href={siteContent.brand.careersUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-bold text-white transition-all hover:border-[#FFC20E] hover:bg-white/10"
                  >
                    <Briefcase className="h-3.5 w-3.5 text-[#FFC20E]" aria-hidden="true" />
                    <span>Careers</span>
                    <span className="rounded-full bg-emerald-400/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                      {siteContent.careers.badge}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-sky-200" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveModal('careers')}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-bold text-white transition-all hover:border-[#FFC20E] hover:bg-white/10"
                  >
                    <Briefcase className="h-3.5 w-3.5 text-[#FFC20E]" aria-hidden="true" />
                    <span>Careers</span>
                    <span className="rounded-full bg-emerald-400/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                      {siteContent.careers.badge}
                    </span>
                  </button>
                )}
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#FFC20E]">
              {siteContent.ctas.contact}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-sky-100/80">
              <li>
                <a href={`mailto:${siteContent.brand.contactEmail}`} className="hover:text-white">
                  {siteContent.brand.contactEmail}
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#25D366] hover:text-white"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  {siteContent.brand.supportPhone}
                </a>
              </li>
              <li>{siteContent.brand.location}</li>
              <li className="text-xs font-semibold text-white/90">
                {siteContent.brand.companyName}
              </li>
            </ul>
          </div>

          {/* App Store Badges */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#FFC20E]">
              {siteContent.ctas.secondary}
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-sky-100/75">
              Dedicated experiences for Principals, Parents, and Drivers.
            </p>
            <div className="mt-4">
              <AppStoreBadges dark />
            </div>
          </div>
        </div>

        {/* Bottom Legal, Company & Geoapify Credit Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-sky-100/70 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start">
            <span>
              &copy; {new Date().getFullYear()} {siteContent.brand.name} &bull;{' '}
              <strong className="font-semibold text-white">
                {siteContent.brand.companyName}
              </strong>
              . All rights reserved.
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-sky-100">
              <MapPin className="h-3 w-3 text-[#FFC20E]" aria-hidden="true" />
              {siteContent.brand.geoapifyCredit}
            </span>
          </div>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setActiveModal('careers')}
              className="font-semibold text-[#FFC20E] hover:text-white underline-offset-4 hover:underline"
            >
              Careers
            </button>
            <button
              type="button"
              onClick={() => setActiveModal('privacy')}
              className="hover:text-white underline-offset-4 hover:underline"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setActiveModal('terms')}
              className="hover:text-white underline-offset-4 hover:underline"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>

      {/* Accessible Footer Modal (Careers / Privacy / Terms) */}
      {activeModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="footer-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 text-[#0B1F4B] shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                {activeModal === 'careers' && (
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FFC20E] text-[#0B1F4B]">
                    <Briefcase className="h-4 w-4" aria-hidden="true" />
                  </span>
                )}
                <h4 id="footer-modal-title" className="font-display text-lg font-bold">
                  {activeModal === 'careers'
                    ? `Careers at ${siteContent.brand.companyName}`
                    : activeModal === 'privacy'
                      ? 'Privacy Policy (Placeholder)'
                      : 'Terms of Service (Placeholder)'}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="Close dialog"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-[#0B1F4B]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {activeModal === 'careers' ? (
              <div className="mt-4 space-y-4">
                <p className="text-sm leading-relaxed text-slate-600">
                  {siteContent.careers.description}
                </p>

                <div className="space-y-2.5">
                  {siteContent.careers.openTeams.map((team) => (
                    <div
                      key={team.title}
                      className="rounded-2xl border border-[#0B1F4B]/10 bg-[#F4F9FF] p-3.5"
                    >
                      <p className="font-display text-sm font-bold text-[#0B1F4B]">
                        {team.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600">{team.detail}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={careersEmailHref}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#FFC20E] px-4 py-2.5 text-xs font-bold text-[#0B1F4B] shadow-sm hover:bg-[#FFD24C]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Apply via Email
                  </a>
                  <a
                    href={careersWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#20BD5A]"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Apply via WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
                {activeModal === 'privacy' ? (
                  <>
                    <p>
                      This is a placeholder Privacy Policy for the KidRoute website by{' '}
                      {siteContent.brand.companyName}. Student safety, location telemetry, and QR
                      attendance records within the KidRoute platform are strictly restricted to
                      authorized school principals, parents, and assigned drivers.
                    </p>
                    <p>
                      Demo requests submitted on this website are used solely to coordinate school
                      walkthroughs. Contact {siteContent.brand.contactEmail} for questions.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      This is a placeholder Terms of Service document for KidRoute, a product of{' '}
                      {siteContent.brand.companyName}. Information presented on this website
                      provides an overview of KidRoute’s Principal, Parent, and Driver capabilities.
                    </p>
                    <p>
                      Map routing and geocoding features displayed within the KidRoute platform are{' '}
                      {siteContent.brand.geoapifyCredit}.
                    </p>
                  </>
                )}
              </div>
            )}

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="rounded-full bg-[#0B1F4B] px-5 py-2 text-xs font-bold text-white hover:bg-[#132D6B]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
