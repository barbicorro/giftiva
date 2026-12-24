import type { MetadataRoute } from "next";

import { HOME_PATH } from "@/modules/auth/auth.routes";
import { APP_DESCRIPTION, APP_NAME } from "@/shared/brand";

import { ICON_SIZES } from "./icon-sizes";
import { SHORTCUT_ICON_SIZE, SHORTCUTS } from "./shortcuts";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: HOME_PATH,
    name: APP_NAME,
    short_name: APP_NAME,
    description: APP_DESCRIPTION,
    lang: "es",
    start_url: HOME_PATH,
    scope: HOME_PATH,
    display: "standalone",
    // Android pinta con este color la franja de abajo de la app instalada, y no
    // lo cambia según la página. En blanco sigue a la barra de navegación. El
    // color de cada persona llega después, con el `theme-color` de la página.
    theme_color: "#ffffff",
    // El fondo mientras abre. En blanco se ve el regalo entero: sobre el color
    // del ícono quedaría solo la cinta.
    background_color: "#ffffff",
    // El mismo dibujo sirve para los dos: el moño entra en el círculo con el que
    // Android recorta los `maskable`.
    icons: (["any", "maskable"] as const).flatMap((purpose) =>
      ICON_SIZES.map((size) => ({
        src: `/icon/${size}`,
        sizes: `${size}x${size}`,
        type: "image/png",
        purpose,
      })),
    ),
    shortcuts: SHORTCUTS.map(({ id, name, url }) => ({
      name,
      url,
      icons: [
        {
          src: `/icon-shortcut/${id}`,
          sizes: `${SHORTCUT_ICON_SIZE}x${SHORTCUT_ICON_SIZE}`,
          type: "image/png",
        },
      ],
    })),
  };
}
