import type { ReactNode } from "react";
import { BookOpenCheck } from "lucide-react";
import Link from "next/link";
import { Card } from "@/components/ui/card";

export function AuthCard({
  title,
  description,
  children,
  footer,
}: {
  title: string;
  description: string;
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-md space-y-6">
      <Link className="flex items-center justify-center gap-2 font-semibold" href="/">
        <span className="flex h-10 w-10 items-center justify-center rounded-md bg-brand text-brand-foreground">
          <BookOpenCheck className="h-5 w-5" aria-hidden="true" />
        </span>
        E-Book Learning
      </Link>
      <Card className="p-6">
        <div className="space-y-2 text-center">
          <h1 className="text-2xl font-semibold">{title}</h1>
          <p className="text-sm leading-6 text-muted">{description}</p>
        </div>
        <div className="mt-6">{children}</div>
        <div className="mt-6 text-center text-sm text-muted">{footer}</div>
      </Card>
    </div>
  );
}
