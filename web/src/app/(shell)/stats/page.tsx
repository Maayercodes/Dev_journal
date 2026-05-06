import { TerminalFrame } from "@/components/shell/terminal-frame";
import { getStats } from "@/lib/api";

export default async function StatsPage() {
  let stats: Awaited<ReturnType<typeof getStats>> | null = null;
  let error: string | null = null;
  try {
    stats = await getStats();
  } catch (e) {
    error = e instanceof Error ? e.message : "Could not reach API";
  }

  return (
    <TerminalFrame title="watch — ./stats">
      <div className="space-y-4">
        <div>
          <p className="text-xs text-muted-foreground">GET /entries/stats/summary</p>
          <h1 className="text-base font-semibold">Stats</h1>
        </div>

        {error ? (
          <p className="text-destructive">{error}</p>
        ) : stats ? (
          <dl className="grid max-w-md gap-3 font-mono text-sm">
            <div className="flex justify-between gap-4 border-b border-border py-2">
              <dt className="text-muted-foreground">total_entries</dt>
              <dd>{stats.total}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-border py-2">
              <dt className="text-muted-foreground">total_words</dt>
              <dd>{stats.totalWords.toLocaleString()}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-border py-2">
              <dt className="text-muted-foreground">avg_words/entry</dt>
              <dd>{stats.avgWordsPerEntry}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-border py-2">
              <dt className="text-muted-foreground">unique_tags</dt>
              <dd>{stats.uniqueTags}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-border py-2">
              <dt className="text-muted-foreground">entries_last_7d</dt>
              <dd>{stats.entriesLast7}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-border py-2">
              <dt className="text-muted-foreground">entries_last_30d</dt>
              <dd>{stats.entriesLast30}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-border py-2">
              <dt className="text-muted-foreground">first_entry_at</dt>
              <dd className="text-right text-xs">
                {stats.firstEntryAt
                  ? new Date(stats.firstEntryAt).toLocaleString()
                  : "—"}
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-2">
              <dt className="text-muted-foreground">last_entry_at</dt>
              <dd className="text-right text-xs">
                {stats.lastEntryAt
                  ? new Date(stats.lastEntryAt).toLocaleString()
                  : "—"}
              </dd>
            </div>
          </dl>
        ) : null}
      </div>
    </TerminalFrame>
  );
}
