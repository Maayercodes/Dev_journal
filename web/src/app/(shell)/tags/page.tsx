import { TerminalFrame } from "@/components/shell/terminal-frame";
import { Badge } from "@/components/ui/badge";
import { getTagSummary } from "@/lib/api";

export default async function TagsPage() {
  let rows: Awaited<ReturnType<typeof getTagSummary>> = [];
  let error: string | null = null;
  try {
    rows = await getTagSummary();
  } catch (e) {
    error = e instanceof Error ? e.message : "Could not reach API";
  }

  return (
    <TerminalFrame title="uniq — ./tags">
      <div className="space-y-4">
        <div>
          <p className="text-xs text-muted-foreground">GET /entries/tags/summary</p>
          <h1 className="text-base font-semibold">Tags</h1>
        </div>

        {error ? (
          <p className="text-destructive">{error}</p>
        ) : rows.length === 0 ? (
          <p className="text-muted-foreground">No tags yet.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {rows.map((r) => (
              <li
                key={r.tag}
                className="flex items-center justify-between rounded-md border border-border px-3 py-2"
              >
                <Badge variant="outline" className="font-mono text-xs">
                  {r.tag}
                </Badge>
                <span className="text-xs text-muted-foreground">{r.count}×</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </TerminalFrame>
  );
}
