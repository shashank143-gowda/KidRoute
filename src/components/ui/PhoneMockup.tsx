import { ReactNode } from 'react';

interface PhoneMockupProps {
  children: ReactNode;
  className?: string;
  headerTitle?: string;
  statusTime?: string;
}

export function PhoneMockup({
  children,
  className = '',
  headerTitle = 'KidRoute',
  statusTime = '07:45',
}: PhoneMockupProps) {
  return (
    <div
      className={`relative mx-auto w-full max-w-[300px] rounded-[2.6rem] border-[7px] border-[#0B1F4B] bg-[#061332] p-2 shadow-2xl shadow-[#0B1F4B]/30 ${className}`}
    >
      {/* Dynamic Island / Speaker notch */}
      <div className="mx-auto mb-1.5 flex h-5 w-24 items-center justify-center rounded-full bg-[#061332]">
        <span className="h-1.5 w-10 rounded-full bg-white/15" />
      </div>

      {/* Screen */}
      <div className="overflow-hidden rounded-[2rem] bg-white">
        {/* Status bar */}
        <div className="flex items-center justify-between bg-[#0B1F4B] px-4 py-2 text-[11px] font-semibold text-white">
          <span>{statusTime}</span>
          <span className="text-[#FFC20E] font-display">{headerTitle}</span>
          <span className="flex items-center gap-1" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>5G</span>
          </span>
        </div>

        {children}
      </div>
    </div>
  );
}
