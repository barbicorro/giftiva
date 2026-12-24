import { ImageResponse } from "next/og";

import { AppIcon } from "@/shared/ui/artwork/logo.component";

import { ICON_SIZES } from "./icon-sizes";

export const generateImageMetadata = () =>
  ICON_SIZES.map((size) => ({
    id: String(size),
    size: { width: size, height: size },
    contentType: "image/png",
  }));

export default async function Icon({ id }: { id: Promise<string> }) {
  const size = Number(await id);
  return new ImageResponse(<AppIcon size={size} />, {
    width: size,
    height: size,
  });
}
