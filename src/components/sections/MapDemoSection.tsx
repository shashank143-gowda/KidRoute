import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Pause, Play, Radio, Users } from 'lucide-react';
import { siteContent } from '../../config/siteContent';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

const ROUTE_PATH = 'M 70 300 C 170 280, 190 155, 315 170 C 430 185, 455 280, 560 250 C 645 225, 680 120, 770 115';

// Exact SVG coordinates matching stops along ROUTE_PATH
const STOP_COORDS = [
  { x: 95, y: 292 },
  { x: 265, y: 174 },
  { x: 505, y: 248 },
  { x: 750, y: 120 },
];

export function MapDemoSection() {
  const reducedMotion = usePrefersReducedMotion();
  const pathRef = useRef<SVGPathElement | null>(null);
  const [playing, setPlaying] = useState(!reducedMotion);
  const [progress, setProgress] = useState(0.34);
  const [busPoint, setBusPoint] = useState({ x: 265, y: 174, angle: 0 });

  // Advance bus smoothly along SVG path
  useEffect(() => {
    if (!playing || reducedMotion) return;
    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setProgress((prev) => {
        const next = prev + dt * 0.085;
        return next > 0.96 ? 0.06 : next;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playing, reducedMotion]);

  // Compute exact point & tangent angle on SVG path
  useEffect(() => {
    const pathEl = pathRef.current;
    if (!pathEl) return;
    const total = pathEl.getTotalLength();
    const len = total * progress;
    const pt = pathEl.getPointAtLength(len);
    const ahead = pathEl.getPointAtLength(Math.min(total, len + 4));
    const angle = (Math.atan2(ahead.y - pt.y, ahead.x - pt.x) * 180) / Math.PI;
    setBusPoint({ x: pt.x, y: pt.y, angle });
  }, [progress]);

  // Determine nearest/active stop
  const activeStopIdx = siteContent.mapDemo.stops.reduce((bestIdx, stop, idx) => {
    const bestDiff = Math.abs(siteContent.mapDemo.stops[bestIdx].progress - progress);
    const curDiff = Math.abs(stop.progress - progress);
    return curDiff < bestDiff ? idx : bestIdx;
  }, 0);

  const activeStop = siteContent.mapDemo.stops[activeStopIdx];

  return (
    <section
      id="map-demo"
      className="bg-gradient-to-b from-[#F4F9FF] to-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5F2FF] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0B1F4B]">
              <Radio className="h-3.5 w-3.5 text-[#0284C7]" aria-hidden="true" />
              {siteContent.mapDemo.eyebrow}
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#0B1F4B] sm:text-4xl">
              {siteContent.mapDemo.headline}
            </h2>
            <p className="mt-3 text-base text-slate-600">
              {siteContent.mapDemo.subheading}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="inline-flex items-center gap-2 rounded-full bg-[#0B1F4B] px-5 py-2.5 text-xs font-bold text-white shadow transition-colors hover:bg-[#132D6B]"
            >
              {playing ? (
                <>
                  <Pause className="h-3.5 w-3.5 text-[#FFC20E]" aria-hidden="true" />
                  Pause Route
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 text-[#FFC20E]" aria-hidden="true" />
                  Play Route
                </>
              )}
            </button>
          </div>
        </div>

        {/* Illustrated SVG Map Container */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-[#0B1F4B]/10 bg-white shadow-xl shadow-[#0B1F4B]/10">
          {/* Map Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-[#0B1F4B] px-5 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <span className="font-display text-sm font-bold">
                {siteContent.mapDemo.routeLabel}
              </span>
            </div>
            <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium text-sky-100">
              {siteContent.brand.geoapifyCredit} • Vector Route Simulation
            </span>
          </div>

          <div className="grid lg:grid-cols-12">
            {/* Pure SVG Illustrated Map */}
            <div className="relative bg-gradient-to-br from-[#E0F2FE] via-[#F0F9FF] to-[#ECFDF5] lg:col-span-8">
              <svg
                viewBox="0 0 840 380"
                className="h-full w-full min-h-[260px]"
                role="img"
                aria-label="Animated illustrated school bus moving along a route with four stops"
              >
                {/* Decorative Map Grid & Blocks */}
                <g opacity="0.45" stroke="#BAE6FD" strokeWidth="1.5">
                  <line x1="0" y1="95" x2="840" y2="95" />
                  <line x1="0" y1="190" x2="840" y2="190" />
                  <line x1="0" y1="285" x2="840" y2="285" />
                  <line x1="210" y1="0" x2="210" y2="380" />
                  <line x1="420" y1="0" x2="420" y2="380" />
                  <line x1="630" y1="0" x2="630" y2="380" />
                </g>

                {/* Park Patches */}
                <rect x="145" y="45" width="130" height="75" rx="20" fill="#BBF7D0" opacity="0.65" />
                <rect x="440" y="275" width="150" height="70" rx="18" fill="#BBF7D0" opacity="0.6" />

                {/* Parallax Clouds */}
                <motion.g
                  animate={reducedMotion ? undefined : { x: [0, 26, 0] }}
                  transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
                  opacity="0.7"
                >
                  <circle cx="120" cy="48" r="14" fill="#FFFFFF" />
                  <circle cx="138" cy="44" r="18" fill="#FFFFFF" />
                  <circle cx="155" cy="50" r="13" fill="#FFFFFF" />
                </motion.g>

                {/* Trees & Buildings */}
                {[
                  { x: 185, y: 78 },
                  { x: 230, y: 86 },
                  { x: 475, y: 310 },
                  { x: 545, y: 302 },
                ].map((t, i) => (
                  <g key={i} transform={`translate(${t.x}, ${t.y})`}>
                    <rect x="-3" y="8" width="6" height="12" fill="#78350F" />
                    <circle cx="0" cy="2" r="12" fill="#22C55E" />
                  </g>
                ))}

                {/* Houses near residential stops */}
                <g transform="translate(52, 240)">
                  <rect x="0" y="14" width="32" height="24" rx="3" fill="#FFFFFF" stroke="#0B1F4B" strokeWidth="2" />
                  <polygon points="-3,14 16,0 35,14" fill="#EF4444" />
                </g>

                {/* School Building at Final Stop */}
                <g transform="translate(744, 48)">
                  <rect x="0" y="20" width="64" height="42" rx="5" fill="#FFFFFF" stroke="#0B1F4B" strokeWidth="2.5" />
                  <polygon points="-4,20 32,0 68,20" fill="#0B1F4B" />
                  <rect x="24" y="38" width="16" height="24" rx="2" fill="#FFC20E" />
                  <text x="32" y="16" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#FFC20E">
                    SCHOOL
                  </text>
                </g>

                {/* Road Shadow / Base */}
                <path
                  d={ROUTE_PATH}
                  fill="none"
                  stroke="#CBD5E1"
                  strokeWidth="22"
                  strokeLinecap="round"
                />
                {/* Road Surface */}
                <path
                  d={ROUTE_PATH}
                  fill="none"
                  stroke="#0B1F4B"
                  strokeWidth="14"
                  strokeLinecap="round"
                />
                {/* Route Highlight */}
                <path
                  ref={pathRef}
                  d={ROUTE_PATH}
                  fill="none"
                  stroke="#FFC20E"
                  strokeWidth="4"
                  strokeDasharray="10 10"
                  strokeLinecap="round"
                />

                {/* Geofence Ring around Active Stop */}
                {!reducedMotion && (
                  <motion.circle
                    cx={STOP_COORDS[activeStopIdx].x}
                    cy={STOP_COORDS[activeStopIdx].y}
                    r="26"
                    fill="#38BDF8"
                    opacity="0.18"
                    animate={{ r: [18, 32, 18], opacity: [0.3, 0.08, 0.3] }}
                    transition={{ duration: 2.2, repeat: Infinity }}
                  />
                )}

                {/* Stop Markers */}
                {siteContent.mapDemo.stops.map((stop, idx) => {
                  const coord = STOP_COORDS[idx];
                  const isCurrent = idx === activeStopIdx;
                  return (
                    <g
                      key={stop.id}
                      transform={`translate(${coord.x}, ${coord.y})`}
                      className="cursor-pointer"
                      onClick={() => {
                        setPlaying(false);
                        setProgress(stop.progress);
                      }}
                    >
                      <circle
                        r={isCurrent ? 12 : 9}
                        fill={isCurrent ? '#FFC20E' : '#FFFFFF'}
                        stroke="#0B1F4B"
                        strokeWidth="3"
                      />
                      <text
                        y={28}
                        textAnchor="middle"
                        fontSize="11"
                        fontWeight="700"
                        fill="#0B1F4B"
                      >
                        {stop.name}
                      </text>
                    </g>
                  );
                })}

                {/* Animated Yellow School Bus */}
                <g
                  transform={`translate(${busPoint.x}, ${busPoint.y}) rotate(${busPoint.angle})`}
                >
                  <circle r="24" fill="#FFC20E" opacity="0.22" />
                  <rect
                    x="-22"
                    y="-12"
                    width="44"
                    height="24"
                    rx="7"
                    fill="#FFC20E"
                    stroke="#0B1F4B"
                    strokeWidth="2.5"
                  />
                  <rect x="6" y="-8" width="11" height="16" rx="2.5" fill="#E0F2FE" stroke="#0B1F4B" strokeWidth="1.5" />
                  <rect x="-15" y="-8" width="16" height="16" rx="2" fill="#BAE6FD" stroke="#0B1F4B" strokeWidth="1.5" />
                  <circle cx="22" cy="-6" r="2.5" fill="#FEF08A" />
                  <circle cx="22" cy="6" r="2.5" fill="#FEF08A" />
                </g>
              </svg>
            </div>

            {/* Right Interactive Stop Feed */}
            <div className="flex flex-col justify-between border-t border-slate-100 bg-white p-5 lg:col-span-4 lg:border-l lg:border-t-0">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Click any stop to inspect
                </p>
                <div className="mt-4 space-y-3">
                  {siteContent.mapDemo.stops.map((stop, idx) => {
                    const isCurrent = idx === activeStopIdx;
                    return (
                      <button
                        key={stop.id}
                        type="button"
                        onClick={() => {
                          setPlaying(false);
                          setProgress(stop.progress);
                        }}
                        className={`w-full rounded-2xl border p-3.5 text-left transition-all ${
                          isCurrent
                            ? 'border-[#FFC20E] bg-[#FFFBEB] shadow-sm'
                            : 'border-slate-100 bg-[#F4F9FF]/50 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-[#0B1F4B]">
                            <MapPin
                              className={`h-4 w-4 ${
                                isCurrent ? 'text-[#E5A900]' : 'text-slate-400'
                              }`}
                              aria-hidden="true"
                            />
                            {stop.name}
                          </span>
                          <span className="text-xs font-semibold text-slate-500">
                            {stop.time}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs text-slate-600">{stop.status}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 rounded-2xl bg-[#0B1F4B] p-4 text-white">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#FFC20E]">Current Stop Focus</span>
                  <span className="inline-flex items-center gap-1 text-sky-200">
                    <Users className="h-3.5 w-3.5" aria-hidden="true" />
                    {activeStop.studentsWaiting} students
                  </span>
                </div>
                <p className="mt-1 font-display text-sm font-bold">{activeStop.name}</p>
                <p className="mt-0.5 text-xs text-sky-100/80">{activeStop.status}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
