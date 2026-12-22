import type { CSSProperties } from "react";

export type Theme = {
  id: string;
  name: string;
  /** Fondo principal. Se lee bien con texto blanco y sobre `soft`. */
  paper: string;
  dark: string;
  soft: string;
  ribbon: string;
  ribbonDark: string;
  light: string;
  dot: string;
  pattern: "flowers" | "shapes";
};

/** Los colores que cada persona puede elegir. Los `id` se guardan en la base. */
export const THEMES: Theme[] = [
  {
    id: "frambuesa",
    name: "Frambuesa",
    paper: "#c2134f",
    dark: "#8c0a38",
    soft: "#fdebf1",
    ribbon: "#ffc94d",
    ribbonDark: "#eda91c",
    light: "#ffb3cd",
    dot: "#ffc94d",
    pattern: "flowers",
  },
  {
    id: "rojo",
    name: "Rojo",
    paper: "#c5281c",
    dark: "#8f1710",
    soft: "#fdece9",
    ribbon: "#ffd35c",
    ribbonDark: "#ecae22",
    light: "#ffb8a8",
    dot: "#ffd35c",
    pattern: "shapes",
  },
  {
    id: "naranja",
    name: "Naranja",
    paper: "#b84a00",
    dark: "#873500",
    soft: "#fff0e3",
    ribbon: "#ffd35c",
    ribbonDark: "#ecae22",
    light: "#ffc394",
    dot: "#ffffff",
    pattern: "flowers",
  },
  {
    id: "mostaza",
    name: "Mostaza",
    paper: "#8a6100",
    dark: "#634500",
    soft: "#fbf2da",
    ribbon: "#ff8a5c",
    ribbonDark: "#e5683a",
    light: "#ffd86b",
    dot: "#ffffff",
    pattern: "shapes",
  },
  {
    id: "verde",
    name: "Verde",
    paper: "#1c7a3a",
    dark: "#115427",
    soft: "#e8f6ea",
    ribbon: "#ffc94d",
    ribbonDark: "#eda91c",
    light: "#a9e0a4",
    dot: "#ffc94d",
    pattern: "flowers",
  },
  {
    id: "turquesa",
    name: "Turquesa",
    paper: "#08747a",
    dark: "#045257",
    soft: "#e3f5f5",
    ribbon: "#ff8a6b",
    ribbonDark: "#e5674a",
    light: "#96e0dc",
    dot: "#ffd35c",
    pattern: "shapes",
  },
  {
    id: "azul",
    name: "Azul",
    paper: "#1f3fbf",
    dark: "#152c8c",
    soft: "#eaf0fe",
    ribbon: "#ff7a4d",
    ribbonDark: "#e2592a",
    light: "#9cc8ff",
    dot: "#ffc94d",
    pattern: "shapes",
  },
  {
    id: "violeta",
    name: "Violeta",
    paper: "#6b35b8",
    dark: "#4b2187",
    soft: "#f2ebfd",
    ribbon: "#ffc94d",
    ribbonDark: "#eda91c",
    light: "#d3b5ff",
    dot: "#ffc94d",
    pattern: "flowers",
  },
  {
    id: "chocolate",
    name: "Chocolate",
    paper: "#7b4327",
    dark: "#562b16",
    soft: "#f8ede6",
    ribbon: "#ffb3c4",
    ribbonDark: "#ec8ba2",
    light: "#f0c19c",
    dot: "#ffb3c4",
    pattern: "flowers",
  },
  {
    id: "grafito",
    name: "Grafito",
    paper: "#3d4358",
    dark: "#282d3e",
    soft: "#eceef4",
    ribbon: "#ff8a6b",
    ribbonDark: "#e5674a",
    light: "#b4bdd6",
    dot: "#ffd35c",
    pattern: "shapes",
  },
];

/** Sin color elegido, cada persona recibe uno distinto según su lugar. */
const DEFAULTS = ["frambuesa", "azul", "verde", "violeta", "naranja", "turquesa"];

export function themeOf(color: string | null, position: number): Theme {
  const id = color ?? DEFAULTS[position % DEFAULTS.length];
  return THEMES.find((theme) => theme.id === id) ?? THEMES[0];
}

/** Los colores como variables de CSS, para todo lo que quede adentro. */
export function themeStyle(theme: Theme): CSSProperties {
  return {
    "--paper": theme.paper,
    "--paper-dark": theme.dark,
    "--paper-soft": theme.soft,
    "--ribbon": theme.ribbon,
    "--paper-dot": theme.dot,
  } as CSSProperties;
}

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
