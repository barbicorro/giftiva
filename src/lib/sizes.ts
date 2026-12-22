/** Los talles, en el orden en que se muestran. Son columnas de `people`. */
export const SIZES = [
  { field: "size_top", label: "Remera" },
  { field: "size_pants", label: "Pantalón" },
  { field: "size_shoes", label: "Calzado" },
  { field: "size_ring", label: "Anillo" },
] as const;

export type SizeField = (typeof SIZES)[number]["field"];
