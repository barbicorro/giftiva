import Link from "next/link";
import type { ReactNode } from "react";

import { cx } from "@/shared/styles/cx";
import type { ViewMode } from "@/shared/view-mode/view-mode";

export const PICTURE = "aspect-4/3 w-full rounded-card";

const LAYOUTS: Record<ViewMode, { card: string; picture: string }> = {
  // Sus 3 filas son las de la grilla, así un encabezado largo no baja la foto.
  cards: {
    card: "row-span-3 grid-cols-1 grid-rows-subgrid",
    picture: "my-3",
  },
  // La foto a la izquierda y todo el texto en una sola columna.
  list: {
    card: "content-start grid-cols-[6rem_minmax(0,1fr)] grid-rows-[auto_1fr] gap-x-4 gap-y-1.5 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-x-5",
    picture: "col-start-1 row-span-2 row-start-1",
  },
};

export type PostFrame = { mode: ViewMode; header: ReactNode };

type PostCardProps = PostFrame & {
  href: string;
  picture: ReactNode;
  /** Lo que clasifica, chico y arriba del título. Va siempre, para alinear los títulos. */
  eyebrow: ReactNode;
  title: string;
  children?: ReactNode;
};

/** Todas las novedades tienen la misma forma, sean de lo que sean. */
export function PostCard(props: PostCardProps) {
  const { href, mode, header, picture, eyebrow, title, children } = props;
  const layout = LAYOUTS[mode];

  return (
    <article className={cx("group relative grid", layout.card)}>
      {header}
      <div className={layout.picture}>{picture}</div>
      <div className="min-w-0">
        {eyebrow}
        <h2 className="text-xl leading-tight font-bold wrap-anywhere">
          {/* El link cubre toda la tarjeta. El de la persona queda encima. */}
          <Link
            href={href}
            className="line-clamp-3 underline-offset-4 group-hover:underline after:absolute after:inset-0"
          >
            {title}
          </Link>
        </h2>
        {children}
      </div>
    </article>
  );
}
