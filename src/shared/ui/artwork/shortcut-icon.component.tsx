import type { ReactNode } from "react";

import { BRAND_COLOR } from "@/shared/brand";

import { drawBow } from "./logo.component";

const CUT = "#ffffff";

const ribbon = (d: string) => (
  <path fill="none" stroke={CUT} strokeWidth="6" d={d} />
);

/** El moño del logo, sin las colas para no tapar el dibujo. */
const bowAt = (y: number, color: string, outline: string) =>
  drawBow({ color, outline, transform: `translate(50 ${y}) scale(.8)` });

/** Envueltos como el logo, con los colores al revés. */
const DRAWINGS = {
  plus: (
    <g>
      <rect x="8" y="22" width="84" height="74" rx="14" fill={BRAND_COLOR} />
      <path
        fill="none"
        stroke={CUT}
        strokeWidth="10"
        strokeLinecap="round"
        d="M50 42V78M32 60H68"
      />
      {bowAt(22, BRAND_COLOR, CUT)}
    </g>
  ),
  gift: (
    <g>
      <rect x="4" y="22" width="92" height="25" rx="8" fill={BRAND_COLOR} />
      <path
        fill={BRAND_COLOR}
        d="M11 53H89V86A10 10 0 0 1 79 96H21A10 10 0 0 1 11 86Z"
      />
      {ribbon("M50 20V100")}
      {bowAt(22, BRAND_COLOR, CUT)}
    </g>
  ),
  calendar: (
    <g>
      <path
        fill={BRAND_COLOR}
        d="M18 14H82A14 14 0 0 1 96 28V82A14 14 0 0 1 82 96H18A14 14 0 0 1 4 82V28A14 14 0 0 1 18 14Z"
      />
      <path
        fill="none"
        stroke={BRAND_COLOR}
        strokeWidth="9"
        strokeLinecap="round"
        d="M27 8V20M73 8V20"
      />
      {ribbon("M0 40H100")}
      {bowAt(40, CUT, BRAND_COLOR)}
      <path
        fill="none"
        stroke={CUT}
        strokeWidth="10"
        strokeLinecap="round"
        d="M24 74H24.1M50 74H50.1M76 74H76.1"
      />
    </g>
  ),
} satisfies Record<string, ReactNode>;

export type ShortcutDrawing = keyof typeof DRAWINGS;

type ShortcutIconProps = { drawing: ShortcutDrawing; size: number };

/** El ícono de un acceso directo, dibujado para `ImageResponse`. */
export function ShortcutIcon({ drawing, size }: ShortcutIconProps) {
  return (
    <svg width={size} height={size} viewBox="-6 -6 112 112">
      {DRAWINGS[drawing]}
    </svg>
  );
}
