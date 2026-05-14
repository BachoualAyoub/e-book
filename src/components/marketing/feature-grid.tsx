import {
  Accessibility,
  BookOpen,
  Brain,
  CreditCard,
  Download,
  Headphones,
  ShieldCheck,
  Video,
} from "lucide-react";
import { Container } from "@/components/ui/container";

const features = [
  {
    title: "E-book library",
    description: "Organized catalogs by age, level, subject, and accessibility need.",
    icon: BookOpen,
  },
  {
    title: "Audio books",
    description: "Narrated lessons for reading support and flexible learning.",
    icon: Headphones,
  },
  {
    title: "Interactive quizzes",
    description: "Checks for understanding with learner-friendly feedback.",
    icon: Brain,
  },
  {
    title: "Educational videos",
    description: "Short media lessons connected to books and quizzes.",
    icon: Video,
  },
  {
    title: "Secure payments",
    description: "Prepared checkout structure for paid e-books and bundles.",
    icon: CreditCard,
  },
  {
    title: "Downloadable PDFs",
    description: "Licensed downloads for offline learning and review.",
    icon: Download,
  },
  {
    title: "Accessibility",
    description: "Readable layouts, keyboard support, captions, and reduced motion.",
    icon: Accessibility,
  },
  {
    title: "Admin controls",
    description: "Content, users, orders, and learning analytics in one dashboard.",
    icon: ShieldCheck,
  },
] as const;

export function FeatureGrid() {
  return (
    <section className="py-16 sm:py-20">
      <Container className="space-y-8">
        <div className="max-w-3xl space-y-3">
          <h2 className="text-3xl font-semibold tracking-normal sm:text-4xl">
            Platform modules
          </h2>
          <p className="text-lg leading-8 text-muted">
            The project structure is prepared for the core learner, admin,
            media, commerce, and accessibility workflows.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              className="rounded-lg border border-border bg-surface p-5"
              key={feature.title}
            >
              <feature.icon className="h-6 w-6 text-brand" aria-hidden="true" />
              <h3 className="mt-4 font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
