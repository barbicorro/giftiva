"use client";

import { useQuery } from "@tanstack/react-query";

import { useDebouncedValue } from "@/shared/hooks/use-debounced-value";

import { productQueryOptions } from "./product.query-options";

const TYPING_MS = 400;
/** Con algo después de la tienda, para no leer mientras se escribe la dirección. */
const PRODUCT_LINK = /^https?:\/\/[^\s/]+\.[^\s/]+\/\S+$/i;

/** Lo que cuenta la tienda de un link nuevo. El que ya estaba guardado no se lee. */
export function useProduct(link: string, savedLink: string | null) {
  const url = useDebouncedValue(link.trim(), TYPING_MS);
  const isNew = url !== savedLink && PRODUCT_LINK.test(url);
  return useQuery(productQueryOptions(isNew ? url : null));
}
