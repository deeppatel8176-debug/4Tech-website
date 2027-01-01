import { useEffect, useRef, useState, type ReactNode } from 'react';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

function supportsScrollViewTimeline(): boolean {
  if (typeof window === 'undefined' || typeof CSS === 'undefined') return false;
  return CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function ScrollReveal({
  children,
  className = '',
  delayMs = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [nativeTimeline] = useState(supportsScrollViewTimeline);
  const [reducedMotion] = useState(prefersReducedMotion);
  const [revealed, setRevealed] = useState(() => nativeTimeline || reducedMotion);

  useEffect(() => {
    if (nativeTimeline || reducedMotion || revealed) return;

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [nativeTimeline, reducedMotion, revealed]);

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  if (nativeTimeline) {
    return <div className={`scroll-reveal ${className}`}>{children}</div>;
  }

  return (
    <div
      ref={ref}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`scroll-reveal-fallback ${revealed ? 'is-revealed' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
