"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { TerminalFrame } from "@/components/shell/terminal-frame";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { deleteEntry, listEntries } from "@/lib/api";
import type { JournalEntry } from "@/lib/types";

export default function AdminEntriesPage() {
  const [rows, setRows] = useState<JournalEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [tagFilter, setTagFilter] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    listEntries()
      .then(setRows)
      .catch((e) =>
        setError(e instanceof Error ? e.message : "Could not reach API"),
      )
      .finally(() => setLoading(false));
  }, []);

  const remove = async (id: string) => {
    if (!confirm("Delete this entry permanently?")) return;
    setBusy(id);
    try {
      await deleteEntry(id);
      setRows((r) => r.filter((x) => x.id !== id));
    } catch (e) {
      alert(e instanceof Error ? e.message : "Failed to delete");
    } finally {
      setBusy(null);
    }
  };

  const allTags = Array.from(
    new Set(rows.flatMap((r) => r.tags.map((t) => t.toLowerCase()))),
  ).sort();

  const filtered = rows.filter((r) => {
    if (tagFilter && !r.tags.map((t) => t.toLowerCase()).includes(tagFilter))
      return false;
    if (
      search &&
      !`${r.title} ${r.body} ${r.tags.join(" ")}`
        .toLowerCase()
        .includes(search.toLowerCase())
    )
      return false;
    return true;
  });

  return (
    <TerminalFrame title="rm -i — ./admin/entries">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs text-muted-foreground">
              GET /entries · DELETE /entries/:id
            </p>
            <h1 className="text-base font-semibold">Manage entries</h1>
          </div>
          <span className="text-[11px] text-muted-foreground">
            {filtered.length} / {rows.length} rows
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Input
            placeholder="grep title body tags…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-8 w-72 font-mono text-xs"
          />
          <div className="flex flex-wrap gap-1">
            <Button
              size="sm"
              variant={tagFilter === null ? "default" : "outline"}
              className="h-7 px-2 text-[11px]"
              onClick={() => setTagFilter(null)}
            >
              all
            </Button>
            {allTags.slice(0, 10).map((t) => (
              <Button
                key={t}
                size="sm"
                variant={tagFilter === t ? "default" : "outline"}
                className="h-7 px-2 font-mono text-[11px]"
                onClick={() => setTagFilter(tagFilter === t ? null : t)}
              >
                #{t}
              </Button>
            ))}
          </div>
        </div>

        {error ? (
          <p className="text-destructive">{error}</p>
        ) : loading ? (
          <p className="text-muted-foreground">loading…</p>
        ) : filtered.length === 0 ? (
          <p className="text-muted-foreground">no entries match.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[30%]">title</TableHead>
                <TableHead className="w-[15%]">created</TableHead>
                <TableHead>tags</TableHead>
                <TableHead className="w-[12%] text-right">actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((e) => (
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
                  <TableCell className="text-right">
                    <Button
                      size="sm"
                      variant="ghost"
                      disabled={busy === e.id}
                      className="h-7 px-2 text-[11px] text-destructive hover:text-destructive"
                      onClick={() => remove(e.id)}
                    >
                      rm
                    </Button>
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
