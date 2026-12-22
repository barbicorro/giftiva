"use client";

import { useSuspenseQuery } from "@tanstack/react-query";

import { likesQueryOptions } from "./likes.query-options";

export const useLikes = (ownerId: string) =>
  useSuspenseQuery(likesQueryOptions(ownerId)).data;
