create table if not exists public.gestures (
  id uuid primary key default gen_random_uuid(),
  word text not null,
  description text,
  video_url text,
  category text,
  created_at timestamptz default now()
);

create index if not exists gestures_category_idx on public.gestures (category);

alter table public.gestures enable row level security;

drop policy if exists "Anyone can view gestures" on public.gestures;
create policy "Anyone can view gestures"
  on public.gestures
  for select
  using (true);
