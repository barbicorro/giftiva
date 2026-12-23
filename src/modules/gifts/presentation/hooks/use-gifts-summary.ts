"use client";

import { useSuspenseQuery } from "@tanstack/react-query";

import { giftsSummaryQueryOptions } from "./gifts.query-options";

export const useGiftsSummary = (ownerId: string) =>
  useSuspenseQuery(giftsSummaryQueryOptions(ownerId)).data;
