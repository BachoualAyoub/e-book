import { ArrowRight, BookOpenCheck, Headphones, PlaySquare } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

const stats = [
  ["4", "learner groups"],
  ["24/7", "digital access"],
  ["AA", "accessibility target"],
] as const;

export function HeroSection() {
  return (
    <section className="overflow-hidden bg-[linear-gradient(180deg,#fbfaf7_0%,#eef7f5_100%)] py-16 sm:py-20">
      <Container className="grid items-center gap-12 lg:grid-cols-[1fr_0.9fr]">
        <div className="space-y-8">
          <div className="space-y-5">
            <Badge className="bg-accent-soft text-foreground">
              Interactive educational e-books
            </Badge>
            <h1 className="max-w-4xl text-5xl font-semibold tracking-normal text-foreground sm:text-6xl">
              E-Book Learning
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-muted">
              A clean, accessible learning platform for children, students,
              adults, and people with special needs.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link className={buttonVariants({ size: "lg" })} href="/library">
              Explore library
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              className={buttonVariants({ variant: "outline", size: "lg" })}
              href="/accessibility"
            >
              Accessibility features
            </Link>
          </div>
          <dl className="grid max-w-xl grid-cols-3 gap-4">
            {stats.map(([value, label]) => (
              <div key={label}>
                <dt className="text-2xl font-semibold text-foreground">
                  {value}
                </dt>
                <dd className="text-sm leading-5 text-muted">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div
          aria-label="Learning content preview"
          className="relative min-h-[420px] rounded-lg border border-border bg-surface p-5 shadow-soft"
        >
          <div className="grid h-full gap-4">
            <div className="grid grid-cols-3 gap-3">
              {["Math", "Science", "Reading"].map((title, index) => (
                <div
                  className="flex aspect-[3/4] flex-col justify-between rounded-md p-4 text-sm font-semibold text-foreground shadow-sm"
                  key={title}
                  style={{
                    background:
                      index === 0
                        ? "#dbeafe"
                        : index === 1
                          ? "#dcfce7"
                          : "#fff2d2",
                  }}
                >
                  <BookOpenCheck className="h-5 w-5" aria-hidden="true" />
                  <span>{title}</span>
                </div>
              ))}
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-border bg-surface-muted p-4">
                <Headphones className="mb-4 h-6 w-6 text-brand" />
                <p className="font-medium">Audio support</p>
                <p className="mt-1 text-sm leading-6 text-muted">
                  Listen while reading and continue offline.
                </p>
              </div>
              <div className="rounded-lg border border-border bg-surface-muted p-4">
                <PlaySquare className="mb-4 h-6 w-6 text-brand" />
                <p className="font-medium">Video lessons</p>
                <p className="mt-1 text-sm leading-6 text-muted">
                  Short explainers connected to each e-book.
                </p>
              </div>
            </div>
            <div className="rounded-lg bg-brand p-5 text-brand-foreground">
              <p className="text-sm font-medium">Progress this week</p>
              <div className="mt-4 h-3 rounded-full bg-white/25">
                <div className="h-3 w-2/3 rounded-full bg-accent" />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
