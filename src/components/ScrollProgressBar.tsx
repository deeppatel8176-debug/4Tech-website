import { useEffect, useState } from 'react';

export function ScrollProgressBar() {
  const [nativeSupport] = useState(() => {
    if (typeof window === 'undefined' || typeof CSS === 'undefined') return false;
    return CSS.supports('animation-timeline: scroll()');
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (nativeSupport) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [nativeSupport]);

  return (
    <div
      aria-hidden="true"
      className="scroll-progress-bar pointer-events-none fixed top-0 right-0 left-0 z-50 h-[3px] bg-[#1638FF] dark:bg-[#4D6BFF]"
      style={
        nativeSupport
          ? undefined
          : ({ '--scroll-progress': String(progress) } as React.CSSProperties)
      }
    />
  );
}
