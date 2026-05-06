import { TerminalFrame } from "@/components/shell/terminal-frame";
import { Separator } from "@/components/ui/separator";

export default function SettingsPage() {
  return (
    <TerminalFrame title="nano — ./settings">
      <div className="max-w-xl space-y-4 text-sm">
        <h1 className="text-base font-semibold">Settings</h1>
        <p className="text-muted-foreground">
          This build is intentionally minimal: no auth, no multi-user. Tune via
          environment variables.
        </p>
        <Separator />
        <section className="space-y-2">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Web (.env.local)
          </h2>
          <pre className="overflow-x-auto rounded-md border border-border bg-muted/30 p-3 text-xs">
            {`NEXT_PUBLIC_API_URL=http://localhost:3001`}
          </pre>
        </section>
        <section className="space-y-2">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            API (.env)
          </h2>
          <pre className="overflow-x-auto rounded-md border border-border bg-muted/30 p-3 text-xs">
            {`DATABASE_URL=postgresql://…@…neon.tech/neondb?sslmode=require
PORT=3001
CORS_ORIGIN=http://localhost:3000`}
          </pre>
        </section>
        <Separator />
        <p className="text-xs text-muted-foreground">
          After Neon URL is set:{" "}
          <code className="rounded bg-muted px-1">cd api && npx prisma migrate deploy</code>
        </p>
      </div>
    </TerminalFrame>
  );
}
