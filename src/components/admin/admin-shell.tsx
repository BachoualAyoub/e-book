import type { ReactNode } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { adminNav } from "@/constants/navigation";

export function AdminShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-full bg-[#f7f8f8]">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-border bg-surface p-4 lg:block">
        <Link className="mb-8 block text-lg font-semibold" href="/admin">
          Admin Dashboard
        </Link>
        <nav className="grid gap-1" aria-label="Admin">
          {adminNav.map((item) => (
            <Link
              className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted hover:bg-surface-muted hover:text-foreground"
              href={item.href}
              key={item.href}
            >
              <item.icon className="h-4 w-4" aria-hidden="true" />
              {item.title}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="lg:pl-64">
        <header className="border-b border-border bg-surface lg:hidden">
          <Container className="flex h-16 items-center justify-between">
            <Link className="font-semibold" href="/admin">
              Admin
            </Link>
            <Link className="text-sm text-muted" href="/">
              View site
            </Link>
          </Container>
        </header>
        <main>{children}</main>
      </div>
    </div>
  );
}
