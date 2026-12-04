interface KidRouteLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

export function KidRouteLogo({ variant = 'dark', size = 'md' }: KidRouteLogoProps) {
  const iconDim = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-11 w-11' : 'h-9 w-9';
  const textClass =
    size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';

  const primaryColor = variant === 'light' ? 'text-white' : 'text-[#0B1F4B]';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 48 48"
        fill="none"
        className={iconDim}
        aria-hidden="true"
      >
        <rect width="48" height="48" rx="14" fill="#0B1F4B" />
        {/* GPS Pin + Friendly Bus */}
        <path
          d="M24 7C16.268 7 10 13.09 10 20.6C10 30.1 24 41 24 41C24 41 38 30.1 38 20.6C38 13.09 31.732 7 24 7Z"
          fill="#FFC20E"
        />
        <rect x="15.5" y="14.5" width="17" height="10.5" rx="3" fill="#0B1F4B" />
        <rect x="17.5" y="16.5" width="5.5" height="4.5" rx="1" fill="#7DD3FC" />
        <rect x="25" y="16.5" width="5.5" height="4.5" rx="1" fill="#7DD3FC" />
        <circle cx="18.8" cy="27.2" r="2" fill="#0B1F4B" />
        <circle cx="29.2" cy="27.2" r="2" fill="#0B1F4B" />
      </svg>
      <span className={`font-display font-bold tracking-tight ${textClass} ${primaryColor}`}>
        Kid<span className="text-[#FFC20E]">Route</span>
      </span>
    </span>
  );
}
