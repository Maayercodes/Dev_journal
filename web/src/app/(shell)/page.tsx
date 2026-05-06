import Link from "next/link";
import { TerminalFrame } from "@/components/shell/terminal-frame";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { listEntries } from "@/lib/api";
import { Badge } from "@/components/ui/badge";

export default async function HomePage() {
  let entries: Awaited<ReturnType<typeof listEntries>> = [];
  let error: string | null = null;
  try {
    entries = await listEntries();
  } catch (e) {
    error = e instanceof Error ? e.message : "Could not reach API";
  }

  const recent = entries.slice(0, 5);

  return (
    <TerminalFrame title="bash — dev-journal">
      <div className="space-y-6">
        <div>
          <p className="text-emerald-400">$</p>
          <h1 className="mt-1 text-lg font-semibold tracking-tight text-foreground">
            Dev journal
          </h1>
          <p className="mt-2 max-w-xl text-muted-foreground">
            CLI-style log for standups, ship notes, and scratch thoughts. Backed
            by NestJS + Postgres (Neon).
          </p>
        </div>

        {error ? (
          <div className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-destructive">
            <span className="font-semibold">api:</span> {error}
            <p className="mt-1 text-xs text-muted-foreground">
              Start API on port 3001 and set{" "}
              <code className="rounded bg-muted px-1">DATABASE_URL</code> for
              Neon.
            </p>
          </div>
        ) : null}

        <div className="flex flex-wrap gap-2">
          <Link
            href="/entries/new"
            className={cn(buttonVariants({ size: "sm" }), "font-mono")}
          >
            new entry
          </Link>
          <Link
            href="/entries"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "font-mono",
            )}
          >
            view all
          </Link>
        </div>

        <div>
          <p className="mb-2 text-xs uppercase tracking-wide text-muted-foreground">
            Recent
          </p>
          {recent.length === 0 ? (
            <p className="text-muted-foreground">No entries yet.</p>
          ) : (
            <ul className="space-y-2">
              {recent.map((e) => (
                <li key={e.id}>
                  <Link
                    href={`/entries/${e.id}`}
                    className="group flex flex-col gap-1 rounded-md border border-transparent px-2 py-2 hover:border-border hover:bg-muted/40"
                  >
                    <span className="font-medium text-foreground group-hover:text-emerald-300">
                      {e.title}
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      {new Date(e.createdAt).toLocaleString()}
                    </span>
                    {e.tags.length > 0 ? (
                      <div className="flex flex-wrap gap-1">
                        {e.tags.map((t) => (
                          <Badge
                            key={t}
                            variant="secondary"
                            className="font-mono text-[10px]"
                          >
                            {t}
                          </Badge>
                        ))}
                      </div>
                    ) : null}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </TerminalFrame>
  );
}
