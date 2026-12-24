import { Check } from "lucide-react";
import type { CSSProperties } from "react";

import { type Theme, THEMES } from "@/shared/theme/theme";
import { SwatchOption } from "@/shared/ui/forms/swatch-option.component";

type ColorPickerProps = { value: string; onChange: (id: string) => void };

export function ColorPicker({ value, onChange }: ColorPickerProps) {
  return (
    <div className="grid max-w-md grid-cols-5 gap-x-1.5 gap-y-4">
      {THEMES.map((theme) => (
        <Swatch
          key={theme.id}
          theme={theme}
          checked={theme.id === value}
          onSelect={() => onChange(theme.id)}
        />
      ))}
    </div>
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
    <SwatchOption
      name="color"
      value={theme.id}
      label={theme.name}
      checked={checked}
      onSelect={onSelect}
      className="m-1.5 grid size-12.5 place-items-center text-white ring-(--swatch)"
      style={style}
    >
      <Check
        className="size-6 opacity-0 group-has-checked:opacity-100"
        strokeWidth={3.2}
      />
    </SwatchOption>
  );
}
