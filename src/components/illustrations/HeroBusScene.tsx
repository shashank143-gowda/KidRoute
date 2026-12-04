import { motion } from 'framer-motion';
import { Bell, MapPin, ShieldCheck } from 'lucide-react';
import { siteContent } from '../../config/siteContent';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export function HeroBusScene() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div
      className="relative w-full overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-b from-[#132D6B] via-[#1B428D] to-[#0B1F4B] p-4 sm:p-6 shadow-2xl shadow-[#061332]/60"
      aria-label="Animated illustration of a KidRoute yellow school bus driving along a route with GPS pins while a parent receives an Aarav boarded notification"
    >
      {/* Top Status Pill */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-sky-100 backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            {!reducedMotion && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            )}
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Live Morning Route • Bus #14
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FFC20E]/15 px-3 py-1 text-xs font-semibold text-[#FFC20E]">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          QR Verified
        </div>
      </div>

      {/* Animated SVG Scene */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-gradient-to-b from-[#93C5FD] via-[#CBE7FF] to-[#E8F5E9]">
        <svg
          viewBox="0 0 640 400"
          className="h-full w-full"
          role="img"
          aria-label="Cartoon yellow school bus driving past houses with kids waving and GPS pins trailing"
        >
          <defs>
            <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7DD3FC" />
              <stop offset="65%" stopColor="#E0F2FE" />
              <stop offset="100%" stopColor="#FEF9C3" />
            </linearGradient>
            <linearGradient id="hillGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#86EFAC" />
              <stop offset="100%" stopColor="#4ADE80" />
            </linearGradient>
          </defs>

          {/* Sky */}
          <rect width="640" height="400" fill="url(#skyGrad)" />

          {/* Sun */}
          <motion.circle
            cx="545"
            cy="68"
            r="34"
            fill="#FDE047"
            animate={reducedMotion ? undefined : { scale: [1, 1.07, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '545px 68px' }}
          />
          <circle cx="545" cy="68" r="46" fill="#FDE047" opacity="0.25" />

          {/* Parallax Clouds */}
          <motion.g
            animate={reducedMotion ? undefined : { x: [0, 34, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          >
            <g fill="#FFFFFF" opacity="0.9">
              <circle cx="110" cy="68" r="20" />
              <circle cx="132" cy="62" r="24" />
              <circle cx="156" cy="70" r="18" />
              <rect x="108" y="70" width="52" height="18" rx="9" />
            </g>
          </motion.g>

          <motion.g
            animate={reducedMotion ? undefined : { x: [0, -28, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          >
            <g fill="#FFFFFF" opacity="0.82">
              <circle cx="340" cy="54" r="16" />
              <circle cx="360" cy="48" r="20" />
              <circle cx="380" cy="56" r="15" />
              <rect x="338" y="55" width="46" height="16" rx="8" />
            </g>
          </motion.g>

          {/* Rolling Hills */}
          <path d="M0 245 Q160 185 330 230 T640 215 L640 400 L0 400 Z" fill="#BBF7D0" />
          <path d="M0 265 Q210 215 410 260 T640 245 L640 400 L0 400 Z" fill="url(#hillGrad)" />

          {/* Background Trees */}
          {[
            { x: 52, y: 222, s: 1 },
            { x: 158, y: 208, s: 0.85 },
            { x: 278, y: 218, s: 0.9 },
            { x: 425, y: 212, s: 0.95 },
          ].map((tree, idx) => (
            <g key={idx} transform={`translate(${tree.x}, ${tree.y}) scale(${tree.s})`}>
              <rect x="-4" y="18" width="8" height="22" rx="3" fill="#78350F" />
              <circle cx="0" cy="8" r="18" fill="#16A34A" />
              <circle cx="-11" cy="14" r="12" fill="#22C55E" />
              <circle cx="11" cy="14" r="12" fill="#15803D" />
            </g>
          ))}

          {/* Left: School Building Silhouette */}
          <g transform="translate(26, 152)">
            <rect x="0" y="34" width="88" height="58" rx="6" fill="#FFFFFF" stroke="#0B1F4B" strokeWidth="2.5" />
            <polygon points="-6,34 44,4 94,34" fill="#0B1F4B" />
            <rect x="35" y="60" width="18" height="32" rx="3" fill="#FFC20E" />
            <rect x="12" y="46" width="14" height="14" rx="2" fill="#7DD3FC" />
            <rect x="62" y="46" width="14" height="14" rx="2" fill="#7DD3FC" />
            <circle cx="44" cy="22" r="7" fill="#FFC20E" />
          </g>

          {/* Right: Parent's Cozy Home */}
          <g transform="translate(510, 148)">
            <rect x="8" y="38" width="96" height="62" rx="6" fill="#FFFBEB" stroke="#0B1F4B" strokeWidth="2.5" />
            <polygon points="0,40 56,6 112,40" fill="#EF4444" stroke="#0B1F4B" strokeWidth="2.5" strokeLinejoin="round" />
            <rect x="22" y="54" width="22" height="20" rx="3" fill="#BAE6FD" stroke="#0B1F4B" strokeWidth="2" />
            <rect x="64" y="58" width="22" height="42" rx="3" fill="#0B1F4B" />
            {/* Parent waving on porch */}
            <circle cx="48" cy="76" r="7" fill="#FDBA74" />
            <path d="M40 99 C40 87 56 87 56 99" fill="#0284C7" />
            {/* Glowing phone in parent's hand */}
            <rect x="55" y="81" width="6" height="10" rx="1.5" fill="#FFC20E" stroke="#0B1F4B" strokeWidth="1" />
          </g>

          {/* Curved Road */}
          <path
            d="M-20 330 Q180 265 340 305 T660 288"
            fill="none"
            stroke="#1E293B"
            strokeWidth="56"
            strokeLinecap="round"
          />
          <path
            d="M-20 330 Q180 265 340 305 T660 288"
            fill="none"
            stroke="#FFC20E"
            strokeWidth="4"
            strokeDasharray="16 14"
            strokeLinecap="round"
          />

          {/* GPS Pin Trail along road */}
          {[
            { x: 108, y: 292, delay: 0.2 },
            { x: 205, y: 274, delay: 0.9 },
            { x: 308, y: 280, delay: 1.6 },
          ].map((pin, idx) => (
            <motion.g
              key={idx}
              transform={`translate(${pin.x}, ${pin.y})`}
              animate={
                reducedMotion
                  ? undefined
                  : { opacity: [0.35, 1, 0.35], y: [0, -4, 0] }
              }
              transition={{ duration: 2.6, repeat: Infinity, delay: pin.delay }}
            >
              <path
                d="M0 -24 C-7 -24 -12 -18.5 -12 -12 C-12 -4 0 6 0 6 C0 6 12 -4 12 -12 C12 -18.5 7 -24 0 -24Z"
                fill="#FFC20E"
                stroke="#0B1F4B"
                strokeWidth="2"
              />
              <circle cx="0" cy="-12" r="4" fill="#0B1F4B" />
            </motion.g>
          ))}

          {/* Animated Cartoon School Bus */}
          <motion.g
            animate={
              reducedMotion
                ? { x: 285, y: 256 }
                : {
                    x: [85, 240, 390, 240, 85],
                    y: [262, 244, 258, 244, 262],
                    rotate: [-4, 1, -2, 1, -4],
                  }
            }
            transition={{ duration: 9.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            {/* Bus Shadow */}
            <ellipse cx="64" cy="58" rx="58" ry="8" fill="#061332" opacity="0.28" />

            {/* Bus Body */}
            <rect x="6" y="4" width="118" height="48" rx="12" fill="#FFC20E" stroke="#0B1F4B" strokeWidth="3" />
            {/* Front hood */}
            <path d="M114 20 H128 Q134 20 134 28 V44 Q134 52 126 52 H114 Z" fill="#FFC20E" stroke="#0B1F4B" strokeWidth="3" />
            {/* Navy stripe */}
            <rect x="8" y="34" width="124" height="6" fill="#0B1F4B" />

            {/* Roof GPS Beacon */}
            <rect x="52" y="-3" width="14" height="7" rx="3.5" fill="#0B1F4B" />
            <motion.circle
              cx="59"
              cy="-5"
              r="4"
              fill="#38BDF8"
              animate={reducedMotion ? undefined : { opacity: [0.4, 1, 0.4], scale: [1, 1.35, 1] }}
              transition={{ duration: 1.2, repeat: Infinity }}
              style={{ transformOrigin: '59px -5px' }}
            />

            {/* Windows with waving kids */}
            {[16, 42, 68].map((wx, i) => (
              <g key={i}>
                <rect x={wx} y="12" width="20" height="17" rx="4" fill="#E0F2FE" stroke="#0B1F4B" strokeWidth="2" />
                {/* Cute kid head */}
                <circle cx={wx + 9} cy="22" r="4.5" fill={i === 1 ? '#FDBA74' : '#FCD34D'} />
                <circle cx={wx + 7.5} cy="21.5" r="0.8" fill="#0B1F4B" />
                <circle cx={wx + 10.5} cy="21.5" r="0.8" fill="#0B1F4B" />
                {/* Waving hand */}
                <motion.line
                  x1={wx + 14}
                  y1="25"
                  x2={wx + 17}
                  y2="19"
                  stroke="#0B1F4B"
                  strokeWidth="2"
                  strokeLinecap="round"
                  animate={reducedMotion ? undefined : { rotate: [-14, 18, -14] }}
                  transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.2 }}
                  style={{ transformOrigin: `${wx + 14}px 25px` }}
                />
              </g>
            ))}

            {/* Driver Windshield */}
            <rect x="94" y="11" width="22" height="19" rx="4" fill="#BAE6FD" stroke="#0B1F4B" strokeWidth="2" />
            <circle cx="104" cy="21" r="4.5" fill="#FDBA74" />

            {/* Headlight */}
            <circle cx="131" cy="36" r="4" fill="#FEF08A" stroke="#0B1F4B" strokeWidth="1.5" />

            {/* Wheels */}
            {[32, 102].map((cx, i) => (
              <g key={i}>
                <circle cx={cx} cy="53" r="10.5" fill="#0B1F4B" />
                <circle cx={cx} cy="53" r="5" fill="#E2E8F0" />
              </g>
            ))}
          </motion.g>
        </svg>

        {/* Floating Parent Notification Bubble */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16, scale: 0.92 }}
          animate={
            reducedMotion
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: [0, 1, 1, 0.9, 1], y: [10, 0, 0, -2, 0], scale: [0.95, 1, 1, 1, 1] }
          }
          transition={{ duration: 5, repeat: Infinity, repeatDelay: 2 }}
          className="absolute right-3 top-3 sm:right-5 sm:top-5 max-w-[235px] rounded-2xl border border-[#FFC20E]/60 bg-white/95 p-3 shadow-xl shadow-[#0B1F4B]/20 backdrop-blur-md"
        >
          <div className="flex items-start gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FFC20E] text-[#0B1F4B]">
              <Bell className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#0B1F4B]">
                {siteContent.hero.liveBubble.message}
              </p>
              <p className="mt-0.5 text-[11px] leading-snug text-slate-600">
                {siteContent.hero.liveBubble.detail}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Bottom-left live GPS tag */}
        <div className="absolute bottom-3 left-3 hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#0B1F4B]/85 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-md">
          <MapPin className="h-3.5 w-3.5 text-[#FFC20E]" aria-hidden="true" />
          <span>2.1 km to Greenfield Academy • ETA 6 mins</span>
        </div>
      </div>
    </div>
  );
}
