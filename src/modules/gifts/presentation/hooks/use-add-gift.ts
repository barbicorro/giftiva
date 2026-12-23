"use client";

import { ADD_GIFT_PARAM } from "../../gifts.routes";
import { useSheetParam } from "./use-sheet-param";

/** Abre la hoja de `NewGift`. */
export const useAddGift = () => useSheetParam(ADD_GIFT_PARAM).open;
