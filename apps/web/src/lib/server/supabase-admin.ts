import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { env } from "$env/dynamic/private";
import { PUBLIC_SUPABASE_URL } from "$env/static/public";

let admin: SupabaseClient | undefined;

/**
 * Service-role клиент: обходит RLS. Только для серверных эндпоинтов (вебхуки, миграции данных, модерация).
 * Ключ читается из process.env в runtime, чтобы локально можно было не задавать SUPABASE_SERVICE_ROLE_KEY,
 * пока админ-эндпоинты не используются.
 */
export function getSupabaseServiceRole(): SupabaseClient {
  if (!admin) {
    const key = env.SUPABASE_SERVICE_ROLE_KEY;
    if (!key) {
      throw new Error(
        "SUPABASE_SERVICE_ROLE_KEY не задан — привилегированный клиент недоступен",
      );
    }
    admin = createClient(PUBLIC_SUPABASE_URL, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return admin;
}
