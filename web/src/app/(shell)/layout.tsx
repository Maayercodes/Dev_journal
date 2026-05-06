import { Sidebar } from "@/components/shell/sidebar";

export default function ShellLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen min-h-0 bg-background font-mono text-sm">
      <Sidebar />
      <main className="flex min-h-0 min-w-0 flex-1 flex-col p-4 md:p-6">
        {children}
      </main>
    </div>
  );
}
