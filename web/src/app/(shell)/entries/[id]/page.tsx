import Link from "next/link";
import { notFound } from "next/navigation";
import { TerminalFrame } from "@/components/shell/terminal-frame";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import { getEntry } from "@/lib/api";
import { EntryActions } from "./entry-actions";

type Props = { params: Promise<{ id: string }> };

export default async function EntryDetailPage({ params }: Props) {
  const { id } = await params;
  try {
    const entry = await getEntry(id);
    return (
    <TerminalFrame title={`cat — ./entries/${id.slice(0, 8)}…`}>
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/entries"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "font-mono",
            )}
          >
            ← list
          </Link>
          <EntryActions id={entry.id} />
        </div>

        <div>
          <h1 className="text-lg font-semibold text-emerald-300">{entry.title}</h1>
          <p className="mt-1 text-[11px] text-muted-foreground">
            id {entry.id} · updated{" "}
            {new Date(entry.updatedAt).toLocaleString()}
          </p>
          {entry.tags.length > 0 ? (
            <div className="mt-2 flex flex-wrap gap-1">
              {entry.tags.map((t) => (
                <Badge key={t} variant="secondary" className="font-mono text-[10px]">
                  {t}
                </Badge>
              ))}
            </div>
          ) : null}
        </div>

        <Separator />

        <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-foreground">
          {entry.body}
        </pre>
      </div>
    </TerminalFrame>
    );
  } catch {
    notFound();
  }
}
