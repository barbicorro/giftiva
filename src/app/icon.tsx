import { ImageResponse } from "next/og";

import { GiftIcon } from "@/shared/ui/artwork/gift-icon";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(<GiftIcon size={size.width} />, size);
}
