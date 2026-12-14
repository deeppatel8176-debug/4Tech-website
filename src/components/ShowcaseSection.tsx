import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Lock } from 'lucide-react';
import {
  SHOWCASE_FILTERS,
  SHOWCASE_ITEMS,
  type ShowcaseItem,
} from '../data/showcaseData';

interface ShowcaseSectionProps {
  onSelectProject: (categoryName: string) => void;
}

function WebsitePreview({ item }: { item: ShowcaseItem }) {
  return (
    <a
      href={item.liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group block overflow-hidden rounded-xl border-2 border-neutral-950 bg-neutral-50 transition-colors hover:border-[#1638FF] dark:border-neutral-700 dark:bg-[#090B10] dark:hover:border-[#4D6BFF]"
      aria-label={`Open ${item.title} live website`}
    >
      {/* Browser Top Chrome */}
      <div className="flex items-center justify-between border-b-2 border-neutral-950 bg-white px-3 py-2 dark:border-neutral-700 dark:bg-[#111520]">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full border border-neutral-950 bg-[#FF5F56] dark:border-neutral-600" />
          <span className="h-2.5 w-2.5 rounded-full border border-neutral-950 bg-[#FFBD2E] dark:border-neutral-600" />
          <span className="h-2.5 w-2.5 rounded-full border border-neutral-950 bg-[#27C93F] dark:border-neutral-600" />
        </div>
        <div className="flex items-center gap-1 rounded border border-neutral-300 bg-neutral-100 px-2.5 py-0.5 font-mono text-[10px] text-neutral-700 group-hover:border-[#1638FF] group-hover:text-[#1638FF] dark:border-neutral-700 dark:bg-[#090B10] dark:text-neutral-300 dark:group-hover:text-[#7C93FF]">
          <Lock className="h-2.5 w-2.5 text-[#1638FF] dark:text-[#7C93FF]" />
          <span className="truncate">{item.previewUrl}</span>
        </div>
        <ExternalLink className="h-3.5 w-3.5 text-neutral-400 transition-colors group-hover:text-[#1638FF] dark:group-hover:text-[#7C93FF]" />
      </div>

      {/* Stylized Mini Website Screen */}
      <div className="p-4">
        {item.layout === 'gym' && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between rounded-lg bg-neutral-950 p-3 text-white dark:bg-[#111520]">
              <div>
                <div className="font-mono text-[9px] uppercase text-[#7C93FF]">GYM OS // LIVE SAAS</div>
                <div className="font-display text-base font-bold">Your Gym. Under Control.</div>
              </div>
              <div className="rounded bg-[#1638FF] px-2 py-1 font-mono text-[10px] font-bold">
                ACTIVE
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { k: 'Members', v: '482' },
                { k: 'Renewals', v: '94%' },
                { k: 'Check-ins', v: '128/d' },
              ].map((stat) => (
                <div
                  key={stat.k}
                  className="rounded-md border border-neutral-200 bg-white p-2 dark:border-neutral-800 dark:bg-[#111520]"
                >
                  <div className="font-mono text-[8px] uppercase text-neutral-500">{stat.k}</div>
                  <div className="mt-0.5 font-display text-xs font-bold text-neutral-950 dark:text-white">
                    {stat.v}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {item.layout === 'cafe' && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between rounded-lg bg-[#1638FF] p-3 text-white">
              <div>
                <div className="font-mono text-[9px] uppercase opacity-80">CAFESYNC // POS &amp; KDS</div>
                <div className="font-display text-base font-bold">GST Billing &amp; Kitchen Sync</div>
              </div>
              <div className="rounded bg-white/20 px-2 py-1 font-mono text-[10px] font-bold">
                LIVE
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {['POS Orders', 'KDS Queue', 'GST Ready'].map((label, idx) => (
                <div
                  key={label}
                  className="rounded-md border border-neutral-200 bg-white p-2 dark:border-neutral-800 dark:bg-[#111520]"
                >
                  <div className="font-mono text-[8px] uppercase text-neutral-500">{label}</div>
                  <div className="mt-0.5 font-display text-xs font-bold text-neutral-950 dark:text-white">
                    {['#1042', '4 Active', '100%'][idx]}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {item.layout === 'sattva' && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between border-b border-neutral-200 pb-2 dark:border-neutral-800">
              <span className="font-display text-xs font-bold tracking-wider text-neutral-950 dark:text-white">
                SATTVA DESIGN STUDIO
              </span>
              <span className="rounded bg-neutral-950 px-2 py-0.5 font-mono text-[9px] text-white dark:bg-[#1638FF]">
                SURAT, IN
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="h-16 rounded-md bg-gradient-to-br from-neutral-900 to-neutral-700 p-2.5 text-white">
                <div className="font-mono text-[8px] opacity-75">01 / RESIDENCE</div>
                <div className="mt-3 font-display text-[11px] font-bold">Quiet Sanctuaries</div>
              </div>
              <div className="h-16 rounded-md bg-gradient-to-br from-[#1638FF] to-[#0B22B8] p-2.5 text-white">
                <div className="font-mono text-[8px] opacity-75">02 / INTERIORS</div>
                <div className="mt-3 font-display text-[11px] font-bold">Modern Workspaces</div>
              </div>
            </div>
          </div>
        )}

        {item.layout === 'hype' && (
          <div className="space-y-2.5">
            <div className="rounded-lg border border-neutral-950 bg-neutral-950 p-3 text-white dark:border-neutral-800 dark:bg-[#111520]">
              <div className="font-mono text-[8px] uppercase text-[#7C93FF]">
                THE HYPE SOCIAL // SURAT
              </div>
              <div className="mt-0.5 font-display text-sm font-bold">
                Reels, Meta Ads, Branding &amp; SEO.
              </div>
              <div className="mt-2 inline-block rounded bg-[#1638FF] px-2 py-0.5 font-mono text-[9px] font-bold">
                PERFORMANCE AGENCY →
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {['Social Media', 'Meta Ads', 'SEO Growth'].map((tag) => (
                <div
                  key={tag}
                  className="rounded border border-neutral-200 bg-white py-1.5 text-center font-mono text-[9px] font-semibold text-neutral-700 dark:border-neutral-800 dark:bg-[#111520] dark:text-neutral-300"
                >
                  {tag}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </a>
  );
}

export function ShowcaseSection({ onSelectProject }: ShowcaseSectionProps) {
  const [activeFilter, setActiveFilter] = useState<(typeof SHOWCASE_FILTERS)[number]>('All');

  const visibleItems =
    activeFilter === 'All'
      ? SHOWCASE_ITEMS
      : SHOWCASE_ITEMS.filter((item) => item.filterKey === activeFilter);

  return (
    <section
      id="showcase"
      className="bg-blueprint-dots border-b-2 border-neutral-950 bg-[#F7F9FF] py-20 dark:border-neutral-800 dark:bg-[#0D111A] lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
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

        {/* Category Filter Tabs */}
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

        {/* Website Preview Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {visibleItems.map((item) => (
            <div
              key={item.id}
              className="shadow-4tech shadow-4tech-hover flex flex-col justify-between rounded-2xl border-2 border-neutral-950 bg-white p-5 dark:border-neutral-700 dark:bg-[#111520] sm:p-6"
            >
              <div>
                {/* Embedded Website Preview */}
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
          ))}
        </div>
      </div>
    </section>
  );
}
