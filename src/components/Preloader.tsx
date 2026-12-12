import { useEffect, useState } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [exiting, setExiting] = useState(false);
  const [statusText, setStatusText] = useState('// INITIALIZING 4 TECH...');

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    const t1 = setTimeout(() => setStatusText('// LOADING ARCHITECTURE...'), 500);
    const t2 = setTimeout(() => setStatusText('// SYSTEM READY'), 1050);
    const t3 = setTimeout(() => setExiting(true), 1300);
    const t4 = setTimeout(() => {
      document.body.style.overflow = '';
      onComplete();
    }, 1850);

    return () => {
      document.body.style.overflow = '';
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onComplete]);

  return (
    <div
      className={`bg-blueprint-grid fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] dark:bg-[#090B10] ${
        exiting ? '-translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
      }`}
      aria-label="Loading 4 TECH"
    >
      <div className="animate-logo-pop flex flex-col items-center px-6 text-center">
        {/* Crisp 4 TECH SVG Badge matching user's uploaded logo */}
        <svg
          viewBox="0 0 128 128"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-28 w-28 sm:h-32 sm:w-32"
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

        <div className="mt-4 font-display text-3xl font-bold tracking-[0.26em] text-neutral-950 dark:text-white sm:text-4xl">
          4 TECH
        </div>
        <div className="mt-1 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#1638FF] dark:text-[#7C93FF]">
          WEB • MOBILE • SAAS STUDIO
        </div>

        {/* Neo-brutalist progress bar */}
        <div className="mt-8 w-64 sm:w-72">
          <div className="shadow-4tech h-3.5 w-full overflow-hidden rounded-md border-2 border-neutral-950 bg-white dark:border-neutral-700 dark:bg-[#111520]">
            <div className="animate-progress-fill h-full bg-[#1638FF]" />
          </div>
          <div className="mt-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
            {statusText}
          </div>
        </div>
      </div>
    </div>
  );
}
