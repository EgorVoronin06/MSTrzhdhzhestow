import { createServerClient } from "@supabase/ssr";
import { type Handle, redirect } from "@sveltejs/kit";
import { sequence } from "@sveltejs/kit/hooks";
import {
  PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY,
  PUBLIC_SUPABASE_URL,
} from "$env/static/public";

/**
 * Первый слой: создаём SSR-клиент Supabase с привязкой к cookies запроса.
 * Вызов getUser() заставляет библиотеку проверить JWT у Auth API и при необходимости
 * обновить токены — новые значения попадут в Set-Cookie через setAll.
 */
const supabaseHandle: Handle = async ({ event, resolve }) => {
  event.locals.supabase = createServerClient(
    PUBLIC_SUPABASE_URL,
    PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY,
    {
      cookies: {
        getAll: () => event.cookies.getAll(),
        setAll: (cookiesToSet) => {
          cookiesToSet.forEach(({ name, value, options }) => {
            event.cookies.set(name, value, { ...options, path: "/" });
          });
        },
      },
    },
  );

  const {
    data: { user },
  } = await event.locals.supabase.auth.getUser();

  // Один объект User на весь HTTP-запрос: не дёргаем getUser() повторно в load-функциях.
  event.locals.user = user;

  return resolve(event);
};

/** Префиксы маршрутов, для которых нужна сессия (остальное остаётся публичным). */
const PROTECTED_PREFIXES = ["/learn", "/profile"];

/**
 * Второй слой: глобальный guard. Альтернатива — только +layout.server.ts у вложенных разделов;
 * здесь централизованно: меньше шанса забыть защитить новый «личный» маршрут.
 */
const authGuardHandle: Handle = async ({ event, resolve }) => {
  const path = event.url.pathname;
  const needsAuth = PROTECTED_PREFIXES.some(
    (prefix) => path === prefix || path.startsWith(`${prefix}/`),
  );

  if (needsAuth && !event.locals.user) {
    const target = encodeURIComponent(`${path}${event.url.search}`);
    throw redirect(303, `/login?redirect=${target}`);
  }

  return resolve(event);
};

export const handle = sequence(supabaseHandle, authGuardHandle);
