create extension if not exists "pgcrypto";

create type public.user_role as enum ('learner', 'parent', 'educator', 'admin');
create type public.learner_audience as enum ('children', 'students', 'adults', 'special_needs');
create type public.content_status as enum ('draft', 'published', 'archived');
create type public.payment_status as enum ('pending', 'paid', 'failed', 'refunded');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role public.user_role not null default 'learner',
  accessibility_preferences jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.ebooks (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  description text,
  audience public.learner_audience not null,
  status public.content_status not null default 'draft',
  price_cents integer not null default 0,
  cover_path text,
  pdf_path text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.media_assets (
  id uuid primary key default gen_random_uuid(),
  ebook_id uuid not null references public.ebooks(id) on delete cascade,
  kind text not null check (kind in ('audio', 'video', 'transcript', 'caption')),
  title text not null,
  storage_path text not null,
  duration_seconds integer,
  created_at timestamptz not null default now()
);

create table public.quizzes (
  id uuid primary key default gen_random_uuid(),
  ebook_id uuid not null references public.ebooks(id) on delete cascade,
  title text not null,
  created_at timestamptz not null default now()
);

create table public.quiz_questions (
  id uuid primary key default gen_random_uuid(),
  quiz_id uuid not null references public.quizzes(id) on delete cascade,
  prompt text not null,
  options jsonb not null default '[]'::jsonb,
  correct_answer jsonb not null,
  sort_order integer not null default 0
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  status public.payment_status not null default 'pending',
  total_cents integer not null,
  provider_reference text,
  created_at timestamptz not null default now()
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  ebook_id uuid not null references public.ebooks(id) on delete restrict,
  price_cents integer not null
);

create table public.ebook_entitlements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  ebook_id uuid not null references public.ebooks(id) on delete cascade,
  order_id uuid references public.orders(id) on delete set null,
  granted_at timestamptz not null default now(),
  unique (user_id, ebook_id)
);

alter table public.profiles enable row level security;
alter table public.ebooks enable row level security;
alter table public.media_assets enable row level security;
alter table public.quizzes enable row level security;
alter table public.quiz_questions enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.ebook_entitlements enable row level security;

create policy "Users can read own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Published ebooks are public"
  on public.ebooks for select
  using (status = 'published');

create policy "Users can read own orders"
  on public.orders for select
  using (auth.uid() = user_id);

create policy "Users can read own entitlements"
  on public.ebook_entitlements for select
  using (auth.uid() = user_id);
