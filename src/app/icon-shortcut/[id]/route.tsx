import { notFound } from "next/navigation";
import { ImageResponse } from "next/og";

import { ShortcutIcon } from "@/shared/ui/artwork/shortcut-icon.component";

import { SHORTCUT_ICON_SIZE, SHORTCUTS } from "../../shortcuts";

export const dynamic = "force-static";
export const dynamicParams = false;

export const generateStaticParams = () => SHORTCUTS.map(({ id }) => ({ id }));

export async function GET(
  _request: Request,
  { params }: RouteContext<"/icon-shortcut/[id]">,
) {
  const { id } = await params;
  const shortcut = SHORTCUTS.find((option) => option.id === id);
  if (!shortcut) notFound();

  return new ImageResponse(
    <ShortcutIcon drawing={shortcut.drawing} size={SHORTCUT_ICON_SIZE} />,
    { width: SHORTCUT_ICON_SIZE, height: SHORTCUT_ICON_SIZE },
  );
}
