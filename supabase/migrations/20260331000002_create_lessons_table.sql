create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  title text not null,
  content text,
  video_url text,
  "order" int not null,
  created_at timestamptz default now()
);

create index if not exists lessons_course_id_order_idx on public.lessons (course_id, "order");

alter table public.lessons enable row level security;

drop policy if exists "Anyone can view lessons" on public.lessons;
create policy "Anyone can view lessons"
  on public.lessons
  for select
  using (true);
