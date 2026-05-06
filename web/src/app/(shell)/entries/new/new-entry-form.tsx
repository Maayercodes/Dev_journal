"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { createEntry } from "@/lib/api";

function parseTags(raw: string): string[] {
  return raw
    .split(/[,]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export function NewEntryForm() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [tags, setTags] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    try {
      const row = await createEntry({
        title,
        body,
        tags: parseTags(tags),
      });
      toast.success("Entry written");
      router.push(`/entries/${row.id}`);
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Save failed");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="max-w-xl space-y-4">
      <div className="space-y-2">
        <Label htmlFor="title" className="font-mono text-xs">
          title
        </Label>
        <Input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="font-mono"
          placeholder="Ship: dark mode polish"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="body" className="font-mono text-xs">
          body
        </Label>
        <Textarea
          id="body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          required
          rows={10}
          className="font-mono text-xs"
          placeholder="What you did, blockers, links…"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="tags" className="font-mono text-xs">
          tags (comma-separated)
        </Label>
        <Input
          id="tags"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          className="font-mono text-xs"
          placeholder="frontend, tailwind, shadcn"
        />
      </div>
      <Button type="submit" disabled={pending} className="font-mono">
        {pending ? "committing…" : "commit"}
      </Button>
    </form>
  );
}
