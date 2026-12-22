import { redirect } from "next/navigation";
import { cache } from "react";

import { ROUTES } from "@/core/routes";
import { createServerSupabase } from "@/core/supabase/server";
import { createAuthModule } from "@/modules/auth/auth.module";

/** Quien tiene la sesión. `cache` evita repetirlo entre el layout y la página. */
export const requireViewer = cache(async () => {
  const db = await createServerSupabase();
  const viewerId = await createAuthModule(db).getCurrentUserId();
  if (!viewerId) redirect(ROUTES.login);
  return { db, viewerId };
});
