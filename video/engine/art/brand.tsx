import { renderToStaticMarkup } from "react-dom/server";

import { APP_NAME } from "@/shared/brand";
import { THEMES } from "@/shared/theme/theme";
import { Bow } from "@/shared/ui/artwork/bow.component";
import { Logo } from "@/shared/ui/artwork/logo.component";
import { WrappingPaper } from "@/shared/ui/artwork/wrapping-paper.component";

/** Lo que el video toma de la app: si allá cambia un color, acá también. */
export const brand = {
  name: APP_NAME,
  logo: renderToStaticMarkup(<Logo tone="onPaper" />),
  themes: Object.fromEntries(
    THEMES.map((theme) => [
      theme.id,
      {
        ...theme,
        wrapping: renderToStaticMarkup(
          <WrappingPaper theme={theme} scale={2} />,
        ),
        bow: renderToStaticMarkup(
          <Bow
            color={theme.ribbon}
            tail={theme.ribbonDark}
            outline={theme.ribbonDark}
          />,
        ),
      },
    ]),
  ),
};
