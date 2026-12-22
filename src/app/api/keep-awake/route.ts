import { createClient } from "@supabase/supabase-js";
import { handleSchedule } from "@vercel/schedules";

import { keepAwake } from "@/lib/keep-awake";
import { supabaseEnv } from "@/lib/supabase/env";

/** Visita diaria para que Supabase no pause el proyecto por falta de uso. */
export const POST = handleSchedule(async () => {
  const { url, key } = supabaseEnv();
  await keepAwake(createClient(url, key, { auth: { persistSession: false } }));
});
