import { redirect } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";

/**
 * PKCE / OAuth: Supabase редиректит сюда с ?code=.
 * exchangeCodeForSession записывает cookies через тот же SSR-клиент, что создан в hooks.
 */
export const GET: RequestHandler = async ({ url, locals }) => {
  const code = url.searchParams.get("code");
  let next = url.searchParams.get("next") ?? "/learn";

  // Защита от open redirect: только относительные пути внутри приложения
  if (!next.startsWith("/") || next.startsWith("//")) {
    next = "/learn";
  }

  if (code) {
    const { error } = await locals.supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      throw redirect(303, next);
    }
  }

  throw redirect(303, "/login?error=auth_failed");
};
