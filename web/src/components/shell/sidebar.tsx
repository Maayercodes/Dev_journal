"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  BookOpen,
  Home,
  LineChart,
  Settings,
  ShieldCheck,
  Tags,
  Terminal,
} from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

const links = [
  { href: "/", label: "~ / home", icon: Home },
  { href: "/entries", label: "./entries", icon: BookOpen },
  { href: "/entries/new", label: "./entries/new", icon: Terminal },
  { href: "/tags", label: "./tags", icon: Tags },
  { href: "/stats", label: "./stats", icon: LineChart },
  { href: "/admin", label: "./admin", icon: ShieldCheck },
  { href: "/settings", label: "./settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-56 shrink-0 flex-col border-r border-border bg-card/40">
      <div className="flex items-center gap-2 px-4 py-4 font-mono text-sm">
        <Terminal className="size-4 text-emerald-400" />
        <span className="text-muted-foreground">dev-journal</span>
      </div>
      <Separator />
      <ScrollArea className="flex-1 px-2 py-3">
        <nav className="flex flex-col gap-0.5 font-mono text-xs">
          {links.map(({ href, label, icon: Icon }) => {
            const active =
              href === "/"
                ? pathname === "/"
                : pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex items-center gap-2 rounded-md px-2 py-2 transition-colors",
                  active
                    ? "bg-secondary text-emerald-300"
                    : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
                )}
              >
                <Icon className="size-3.5 shrink-0 opacity-80" />
                <span className="truncate">{label}</span>
              </Link>
            );
          })}
        </nav>
      </ScrollArea>
      <Separator />
      <p className="px-3 py-2 font-mono text-[10px] leading-relaxed text-muted-foreground">
        v0.1 · local-first log
      </p>
    </aside>
  );
}
