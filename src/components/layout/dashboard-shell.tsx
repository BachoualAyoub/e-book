import type { ReactNode } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { dashboardNav } from "@/constants/navigation";

export function DashboardShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-full bg-surface-muted">
      <header className="border-b border-border bg-surface">
        <Container className="flex h-16 items-center justify-between">
          <Link className="font-semibold" href="/">
            E-Book Learning
          </Link>
          <nav className="flex items-center gap-1" aria-label="Learner">
            {dashboardNav.map((item) => (
              <Link
                className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-muted hover:bg-surface-muted hover:text-foreground"
                href={item.href}
                key={item.href}
              >
                <item.icon className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">{item.title}</span>
              </Link>
            ))}
          </nav>
        </Container>
      </header>
      <main>{children}</main>
    </div>
  );
}
