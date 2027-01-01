import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Lock } from 'lucide-react';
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
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
    </a>
  );
}

export function ShowcaseSection({
  items = SHOWCASE_ITEMS,
  onSelectProject,
}: ShowcaseSectionProps) {
  const [activeFilter, setActiveFilter] = useState<(typeof SHOWCASE_FILTERS)[number]>('All');

  const publishedItems = items.filter((item) => item.visible ?? true);
  const visibleItems =
    activeFilter === 'All'
      ? publishedItems
      : publishedItems.filter((item) => item.filterKey === activeFilter);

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
              <h2 className="font-display text-3xl font-bold tracking-tight text-neutral-950 dark:text-white sm:text-4xl">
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
                  onClick={() => setActiveFilter(filter)}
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

        {/* Website Preview Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {visibleItems.map((item, idx) => (
            <ScrollReveal key={item.id} delayMs={idx * 60}>
              <div className="shadow-4tech shadow-4tech-hover flex h-full flex-col justify-between rounded-2xl border-2 border-neutral-950 bg-white p-5 dark:border-neutral-700 dark:bg-[#111520] sm:p-6">
              <div>
                {/* Embedded Actual Website Screenshot */}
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
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
