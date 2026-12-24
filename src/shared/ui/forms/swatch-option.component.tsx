import type { CSSProperties, ReactNode } from "react";

import { cx } from "@/shared/styles/cx";

type SwatchOptionProps = {
  name: string;
  value: string;
  label: string;
  checked: boolean;
  onSelect: () => void;
  /** El tamaño y el color de la muestra. */
  className: string;
  style?: CSSProperties;
  children: ReactNode;
};

/** Una muestra para elegir con los ojos, como un color o un dibujo. */
export function SwatchOption(props: SwatchOptionProps) {
  const { name, value, label, checked, onSelect } = props;
  const { className, style, children } = props;

  return (
    <label className="group relative flex cursor-pointer flex-col items-center gap-2 text-xs font-medium has-checked:font-bold">
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onSelect}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className={cx(
          "rounded-2xl ring-offset-3 peer-checked:ring-3 peer-focus-visible:outline-3 peer-focus-visible:outline-offset-8 peer-focus-visible:outline-ink",
          className,
        )}
        style={style}
      >
        {children}
      </span>
      {label}
    </label>
  );
}
