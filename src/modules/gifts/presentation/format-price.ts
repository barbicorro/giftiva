const LOCALE = "es-AR";

const pesos = new Intl.NumberFormat(LOCALE, {
  style: "currency",
  currency: "ARS",
  trailingZeroDisplay: "stripIfInteger",
});

const plain = new Intl.NumberFormat(LOCALE, { maximumFractionDigits: 2 });

/** "$ 45.000" */
export const formatPrice = (price: number): string => pesos.format(price);

/** "45.000", como lo lee el formulario. */
export const priceToText = (price: number | null): string =>
  price === null ? "" : plain.format(price);
