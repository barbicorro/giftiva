import { ImageResponse } from "next/og";

import { GiftIcon } from "@/components/gift-icon";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(<GiftIcon size={size.width} />, size);
}
