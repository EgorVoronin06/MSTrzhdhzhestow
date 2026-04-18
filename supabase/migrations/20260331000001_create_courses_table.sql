create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  slug text unique not null,
  level text check (level in ('beginner', 'intermediate', 'advanced')),
  thumbnail_url text,
  created_at timestamptz default now()
);

alter table public.courses enable row level security;

drop policy if exists "Anyone can view courses" on public.courses;
create policy "Anyone can view courses"
  on public.courses
  for select
  using (true);
