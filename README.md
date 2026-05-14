# E-Book Learning

Modern educational e-book platform built with Next.js, Tailwind CSS, and Supabase.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS v4
- Supabase client and SSR helpers
- ESLint

## Project Structure

```txt
src/
  app/                 App Router pages, layouts, API routes, SEO files
  components/          Reusable UI, layout, auth, admin, catalog, media, quiz components
  config/              Site-wide configuration
  constants/           Navigation and static constants
  data/                Temporary sample data
  features/            Domain logic by product area
  hooks/               Shared React hooks
  lib/                 Utilities, SEO helpers, Supabase clients, validations
  types/               Shared TypeScript domain types
supabase/
  migrations/          Database schema and RLS policies
public/
  images/ audio/ videos/ pdfs/
docs/
  architecture.md
```

## Getting Started

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

Create `.env.local` from `.env.example` before enabling Supabase and payments.

## Available Scripts

```bash
npm run dev
npm run build
npm run lint
npm run typecheck
```

## Current Foundation

- Marketing routes for library, audio books, videos, quizzes, accessibility, and pricing.
- Auth routes for login, register, and password reset.
- Learner dashboard routes for progress, downloads, and profile.
- Admin routes for overview, books, users, and orders.
- Supabase migration draft for profiles, e-books, media, quizzes, orders, and entitlements.
- Baseline SEO files with `robots.ts`, `sitemap.ts`, and root metadata.
