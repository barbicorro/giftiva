import type { Product } from "../domain/product.entity";

type Reading = {
  data: Product | undefined;
  isFetching: boolean;
  isError: boolean;
};

const LABELS = { name: "el nombre", photo: "la foto", price: "el precio" };
const FIELDS = ["name", "photo", "price"] as const;

/** Qué pasó al leer el link con lo que faltaba. Null si no hay nada que contar. */
export function describeProduct(
  { data, isFetching, isError }: Reading,
  isEmpty: Record<keyof Product, boolean>,
): string | null {
  if (isFetching) return "Buscando los datos";
  if (isError) return "No se pudo leer el link, completá los datos a mano";

  const wanted = FIELDS.filter((field) => isEmpty[field]);
  if (!data || wanted.length === 0) return null;

  const missing = wanted.filter((field) => data[field] === null);
  return missing.length > 0
    ? `No se encontró ${missing.map((field) => LABELS[field]).join(" ni ")}`
    : "Datos completados";
}
