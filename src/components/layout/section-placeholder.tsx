import { CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";

export function SectionPlaceholder({
  eyebrow,
  title,
  description,
  features = [],
}: {
  eyebrow: string;
  title: string;
  description: string;
  features?: string[];
}) {
  return (
    <section className="py-16 sm:py-20">
      <Container className="space-y-8">
        <div className="max-w-3xl space-y-4">
          <Badge>{eyebrow}</Badge>
          <h1 className="text-4xl font-semibold tracking-normal text-foreground sm:text-5xl">
            {title}
          </h1>
          <p className="text-lg leading-8 text-muted">{description}</p>
        </div>
        {features.length ? (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                className="flex items-start gap-3 rounded-lg border border-border bg-surface p-4"
                key={feature}
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-success"
                  aria-hidden="true"
                />
                <span className="text-sm leading-6 text-foreground">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        ) : null}
      </Container>
    </section>
  );
}
