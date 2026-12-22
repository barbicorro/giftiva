/** Los talles, en el orden en que se muestran. */
export const SIZES = [
  { key: "top", label: "Remera" },
  { key: "pants", label: "Pantalón" },
  { key: "shoes", label: "Calzado" },
] as const;

export type SizeKey = (typeof SIZES)[number]["key"];

export type Sizes = Record<SizeKey, string | null>;
