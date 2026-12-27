"use client";

import { useState } from "react";

import type { GiftTemplate } from "../../domain/gift.entity";
import { describeProduct } from "../describe-product";
import { priceToText } from "../format-price";
import { useProduct } from "./use-product";

/**
 * Los datos de un regalo que también puede completar el link. Gana lo que
 * escribió la persona, después lo que ya tenía y al final lo que dice la tienda.
 */
export function useGiftDraft(initial: GiftTemplate) {
  const savedLink = initial.url ?? null;
  const [link, setLink] = useState(savedLink ?? "");
  // Null mientras nadie lo toca.
  const [name, setName] = useState<string | null>(null);
  const [price, setPrice] = useState<string | null>(null);
  const reading = useProduct(link, savedLink);
  const product = reading.data;

  /** Lo que la persona dejó vacío se completa con el link nuevo. */
  function changeLink(value: string) {
    setLink(value);
    setName(name || null);
    setPrice(price || null);
  }

  return {
    link: { value: link, onChange: changeLink },
    name: {
      value: name ?? initial.name ?? product?.name ?? "",
      onChange: setName,
    },
    price: {
      value: price ?? priceToText(initial.price ?? product?.price ?? null),
      onChange: setPrice,
    },
    photo: product?.photo ?? null,
    status: describeProduct(reading, {
      name: !(name ?? initial.name),
      photo: !initial.photoPath,
      price: !price && !initial.price,
    }),
  };
}
