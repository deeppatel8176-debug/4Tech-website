import { useState, useRef, useEffect, useCallback, useId, useMemo } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Lock,
} from 'lucide-react';
import {
  SHOWCASE_FILTERS,
  SHOWCASE_ITEMS,
  type ShowcaseItem,
} from '../data/showcaseData';
import { recordTrafficAction } from '../data/siteStore';
import { ScrollReveal } from './ScrollReveal';

interface ShowcaseSectionProps {
  items?: ShowcaseItem[];
  onSelectProject: (categoryName: string) => void;
}

function WebsitePreview({ item }: { item: ShowcaseItem }) {
  return (
    <a
      href={item.liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => recordTrafficAction('live_site_click', item.title)}
      className="group block overflow-hidden rounded-xl border-2 border-neutral-950 bg-neutral-100 transition-colors hover:border-[#1638FF] dark:border-neutral-700 dark:bg-[#090B10] dark:hover:border-[#4D6BFF]"
      aria-label={`Open ${item.title} live website`}
    >
      {/* Browser Top Chrome */}
      <div className="flex items-center justify-between border-b-2 border-neutral-950 bg-white px-3 py-2 dark:border-neutral-700 dark:bg-[#111520]">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full border border-neutral-950 bg-[#FF5F56] dark:border-neutral-600" />
          <span className="h-2.5 w-2.5 rounded-full border border-neutral-950 bg-[#FFBD2E] dark:border-neutral-600" />
          <span className="h-2.5 w-2.5 rounded-full border border-neutral-950 bg-[#27C93F] dark:border-neutral-600" />
        </div>
        <div className="flex max-w-[65%] items-center gap-1 rounded border border-neutral-300 bg-neutral-100 px-2.5 py-0.5 font-mono text-[10px] text-neutral-700 group-hover:border-[#1638FF] group-hover:text-[#1638FF] dark:border-neutral-700 dark:bg-[#090B10] dark:text-neutral-300 dark:group-hover:text-[#7C93FF]">
          <Lock className="h-2.5 w-2.5 shrink-0 text-[#1638FF] dark:text-[#7C93FF]" />
          <span className="truncate">{item.previewUrl}</span>
        </div>
        <ExternalLink className="h-3.5 w-3.5 shrink-0 text-neutral-400 transition-colors group-hover:text-[#1638FF] dark:group-hover:text-[#7C93FF]" />
      </div>

      {/* Actual Live Website Screenshot */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-200 dark:bg-neutral-900">
        <img
          src={item.previewImage}
          alt={`${item.title} live website preview`}
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
    </a>
  );
}

function ShowcaseCard({
  item,
  onSelectProject,
  highlighted = false,
}: {
  item: ShowcaseItem;
  onSelectProject: (categoryName: string) => void;
  highlighted?: boolean;
}) {
  return (
    <div
      className={`shadow-4tech shadow-4tech-hover flex h-full flex-col justify-between rounded-2xl border-2 bg-white p-5 transition-colors duration-200 dark:bg-[#111520] sm:p-6 ${
        highlighted
          ? 'border-[#1638FF] dark:border-[#4D6BFF]'
          : 'border-neutral-950 dark:border-neutral-700'
      }`}
    >
      <div>
        <WebsitePreview item={item} />

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-bold uppercase text-[#1638FF] dark:text-[#7C93FF]">
            {item.code} // {item.category}
          </span>
          <div className="flex flex-wrap gap-1.5">
            {item.metrics.map((metric) => (
              <span
                key={metric}
                className="rounded border border-neutral-950 bg-[#EEF2FF] px-2 py-0.5 font-mono text-[10px] font-bold text-neutral-950 dark:border-[#4D6BFF]/40 dark:bg-[#1638FF]/20 dark:text-[#93A6FF]"
              >
                {metric}
              </span>
            ))}
          </div>
        </div>

        <h3 className="mt-2 font-display text-xl font-bold text-neutral-950 dark:text-white sm:text-2xl">
          {item.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          {item.description}
        </p>
      </div>

      <div className="mt-5 border-t border-neutral-200 pt-4 dark:border-neutral-800">
        <div className="mb-4 flex flex-wrap gap-1.5">
          {item.features.map((feat) => (
            <span
              key={feat}
              className="rounded bg-neutral-100 px-2 py-0.5 font-mono text-[11px] font-medium text-neutral-800 dark:bg-[#090B10] dark:text-neutral-300"
            >
              {feat}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <a
            href={item.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => recordTrafficAction('live_site_click', item.title)}
            className="shadow-4tech shadow-4tech-hover inline-flex items-center justify-center gap-1.5 rounded-lg border-2 border-neutral-950 bg-white px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-neutral-950 dark:border-neutral-700 dark:bg-[#090B10] dark:text-white"
          >
            Visit Live Site
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={() => onSelectProject(item.quoteCategory)}
            className="shadow-4tech shadow-4tech-hover inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border-2 border-neutral-950 bg-[#1638FF] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-white dark:border-white/80"
          >
            Build Similar
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function ShowcaseSection({
  items = SHOWCASE_ITEMS,
  onSelectProject,
}: ShowcaseSectionProps) {
  const carouselHeadingId = useId();
  const trackRef = useRef<HTMLDivElement>(null);
  const pendingTargetRef = useRef<number | null>(null);
  const userInteractedRef = useRef(false);
  const lastAnnouncedRef = useRef<number>(0);

  const [activeFilter, setActiveFilter] =
    useState<(typeof SHOWCASE_FILTERS)[number]>('All');
  const [activeSlide, setActiveSlide] = useState(0);
  const [liveStatus, setLiveStatus] = useState('');

  const visibleItems = useMemo(() => {
    const publishedItems = items.filter((item) => item.visible ?? true);
    return activeFilter === 'All'
      ? publishedItems
      : publishedItems.filter((item) => item.filterKey === activeFilter);
  }, [items, activeFilter]);

  const safeActiveSlide =
    visibleItems.length > 0
      ? Math.min(activeSlide, visibleItems.length - 1)
      : 0;

  const findNearestSlideIndex = useCallback((): number => {
    const track = trackRef.current;
    if (!track) return 0;
    const slides = Array.from(track.children) as HTMLElement[];
    if (slides.length === 0) return 0;

    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    let bestIdx = 0;
    let bestDist = Infinity;

    slides.forEach((slide, idx) => {
      const slideCenter = slide.offsetLeft + slide.clientWidth / 2;
      const dist = Math.abs(slideCenter - trackCenter);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });
    return bestIdx;
  }, []);

  const scrollToSlide = useCallback((index: number, instant = false) => {
    const track = trackRef.current;
    if (!track) return;
    const slides = Array.from(track.children) as HTMLElement[];
    const target = slides[index];
    if (!target) return;

    userInteractedRef.current = true;
    pendingTargetRef.current = index;
    setActiveSlide(index);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targetLeft = Math.max(
      0,
      target.offsetLeft - (track.clientWidth - target.clientWidth) / 2
    );

    track.scrollTo({
      left: targetLeft,
      behavior: instant || prefersReduced ? 'auto' : 'smooth',
    });
  }, []);

  // Track active slide on scroll + announce slide after scroll settles
  useEffect(() => {
    const track = trackRef.current;
    if (!track || visibleItems.length === 0) return;

    let rafId = 0;
    let settleTimer = 0;
    const supportsScrollEnd = 'onscrollend' in track;

    const handleSettle = () => {
      const settled = findNearestSlideIndex();
      pendingTargetRef.current = null;
      setActiveSlide(settled);

      if (userInteractedRef.current && settled !== lastAnnouncedRef.current) {
        lastAnnouncedRef.current = settled;
        const item = visibleItems[settled];
        if (item) {
          setLiveStatus(
            `Slide ${settled + 1} of ${visibleItems.length}: ${item.title}`
          );
        }
      }
    };

    const handleScroll = () => {
      userInteractedRef.current = true;
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          if (pendingTargetRef.current === null) {
            const nearest = findNearestSlideIndex();
            setActiveSlide((prev) => (prev === nearest ? prev : nearest));
          }
        });
      }

      if (!supportsScrollEnd) {
        window.clearTimeout(settleTimer);
        settleTimer = window.setTimeout(handleSettle, 140);
      }
    };

    track.addEventListener('scroll', handleScroll, { passive: true });
    if (supportsScrollEnd) {
      track.addEventListener('scrollend', handleSettle);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.clearTimeout(settleTimer);
      track.removeEventListener('scroll', handleScroll);
      if (supportsScrollEnd) {
        track.removeEventListener('scrollend', handleSettle);
      }
    };
  }, [activeFilter, findNearestSlideIndex, visibleItems]);

  // WAAPI fallback for browsers without CSS view(inline) timeline support
  useEffect(() => {
    const track = trackRef.current;
    if (!track || visibleItems.length <= 1) return;

    const supportsViewTimeline =
      typeof CSS !== 'undefined' &&
      CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
    const noReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: no-preference)').matches;

    if (supportsViewTimeline || !noReducedMotion) return;

    const slides = Array.from(track.children) as HTMLElement[];
    const animations = slides.map((slide) => {
      const anim = slide.animate(
        [
          { opacity: 0.45, transform: 'scale(0.91) translate3d(0, 10px, 0)' },
          { opacity: 1, transform: 'scale(1) translate3d(0, 0, 0)' },
          { opacity: 0.45, transform: 'scale(0.91) translate3d(0, 10px, 0)' },
        ],
        { duration: 1, fill: 'both' }
      );
      anim.pause();
      return anim;
    });

    const syncSlideEffects = () => {
      const trackRect = track.getBoundingClientRect();
      if (trackRect.width <= 0) return;
      slides.forEach((slide, idx) => {
        const slideRect = slide.getBoundingClientRect();
        const centerOffset =
          (slideRect.left + slideRect.width / 2 - trackRect.left) /
          trackRect.width;
        animations[idx].currentTime = Math.min(1, Math.max(0, centerOffset));
      });
    };

    syncSlideEffects();
    track.addEventListener('scroll', syncSlideEffects, { passive: true });
    window.addEventListener('resize', syncSlideEffects, { passive: true });

    return () => {
      track.removeEventListener('scroll', syncSlideEffects);
      window.removeEventListener('resize', syncSlideEffects);
      animations.forEach((anim) => anim.cancel());
    };
  }, [activeFilter, visibleItems]);

  const handleFilterChange = (filter: (typeof SHOWCASE_FILTERS)[number]) => {
    setActiveFilter(filter);
    setActiveSlide(0);
    pendingTargetRef.current = null;
    userInteractedRef.current = false;
    lastAnnouncedRef.current = 0;
  };

  const handlePrev = () => {
    if (visibleItems.length < 2) return;
    const base = pendingTargetRef.current ?? safeActiveSlide;
    const prevIdx = (base - 1 + visibleItems.length) % visibleItems.length;
    scrollToSlide(prevIdx);
  };

  const handleNext = () => {
    if (visibleItems.length < 2) return;
    const base = pendingTargetRef.current ?? safeActiveSlide;
    const nextIdx = (base + 1) % visibleItems.length;
    scrollToSlide(nextIdx);
  };

  return (
    <section
      id="showcase"
      className="bg-blueprint-dots border-b-2 border-neutral-950 bg-[#F7F9FF] py-20 dark:border-neutral-800 dark:bg-[#0D111A] lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal>
          <div className="mb-10 flex flex-col justify-between gap-6 border-b-2 border-neutral-950 pb-8 dark:border-neutral-800 lg:flex-row lg:items-end">
            <div>
              <div className="mb-3 inline-flex items-center gap-2">
                <span className="bg-[#1638FF] px-2.5 py-1 font-mono text-xs font-bold text-white">
                  02
                </span>
                <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#1638FF] dark:text-[#7C93FF]">
                  // PROJECT SHOWCASE
                </span>
              </div>
              <h2
                id={carouselHeadingId}
                className="font-display text-3xl font-bold tracking-tight text-neutral-950 dark:text-white sm:text-4xl"
              >
                Live Websites &amp; SaaS Built by 4 TECH
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-base">
              Explore our shipped products—from multi-tenant SaaS platforms and POS suites to architecture portfolios and agency websites.
            </p>
          </div>
        </ScrollReveal>

        {/* Category Filter Tabs */}
        <ScrollReveal>
          <div className="mb-8 flex flex-wrap gap-2">
            {SHOWCASE_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => handleFilterChange(filter)}
                  className={`cursor-pointer rounded-lg border-2 px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider transition-all ${
                    isSelected
                      ? 'shadow-4tech border-neutral-950 bg-[#1638FF] text-white dark:border-white/80'
                      : 'border-neutral-950 bg-white text-neutral-800 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-[#111520] dark:text-neutral-200 dark:hover:border-[#1638FF]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {visibleItems.length === 0 ? (
          <div className="shadow-4tech rounded-2xl border-2 border-neutral-950 bg-white p-10 text-center font-mono text-xs text-neutral-600 dark:border-neutral-700 dark:bg-[#111520] dark:text-neutral-400">
            No showcase projects match this filter yet.
          </div>
        ) : (
          <>
            {/* MOBILE SLIDER (< md) */}
            <div
              role="region"
              aria-roledescription="carousel"
              aria-labelledby={carouselHeadingId}
              className="md:hidden"
            >
              <div
                key={activeFilter}
                ref={trackRef}
                role="group"
                aria-label="Project slides"
                data-single={visibleItems.length === 1 ? 'true' : undefined}
                className="showcase-mobile-track -mx-4 py-2 sm:-mx-6"
              >
                {visibleItems.map((item, idx) => (
                  <div
                    key={item.id}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${idx + 1} of ${visibleItems.length}`}
                    className="showcase-mobile-slide"
                  >
                    <ShowcaseCard
                      item={item}
                      onSelectProject={onSelectProject}
                      highlighted={
                        visibleItems.length > 1 && idx === safeActiveSlide
                      }
                    />
                  </div>
                ))}
              </div>

              <p className="sr-only" role="status" aria-live="polite">
                {liveStatus}
              </p>

              {/* Slider Navigation Controls */}
              {visibleItems.length > 1 && (
                <div className="mt-5 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous project slide"
                    className="shadow-4tech shadow-4tech-hover inline-flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center rounded-xl border-2 border-neutral-950 bg-white px-3 text-neutral-950 dark:border-neutral-700 dark:bg-[#111520] dark:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>

                  <div className="flex flex-col items-center gap-1.5">
                    <nav
                      aria-label="Choose a showcase slide"
                      className="flex items-center gap-1"
                    >
                      {visibleItems.map((item, idx) => {
                        const isActive = idx === safeActiveSlide;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => scrollToSlide(idx)}
                            aria-label={`Go to slide ${idx + 1}: ${item.title}`}
                            aria-current={isActive ? 'true' : undefined}
                            className="inline-flex min-h-[24px] min-w-[24px] cursor-pointer items-center justify-center p-1"
                          >
                            <span
                              className={`block h-2.5 rounded-full border transition-all duration-300 ${
                                isActive
                                  ? 'w-7 border-neutral-950 bg-[#1638FF] dark:border-white/80'
                                  : 'w-2.5 border-neutral-950 bg-white dark:border-neutral-600 dark:bg-[#111520]'
                              }`}
                            />
                          </button>
                        );
                      })}
                    </nav>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                      {String(safeActiveSlide + 1).padStart(2, '0')} /{' '}
                      {String(visibleItems.length).padStart(2, '0')} • SWIPE OR TAP
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next project slide"
                    className="shadow-4tech shadow-4tech-hover inline-flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center rounded-xl border-2 border-neutral-950 bg-[#1638FF] px-3 text-white dark:border-white/80"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>

            {/* DESKTOP GRID (>= md) */}
            <div className="hidden gap-6 md:grid md:grid-cols-2">
              {visibleItems.map((item, idx) => (
                <ScrollReveal key={item.id} delayMs={idx * 60}>
                  <ShowcaseCard
                    item={item}
                    onSelectProject={onSelectProject}
                  />
                </ScrollReveal>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
