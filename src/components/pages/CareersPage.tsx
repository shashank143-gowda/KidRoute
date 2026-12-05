import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowUp,
  Briefcase,
  Filter,
  Mail,
  MapPin,
  Menu,
  Search,
  X,
} from 'lucide-react';
import { siteContent } from '../../config/siteContent';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

interface CareersPageProps {
  onBackHome: () => void;
}

const FILTER_GROUPS = [
  {
    title: 'Job Type',
    options: ['Full time (0)', 'Internship (0)', 'Contract (0)'],
  },
  {
    title: 'Department',
    options: ['Engineering (0)', 'Product & Design (0)', 'Operations (0)'],
  },
  {
    title: 'Location',
    options: ['Bengaluru (0)', 'Remote (0)'],
  },
];

export function CareersPage({ onBackHome }: CareersPageProps) {
  const [whatQuery, setWhatQuery] = useState('');
  const [whereQuery, setWhereQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const prevTitle = document.title;
    document.title = `Jobs at ${siteContent.brand.companyName} | Careers`;

    const onScroll = () => setShowScrollTop(window.scrollY > 320);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      document.title = prevTitle;
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handleSearch = (event: FormEvent) => {
    event.preventDefault();
    document.getElementById('openings-empty-state')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleResetFilters = () => {
    setWhatQuery('');
    setWhereQuery('');
  };

  const resumeEmailHref = `mailto:${siteContent.brand.contactEmail}?subject=${encodeURIComponent(
    `Future Opportunities — ${siteContent.brand.companyName}`,
  )}&body=${encodeURIComponent(
    `Hello ${siteContent.brand.companyName} Team,\n\nI saw there are currently no openings listed, and I would love to share my profile for future opportunities.\n\nName:\nRole of Interest:\nPortfolio / LinkedIn:\n`,
  )}`;

  const careersWhatsAppHref = `https://wa.me/${siteContent.brand.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${siteContent.brand.companyName} Team! I visited your Careers page and would like to share my profile for upcoming opportunities.`,
  )}`;

  return (
    <div className="min-h-screen bg-white text-[#232933]">
      {/* 1. Dark Overlaid Hero Banner + Integrated Top Navigation */}
      <header className="relative overflow-hidden bg-[#171b27] text-white">
        {/* Subtle dark architectural gradient backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(104,117,226,0.22),transparent_55%),radial-gradient(circle_at_80%_75%,rgba(56,189,248,0.14),transparent_50%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#171b27]/75"
        />

        {/* Integrated Top Nav */}
        <nav
          aria-label="Careers navigation"
          className="relative z-10 mx-auto flex max-w-[1360px] items-center justify-between px-4 py-6 sm:px-8"
        >
          <div className="flex items-center gap-8">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle careers menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded text-[#6875E2] hover:bg-white/10 md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <button
              type="button"
              onClick={onBackHome}
              className="flex items-center gap-2.5 text-left"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded bg-[#6875E2] font-display text-sm font-extrabold text-white">
                Z
              </span>
              <span className="font-display text-base font-bold tracking-tight text-white">
                {siteContent.brand.companyName}
              </span>
            </button>

            <div className="hidden items-center gap-6 text-xs font-semibold uppercase tracking-wider text-white/85 md:flex">
              <button
                type="button"
                onClick={onBackHome}
                className="transition-colors hover:text-[#6875E2]"
              >
                Home (KidRoute)
              </button>
              <a
                href="#openings"
                className="transition-colors hover:text-[#6875E2]"
              >
                Current Openings
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={onBackHome}
            className="hidden items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-white/85 transition-colors hover:text-white md:inline-flex"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to KidRoute
          </button>
        </nav>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="relative z-20 border-t border-white/10 bg-[#171b27] px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-xs font-semibold uppercase tracking-wider">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onBackHome();
                }}
                className="text-left text-white hover:text-[#6875E2]"
              >
                Home (KidRoute)
              </button>
              <a
                href="#openings"
                onClick={() => setMobileMenuOpen(false)}
                className="text-white hover:text-[#6875E2]"
              >
                Current Openings
              </a>
            </div>
          </div>
        )}

        {/* Centered Hero Stack */}
        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-4 pb-24 pt-16 text-center sm:pb-28 sm:pt-20">
          <p className="text-sm font-normal text-white/85 sm:text-base">
            {siteContent.careers.eyebrow}
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-[40px]">
            {siteContent.careers.headline}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            {siteContent.careers.description}
          </p>
          <a
            href="#openings"
            className="mt-8 inline-flex items-center justify-center rounded bg-[#6875E2] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#5663d1]"
          >
            View Openings
          </a>
        </div>
      </header>

      {/* 2. Openings & Filter Workspace */}
      <main id="openings" className="mx-auto max-w-[1360px] px-4 py-14 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
          {/* Left Sidebar (Desktop Smart Filters) */}
          <aside className="hidden w-[250px] shrink-0 lg:block" aria-label="Smart Filters">
            <h2 className="text-base font-bold text-[#232933]">Filters</h2>
            <div className="mt-3 rounded border border-[#e2e6ed] bg-white">
              <div className="border-b border-[#e2e6ed] px-4 py-3">
                <p className="text-sm font-semibold text-[#232933]">Smart Filters</p>
              </div>
              <div className="divide-y divide-[#e2e6ed]">
                {FILTER_GROUPS.map((group) => (
                  <div key={group.title} className="px-4 py-4">
                    <h4 className="text-xs font-bold uppercase tracking-wide text-[#232933]">
                      {group.title}
                    </h4>
                    <ul className="mt-2.5 space-y-2">
                      {group.options.map((opt) => (
                        <li key={opt} className="flex items-center gap-2 text-xs text-[#5c6575]">
                          <input
                            type="checkbox"
                            disabled
                            aria-label={opt}
                            className="h-3.5 w-3.5 rounded border-[#cbd5e1] opacity-60"
                          />
                          <span>{opt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* Right Main Column */}
          <div className="min-w-0 flex-1">
            {/* Section Header */}
            <div>
              <h2 className="text-2xl font-bold text-[#232933]">Join us</h2>
              <p className="mt-1 text-base text-[#5c6575]">Current Openings</p>
            </div>

            {/* Mobile Filter Trigger */}
            <div className="mt-4 lg:hidden">
              <button
                type="button"
                onClick={() => setMobileFilterOpen((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded border border-[#e2e6ed] px-3.5 py-2 text-xs font-semibold text-[#232933]"
              >
                <Filter className="h-3.5 w-3.5 text-[#6875E2]" aria-hidden="true" />
                Filters
              </button>

              {mobileFilterOpen && (
                <div className="mt-3 rounded border border-[#e2e6ed] bg-white p-4">
                  <div className="grid gap-4 sm:grid-cols-3">
                    {FILTER_GROUPS.map((group) => (
                      <div key={group.title}>
                        <h4 className="text-xs font-bold uppercase text-[#232933]">
                          {group.title}
                        </h4>
                        <ul className="mt-2 space-y-1.5">
                          {group.options.map((opt) => (
                            <li key={opt} className="text-xs text-[#5c6575]">
                              {opt}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Horizontal 3-Part Search Bar */}
            <form
              onSubmit={handleSearch}
              className="mt-6 grid gap-3 border-b border-[#e2e6ed] pb-6 md:grid-cols-12 md:items-end"
            >
              <div className="md:col-span-5">
                <label htmlFor="careers-what" className="block text-xs font-semibold text-[#232933]">
                  What
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="careers-what"
                    type="text"
                    value={whatQuery}
                    onChange={(e) => setWhatQuery(e.target.value)}
                    placeholder="Job title or skill"
                    className="h-[38px] w-full rounded border border-[#e2e6ed] bg-white pl-3 pr-9 text-sm text-[#232933] placeholder:text-[#94a3b8] focus:border-[#6875E2] focus:outline-none"
                  />
                  <Search
                    className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5c6575]"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div className="md:col-span-5">
                <label htmlFor="careers-where" className="block text-xs font-semibold text-[#232933]">
                  Where
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="careers-where"
                    type="text"
                    value={whereQuery}
                    onChange={(e) => setWhereQuery(e.target.value)}
                    placeholder="City or remote"
                    className="h-[38px] w-full rounded border border-[#e2e6ed] bg-white pl-3 pr-9 text-sm text-[#232933] placeholder:text-[#94a3b8] focus:border-[#6875E2] focus:outline-none"
                  />
                  <MapPin
                    className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5c6575]"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="h-[38px] w-full rounded bg-[#6875E2] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#5663d1]"
                >
                  Search
                </button>
              </div>
            </form>

            {/* Centered Empty State: Currently no openings */}
            <div
              id="openings-empty-state"
              className="flex flex-col items-center justify-center px-4 py-16 text-center"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#6875E2]/10 text-[#6875E2]">
                <Briefcase className="h-6 w-6" aria-hidden="true" />
              </div>

              <h3 className="mt-5 text-xl font-bold text-[#232933]">
                {siteContent.careers.emptyTitle}
              </h3>

              <p className="mt-2 max-w-md text-sm leading-relaxed text-[#5c6575]">
                {siteContent.careers.emptySubtitle}
              </p>

              {(whatQuery || whereQuery) && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-4 rounded border border-[#6875E2] px-4 py-1.5 text-xs font-semibold text-[#6875E2] transition-colors hover:bg-[#6875E2]/5"
                >
                  Clear Search
                </button>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={resumeEmailHref}
                  className="inline-flex items-center gap-2 rounded border border-[#6875E2] bg-white px-4 py-2 text-xs font-semibold text-[#6875E2] transition-colors hover:bg-[#6875E2]/5"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  Share Resume via Email
                </a>

                <a
                  href={careersWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded border border-[#25D366] bg-white px-4 py-2 text-xs font-semibold text-[#16a34a] transition-colors hover:bg-[#25D366]/10"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                  Connect on WhatsApp
                </a>

                <button
                  type="button"
                  onClick={onBackHome}
                  className="inline-flex items-center gap-1.5 rounded bg-[#6875E2] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#5663d1]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Back to KidRoute
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* 3. Two-Tier Centered Footer */}
      <footer className="border-t border-[#e2e6ed] bg-white">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-center gap-3 px-4 py-6 text-xs font-medium text-[#6875E2]">
          <button type="button" onClick={onBackHome} className="hover:underline">
            Visit KidRoute Website
          </button>
          <span className="text-[#cbd5e1]" aria-hidden="true">
            &bull;
          </span>
          <a href={resumeEmailHref} className="hover:underline">
            {siteContent.brand.contactEmail}
          </a>
          <span className="text-[#cbd5e1]" aria-hidden="true">
            &bull;
          </span>
          <a
            href={careersWhatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            WhatsApp {siteContent.brand.supportPhone}
          </a>
        </div>

        <div className="border-t border-[#e2e6ed] bg-[#f8f9fa] py-4 text-center text-xs text-[#5c6575]">
          &copy; {new Date().getFullYear()} {siteContent.brand.companyName}. All rights reserved.
        </div>
      </footer>

      {/* Scroll-to-Top FAB */}
      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          className="fixed bottom-6 right-6 z-40 flex h-10 w-10 items-center justify-center rounded-full bg-[#6875E2] text-white shadow-lg transition-transform hover:scale-105"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
