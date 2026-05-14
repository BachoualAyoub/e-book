import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { sampleCatalog } from "@/data/sample-catalog";

export function CatalogPreview() {
  return (
    <section className="bg-surface py-16 sm:py-20">
      <Container className="space-y-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-3xl font-semibold tracking-normal sm:text-4xl">
              Starter catalog
            </h2>
            <p className="text-lg leading-8 text-muted">
              Sample data is ready for replacing with Supabase-backed content.
            </p>
          </div>
          <Link
            className={buttonVariants({ variant: "outline" })}
            href="/library"
          >
            View all books
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {sampleCatalog.map((book) => (
            <article
              className="rounded-lg border border-border bg-background p-5"
              key={book.slug}
            >
              <div
                className="mb-5 flex aspect-[4/3] items-end rounded-md p-4 text-sm font-semibold"
                style={{ background: book.coverColor }}
              >
                {book.category}
              </div>
              <h3 className="text-lg font-semibold">{book.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {book.description}
              </p>
              <div className="mt-4 flex items-center justify-between text-sm">
                <span className="text-muted">{book.audience}</span>
                <span className="font-medium text-brand">{book.price}</span>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
