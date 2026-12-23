import type { ReactNode } from "react";

import { cx } from "@/shared/styles/cx";

const VARIANTS = {
  /** Una página, una sección o una hoja. */
  title: "font-display text-2xl lg:text-3xl",
  /** Algo de adentro: una tarjeta, una fila o un bloque. */
  subtitle: "text-lg font-bold lg:text-xl",
};

type TitleProps = {
  /** El nivel en la página. No cambia cómo se ve. */
  as: "h1" | "h2" | "h3" | "legend" | "p";
  variant?: keyof typeof VARIANTS;
  id?: string;
  /** Solo para ubicarlo. El tamaño y la letra los pone la variante. */
  className?: string;
  children: ReactNode;
};

/** Todos los títulos de la app. */
export function Title(props: TitleProps) {
  const { as: Tag, variant = "title", id, className, children } = props;

  return (
    <Tag
      id={id}
      className={cx(
        "leading-tight wrap-anywhere",
        VARIANTS[variant],
        className,
      )}
    >
      {children}
    </Tag>
  );
}
