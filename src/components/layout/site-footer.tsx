import Link from "next/link";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { mainNav } from "@/constants/navigation";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <Container className="grid gap-8 py-10 md:grid-cols-[1.2fr_2fr]">
        <div className="space-y-3">
          <p className="text-sm font-semibold">{siteConfig.name}</p>
          <p className="max-w-md text-sm leading-6 text-muted">
            Interactive books, audio lessons, quizzes, and inclusive tools for
            different learning needs.
          </p>
        </div>
        <nav className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {mainNav.map((item) => (
            <Link
              className="text-sm text-muted transition-colors hover:text-foreground"
              href={item.href}
              key={item.href}
            >
              {item.title}
            </Link>
          ))}
        </nav>
      </Container>
    </footer>
  );
}
