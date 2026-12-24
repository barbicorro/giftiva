import type { ComponentProps } from "react";

type CheckboxProps = Omit<ComponentProps<"input">, "type"> & {
  label: string;
  /** Qué pasa si se marca. */
  hint: string;
};

export function Checkbox({ label, hint, ...input }: CheckboxProps) {
  return (
    <label className="flex cursor-pointer items-start gap-3">
      <input
        {...input}
        type="checkbox"
        className="mt-0.5 size-6 flex-none cursor-pointer accent-paper"
      />
      <span>
        <span className="block font-bold">{label}</span>
        <span className="text-ink-soft">{hint}</span>
      </span>
    </label>
  );
}
