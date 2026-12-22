import { type NextRequest, NextResponse } from "next/server";

import { updateSession } from "@/core/lib/supabase/session";
import { ROUTES } from "@/shared/lib/routes";

export default async function proxy(request: NextRequest) {
  const { response, signedIn } = await updateSession(request);
  // Se abre sin sesión, y la página resuelve qué mostrar.
  if (request.nextUrl.pathname.startsWith(`${ROUTES.invitation}/`))
    return response;
  const onLogin = request.nextUrl.pathname === ROUTES.login;

  // Al guardar con la sesión vencida, la acción contesta con un aviso. Mandar
  // a /login acá borraría lo que la persona escribió. Cada acción revisa la
  // sesión por su cuenta, y la base también.
  const isAction =
    request.method === "POST" && request.headers.has("next-action");

  // Respuesta nueva, sin la orden de borrar la sesión: con esa orden, Next
  // vuelve a dibujar la página y termina en /login.
  if (isAction && !signedIn) return NextResponse.next({ request });

  if (isAction || signedIn !== onLogin) return response;

  // La API la lee el código del navegador, que espera un error y no una página.
  if (request.nextUrl.pathname.startsWith("/api/")) {
    return new NextResponse(null, { status: 401 });
  }

  const url = request.nextUrl.clone();
  url.pathname = signedIn ? ROUTES.home : ROUTES.login;
  url.search = "";
  const redirect = NextResponse.redirect(url);
  // Sin esto se perdería la sesión recién renovada.
  for (const cookie of response.cookies.getAll()) redirect.cookies.set(cookie);
  // Una respuesta que lleva la sesión no se puede guardar en ninguna caché.
  for (const name of ["cache-control", "expires", "pragma"]) {
    const value = response.headers.get(name);
    if (value) redirect.headers.set(name, value);
  }
  return redirect;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|api/keep-awake|favicon.ico|icon|apple-icon|manifest.webmanifest).*)",
  ],
};
