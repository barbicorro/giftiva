import { Check } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

export type Option = { value: string; label: string; icon?: ReactNode };

type OptionRowProps = Omit<ComponentProps<"input">, "type"> & {
  type: "radio" | "checkbox";
  option: Option;
  /** Se eligió con el puntero, aunque ya estuviera elegida. */
  onPick?: () => void;
};

/** Una opción de `Select` o de `MultiSelect`. */
export function OptionRow({ option, onPick, ...input }: OptionRowProps) {
  return (
    // oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions -- el teclado lo maneja el input
    <label
      // El clic va acá y no en el input: Safari se lo pasa sin `detail`, igual
      // que las flechas del teclado, que no tienen que cerrar la lista.
      onClick={({ detail }) => detail > 0 && onPick?.()}
      className="relative flex min-h-13 min-w-0 flex-1 cursor-pointer items-center gap-2.5 rounded-lg px-2.5 hover:bg-paper-soft has-checked:font-bold has-checked:text-paper has-focus-visible:outline-3 has-focus-visible:-outline-offset-3 has-focus-visible:outline-ink md:min-h-11"
    >
      <input {...input} value={option.value} className="peer sr-only" />
      {option.icon}
      <span className="flex-1 wrap-anywhere">{option.label}</span>
      <Check
        aria-hidden="true"
        className="size-5 flex-none opacity-0 peer-checked:opacity-100"
      />
    </label>
  );
}
