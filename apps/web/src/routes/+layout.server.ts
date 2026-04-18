import type { LayoutServerLoad } from "./$types";

/**
 * Пробрасываем пользователя во все страницы — шапка может показать «Войти» или меню аккаунта без дублирования load в каждом маршруте.
 */
export const load: LayoutServerLoad = async ({ locals }) => {
  return { user: locals.user };
};
