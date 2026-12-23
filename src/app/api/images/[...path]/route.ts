import { isImagePath } from "@/core/images/image";
import { createImageStore } from "@/core/images/supabase-image-store";
import { trimPhoto } from "@/core/images/trim-photo";
import { createServerSupabase } from "@/core/supabase/server";

const HEADERS = {
  // El lugar de cada imagen es único y su contenido no cambia. Si cambia cómo
  // se entrega, hay que subir `DELIVERY` en `image.ts`.
  "cache-control": "private, max-age=31536000, immutable",
  "content-security-policy": "default-src 'none'",
};

const notFound = () => new Response(null, { status: 404 });

export async function GET(
  _request: Request,
  { params }: RouteContext<"/api/images/[...path]">,
) {
  const path = (await params).path.join("/");
  if (!isImagePath(path)) return notFound();

  const image = await createImageStore(await createServerSupabase()).download(
    path,
  );
  if (!image) return notFound();

  // Las fotos son JPG. Un PNG es un ícono, y va tal cual.
  const isIcon = path.endsWith(".png");
  return new Response(isIcon ? image : await trimPhoto(image), {
    headers: {
      ...HEADERS,
      "content-type": isIcon ? "image/png" : "image/jpeg",
    },
  });
}
