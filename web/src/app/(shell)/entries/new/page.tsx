import Link from "next/link";
import { TerminalFrame } from "@/components/shell/terminal-frame";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { NewEntryForm } from "./new-entry-form";

export default function NewEntryPage() {
  return (
    <TerminalFrame title="vim — ./entries/new">
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Link
            href="/entries"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "font-mono",
            )}
          >
            ← back
          </Link>
        </div>
        <p className="text-xs text-muted-foreground">
          POST <span className="text-foreground">/entries</span>
        </p>
        <NewEntryForm />
      </div>
    </TerminalFrame>
  );
}
