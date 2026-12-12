import { useState } from 'react';
import { Clock, Layers, CalendarCheck, ArrowRight, Server } from 'lucide-react';
import { CATEGORY_BLUEPRINTS } from '../data/blueprintData';

interface BlueprintExplorerProps {
  onSelectCategoryForQuote: (categoryName: string) => void;
}

export function BlueprintExplorer({ onSelectCategoryForQuote }: BlueprintExplorerProps) {
  const [activeId, setActiveId] = useState(CATEGORY_BLUEPRINTS[0].id);
  const [activeTab, setActiveTab] = useState<'infra' | 'roadmap'>('infra');

  const active = CATEGORY_BLUEPRINTS.find((c) => c.id === activeId) ?? CATEGORY_BLUEPRINTS[0];

  return (
    <section id="blueprint" className="border-b-2 border-neutral-950 bg-[#F7F9FF] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b-2 border-neutral-950 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2">
              <span className="bg-[#1638FF] px-2.5 py-1 font-mono text-xs font-bold text-white">
                02
              </span>
              <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#1638FF]">
                // DELIVERY BLUEPRINT &amp; SCOPE MATRIX
              </span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">
              Transparent Architecture. Predictable Timelines.
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-neutral-600 sm:text-base">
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
                    ? 'shadow-4tech border-neutral-950 bg-[#1638FF] text-white'
                    : 'border-neutral-950 bg-white text-neutral-900 hover:bg-neutral-50'
                }`}
              >
                <div className="mb-1.5 flex items-center justify-between">
                  <span
                    className={`font-mono text-xs font-bold ${
                      isSelected ? 'text-white/90' : 'text-[#1638FF]'
                    }`}
                  >
                    {cat.code}
                  </span>
                  <span
                    className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
                      isSelected
                        ? 'bg-white/20 text-white'
                        : 'bg-neutral-100 text-neutral-700'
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
        <div className="shadow-4tech-lg overflow-hidden rounded-2xl border-2 border-neutral-950 bg-white">
          {/* Top Summary Bar */}
          <div className="border-b-2 border-neutral-950 bg-white p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
              <div className="max-w-2xl">
                <div className="mb-2 flex flex-wrap items-center gap-2.5">
                  <span className="bg-[#1638FF] px-2.5 py-1 font-mono text-xs font-bold text-white">
                    CATEGORY {active.code}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-neutral-950 bg-neutral-100 px-2.5 py-1 font-mono text-xs font-semibold text-neutral-900">
                    <Clock className="h-3.5 w-3.5 text-[#1638FF]" />
                    Timeline: {active.timeline}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold text-neutral-950 sm:text-3xl">
                  {active.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 sm:text-base">
                  {active.summary}
                </p>
                <div className="mt-4 rounded-lg border-l-4 border-[#1638FF] bg-[#F5F7FF] px-4 py-2.5 text-xs text-neutral-700 sm:text-sm">
                  <span className="font-mono font-bold uppercase text-[#1638FF]">Best For: </span>
                  {active.useCase}
                </div>
              </div>

              {/* Stack & CTA */}
              <div className="flex flex-col items-start gap-4 lg:items-end">
                <div className="flex flex-wrap gap-1.5 lg:max-w-xs lg:justify-end">
                  {active.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-neutral-300 bg-neutral-50 px-2.5 py-1 font-mono text-xs font-medium text-neutral-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => onSelectCategoryForQuote(active.name)}
                  className="shadow-4tech shadow-4tech-hover inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 border-neutral-950 bg-[#1638FF] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-white"
                >
                  Scope {active.shortName}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Sub-view Switcher */}
            <div className="mt-7 flex flex-wrap gap-2 border-t border-neutral-200 pt-5">
              <button
                type="button"
                onClick={() => setActiveTab('infra')}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-colors ${
                  activeTab === 'infra'
                    ? 'border-neutral-950 bg-neutral-950 text-white'
                    : 'border-neutral-300 bg-white text-neutral-700 hover:border-neutral-950'
                }`}
              >
                <Server className="h-3.5 w-3.5" />
                Required Infrastructure &amp; Accounts
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('roadmap')}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border-2 px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-colors ${
                  activeTab === 'roadmap'
                    ? 'border-neutral-950 bg-neutral-950 text-white'
                    : 'border-neutral-300 bg-white text-neutral-700 hover:border-neutral-950'
                }`}
              >
                <CalendarCheck className="h-3.5 w-3.5" />
                Execution &amp; Delivery Roadmap ({active.timeline})
              </button>
            </div>
          </div>

          {/* Data Table Content */}
          <div className="overflow-x-auto bg-white">
            {activeTab === 'infra' ? (
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b-2 border-neutral-950 bg-neutral-950 font-mono text-xs uppercase tracking-wider text-white">
                    <th className="px-6 py-3.5">Service Layer</th>
                    <th className="px-6 py-3.5">Platform</th>
                    <th className="px-6 py-3.5">Configuration &amp; Purpose</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 text-sm">
                  {active.infrastructure.map((row) => (
                    <tr key={row.layer} className="transition-colors hover:bg-[#F7F9FF]">
                      <td className="px-6 py-4 font-display font-bold text-neutral-950">
                        <div className="flex items-center gap-2">
                          <Layers className="h-4 w-4 shrink-0 text-[#1638FF]" />
                          {row.layer}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-block rounded border border-[#1638FF]/30 bg-[#EEF2FF] px-2.5 py-1 font-mono text-xs font-semibold text-[#1638FF]">
                          {row.platform}
                        </span>
                      </td>
                      <td className="px-6 py-4 leading-relaxed text-neutral-700">
                        {row.purpose}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b-2 border-neutral-950 bg-neutral-950 font-mono text-xs uppercase tracking-wider text-white">
                    <th className="px-6 py-3.5">Phase</th>
                    <th className="px-6 py-3.5">Milestone</th>
                    <th className="px-6 py-3.5">Action Items &amp; Deliverables</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 text-sm">
                  {active.roadmap.map((step) => (
                    <tr key={step.phase} className="transition-colors hover:bg-[#F7F9FF]">
                      <td className="px-6 py-4 font-mono text-xs font-bold uppercase text-[#1638FF]">
                        {step.phase}
                      </td>
                      <td className="px-6 py-4 font-display font-bold text-neutral-950">
                        {step.milestone}
                      </td>
                      <td className="px-6 py-4 leading-relaxed text-neutral-700">
                        {step.deliverables}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
