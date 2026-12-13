import { useState } from 'react';
import { Clock, Layers, CalendarCheck, ArrowRight, Server, ChevronDown } from 'lucide-react';
import { CATEGORY_BLUEPRINTS } from '../data/blueprintData';

interface BlueprintExplorerProps {
  onSelectCategoryForQuote: (categoryName: string) => void;
}

export function BlueprintExplorer({ onSelectCategoryForQuote }: BlueprintExplorerProps) {
  const [activeId, setActiveId] = useState(CATEGORY_BLUEPRINTS[0].id);
  const [activeTab, setActiveTab] = useState<'infra' | 'roadmap'>('infra');
  const [tableOpen, setTableOpen] = useState(false);

  const active = CATEGORY_BLUEPRINTS.find((c) => c.id === activeId) ?? CATEGORY_BLUEPRINTS[0];

  return (
    <section id="blueprint" className="border-b-2 border-neutral-950 bg-[#F7F9FF] py-20 dark:border-neutral-800 dark:bg-[#0D111A] lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b-2 border-neutral-950 pb-8 dark:border-neutral-800 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2">
              <span className="bg-[#1638FF] px-2.5 py-1 font-mono text-xs font-bold text-white">
                02
              </span>
              <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#1638FF] dark:text-[#7C93FF]">
                // DELIVERY BLUEPRINT &amp; SCOPE MATRIX
              </span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-neutral-950 dark:text-white sm:text-4xl">
              Transparent Architecture. Predictable Timelines.
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-base">
            Every engagement is classified into a proven infrastructure blueprint—so you know your exact cloud stack, account ownership, and day-by-day delivery milestones before we write a single line of code.
          </p>
        </div>

        {/* Category Selector Tabs */}
        <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {CATEGORY_BLUEPRINTS.map((cat) => {
            const isSelected = cat.id === active.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveId(cat.id)}
                className={`cursor-pointer rounded-xl border-2 p-3.5 text-left transition-all ${
                  isSelected
                    ? 'shadow-4tech border-neutral-950 bg-[#1638FF] text-white dark:border-white/80'
                    : 'border-neutral-950 bg-white text-neutral-900 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-[#111520] dark:text-neutral-100 dark:hover:border-[#1638FF]'
                }`}
              >
                <div className="mb-1.5 flex items-center justify-between">
                  <span
                    className={`font-mono text-xs font-bold ${
                      isSelected ? 'text-white/90' : 'text-[#1638FF] dark:text-[#7C93FF]'
                    }`}
                  >
                    {cat.code}
                  </span>
                  <span
                    className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
                      isSelected
                        ? 'bg-white/20 text-white'
                        : 'bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300'
                    }`}
                  >
                    {cat.timeline}
                  </span>
                </div>
                <div className="font-display text-sm font-bold leading-snug">
                  {cat.shortName}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Blueprint Detail Card */}
        <div className="shadow-4tech-lg overflow-hidden rounded-2xl border-2 border-neutral-950 bg-white dark:border-neutral-700 dark:bg-[#111520]">
          {/* Top Summary Bar */}
          <div className="border-b-2 border-neutral-950 bg-white p-6 dark:border-neutral-800 dark:bg-[#111520] sm:p-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
              <div className="max-w-2xl">
                <div className="mb-2 flex flex-wrap items-center gap-2.5">
                  <span className="bg-[#1638FF] px-2.5 py-1 font-mono text-xs font-bold text-white">
                    CATEGORY {active.code}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-neutral-950 bg-neutral-100 px-2.5 py-1 font-mono text-xs font-semibold text-neutral-900 dark:border-neutral-700 dark:bg-[#090B10] dark:text-neutral-200">
                    <Clock className="h-3.5 w-3.5 text-[#1638FF] dark:text-[#7C93FF]" />
                    Timeline: {active.timeline}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold text-neutral-950 dark:text-white sm:text-3xl">
                  {active.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-base">
                  {active.summary}
                </p>
                <div className="mt-4 rounded-lg border-l-4 border-[#1638FF] bg-[#F5F7FF] px-4 py-2.5 text-xs text-neutral-700 dark:bg-[#090B10] dark:text-neutral-300 sm:text-sm">
                  <span className="font-mono font-bold uppercase text-[#1638FF] dark:text-[#7C93FF]">Best For: </span>
                  {active.useCase}
                </div>
              </div>

              {/* Stack & CTA */}
              <div className="flex flex-col items-start gap-4 lg:items-end">
                <div className="flex flex-wrap gap-1.5 lg:max-w-xs lg:justify-end">
                  {active.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-neutral-300 bg-neutral-50 px-2.5 py-1 font-mono text-xs font-medium text-neutral-800 dark:border-neutral-700 dark:bg-[#090B10] dark:text-neutral-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => onSelectCategoryForQuote(active.name)}
                  className="shadow-4tech shadow-4tech-hover inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-neutral-950 bg-[#1638FF] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-white dark:border-white/80"
                >
                  Scope {active.shortName}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Sub-view Switcher */}
            <div className="mt-7 flex flex-col gap-2 border-t border-neutral-200 pt-5 dark:border-neutral-800 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                <button
                  type="button"
                  onClick={() => {
                    if (activeTab === 'infra') {
                      setTableOpen((prev) => !prev);
                    } else {
                      setActiveTab('infra');
                      setTableOpen(true);
                    }
                  }}
                  className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border-2 px-3.5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors sm:w-auto sm:px-4 sm:py-2 sm:text-xs ${
                    activeTab === 'infra'
                      ? 'border-neutral-950 bg-neutral-950 text-white dark:border-[#1638FF] dark:bg-[#1638FF]'
                      : 'border-neutral-300 bg-white text-neutral-700 hover:border-neutral-950 dark:border-neutral-700 dark:bg-[#090B10] dark:text-neutral-300 dark:hover:border-neutral-500'
                  }`}
                >
                  <Server className="h-3.5 w-3.5 shrink-0" />
                  <span>Required Infrastructure &amp; Accounts</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (activeTab === 'roadmap') {
                      setTableOpen((prev) => !prev);
                    } else {
                      setActiveTab('roadmap');
                      setTableOpen(true);
                    }
                  }}
                  className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border-2 px-3.5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors sm:w-auto sm:px-4 sm:py-2 sm:text-xs ${
                    activeTab === 'roadmap'
                      ? 'border-neutral-950 bg-neutral-950 text-white dark:border-[#1638FF] dark:bg-[#1638FF]'
                      : 'border-neutral-300 bg-white text-neutral-700 hover:border-neutral-950 dark:border-neutral-700 dark:bg-[#090B10] dark:text-neutral-300 dark:hover:border-neutral-500'
                  }`}
                >
                  <CalendarCheck className="h-3.5 w-3.5 shrink-0" />
                  <span>Execution &amp; Delivery Roadmap ({active.timeline})</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setTableOpen((prev) => !prev)}
                aria-expanded={tableOpen}
                className="inline-flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg border-2 border-neutral-950 bg-[#EEF2FF] px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#1638FF] transition-colors hover:bg-[#dce4ff] dark:border-neutral-700 dark:bg-[#090B10] dark:text-[#7C93FF] dark:hover:border-[#1638FF] sm:w-auto"
              >
                <span>
                  {tableOpen
                    ? 'Hide Breakdown'
                    : activeTab === 'infra'
                      ? `View Stack (${active.infrastructure.length})`
                      : `View Roadmap (${active.roadmap.length})`}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                    tableOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>
          </div>

          {tableOpen && (
            <>
              {/* Mobile Stacked Cards (< md) */}
              <div className="divide-y divide-neutral-200 bg-white dark:divide-neutral-800 dark:bg-[#111520] md:hidden">
            {activeTab === 'infra'
              ? active.infrastructure.map((row) => (
                  <div key={row.layer} className="space-y-2 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 font-display text-sm font-bold text-neutral-950 dark:text-white">
                        <Layers className="h-4 w-4 shrink-0 text-[#1638FF] dark:text-[#7C93FF]" />
                        {row.layer}
                      </div>
                      <span className="inline-block rounded border border-[#1638FF]/30 bg-[#EEF2FF] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#1638FF] dark:border-[#4D6BFF]/40 dark:bg-[#1638FF]/20 dark:text-[#93A6FF]">
                        {row.platform}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-neutral-700 dark:text-neutral-300">
                      {row.purpose}
                    </p>
                  </div>
                ))
              : active.roadmap.map((step) => (
                  <div key={step.phase} className="space-y-1.5 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold uppercase text-[#1638FF] dark:text-[#7C93FF]">
                        {step.phase}
                      </span>
                      <span className="font-display text-sm font-bold text-neutral-950 dark:text-white">
                        {step.milestone}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-neutral-700 dark:text-neutral-300">
                      {step.deliverables}
                    </p>
                  </div>
                ))}
          </div>

          {/* Desktop Data Table (>= md) */}
          <div className="hidden overflow-x-auto bg-white dark:bg-[#111520] md:block">
            {activeTab === 'infra' ? (
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b-2 border-neutral-950 bg-neutral-950 font-mono text-xs uppercase tracking-wider text-white dark:border-neutral-800 dark:bg-[#090B10]">
                    <th className="px-6 py-3.5">Service Layer</th>
                    <th className="px-6 py-3.5">Platform</th>
                    <th className="px-6 py-3.5">Configuration &amp; Purpose</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 text-sm dark:divide-neutral-800">
                  {active.infrastructure.map((row) => (
                    <tr key={row.layer} className="transition-colors hover:bg-[#F7F9FF] dark:hover:bg-[#161C2B]">
                      <td className="px-6 py-4 font-display font-bold text-neutral-950 dark:text-white">
                        <div className="flex items-center gap-2">
                          <Layers className="h-4 w-4 shrink-0 text-[#1638FF] dark:text-[#7C93FF]" />
                          {row.layer}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-block rounded border border-[#1638FF]/30 bg-[#EEF2FF] px-2.5 py-1 font-mono text-xs font-semibold text-[#1638FF] dark:border-[#4D6BFF]/40 dark:bg-[#1638FF]/20 dark:text-[#93A6FF]">
                          {row.platform}
                        </span>
                      </td>
                      <td className="px-6 py-4 leading-relaxed text-neutral-700 dark:text-neutral-300">
                        {row.purpose}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b-2 border-neutral-950 bg-neutral-950 font-mono text-xs uppercase tracking-wider text-white dark:border-neutral-800 dark:bg-[#090B10]">
                    <th className="px-6 py-3.5">Phase</th>
                    <th className="px-6 py-3.5">Milestone</th>
                    <th className="px-6 py-3.5">Action Items &amp; Deliverables</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 text-sm dark:divide-neutral-800">
                  {active.roadmap.map((step) => (
                    <tr key={step.phase} className="transition-colors hover:bg-[#F7F9FF] dark:hover:bg-[#161C2B]">
                      <td className="px-6 py-4 font-mono text-xs font-bold uppercase text-[#1638FF] dark:text-[#7C93FF]">
                        {step.phase}
                      </td>
                      <td className="px-6 py-4 font-display font-bold text-neutral-950 dark:text-white">
                        {step.milestone}
                      </td>
                      <td className="px-6 py-4 leading-relaxed text-neutral-700 dark:text-neutral-300">
                        {step.deliverables}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
