"use client";

import { useSuspenseQuery } from "@tanstack/react-query";

import { giftsQueryOptions } from "./gifts.query-options";

export const useGifts = (ownerId: string) =>
  useSuspenseQuery(giftsQueryOptions(ownerId)).data;
