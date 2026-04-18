-- Расширяем профиль дублированием email (удобно для отображения в UI без обращения к auth.users)
-- и добавляем триггер: каждая новая запись в auth.users получает строку в public.profiles.

alter table public.profiles
  add column if not exists email text;

create index if not exists profiles_email_idx on public.profiles (email);

-- Функция выполняется от имени владельца (postgres): RLS на profiles для этой вставки не мешает.
-- search_path фиксируем явно — стандартная гигиена для SECURITY DEFINER.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, avatar_url, username)
  values (
    new.id,
    new.email,
    coalesce(
      nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''),
      nullif(trim(new.raw_user_meta_data ->> 'name'), '')
    ),
    nullif(trim(new.raw_user_meta_data ->> 'avatar_url'), ''),
    -- username только из метаданных: иначе local-part email даёт коллизии у разных доменов
    nullif(trim(new.raw_user_meta_data ->> 'username'), '')
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();
