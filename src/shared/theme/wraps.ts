import type { CSSProperties } from "react";

import { type Theme, THEMES } from "./theme";

/** Las tramas de los paquetes. Cada una suma un papel por color. */
const PATTERNS: ((theme: Theme) => { image: string; size?: string })[] = [
  // Lunares
  ({ dot, light }) => ({
    image: `radial-gradient(circle at 25% 25%, ${dot} 0 4px, transparent 4.5px), radial-gradient(circle at 75% 75%, ${light} 0 5px, transparent 5.5px)`,
    size: "28px 28px",
  }),
  // Cuadrillé
  () => ({
    image:
      "linear-gradient(90deg, rgb(255 255 255 / 0.38) 50%, transparent 50%), linear-gradient(rgb(255 255 255 / 0.38) 50%, transparent 50%)",
    size: "22px 22px",
  }),
  // Rayas en diagonal
  ({ paper, light }) => ({
    image: `repeating-linear-gradient(45deg, ${paper} 0 10px, ${light} 10px 16px)`,
  }),
  // Escamas
  ({ paper, light }) => ({
    image: `radial-gradient(circle at 50% 100%, ${paper} 0 5px, ${light} 5.5px 9px, ${paper} 9.5px 13px, transparent 13.5px), linear-gradient(${light}, ${light})`,
    size: "26px 15px",
  }),
  // Rayas derechas
  ({ paper, light }) => ({
    image: `repeating-linear-gradient(90deg, ${light} 0 9px, ${paper} 9px 18px)`,
  }),
  // Damero
  ({ paper, light }) => ({
    image: `conic-gradient(${paper} 25%, ${light} 0 50%, ${paper} 0 75%, ${light} 0)`,
    size: "26px 26px",
  }),
  // Banderines
  ({ light }) => ({
    image: `linear-gradient(135deg, ${light} 25%, transparent 25%), linear-gradient(225deg, ${light} 25%, transparent 25%)`,
    size: "20px 20px",
  }),
  // Aros
  ({ paper, light }) => ({
    image: `radial-gradient(circle at 50% 50%, ${paper} 0 4px, ${light} 4.5px 9px, transparent 9.5px)`,
    size: "23px 23px",
  }),
];

export const WRAP_COUNT = PATTERNS.length * THEMES.length;

/**
 * El papel de un regalo. Parece al azar, pero sale de su id: el mismo regalo
 * tiene siempre el mismo papel, sin guardar nada.
 */
export function wrapOf(giftId: string): { theme: Theme; style: CSSProperties } {
  let hash = 2166136261;
  for (const letter of giftId) {
    hash = Math.imul(hash ^ letter.charCodeAt(0), 16777619);
  }
  // Mezcla final: sin esto, ids parecidos dan papeles parecidos.
  hash = Math.imul(hash ^ (hash >>> 16), 2246822507);
  const index = ((hash ^ (hash >>> 13)) >>> 0) % WRAP_COUNT;

  const theme = THEMES[Math.floor(index / PATTERNS.length)];
  const { image, size } = PATTERNS[index % PATTERNS.length](theme);
  return {
    theme,
    style: {
      backgroundColor: theme.paper,
      backgroundImage: image,
      backgroundSize: size,
    },
  };
}
