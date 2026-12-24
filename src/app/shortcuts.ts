import { HOME_PATH } from "@/modules/auth/auth.routes";
import { DATES_PATH } from "@/modules/events/events.routes";
import {
  ADD_GIFT_PARAM,
  CLAIMED_GIFTS_PATH,
} from "@/modules/gifts/gifts.routes";
import type { ShortcutDrawing } from "@/shared/ui/artwork/shortcut-icon.component";

type Shortcut = {
  id: string;
  name: string;
  url: string;
  drawing: ShortcutDrawing;
};

export const SHORTCUT_ICON_SIZE = 192;

/** Lo que aparece al mantener apretado el ícono de la app. */
export const SHORTCUTS: Shortcut[] = [
  {
    id: "agregar",
    name: "Agregar regalo",
    url: `${HOME_PATH}?${ADD_GIFT_PARAM}`,
    drawing: "plus",
  },
  {
    id: "por-regalar",
    name: "Por regalar",
    url: CLAIMED_GIFTS_PATH,
    drawing: "gift",
  },
  { id: "fechas", name: "Fechas", url: DATES_PATH, drawing: "calendar" },
];
