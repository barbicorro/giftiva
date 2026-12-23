import { type NextRequest, NextResponse } from "next/server";

import { refreshSession } from "@/app/_server/refresh-session";
import {
  HOME_PATH,
  LOGIN_PATH,
  SIGN_UP_PATH,
} from "@/modules/auth/auth.routes";
import { INVITATION_PATH } from "@/modules/invitations/invitations.routes";

/** Solo tienen sentido sin sesión. */
const GUEST_PATHS = new Set([LOGIN_PATH, SIGN_UP_PATH]);

const UNAUTHORIZED = 401;
const CACHE_HEADERS = ["cache-control", "expires", "pragma"];

export default async function proxy(request: NextRequest) {
  const { response, signedIn } = await refreshSession(request);
  const { pathname } = request.nextUrl;
  // Se abre sin sesión, y la página resuelve qué mostrar.
  if (pathname.startsWith(`${INVITATION_PATH}/`)) return response;

  // Al guardar con la sesión vencida, la acción contesta con un aviso. Mandar
  // a /login acá borraría lo que la persona escribió. Cada acción revisa la
  // sesión por su cuenta, y la base también.
  const isAction =
    request.method === "POST" && request.headers.has("next-action");

  // Respuesta nueva, sin la orden de borrar la sesión: con esa orden, Next
  // vuelve a dibujar la página y termina en /login.
  if (isAction && !signedIn) return NextResponse.next({ request });

  if (isAction || signedIn !== GUEST_PATHS.has(pathname)) return response;

  // La API la lee el código del navegador, que espera un error y no una página.
  if (pathname.startsWith("/api/")) {
    return new NextResponse(null, { status: UNAUTHORIZED });
  }

  return redirectTo(signedIn ? HOME_PATH : LOGIN_PATH, request, response);
}

function redirectTo(
  pathname: string,
  request: NextRequest,
  response: NextResponse,
): NextResponse {
  const url = request.nextUrl.clone();
  url.pathname = pathname;
  url.search = "";
  const redirect = NextResponse.redirect(url);
  // Sin esto se perdería la sesión recién renovada.
  for (const cookie of response.cookies.getAll()) redirect.cookies.set(cookie);
  // Una respuesta que lleva la sesión no se puede guardar en ninguna caché.
  for (const name of CACHE_HEADERS) {
    const value = response.headers.get(name);
    if (value) redirect.headers.set(name, value);
  }
  return redirect;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|api/keep-awake|favicon.ico|icon|apple-icon|manifest.webmanifest|sw.js|offline.html).*)",
  ],
};
