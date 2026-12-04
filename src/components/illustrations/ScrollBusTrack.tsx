import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface StopNode {
  id: string;
  label: string;
  href: string;
  progress: number;
}

const STORY_STOPS: StopNode[] = [
  { id: 'hero', label: 'School Gate', href: '#hero', progress: 0 },
  { id: 'for-schools', label: '3 Roles', href: '#for-schools', progress: 0.2 },
  { id: 'features', label: 'Features', href: '#features', progress: 0.4 },
  { id: 'how-it-works', label: 'Journey', href: '#how-it-works', progress: 0.6 },
  { id: 'safety', label: 'Safety', href: '#safety', progress: 0.78 },
  { id: 'demo', label: 'Home Stop', href: '#demo', progress: 1 },
];

/**
 * Scroll-linked storyline: a mini yellow bus travels down a vertical SVG route
 * from School -> Stops -> Home as the user scrolls through sections.
 */
export function ScrollBusTrack() {
  const busRef = useRef<HTMLDivElement | null>(null);
  const lineFillRef = useRef<SVGPathElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.35,
        onUpdate: (self) => {
          setScrollProgress(self.progress);
          if (busRef.current) {
            gsap.set(busRef.current, {
              top: `${self.progress * 100}%`,
            });
          }
          if (lineFillRef.current) {
            const total = 320;
            lineFillRef.current.style.strokeDashoffset = String(total * (1 - self.progress));
          }
        },
      });
    });

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <aside
      aria-label="Scroll route progress"
      className="pointer-events-none fixed right-3 top-1/2 z-30 hidden -translate-y-1/2 xl:flex flex-col items-center"
    >
      <div className="pointer-events-auto relative flex h-[340px] w-12 flex-col items-center justify-between rounded-full border border-[#0B1F4B]/10 bg-white/80 py-3 shadow-lg backdrop-blur-md">
        {/* Vertical SVG Track */}
        <svg
          viewBox="0 0 24 320"
          className="absolute inset-x-0 top-3 mx-auto h-[316px] w-6"
          aria-hidden="true"
        >
          <path
            d="M12 0 C18 80, 6 160, 12 240 C16 280, 12 300, 12 320"
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="3"
            strokeDasharray="6 6"
          />
          <path
            ref={lineFillRef}
            d="M12 0 C18 80, 6 160, 12 240 C16 280, 12 300, 12 320"
            fill="none"
            stroke="#FFC20E"
            strokeWidth="3.5"
            strokeDasharray="320"
            strokeDashoffset="320"
            strokeLinecap="round"
          />
        </svg>

        {/* Stop dots */}
        <div className="relative z-10 flex h-full flex-col justify-between items-center">
          {STORY_STOPS.map((stop) => {
            const reached = scrollProgress >= stop.progress - 0.06;
            return (
              <a
                key={stop.id}
                href={stop.href}
                title={stop.label}
                aria-label={`Jump to ${stop.label}`}
                className="group relative flex items-center justify-center"
              >
                <span
                  className={`h-3 w-3 rounded-full border-2 transition-all duration-300 ${
                    reached
                      ? 'scale-110 border-[#0B1F4B] bg-[#FFC20E]'
                      : 'border-slate-300 bg-white'
                  }`}
                />
                <span className="pointer-events-none absolute right-6 whitespace-nowrap rounded-md bg-[#0B1F4B] px-2 py-0.5 text-[10px] font-semibold text-white opacity-0 shadow transition-opacity group-hover:opacity-100">
                  {stop.label}
                </span>
              </a>
            );
          })}
        </div>

        {/* Moving Bus Marker */}
        {!reducedMotion && (
          <div
            ref={busRef}
            className="pointer-events-none absolute left-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
            style={{ top: '0%' }}
            aria-hidden="true"
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FFC20E] text-[#0B1F4B] shadow-md ring-2 ring-[#0B1F4B]">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                <path d="M4 6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v9a2 2 0 0 1-2 2v1.5a1.5 1.5 0 0 1-3 0V17H9v1.5a1.5 1.5 0 0 1-3 0V17a2 2 0 0 1-2-2V6Zm3 0v4h10V6H7Zm1.5 7.5a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm7 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" />
              </svg>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
