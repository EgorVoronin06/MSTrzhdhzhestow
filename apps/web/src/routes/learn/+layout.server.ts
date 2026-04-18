import type { LayoutServerLoad } from "./$types";

/**
 * Дополнительные данные раздела «Курсы»: профиль для персонализации UI (hooks уже гарантирует locals.user).
 */
export const load: LayoutServerLoad = async ({ locals }) => {
  const user = locals.user;
  if (!user) {
    return { profile: null };
  }

  const { data: profile } = await locals.supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  return { profile };
};
