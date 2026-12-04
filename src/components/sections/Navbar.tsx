import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bus, Menu, X } from 'lucide-react';
import { siteContent } from '../../config/siteContent';
import { KidRouteLogo } from '../illustrations/KidRouteLogo';
import { MagneticButton } from '../ui/MagneticButton';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#0B1F4B]/10 bg-white/90 shadow-md shadow-[#0B1F4B]/5 backdrop-blur-lg'
          : 'bg-[#0B1F4B] text-white'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        <a href="#hero" className="shrink-0" aria-label="KidRoute home">
          <KidRouteLogo variant={scrolled ? 'dark' : 'light'} />
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-7 md:flex">
          {siteContent.nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  scrolled
                    ? 'text-[#0B1F4B]/80 hover:text-[#0B1F4B]'
                    : 'text-sky-100 hover:text-[#FFC20E]'
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Request Demo CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <MagneticButton>
            <a
              href="#demo"
              className="inline-flex items-center gap-2 rounded-full bg-[#FFC20E] px-5 py-2.5 text-sm font-bold text-[#0B1F4B] shadow-md shadow-[#FFC20E]/25 transition-all hover:bg-[#FFD24C] hover:shadow-lg"
            >
              <Bus className="h-4 w-4" aria-hidden="true" />
              Request Demo
            </a>
          </MagneticButton>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className={`inline-flex h-10 w-10 items-center justify-center rounded-xl md:hidden ${
            scrolled ? 'text-[#0B1F4B] hover:bg-slate-100' : 'text-white hover:bg-white/10'
          }`}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/10 bg-[#0B1F4B] text-white md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4">
              {siteContent.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-sky-100 hover:bg-white/10 hover:text-[#FFC20E]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#demo"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#FFC20E] px-5 py-3 text-sm font-bold text-[#0B1F4B]"
              >
                <Bus className="h-4 w-4" aria-hidden="true" />
                Request Demo
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
