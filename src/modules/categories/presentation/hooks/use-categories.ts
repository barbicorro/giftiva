"use client";

import { useSuspenseQuery } from "@tanstack/react-query";

import { categoriesQueryOptions } from "./categories.query-options";

export const useCategories = () =>
  useSuspenseQuery(categoriesQueryOptions()).data;
