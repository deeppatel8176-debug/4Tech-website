import { useState } from 'react';
import { ArrowUpRight, Lock } from 'lucide-react';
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
    <div className="overflow-hidden rounded-xl border-2 border-neutral-950 bg-neutral-50 dark:border-neutral-700 dark:bg-[#090B10]">
      {/* Browser Top Chrome */}
      <div className="flex items-center justify-between border-b-2 border-neutral-950 bg-white px-3 py-2 dark:border-neutral-700 dark:bg-[#111520]">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full border border-neutral-950 bg-[#FF5F56] dark:border-neutral-600" />
          <span className="h-2.5 w-2.5 rounded-full border border-neutral-950 bg-[#FFBD2E] dark:border-neutral-600" />
          <span className="h-2.5 w-2.5 rounded-full border border-neutral-950 bg-[#27C93F] dark:border-neutral-600" />
        </div>
        <div className="flex items-center gap-1 rounded border border-neutral-300 bg-neutral-100 px-2.5 py-0.5 font-mono text-[10px] text-neutral-600 dark:border-neutral-700 dark:bg-[#090B10] dark:text-neutral-400">
          <Lock className="h-2.5 w-2.5 text-[#1638FF] dark:text-[#7C93FF]" />
          <span>{item.previewUrl}</span>
        </div>
        <div className="font-mono text-[10px] font-bold text-neutral-400">4T</div>
      </div>

      {/* Stylized Mini Website Screen */}
      <div className="p-3.5">
        {item.layout === 'saas' && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between rounded-lg bg-[#1638FF] p-3 text-white">
              <div>
                <div className="font-mono text-[9px] uppercase opacity-80">MRR Overview</div>
                <div className="font-display text-lg font-bold">$148,920</div>
              </div>
              <div className="rounded bg-white/20 px-2 py-1 font-mono text-[10px] font-bold">
                +24.8%
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {['Active Orgs', 'Invoices', 'Retention'].map((k, i) => (
                <div
                  key={k}
                  className="rounded-md border border-neutral-200 bg-white p-2 dark:border-neutral-800 dark:bg-[#111520]"
                >
                  <div className="font-mono text-[8px] uppercase text-neutral-500">{k}</div>
                  <div className="mt-0.5 font-display text-xs font-bold text-neutral-950 dark:text-white">
                    {['1,240', '4,890', '98.4%'][i]}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {item.layout === 'portfolio' && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between border-b border-neutral-200 pb-2 dark:border-neutral-800">
              <span className="font-display text-xs font-bold tracking-wider text-neutral-950 dark:text-white">
                KINETIX // STUDIO
              </span>
              <span className="rounded bg-neutral-950 px-2 py-0.5 font-mono text-[9px] text-white dark:bg-[#1638FF]">
                WORK (18)
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="h-16 rounded-md bg-gradient-to-br from-neutral-900 to-neutral-700 p-2 text-white">
                <div className="font-mono text-[8px] opacity-75">01 / VILLA</div>
                <div className="mt-4 font-display text-[11px] font-bold">Nordic Pavilion</div>
              </div>
              <div className="h-16 rounded-md bg-gradient-to-br from-[#1638FF] to-[#0B22B8] p-2 text-white">
                <div className="font-mono text-[8px] opacity-75">02 / TOWER</div>
                <div className="mt-4 font-display text-[11px] font-bold">Apex Atrium</div>
              </div>
            </div>
          </div>
        )}

        {item.layout === 'ecommerce' && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between rounded-lg bg-neutral-950 px-3 py-2 text-white dark:bg-[#111520]">
              <span className="font-display text-xs font-bold">VELOCE DROP 04</span>
              <span className="rounded bg-[#1638FF] px-2 py-0.5 font-mono text-[9px] font-bold">
                CART (2)
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { name: 'Aero Jacket', price: '$189' },
                { name: 'Carbon Pack', price: '$129' },
              ].map((p) => (
                <div
                  key={p.name}
                  className="rounded-md border border-neutral-200 bg-white p-2 dark:border-neutral-800 dark:bg-[#111520]"
                >
                  <div className="mb-1.5 h-8 rounded bg-[#EEF2FF] dark:bg-[#1638FF]/20" />
                  <div className="flex items-center justify-between font-display text-[11px] font-bold text-neutral-950 dark:text-white">
                    <span>{p.name}</span>
                    <span className="text-[#1638FF] dark:text-[#7C93FF]">{p.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {item.layout === 'mobile' && (
          <div className="flex items-center justify-center gap-3 py-1">
            <div className="w-28 rounded-xl border-2 border-neutral-950 bg-white p-2 shadow-sm dark:border-neutral-700 dark:bg-[#111520]">
              <div className="mx-auto mb-1.5 h-1 w-8 rounded-full bg-neutral-300 dark:bg-neutral-700" />
              <div className="rounded bg-[#1638FF] p-1.5 text-white">
                <div className="font-mono text-[8px]">NEXT VISIT</div>
                <div className="font-display text-[10px] font-bold">Dr. Patel • 4:30 PM</div>
              </div>
              <div className="mt-1.5 grid grid-cols-2 gap-1">
                <div className="h-5 rounded bg-neutral-100 dark:bg-neutral-800" />
                <div className="h-5 rounded bg-neutral-100 dark:bg-neutral-800" />
              </div>
            </div>
            <div className="space-y-1.5 text-left">
              <div className="rounded border border-[#1638FF]/30 bg-[#EEF2FF] px-2 py-1 font-mono text-[9px] font-bold text-[#1638FF] dark:bg-[#1638FF]/20 dark:text-[#93A6FF]">
                iOS App Store
              </div>
              <div className="rounded border border-neutral-300 bg-white px-2 py-1 font-mono text-[9px] font-bold text-neutral-800 dark:border-neutral-700 dark:bg-[#111520] dark:text-neutral-200">
                Google Play
              </div>
            </div>
          </div>
        )}

        {item.layout === 'booking' && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-display text-xs font-bold text-neutral-950 dark:text-white">
                Select Time Slot
              </span>
              <span className="font-mono text-[9px] font-bold text-[#1638FF] dark:text-[#7C93FF]">
                TODAY
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {['10:00 AM', '11:30 AM', '02:00 PM', '03:30 PM', '05:00 PM', '06:30 PM'].map(
                (slot, idx) => (
                  <div
                    key={slot}
                    className={`rounded border py-1.5 text-center font-mono text-[9px] font-bold ${
                      idx === 2
                        ? 'border-neutral-950 bg-[#1638FF] text-white'
                        : 'border-neutral-200 bg-white text-neutral-700 dark:border-neutral-800 dark:bg-[#111520] dark:text-neutral-300'
                    }`}
                  >
                    {slot}
                  </div>
                )
              )}
            </div>
          </div>
        )}

        {item.layout === 'corporate' && (
          <div className="space-y-2.5">
            <div className="rounded-lg border border-neutral-950 bg-neutral-950 p-3 text-white dark:border-neutral-800 dark:bg-[#111520]">
              <div className="font-mono text-[8px] uppercase text-[#7C93FF]">
                GLOBAL STRATEGY
              </div>
              <div className="mt-0.5 font-display text-sm font-bold">
                Advisory Built for Growth.
              </div>
              <div className="mt-2 inline-block rounded bg-[#1638FF] px-2 py-0.5 font-mono text-[9px] font-bold">
                BOOK CONSULTATION →
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="h-5 rounded bg-neutral-200 dark:bg-neutral-800" />
              <div className="h-5 rounded bg-neutral-200 dark:bg-neutral-800" />
            </div>
          </div>
        )}
      </div>
    </div>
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
              Websites, Apps &amp; Platforms We Build
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-base">
            Explore interactive previews across every category we ship—from high-converting websites and portfolios to full mobile apps and SaaS products.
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
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <div
              key={item.id}
              className="shadow-4tech shadow-4tech-hover flex flex-col justify-between rounded-2xl border-2 border-neutral-950 bg-white p-5 dark:border-neutral-700 dark:bg-[#111520]"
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

                <h3 className="mt-2 font-display text-xl font-bold text-neutral-950 dark:text-white">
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
                <button
                  type="button"
                  onClick={() => onSelectProject(item.quoteCategory)}
                  className="shadow-4tech shadow-4tech-hover inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border-2 border-neutral-950 bg-[#1638FF] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-white dark:border-white/80"
                >
                  Build Similar Project
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
