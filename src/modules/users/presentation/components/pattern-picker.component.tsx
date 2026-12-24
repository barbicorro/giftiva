import { PATTERNS, type PatternId } from "@/shared/theme/patterns";
import type { Theme } from "@/shared/theme/theme";
import { WrappingPaper } from "@/shared/ui/artwork/wrapping-paper.component";

type PatternPickerProps = {
  /** El papel que se está armando: cada opción se ve en su color. */
  theme: Theme;
  onChange: (pattern: PatternId) => void;
};

export function PatternPicker({ theme, onChange }: PatternPickerProps) {
  return (
    <div className="grid max-w-md grid-cols-4 gap-x-3 gap-y-4">
      {PATTERNS.map(({ id, name }) => (
        <label
          key={id}
          className="relative flex cursor-pointer flex-col items-center gap-2 text-xs font-medium has-checked:font-bold"
        >
          <input
            type="radio"
            name="pattern-option"
            value={id}
            checked={id === theme.pattern}
            onChange={() => onChange(id)}
            className="peer sr-only"
          />
          <span
            aria-hidden="true"
            className="relative h-14 w-full overflow-hidden rounded-2xl ring-paper ring-offset-3 peer-checked:ring-3 peer-focus-visible:outline-3 peer-focus-visible:outline-offset-8 peer-focus-visible:outline-ink"
          >
            <WrappingPaper theme={{ ...theme, pattern: id }} />
          </span>
          {name}
        </label>
      ))}
    </div>
  );
}
