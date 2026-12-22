import { ImageResponse } from "next/og";

import { GiftIcon } from "@/components/gift-icon";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(<GiftIcon size={size.width} />, size);
}
