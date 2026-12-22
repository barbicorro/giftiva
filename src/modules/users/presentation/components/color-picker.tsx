import { Check } from "lucide-react";
import type { CSSProperties } from "react";

import { type Theme, THEMES } from "@/shared/theme/theme";

type ColorPickerProps = { value: string; onChange: (id: string) => void };

export function ColorPicker({ value, onChange }: ColorPickerProps) {
  return (
    <fieldset className="grid max-w-md grid-cols-5 gap-x-1.5 gap-y-4">
      <legend className="sr-only">Color</legend>
      {THEMES.map((theme) => (
        <Swatch
          key={theme.id}
          theme={theme}
          checked={theme.id === value}
          onSelect={() => onChange(theme.id)}
        />
      ))}
    </fieldset>
  );
}

type SwatchProps = { theme: Theme; checked: boolean; onSelect: () => void };

function Swatch({ theme, checked, onSelect }: SwatchProps) {
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- CSSProperties no declara variables de CSS
  const style = {
    background: theme.paper,
    "--swatch": theme.paper,
  } as CSSProperties;

  return (
    <label className="group flex cursor-pointer flex-col items-center gap-2 text-[0.8125rem] font-medium has-checked:font-bold">
      <input
        type="radio"
        name="color"
        value={theme.id}
        checked={checked}
        onChange={onSelect}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className="m-1.5 grid size-12.5 place-items-center rounded-2xl text-white ring-(--swatch) ring-offset-3 peer-checked:ring-3 peer-focus-visible:outline-3 peer-focus-visible:outline-offset-8 peer-focus-visible:outline-ink"
        style={style}
      >
        <Check
          className="size-6 opacity-0 group-has-checked:opacity-100"
          strokeWidth={3.2}
        />
      </span>
      {theme.name}
    </label>
  );
}
