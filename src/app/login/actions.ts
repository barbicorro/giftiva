"use server";

import { redirect } from "next/navigation";

import { createServerSupabase } from "@/lib/supabase/server";

export async function signIn(
  _previous: string | null,
  form: FormData,
): Promise<string | null> {
  const db = await createServerSupabase();
  const { error } = await db.auth.signInWithPassword({
    email: String(form.get("email") ?? "").trim(),
    password: String(form.get("password") ?? ""),
  });

  if (error) {
    if (error.code === "invalid_credentials") {
      return "Email o contraseña incorrectos.";
    }
    console.error("No se pudo entrar:", error.message);
    return "No se pudo entrar. Probá de nuevo en un rato.";
  }
  redirect("/");
}

export async function signOut(): Promise<void> {
  const db = await createServerSupabase();
  await db.auth.signOut({ scope: "local" });
  redirect("/login");
}
