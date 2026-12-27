import type { Product } from "../domain/product.entity";

type Reading = {
  data: Product | undefined;
  isFetching: boolean;
  isError: boolean;
};

/** Qué pasó al leer el link. Null si no hay nada que contar. */
export function describeProduct(reading: Reading): string | null {
  const { data, isFetching, isError } = reading;
  if (isFetching) return "Buscando los datos";
  if (isError) return "No se pudo leer el link";
  if (!data) return null;

  const missing = [
    data.name === null && "el nombre",
    data.photo === null && "la foto",
    data.price === null && "el precio",
  ].filter(Boolean);
  return missing.length > 0
    ? `No se encontró ${missing.join(" ni ")}`
    : "Datos completados";
}
