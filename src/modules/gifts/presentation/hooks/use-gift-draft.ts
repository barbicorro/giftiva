"use client";

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

import { useDebouncedValue } from "@/shared/hooks/use-debounced-value";

import type { GiftTemplate } from "../../domain/gift.entity";
import { describeProduct } from "../describe-product";
import { priceToText } from "../format-price";
import { productQueryOptions } from "./product.query-options";

const TYPING_MS = 400;
/** Con algo después de la tienda, para no leer mientras se escribe la dirección. */
const PRODUCT_LINK = /^https?:\/\/[^\s/]+\.[^\s/]+\/\S+$/i;

/**
 * Los datos de un regalo que también puede completar el link. Lo que ya tenía o
 * escribió la persona siempre gana, y null es lo que nadie tocó.
 */
export function useGiftDraft(initial: GiftTemplate) {
  const [link, setLink] = useState(initial.url ?? "");
  const [name, setName] = useState(initial.name || null);
  const [price, setPrice] = useState(
    priceToText(initial.price ?? null) || null,
  );

  const typed = useDebouncedValue(link.trim(), TYPING_MS);
  const isNewLink = typed !== initial.url && PRODUCT_LINK.test(typed);
  const product = useQuery(productQueryOptions(isNewLink ? typed : null));

  return {
    link: { value: link, onChange: setLink },
    name: { value: name ?? product.data?.name ?? "", onChange: setName },
    price: {
      value: price ?? priceToText(product.data?.price ?? null),
      onChange: setPrice,
    },
    photo: product.data?.photo ?? null,
    status: describeProduct(product),
  };
}
