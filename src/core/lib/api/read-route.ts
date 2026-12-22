import type { SupabaseClient } from "@supabase/supabase-js";

import { parseId } from "@/core/lib/forms/parse-form";
import { ok, type Result } from "@/core/lib/result";
import { getUserId } from "@/core/lib/supabase/query";
import { createServerSupabase } from "@/core/lib/supabase/server";

const BAD_REQUEST = 400;
const UNAUTHORIZED = 401;
/** Para que ninguna caché intermedia guarde datos de una persona. */
const PRIVATE = { headers: { "cache-control": "private, no-store" } };

type Session = { db: SupabaseClient; viewerId: string };
type Read<Input> = (session: Session, input: Input) => Promise<unknown>;

/** Un GET que valida lo que llega en la dirección antes de leer. */
export const readRoute =
  <Input>(
    parse: (params: URLSearchParams) => Result<Input>,
    read: Read<Input>,
  ) =>
  async (request: Request): Promise<Response> => {
    const input = parse(new URL(request.url).searchParams);
    if (!input.ok) {
      return Response.json({ error: input.error }, { status: BAD_REQUEST });
    }
    const db = await createServerSupabase();
    // El proxy ya lo revisa. Esto cuida la API si el proxy deja de cubrirla.
    const viewerId = await getUserId(db);
    if (!viewerId) return new Response(null, { status: UNAUTHORIZED });
    return Response.json(await read({ db, viewerId }, input.data), PRIVATE);
  };

/** Un GET sin parámetros que exige una sesión y devuelve lo que comparten todos. */
export const sessionRoute = (read: Read<null>) =>
  readRoute(() => ok(null), read);

/** Un GET que devuelve lo que hay en la lista de `?ownerId=`. */
export const ownerRoute = (read: Read<string>) =>
  readRoute((params) => parseId(params.get("ownerId")), read);
