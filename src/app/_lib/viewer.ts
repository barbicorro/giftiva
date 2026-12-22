import { redirect } from "next/navigation";
import { cache } from "react";

import { createServerSupabase } from "@/core/lib/supabase/server";
import { createAuthModule } from "@/modules/auth/auth.module";
import { createUsersModule } from "@/modules/users/users.module";
import { ROUTES } from "@/shared/lib/routes";

/** Quien tiene la sesión. `cache` evita repetirlo entre el layout y la página. */
export const requireViewer = cache(async () => {
  const db = await createServerSupabase();
  const viewerId = await createAuthModule(db).getCurrentUserId();
  if (!viewerId) redirect(ROUTES.login);
  return { db, viewerId };
});

export const loadPeople = cache(async () => {
  const { db } = await requireViewer();
  return createUsersModule(db).listUsers();
});
