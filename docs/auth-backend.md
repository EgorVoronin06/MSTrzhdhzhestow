# Бэкенд авторизации для платформы РЖЯ

Полное описание логики, компонентов и шагов для реализации аутентификации и авторизации в проекте на **SvelteKit** и **Supabase**. Документ согласован с `Agent.md` и с фактическим кодом в `grant-project` (см. раздел «Согласование с репозиторием» внизу).

---

## Согласование с репозиторием `grant-project`

| Тема | В руководстве ниже | В коде сейчас |
|------|-------------------|---------------|
| Публичный ключ Supabase | `PUBLIC_SUPABASE_ANON_KEY` | `PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY` (тот же класс ключа, имя из Supabase Dashboard) |
| Cookies в `@supabase/ssr` | пример с `get` / `set` / `remove` | используйте `getAll` / `setAll` — как в `apps/web/src/hooks.server.ts` |
| Сессия на сервере | пример с `getSession()` | предпочтительно `auth.getUser()` на каждом запросе (валидация JWT на стороне Auth); при необходимости комбинируйте с `getSession()` |
| Таблица прогресса | пример `user_progress` | фактически: `public.user_lesson_progress` |
| `profiles` | колонка `email` | в миграции `20260331000000` есть `username`, `full_name`, `avatar_url`; `email` нет — либо добавить миграцией и индекс, либо не дублировать email (оставить только в `auth.users`) и скорректировать триггер |

---

## 1. Модель данных и политики безопасности в Supabase

### 1.1. Таблица `profiles`

Каждый зарегистрированный пользователь должен иметь связанную запись в `public.profiles` (расширение `auth.users`).

Пример целевой структуры (если добавляете `email` к уже существующей миграции):

```sql
-- Пример: расширение profiles (выполнить отдельной миграцией при необходимости)
alter table public.profiles add column if not exists email text;

create index if not exists profiles_email_idx on public.profiles (email);

-- Автоматическое обновление updated_at (Supabase: расширение moddatetime в схеме extensions)
create extension if not exists moddatetime with schema extensions;

drop trigger if exists handle_updated_at on public.profiles;
create trigger handle_updated_at
  before update on public.profiles
  for each row execute function extensions.moddatetime (updated_at);
```

В актуальных версиях PostgreSQL для триггеров используют `execute function`; если среда требует `procedure`, замените синтаксис по документации вашей версии БД.

### 1.2. Триггер для автоматического создания профиля

При вставке в `auth.users` создаётся строка в `public.profiles`. Функция с `SECURITY DEFINER` обходит RLS при вставке.

Пример под схему с `email`, `full_name`, `avatar_url`:

```sql
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, avatar_url)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'),
    new.raw_user_meta_data ->> 'avatar_url'
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
```

Если колонку `email` в `profiles` не храните, уберите её из `insert` и заполняйте только поля, существующие в вашей миграции (например `username` из метаданных).

### 1.3. Политики Row Level Security (RLS)

```sql
alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);
```

Для **каждой** таблицы с `user_id` нужны отдельные политики `select` / `insert` / `update` (и при необходимости `delete`). В проекте уже заданы политики для `user_lesson_progress`.

Для **публичных** данных (например, курсы):

```sql
create policy "Anyone can view courses"
  on public.courses for select
  using (true);
```

(Создавайте только если политика ещё не определена в ваших миграциях.)

### 1.4. Service Role Key

Используется **только на сервере** SvelteKit для операций в обход RLS. Не попадает в браузер и не префиксуется `PUBLIC_`.

- `PUBLIC_SUPABASE_URL`
- публичный ключ (в проекте: `PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY`)
- `SUPABASE_SERVICE_ROLE_KEY` — `$env/static/private`

---

## 2. Интеграция Supabase в SvelteKit

### 2.1. Клиент на сервере (`hooks.server.ts`)

Используйте `@supabase/ssr` и актуальный API cookies (`getAll` / `setAll`). Минимальный паттерн уже в `apps/web/src/hooks.server.ts`: после создания клиента вызывайте `await event.locals.supabase.auth.getUser()`, чтобы обновлённые токены записывались в cookies.

Опционально расширьте `event.locals`:

- кэшировать результат `getUser()` на время запроса;
- добавить `getSession()` при необходимости для совместимости с примерами;
- второй `Handle` в `sequence()` для глобального guard префиксов (`/learn`, `/profile`).

### 2.2. Типы `App.Locals` (`app.d.ts`)

Добавьте в `Locals` те поля, которые реально выставляете в `handle` (например `supabase`, опционально функции или `user`).

### 2.3. Защита маршрутов

- `+layout.server.ts` у защищённых разделов: при отсутствии пользователя — `redirect(303, '/login?redirect=...')`.
- Загрузка профиля: `from('profiles').select(...).eq('id', user.id).single()`.

### 2.4. API (`+server.ts`)

Проверка: после `getUser()` / вашего helper — при отсутствии пользователя `error(401, 'Unauthorized')`.

### 2.5. OAuth и синхронизация сессии

Маршрут `src/routes/auth/callback/+server.ts`:

```typescript
import { redirect } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";

export const GET: RequestHandler = async ({ url, locals }) => {
  const code = url.searchParams.get("code");
  const next = url.searchParams.get("next") ?? "/";

  if (code) {
    const { error } = await locals.supabase.auth.exchangeCodeForSession(code);
    if (!error) throw redirect(303, next);
  }

  throw redirect(303, "/auth/auth-code-error");
};
```

В Supabase Dashboard → Authentication → URL Configuration добавьте redirect: `http://localhost:5173/auth/callback` и продакшен-URL.

### 2.6. Клиент в браузере

`apps/web/src/lib/supabase/client.ts`: `createBrowserClient` с `PUBLIC_SUPABASE_URL` и публичным ключом проекта.

---

## 3. Service Role и вебхуки

Файл `src/lib/server/supabase-admin.ts`:

```typescript
import { createClient } from "@supabase/supabase-js";
import { SUPABASE_SERVICE_ROLE_KEY } from "$env/static/private";
import { PUBLIC_SUPABASE_URL } from "$env/static/public";

export const supabaseAdmin = createClient(PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
```

Вебхук: проверка секрета заголовком, далее логика с `supabaseAdmin`.

---

## 4. Безопасность и окружение

### 4.1. Переменные

```env
PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...
SUPABASE_WEBHOOK_SECRET=...
```

### 4.2. CORS и Redirect URLs

Site URL и Redirect URLs для локальной и прод-среды.

### 4.3. Rate limiting

Опционально на уровне хостинга или middleware для чувствительных маршрутов.

---

## 5. Тестирование и приёмка

1. Регистрация email/password → строка в `auth.users` и `public.profiles`.
2. Неавторизованный доступ к защищённому разделу → редирект на логин.
3. OAuth → callback → cookies → редирект на `next`.
4. RLS: два пользователя, нет доступа к чужому прогрессу (`user_lesson_progress`).
5. Выход → защищённые маршруты недоступны.

Автотесты: Playwright / Vitest по мере готовности.

---

## 6. Чек-лист внедрения

1. Миграции: `profiles` (и при необходимости `email` + триггер `handle_new_user`), RLS на всех пользовательских таблицах.
2. SvelteKit: `hooks.server.ts`, типы `Locals`, при необходимости `sequence` + guard.
3. Маршруты: `/login`, `/register`, `/auth/callback`, страницы ошибки OAuth.
4. Защита `/learn`, `/profile` и API.
5. Редактирование профиля с соблюдением RLS.
6. Ручные сценарии из раздела 5.
7. Деплой: env, Site URL, Redirect URLs, smoke-тест.

---

## 7. Дополнительные рекомендации

- Валидация входных данных через Zod (`packages/contracts`).
- Логирование ошибок auth на сервере (без утечки секретов).
- MFA в Supabase — по необходимости после MVP.
