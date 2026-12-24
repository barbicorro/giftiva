import type { ReactNode } from "react";

import { cx } from "@/shared/styles/cx";
import { Title } from "@/shared/ui/layout/title";
import type { ViewMode } from "@/shared/view-mode/view-mode";

export const PICTURE = "aspect-4/3 w-full rounded-card";

/** El link cubre toda la tarjeta. El de la persona queda encima. */
export const TITLE_LINK =
  "underline-offset-4 group-hover:underline after:absolute after:inset-0";

const LAYOUTS: Record<ViewMode, { card: string; picture: string }> = {
  // Sus 4 filas son las de la grilla, así un encabezado largo no baja la foto.
  cards: {
    card: "row-span-4 grid-cols-1 grid-rows-subgrid",
    picture: "my-3",
  },
  // La foto a la izquierda y todo el texto en una sola columna.
  list: {
    card: "content-start grid-cols-[6rem_minmax(0,1fr)] grid-rows-[auto_auto_1fr] gap-x-4 gap-y-1.5 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-x-5",
    picture: "col-start-1 row-span-3 row-start-1",
  },
};

export type PostFrame = { mode: ViewMode; header: ReactNode };

type PostCardProps = PostFrame & {
  picture: ReactNode;
  /** Lo que clasifica, chico y arriba del título. Va siempre, para alinear los títulos. */
  eyebrow: ReactNode;
  /** Si la tarjeta lleva a algún lado, un link con `TITLE_LINK`. */
  title: ReactNode;
  children?: ReactNode;
  /** Lo que se puede hacer sin salir de Novedades. */
  reactions?: ReactNode;
};

/** Todas las novedades tienen la misma forma, sean de lo que sean. */
export function PostCard(props: PostCardProps) {
  const { mode, header, picture, eyebrow, title, children, reactions } = props;
  const layout = LAYOUTS[mode];

  return (
    <article className={cx("group relative grid", layout.card)}>
      {header}
      <div className={layout.picture}>{picture}</div>
      <div className="min-w-0">
        {eyebrow}
        <Title as="h2" variant="subtitle">
          <span className="line-clamp-3">{title}</span>
        </Title>
        {children}
      </div>
      {/* Encima del link de la tarjeta. Va aunque esté vacía, porque es una fila. */}
      <div className="relative z-10 not-empty:mt-3">{reactions}</div>
    </article>
  );
}
