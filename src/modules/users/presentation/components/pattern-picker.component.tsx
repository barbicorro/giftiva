import { PATTERNS, type PatternId } from "@/shared/theme/patterns";
import type { Theme } from "@/shared/theme/theme";
import { WrappingPaper } from "@/shared/ui/artwork/wrapping-paper.component";
import { SwatchOption } from "@/shared/ui/forms/swatch-option.component";

type PatternPickerProps = {
  /** El papel que se está armando: cada opción se ve en su color. */
  theme: Theme;
  onChange: (pattern: PatternId) => void;
};

export function PatternPicker({ theme, onChange }: PatternPickerProps) {
  return (
    <div className="grid max-w-md grid-cols-4 gap-x-3 gap-y-4">
      {PATTERNS.map(({ id, name }) => (
        <SwatchOption
          key={id}
          name="pattern-option"
          value={id}
          label={name}
          checked={id === theme.pattern}
          onSelect={() => onChange(id)}
          className="relative h-14 w-full overflow-hidden ring-paper"
        >
          <WrappingPaper theme={{ ...theme, pattern: id }} />
        </SwatchOption>
      ))}
    </div>
  );
}
