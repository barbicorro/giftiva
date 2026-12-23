import type { CSSProperties } from "react";

import { isPattern, type PatternId } from "./patterns";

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
  /** El que viene con el color, si la persona no eligió otro. */
  pattern: PatternId;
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
    pattern: "lunares",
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
    pattern: "formas",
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
    pattern: "ondas",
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
    pattern: "rayas",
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
    pattern: "estrellas",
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
    pattern: "formas",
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
    pattern: "ondas",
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
    pattern: "estrellas",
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
    pattern: "cuadros",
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
    pattern: "rayas",
  },
];

/** Sin color elegido, cada persona recibe uno distinto según su lugar. */
const DEFAULTS = [
  "frambuesa",
  "azul",
  "verde",
  "violeta",
  "naranja",
  "turquesa",
];

type Paper = { color: string | null; pattern: string | null };

export function themeOf({ color, pattern }: Paper, position: number): Theme {
  const id = color ?? DEFAULTS[position % DEFAULTS.length];
  const theme = THEMES.find((option) => option.id === id) ?? THEMES[0];
  return isPattern(pattern) ? { ...theme, pattern } : theme;
}

/** Los colores como variables de CSS, para todo lo que quede adentro. */
export function themeStyle(theme: Theme): CSSProperties {
  const variables: CSSProperties & Record<`--${string}`, string> = {
    "--paper": theme.paper,
    "--paper-dark": theme.dark,
    "--paper-soft": theme.soft,
    "--ribbon": theme.ribbon,
    "--paper-dot": theme.dot,
  };
  return variables;
}
