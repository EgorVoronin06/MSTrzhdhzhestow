import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import {
  PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY,
  PUBLIC_SUPABASE_URL,
} from "$env/static/public";

let browserClient: SupabaseClient | undefined;

/**
 * Браузерный клиент Supabase для signIn/signUp/OAuth/signOut.
 * Держим один инстанс на вкладку — иначе дублируются подписки на сессию и состояние расходится.
 */
export function getSupabaseBrowserClient(): SupabaseClient {
  if (!browserClient) {
    browserClient = createBrowserClient(
      PUBLIC_SUPABASE_URL,
      PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY,
    );
  }
  return browserClient;
}
