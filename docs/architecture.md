# E-Book Learning Architecture

## Application Layers

- `src/app`: Next.js App Router routes, layouts, API routes, robots, and sitemap.
- `src/components`: Reusable UI, layout, marketing, auth, admin, catalog, media, and quiz components.
- `src/features`: Business logic grouped by domain.
- `src/lib`: Shared utilities, SEO helpers, Supabase clients, and validation schemas.
- `src/data`: Temporary seed/sample data until Supabase is connected.
- `src/types`: Shared TypeScript domain types.
- `supabase/migrations`: Database schema and row-level security policies.
- `public`: Static images, audio, videos, and PDFs.

## Planned Build Order

1. Authentication and protected route middleware.
2. Supabase schema sync and generated database types.
3. Catalog pages and e-book detail pages.
4. Audio/video players and quiz attempts.
5. Checkout and payment webhooks.
6. Admin content dashboard.
7. SEO, analytics, and accessibility audit.
