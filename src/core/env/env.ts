/**
 * Los dos valores son públicos: los datos los protegen los permisos de la base.
 * Los nombres van escritos completos porque Next los reemplaza al compilar.
 */
export function supabaseEnv(): { url: string; key: string } {
  return {
    url: required(
      "NEXT_PUBLIC_SUPABASE_URL",
      process.env.NEXT_PUBLIC_SUPABASE_URL,
    ),
    key: required(
      "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    ),
  };
}

function required(name: string, value: string | undefined): string {
  if (!value) throw new Error(`Falta la variable de entorno ${name}.`);
  return value;
}
