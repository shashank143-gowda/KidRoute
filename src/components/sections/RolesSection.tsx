import { motion } from 'framer-motion';
import { Building2, Check, HeartHandshake, Navigation } from 'lucide-react';
import { siteContent } from '../../config/siteContent';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { AIVideo } from '../ui/AIVideo';
import { TiltCard } from '../ui/TiltCard';

const ROLE_ICONS = {
  principal: Building2,
  parent: HeartHandshake,
  driver: Navigation,
};

export function RolesSection() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="for-schools"
      className="bg-gradient-to-b from-white to-[#F4F9FF] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-[#E5F2FF] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0B1F4B]">
            Built for Every School Stakeholder
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#0B1F4B] sm:text-4xl">
            One app, <span className="text-[#E5A900]">three roles</span>
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            Every morning and afternoon run stays seamlessly synchronized across school leadership,
            families, and drivers.
          </p>
        </div>

        {/* 3 Role Cards (Informational only) */}
        <div className="mt-12 grid gap-7 lg:grid-cols-3">
          {siteContent.roles.map((role, index) => {
            const Icon = ROLE_ICONS[role.id];
            return (
              <motion.div
                key={role.id}
                initial={reducedMotion ? undefined : { opacity: 0, y: 24 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <TiltCard className="group flex flex-col justify-between rounded-3xl border border-[#0B1F4B]/10 bg-white p-7 shadow-lg shadow-[#0B1F4B]/5 hover:border-[#FFC20E] hover:shadow-xl">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className={`flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br ${role.bgTint} text-[#0B1F4B] ring-1 ring-[#0B1F4B]/10 transition-transform duration-300 group-hover:scale-105`}
                      >
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-[#0B1F4B]">
                        {role.badge}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-bold text-[#0B1F4B]">
                      {role.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {role.tagline}
                    </p>

                    <ul className="mt-6 space-y-3 border-t border-slate-100 pt-5">
                      {role.capabilities.map((cap) => (
                        <li key={cap} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FFC20E]/20 text-[#0B1F4B]">
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* AI Video Slot for Parent & Driver sections */}
                  {role.videoSlotId && (
                    <div className="mt-6 overflow-hidden rounded-2xl border border-[#0B1F4B]/10">
                      <AIVideo
                        slot={role.videoSlotId}
                        badgeText={
                          role.id === 'parent'
                            ? 'Parent Alert Moment'
                            : 'Driver QR Scan Moment'
                        }
                      />
                    </div>
                  )}

                  {!role.videoSlotId && (
                    <div className="mt-6 rounded-2xl border border-[#0B1F4B]/10 bg-gradient-to-br from-[#0B1F4B] to-[#132D6B] p-4 text-white">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#FFC20E]">
                        Campus Command Clarity
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-sky-100">
                        Manage students, parents, drivers, buses, routes, live telemetry, attendance logs, safety alerts, and reports in one place.
                      </p>
                    </div>
                  )}
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
