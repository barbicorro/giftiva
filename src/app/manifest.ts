import type { MetadataRoute } from "next";

import { HOME_PATH } from "@/modules/auth/auth.routes";
import { DATES_PATH } from "@/modules/events/events.routes";
import {
  ADD_GIFT_PARAM,
  CLAIMED_GIFTS_PATH,
} from "@/modules/gifts/gifts.routes";

import { ICON_SIZES } from "./icon-sizes";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: HOME_PATH,
    name: "Giftiva",
    short_name: "Giftiva",
    description: "Armá tu lista y compartila con tus gifters.",
    lang: "es",
    start_url: HOME_PATH,
    scope: HOME_PATH,
    display: "standalone",
    // Android pinta con este color la franja de abajo de la app instalada, y no
    // lo cambia según la página. En blanco sigue a la barra de navegación. El
    // color de cada persona llega después, con el `theme-color` de la página.
    theme_color: "#ffffff",
    background_color: "#ffffff",
    // El mismo dibujo sirve para los dos: la letra entra en el círculo con el
    // que Android recorta los `maskable`.
    icons: (["any", "maskable"] as const).flatMap((purpose) =>
      ICON_SIZES.map((size) => ({
        src: `/icon/${size}`,
        sizes: `${size}x${size}`,
        type: "image/png",
        purpose,
      })),
    ),
    shortcuts: [
      { name: "Agregar regalo", url: `${HOME_PATH}?${ADD_GIFT_PARAM}` },
      { name: "Por regalar", url: CLAIMED_GIFTS_PATH },
      { name: "Fechas", url: DATES_PATH },
    ],
  };
}
