import { isImagePath } from "@/core/images/image";
import { createImageStore } from "@/core/images/supabase-image-store";
import { createServerSupabase } from "@/core/lib/supabase/server";

const HEADERS = {
  // El lugar de cada imagen es único y su contenido nunca cambia.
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

  const type = path.endsWith(".png") ? "image/png" : "image/jpeg";
  return new Response(image, { headers: { ...HEADERS, "content-type": type } });
}
