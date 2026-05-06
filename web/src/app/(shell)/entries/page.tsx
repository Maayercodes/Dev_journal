import Link from "next/link";
import { TerminalFrame } from "@/components/shell/terminal-frame";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { listEntries } from "@/lib/api";

export default async function EntriesPage() {
  let entries: Awaited<ReturnType<typeof listEntries>> = [];
  let error: string | null = null;
  try {
    entries = await listEntries();
  } catch (e) {
    error = e instanceof Error ? e.message : "Could not reach API";
  }

  return (
    <TerminalFrame title="less — ./entries">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs text-muted-foreground">path</p>
            <h1 className="text-base font-semibold">Entries</h1>
          </div>
          <Link
            href="/entries/new"
            className={cn(buttonVariants({ size: "sm" }), "font-mono")}
          >
            + new
          </Link>
        </div>

        {error ? (
          <p className="text-destructive">{error}</p>
        ) : entries.length === 0 ? (
          <p className="text-muted-foreground">No rows in journal_entries.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[28%]">title</TableHead>
                <TableHead className="w-[18%]">created</TableHead>
                <TableHead>tags</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {entries.map((e) => (
                <TableRow key={e.id}>
                  <TableCell>
                    <Link
                      href={`/entries/${e.id}`}
                      className="font-medium text-emerald-300 hover:underline"
                    >
                      {e.title}
                    </Link>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {new Date(e.createdAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {e.tags.map((t) => (
                        <Badge
                          key={t}
                          variant="outline"
                          className="font-mono text-[10px]"
                        >
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </TerminalFrame>
  );
}
