"use client";

import { Dropdown } from "./dropdown.component";
import { type Option, OptionRow } from "./option-row.component";

type MultiSelectProps = {
  label: string;
  emptyLabel: string;
  options: Option[];
  values: string[];
  onChange: (values: string[]) => void;
};

const toggle = (values: string[], value: string): string[] =>
  values.includes(value)
    ? values.filter((current) => current !== value)
    : [...values, value];

export function MultiSelect(props: MultiSelectProps) {
  const { label, emptyLabel, options, values, onChange } = props;
  const selected = options.filter(({ value }) => values.includes(value));
  const names = selected.map((option) => option.label).join(", ");

  return (
    <Dropdown
      label={label}
      isMultiple
      value={<span className="truncate">{names || emptyLabel}</span>}
    >
      {options.map((option) => (
        <OptionRow
          key={option.value}
          type="checkbox"
          option={option}
          checked={values.includes(option.value)}
          onChange={() => onChange(toggle(values, option.value))}
        />
      ))}
    </Dropdown>
  );
}
