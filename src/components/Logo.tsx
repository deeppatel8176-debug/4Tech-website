interface LogoProps {
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function Logo({ showWordmark = true, size = 'md' }: LogoProps) {
  const dimensions = {
    sm: 'h-9 w-9',
    md: 'h-11 w-11',
    lg: 'h-14 w-14',
  }[size];

  const textClass = {
    sm: 'text-base tracking-[0.14em] sm:text-lg sm:tracking-[0.18em]',
    md: 'text-lg tracking-[0.16em] sm:text-xl sm:tracking-[0.2em]',
    lg: 'text-xl tracking-[0.18em] sm:text-2xl sm:tracking-[0.22em]',
  }[size];

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <svg
        viewBox="0 0 128 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${dimensions} shrink-0`}
        aria-hidden="true"
      >
        <rect x="8" y="16" width="104" height="104" rx="22" fill="#0A0A0A" />
        <rect x="16" y="8" width="104" height="104" rx="22" fill="#1638FF" />
        <rect x="34" y="38" width="10" height="20" fill="#FFFFFF" />
        <rect x="34" y="62" width="16" height="10" fill="#FFFFFF" />
        <rect x="50" y="38" width="10" height="44" fill="#FFFFFF" />
        <rect x="64" y="62" width="10" height="10" fill="#FFFFFF" />
        <rect x="64" y="38" width="38" height="10" fill="#FFFFFF" />
        <rect x="78" y="48" width="10" height="34" fill="#FFFFFF" />
      </svg>
      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span className={`font-display font-bold text-neutral-950 dark:text-white ${textClass}`}>
            4 TECH
          </span>
          <span className="font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-[#1638FF] dark:text-[#7C93FF] sm:text-[10px] sm:tracking-[0.2em]">
            SOFTWARE STUDIO
          </span>
        </div>
      )}
    </div>
  );
}
