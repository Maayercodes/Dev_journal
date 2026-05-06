import Link from "next/link";
import { TerminalFrame } from "@/components/shell/terminal-frame";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  DayOfWeekChart,
  EntriesTimelineChart,
  TagsPieChart,
  WordDistributionChart,
  WordsPerDayChart,
} from "@/components/admin/admin-charts";
import { ActivityHeatmap } from "@/components/admin/heatmap";
import {
  getDayOfWeek,
  getHeatmap,
  getStats,
  getTagSummary,
  getTimeseries,
  getWordDistribution,
} from "@/lib/api";

function StatTile({
  label,
  value,
  hint,
}: {
  label: string;
  value: string | number;
  hint?: string;
}) {
  return (
    <div className="rounded-md border border-border bg-card/40 p-3">
      <p className="text-[10px] uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className="mt-1 font-mono text-xl font-semibold text-emerald-300">
        {value}
      </p>
      {hint ? (
        <p className="mt-0.5 text-[11px] text-muted-foreground">{hint}</p>
      ) : null}
    </div>
  );
}

export default async function AdminDashboardPage() {
  let stats: Awaited<ReturnType<typeof getStats>> | null = null;
  let series: Awaited<ReturnType<typeof getTimeseries>> = [];
  let heatmap: Awaited<ReturnType<typeof getHeatmap>> | null = null;
  let tags: Awaited<ReturnType<typeof getTagSummary>> = [];
  let words: Awaited<ReturnType<typeof getWordDistribution>> = [];
  let dow: Awaited<ReturnType<typeof getDayOfWeek>> = [];
  let error: string | null = null;

  try {
    [stats, series, heatmap, tags, words, dow] = await Promise.all([
      getStats(),
      getTimeseries(30),
      getHeatmap(91),
      getTagSummary(),
      getWordDistribution(),
      getDayOfWeek(),
    ]);
  } catch (e) {
    error = e instanceof Error ? e.message : "Could not reach API";
  }

  return (
    <TerminalFrame title="watch — ./admin">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs text-muted-foreground">
              GET /entries/stats/* (live from postgres)
            </p>
            <h1 className="text-base font-semibold">Admin Dashboard</h1>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/admin/entries"
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "font-mono",
              )}
            >
              manage entries →
            </Link>
            <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-1 text-[10px] font-mono uppercase tracking-wide text-emerald-300">
              real data
            </span>
          </div>
        </div>

        {error ? (
          <div className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-destructive">
            <span className="font-semibold">api:</span> {error}
            <p className="mt-1 text-xs text-muted-foreground">
              Start the API on port 3003 (or whatever PORT is in api/.env).
            </p>
          </div>
        ) : null}

        {stats ? (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <StatTile
              label="total_entries"
              value={stats.total}
              hint={`${stats.entriesLast7} in last 7d`}
            />
            <StatTile
              label="total_words"
              value={stats.totalWords.toLocaleString()}
              hint={`avg ${stats.avgWordsPerEntry} / entry`}
            />
            <StatTile
              label="unique_tags"
              value={stats.uniqueTags}
              hint={`${stats.totalTagsUsed} usages`}
            />
            <StatTile
              label="last_30d"
              value={stats.entriesLast30}
              hint={
                stats.lastEntryAt
                  ? `last: ${new Date(stats.lastEntryAt).toLocaleDateString()}`
                  : "no entries yet"
              }
            />
          </div>
        ) : null}

        {heatmap ? (
          <div className="rounded-md border border-border bg-card/40 p-4">
            <p className="mb-3 text-xs uppercase tracking-wide text-muted-foreground">
              activity heatmap (last 13 weeks)
            </p>
            <ActivityHeatmap data={heatmap} />
            <p className="mt-3 text-[11px] text-muted-foreground">
              Each square = a day. Brighter = more entries that day. Max in this
              window: {heatmap.max}.
            </p>
          </div>
        ) : null}

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="h-72 rounded-md border border-border bg-card/40 p-3">
            <p className="mb-2 text-xs uppercase tracking-wide text-muted-foreground">
              entries / day (30d)
            </p>
            <div className="h-56">
              <EntriesTimelineChart data={series} />
            </div>
          </div>
          <div className="h-72 rounded-md border border-border bg-card/40 p-3">
            <p className="mb-2 text-xs uppercase tracking-wide text-muted-foreground">
              words / day (30d)
            </p>
            <div className="h-56">
              <WordsPerDayChart data={series} />
            </div>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <div className="h-72 rounded-md border border-border bg-card/40 p-3 lg:col-span-1">
            <p className="mb-2 text-xs uppercase tracking-wide text-muted-foreground">
              tag distribution
            </p>
            <div className="h-56">
              <TagsPieChart data={tags} />
            </div>
          </div>
          <div className="h-72 rounded-md border border-border bg-card/40 p-3 lg:col-span-1">
            <p className="mb-2 text-xs uppercase tracking-wide text-muted-foreground">
              word_count buckets
            </p>
            <div className="h-56">
              <WordDistributionChart data={words} />
            </div>
          </div>
          <div className="h-72 rounded-md border border-border bg-card/40 p-3 lg:col-span-1">
            <p className="mb-2 text-xs uppercase tracking-wide text-muted-foreground">
              entries by weekday
            </p>
            <div className="h-56">
              <DayOfWeekChart data={dow} />
            </div>
          </div>
        </div>
      </div>
    </TerminalFrame>
  );
}
