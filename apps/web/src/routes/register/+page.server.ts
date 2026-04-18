import { redirect } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ locals, url }) => {
  if (locals.user) {
    const next = url.searchParams.get("redirect");
    throw redirect(303, next?.startsWith("/") && !next.startsWith("//") ? next : "/learn");
  }
  return {};
};
