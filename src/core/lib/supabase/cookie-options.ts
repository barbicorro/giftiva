import type { CookieOptions } from "@supabase/ssr";

/**
 * Las cookies de la sesión. La app habla con Supabase solo desde el servidor,
 * así que el código del navegador no necesita leerlas.
 */
export const sessionCookieOptions: CookieOptions = {
  httpOnly: true,
  // En la computadora la app corre sin https.
  secure: process.env.NODE_ENV === "production",
};
