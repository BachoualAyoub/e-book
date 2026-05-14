"use client";

import { BookOpenCheck, Menu, UserRound, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { mainNav } from "@/constants/navigation";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link className="flex items-center gap-2 font-semibold" href="/">
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-brand text-brand-foreground">
            <BookOpenCheck className="h-5 w-5" aria-hidden="true" />
          </span>
          <span>{siteConfig.name}</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {mainNav.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-surface-muted hover:text-foreground",
                  active && "bg-surface-muted text-foreground",
                )}
                href={item.href}
                key={item.href}
              >
                {item.title}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link
            className={buttonVariants({ variant: "ghost", size: "sm" })}
            href="/login"
          >
            Log in
          </Link>
          <Link
            className={buttonVariants({ variant: "primary", size: "sm" })}
            href="/register"
          >
            <UserRound className="h-4 w-4" aria-hidden="true" />
            Start learning
          </Link>
        </div>

        <button
          aria-expanded={open}
          aria-label="Toggle navigation"
          className={buttonVariants({
            variant: "outline",
            size: "icon",
            className: "md:hidden",
          })}
          onClick={() => setOpen((current) => !current)}
          type="button"
        >
          {open ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </Container>

      {open ? (
        <div className="border-t border-border bg-background md:hidden">
          <Container className="grid gap-2 py-4">
            {mainNav.map((item) => (
              <Link
                className="flex items-center gap-3 rounded-md px-3 py-3 text-sm font-medium hover:bg-surface-muted"
                href={item.href}
                key={item.href}
                onClick={() => setOpen(false)}
              >
                <item.icon className="h-4 w-4 text-brand" aria-hidden="true" />
                {item.title}
              </Link>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2">
              <Link
                className={buttonVariants({ variant: "outline" })}
                href="/login"
                onClick={() => setOpen(false)}
              >
                Log in
              </Link>
              <Link
                className={buttonVariants()}
                href="/register"
                onClick={() => setOpen(false)}
              >
                Join
              </Link>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
