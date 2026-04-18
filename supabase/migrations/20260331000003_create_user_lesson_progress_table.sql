create table if not exists public.user_lesson_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  completed boolean default false,
  score int default 0 check (score >= 0 and score <= 100),
  last_attempt timestamptz default now(),
  unique(user_id, lesson_id)
);

create index if not exists user_lesson_progress_user_id_idx on public.user_lesson_progress (user_id);
create index if not exists user_lesson_progress_lesson_id_idx on public.user_lesson_progress (lesson_id);

alter table public.user_lesson_progress enable row level security;

drop policy if exists "Users can view their own progress" on public.user_lesson_progress;
create policy "Users can view their own progress"
  on public.user_lesson_progress
  for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert their own progress" on public.user_lesson_progress;
create policy "Users can insert their own progress"
  on public.user_lesson_progress
  for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update their own progress" on public.user_lesson_progress;
create policy "Users can update their own progress"
  on public.user_lesson_progress
  for update
  using (auth.uid() = user_id);
