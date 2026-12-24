"use client";

import { ADD_GIFT_PARAM, NEW_GIFT_PARAM } from "../../gifts.routes";
import { useSheetParam } from "./use-sheet-param";

/**
 * Abre la hoja para un regalo nuevo. En la lista de un amigo es para él, igual
 * que el botón de esa lista, y en cualquier otra página para la propia.
 */
export const useAddGift = (isFriendList: boolean) =>
  useSheetParam(isFriendList ? NEW_GIFT_PARAM : ADD_GIFT_PARAM).open;
