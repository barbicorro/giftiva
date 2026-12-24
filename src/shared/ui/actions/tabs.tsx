type Tab<Value extends string> = { value: Value; label: string; count: number };

type TabsProps<Value extends string> = {
  /** Lo que lee un lector de pantalla. */
  label: string;
  tabs: Tab<Value>[];
  value: Value;
  onChange: (value: Value) => void;
};

/** Cambia entre dos listas de lo mismo sin salir de la página. */
export function Tabs<Value extends string>(props: TabsProps<Value>) {
  const { label, tabs, value: current, onChange } = props;

  return (
    <fieldset className="mb-6 flex min-w-0 border-b border-line/30">
      <legend className="sr-only">{label}</legend>
      {tabs.map(({ value, label: name, count }) => (
        <button
          key={value}
          type="button"
          aria-pressed={value === current}
          onClick={() => onChange(value)}
          className="-mb-px min-h-12 flex-1 border-b-3 border-transparent px-2 font-semibold text-ink-soft transition-colors hover:text-ink aria-pressed:border-paper aria-pressed:text-paper md:flex-none md:px-5"
        >
          {name}
          <span className="ml-1.5 text-sm">{count}</span>
        </button>
      ))}
    </fieldset>
  );
}
