import { createClient } from "@supabase/supabase-js";
import { handleSchedule } from "@vercel/schedules";

import { supabaseEnv } from "@/core/env/env";
import { keepAwake } from "@/core/lib/supabase/keep-awake";

/** Visita diaria para que Supabase no pause el proyecto por falta de uso. */
export const POST = handleSchedule(async () => {
  const { url, key } = supabaseEnv();
  await keepAwake(createClient(url, key, { auth: { persistSession: false } }));
});
