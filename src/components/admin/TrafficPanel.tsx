import { useState, useId } from 'react';
import {
  Activity,
  BarChart3,
  Globe,
  Monitor,
  MousePointerClick,
  Smartphone,
  Tablet,
  Trash2,
  Users,
} from 'lucide-react';
import { ScrollReveal } from '../ScrollReveal';
import {
  getLocalDateKey,
  type TrafficState,
  type VisitorEventType,
} from '../../data/siteStore';

interface TrafficPanelProps {
  traffic: TrafficState;
  enquiryCount: number;
  canClear: boolean;
  onClearTraffic: () => Promise<void> | void;
}

const EVENT_LABELS: Record<VisitorEventType, string> = {
  visit: 'Page Visit',
  track_select: 'Track Scoped',
  live_site_click: 'Live Site Click',
  enquiry_submit: 'Enquiry Sent',
};

function getLast7Days(): { key: string; shortLabel: string; count: number }[] {
  const days: { key: string; shortLabel: string }[] = [];
  const base = new Date();
  for (let offset = 6; offset >= 0; offset--) {
    const d = new Date(base);
    d.setDate(base.getDate() - offset);
    days.push({
      key: getLocalDateKey(d),
      shortLabel: d.toLocaleDateString(undefined, { weekday: 'short' }),
    });
  }
  return days.map((d) => ({ ...d, count: 0 }));
}

export function TrafficPanel({
  traffic,
  enquiryCount,
  canClear,
  onClearTraffic,
}: TrafficPanelProps) {
  const tableCaptionId = useId();
  const [confirmClear, setConfirmClear] = useState(false);

  const todayKey = getLocalDateKey();
  const todayViews = traffic.dailyViews[todayKey] ?? 0;

  const days = getLast7Days().map((d) => ({
    ...d,
    count: traffic.dailyViews[d.key] ?? 0,
  }));
  const maxDailyViews = Math.max(1, ...days.map((d) => d.count));

  const totalCtaClicks = Object.values(traffic.ctaClicks).reduce(
    (sum, n) => sum + n,
    0
  );
  const topCtas = Object.entries(traffic.ctaClicks)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  const totalDevices =
    traffic.deviceCounts.Desktop +
    traffic.deviceCounts.Tablet +
    traffic.deviceCounts.Mobile;

  const topSources = Object.entries(traffic.sourceCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const conversionRate =
    traffic.totalViews > 0
      ? ((enquiryCount / traffic.totalViews) * 100).toFixed(1)
      : '0.0';

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold">
            Site Visitor Traffic &amp; Engagement
          </h2>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Real visits, device mix, referral sources, and CTA interactions recorded in Supabase across public sessions.
          </p>
        </div>

        {canClear &&
          (confirmClear ? (
            <div className="inline-flex items-center gap-2 rounded-xl border-2 border-red-600 bg-red-50 px-3 py-1.5 dark:bg-red-950/40">
              <span className="font-mono text-xs font-bold text-red-700 dark:text-red-300">
                Clear all traffic data?
              </span>
              <button
                type="button"
                onClick={() => {
                  void onClearTraffic();
                  setConfirmClear(false);
                }}
                className="cursor-pointer rounded-lg bg-red-600 px-2.5 py-1 font-mono text-xs font-bold text-white"
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="cursor-pointer rounded-lg px-2 py-1 font-mono text-xs font-bold"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="shadow-4tech shadow-4tech-hover inline-flex cursor-pointer items-center gap-1.5 rounded-xl border-2 border-neutral-950 bg-white px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-neutral-950 dark:border-neutral-700 dark:bg-[#111520] dark:text-white"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear Traffic Stats
            </button>
          ))}
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ScrollReveal>
          <div className="shadow-4tech rounded-2xl border-2 border-neutral-950 bg-white p-5 dark:border-neutral-700 dark:bg-[#111520]">
            <div className="flex items-center justify-between font-mono text-[11px] font-bold uppercase text-[#1638FF] dark:text-[#7C93FF]">
              <span>Total Page Views</span>
              <Activity className="h-4 w-4" />
            </div>
            <div className="mt-2 font-display text-3xl font-bold">
              {traffic.totalViews}
            </div>
            <div className="mt-1 font-mono text-xs text-neutral-500 dark:text-neutral-400">
              {todayViews} today
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={40}>
          <div className="shadow-4tech rounded-2xl border-2 border-neutral-950 bg-white p-5 dark:border-neutral-700 dark:bg-[#111520]">
            <div className="flex items-center justify-between font-mono text-[11px] font-bold uppercase text-[#1638FF] dark:text-[#7C93FF]">
              <span>Unique Visitors</span>
              <Users className="h-4 w-4" />
            </div>
            <div className="mt-2 font-display text-3xl font-bold">
              {traffic.uniqueVisitors.length}
            </div>
            <div className="mt-1 font-mono text-xs text-neutral-500 dark:text-neutral-400">
              Distinct browser IDs
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={80}>
          <div className="shadow-4tech rounded-2xl border-2 border-neutral-950 bg-white p-5 dark:border-neutral-700 dark:bg-[#111520]">
            <div className="flex items-center justify-between font-mono text-[11px] font-bold uppercase text-[#1638FF] dark:text-[#7C93FF]">
              <span>Track &amp; Site Clicks</span>
              <MousePointerClick className="h-4 w-4" />
            </div>
            <div className="mt-2 font-display text-3xl font-bold">
              {totalCtaClicks}
            </div>
            <div className="mt-1 truncate font-mono text-xs text-neutral-500 dark:text-neutral-400">
              {topCtas[0] ? `Top: ${topCtas[0][0]}` : 'No CTA clicks yet'}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={120}>
          <div className="shadow-4tech rounded-2xl border-2 border-neutral-950 bg-white p-5 dark:border-neutral-700 dark:bg-[#111520]">
            <div className="flex items-center justify-between font-mono text-[11px] font-bold uppercase text-[#1638FF] dark:text-[#7C93FF]">
              <span>Enquiry Conversion</span>
              <BarChart3 className="h-4 w-4" />
            </div>
            <div className="mt-2 font-display text-3xl font-bold">
              {conversionRate}%
            </div>
            <div className="mt-1 font-mono text-xs text-neutral-500 dark:text-neutral-400">
              {enquiryCount} enquiries / {traffic.totalViews} views
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* 7-Day Bar Chart + Breakdowns */}
      <div className="grid gap-6 lg:grid-cols-12">
        <ScrollReveal className="lg:col-span-7">
          <div className="shadow-4tech flex h-full flex-col justify-between rounded-2xl border-2 border-neutral-950 bg-white p-6 dark:border-neutral-700 dark:bg-[#111520]">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="font-display text-lg font-bold">
                  Last 7 Days Page Views
                </h3>
                <p className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
                  Daily visits to the public user page
                </p>
              </div>
              <span className="rounded border border-neutral-950 bg-[#EEF2FF] px-2.5 py-1 font-mono text-[11px] font-bold text-[#1638FF] dark:border-[#4D6BFF]/40 dark:bg-[#1638FF]/20 dark:text-[#93A6FF]">
                7-DAY TREND
              </span>
            </div>

            <div className="grid h-48 grid-cols-7 items-end gap-2.5 border-b-2 border-neutral-950 pt-6 pb-2 dark:border-neutral-700">
              {days.map((day) => {
                const heightPct =
                  day.count > 0
                    ? Math.max(12, Math.round((day.count / maxDailyViews) * 100))
                    : 4;
                return (
                  <div
                    key={day.key}
                    className="flex h-full flex-col items-center justify-end gap-1.5"
                  >
                    <span className="font-mono text-[11px] font-bold text-neutral-700 dark:text-neutral-300">
                      {day.count}
                    </span>
                    <div
                      role="img"
                      aria-label={`${day.key}: ${day.count} page views`}
                      style={{ height: `${heightPct}%` }}
                      className={`w-full max-w-[44px] rounded-t-md border-2 border-neutral-950 transition-all dark:border-neutral-600 ${
                        day.count > 0
                          ? 'bg-[#1638FF]'
                          : 'bg-neutral-200 dark:bg-neutral-800'
                      }`}
                    />
                  </div>
                );
              })}
            </div>
            <div className="mt-2 grid grid-cols-7 gap-2.5 text-center font-mono text-[11px] font-bold uppercase text-neutral-600 dark:text-neutral-400">
              {days.map((day) => (
                <span key={day.key} title={day.key}>
                  {day.shortLabel}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={60} className="lg:col-span-5">
          <div className="shadow-4tech flex h-full flex-col justify-between gap-6 rounded-2xl border-2 border-neutral-950 bg-white p-6 dark:border-neutral-700 dark:bg-[#111520]">
            <div>
              <h3 className="font-display text-lg font-bold">Device Breakdown</h3>
              <div className="mt-4 space-y-3">
                {(
                  [
                    { label: 'Desktop', count: traffic.deviceCounts.Desktop, icon: Monitor },
                    { label: 'Mobile', count: traffic.deviceCounts.Mobile, icon: Smartphone },
                    { label: 'Tablet', count: traffic.deviceCounts.Tablet, icon: Tablet },
                  ] as const
                ).map((item) => {
                  const Icon = item.icon;
                  const pct =
                    totalDevices > 0 ? Math.round((item.count / totalDevices) * 100) : 0;
                  return (
                    <div key={item.label}>
                      <div className="mb-1 flex items-center justify-between font-mono text-xs">
                        <span className="inline-flex items-center gap-1.5 font-semibold">
                          <Icon className="h-3.5 w-3.5 text-[#1638FF] dark:text-[#7C93FF]" />
                          {item.label}
                        </span>
                        <span className="font-bold">
                          {item.count} ({pct}%)
                        </span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded border border-neutral-950 bg-neutral-100 dark:border-neutral-700 dark:bg-[#090B10]">
                        <div
                          className="h-full bg-[#1638FF]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-neutral-200 pt-4 dark:border-neutral-800">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                Top Sources &amp; Clicked Tracks
              </h3>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {topSources.map(([src, count]) => (
                  <span
                    key={src}
                    className="inline-flex items-center gap-1 rounded-md border border-neutral-950 bg-[#F7F9FF] px-2.5 py-1 font-mono text-[11px] font-bold dark:border-neutral-700 dark:bg-[#090B10]"
                  >
                    <Globe className="h-3 w-3 text-[#1638FF] dark:text-[#7C93FF]" />
                    {src}: {count}
                  </span>
                ))}
                {topCtas.map(([label, count]) => (
                  <span
                    key={label}
                    className="rounded-md border border-neutral-950 bg-[#EEF2FF] px-2.5 py-1 font-mono text-[11px] font-bold text-[#1638FF] dark:border-[#4D6BFF]/40 dark:bg-[#1638FF]/20 dark:text-[#93A6FF]"
                  >
                    {label}: {count}
                  </span>
                ))}
                {topSources.length === 0 && topCtas.length === 0 && (
                  <span className="font-mono text-xs text-neutral-500">
                    Visit or interact with the public page to see traffic breakdown.
                  </span>
                )}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Recent Visitor Activity Log Table */}
      <ScrollReveal>
        <div className="shadow-4tech rounded-2xl border-2 border-neutral-950 bg-white p-6 dark:border-neutral-700 dark:bg-[#111520]">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h3 id={tableCaptionId} className="font-display text-lg font-bold">
              Recent Visitor Activity Log
            </h3>
            <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
              Latest {traffic.recentEvents.length} events
            </span>
          </div>

          {traffic.recentEvents.length === 0 ? (
            <p className="rounded-xl border-2 border-dashed border-neutral-300 p-6 text-center font-mono text-xs text-neutral-500 dark:border-neutral-700">
              No visitor events recorded yet. Open the public user page (/) to log live visitor traffic.
            </p>
          ) : (
            <div
              tabIndex={0}
              role="region"
              aria-labelledby={tableCaptionId}
              className="table-4tech-wrap max-h-80"
            >
              <table className="table-4tech text-left text-xs sm:text-sm">
                <caption className="sr-only">
                  Recent visitor traffic and CTA events from the public site
                </caption>
                <thead>
                  <tr className="border-b-2 border-neutral-950 bg-[#F7F9FF] font-mono text-[11px] uppercase tracking-wider text-neutral-700 dark:border-neutral-700 dark:bg-[#090B10] dark:text-neutral-300">
                    <th className="px-3 py-2.5">Event</th>
                    <th className="px-3 py-2.5">Target</th>
                    <th className="px-3 py-2.5">Device</th>
                    <th className="px-3 py-2.5">Source</th>
                    <th className="px-3 py-2.5">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {traffic.recentEvents.map((evt) => (
                    <tr
                      key={evt.id}
                      className="border-b border-neutral-200 dark:border-neutral-800"
                    >
                      <td data-label="Event" className="px-3 py-2.5 font-mono text-xs font-bold text-[#1638FF] dark:text-[#7C93FF]">
                        {EVENT_LABELS[evt.type]}
                      </td>
                      <td data-label="Target" className="px-3 py-2.5 font-medium">
                        {evt.label}
                      </td>
                      <td data-label="Device" className="px-3 py-2.5 font-mono text-xs">
                        {evt.device}
                      </td>
                      <td data-label="Source" className="px-3 py-2.5 font-mono text-xs">
                        {evt.source}
                      </td>
                      <td data-label="Time" className="px-3 py-2.5 font-mono text-xs text-neutral-500 dark:text-neutral-400">
                        {new Date(evt.timestamp).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </ScrollReveal>
    </section>
  );
}
