"use client";

import { type KeyboardEvent, useState } from "react";

import { Dropdown } from "./dropdown.component";
import { type Option, OptionRow } from "./option-row.component";

type SelectProps = {
  label: string;
  name: string;
  options: Option[];
  defaultValue: string;
  onChange?: (value: string) => void;
};

/** Elegir una opción dentro de un formulario. Muestra íconos, a diferencia del nativo. */
export function Select(props: SelectProps) {
  const { label, name, options, defaultValue, onChange } = props;
  const [value, setValue] = useState(defaultValue);

  function choose(next: string) {
    setValue(next);
    onChange?.(next);
  }

  const selected = options.find((option) => option.value === value);

  return (
    <fieldset className="min-w-0">
      <legend className="mb-1.5 font-bold">{label}</legend>
      <Dropdown label={label} value={<SelectedOption option={selected} />}>
        {(close) =>
          options.map((option) => (
            <OptionRow
              key={option.value}
              type="radio"
              name={name}
              option={option}
              checked={option.value === value}
              onChange={() => choose(option.value)}
              onKeyDown={(event) => closeOnEnter(event, close)}
              onPick={close}
            />
          ))
        }
      </Dropdown>
    </fieldset>
  );
}

function closeOnEnter(event: KeyboardEvent, close: () => void) {
  if (event.key !== "Enter") return;
  // Enter confirma la opción: no tiene que guardar el formulario.
  event.preventDefault();
  close();
}

function SelectedOption({ option }: { option: Option | undefined }) {
  return (
    <>
      {option?.icon}
      <span className="truncate">{option?.label}</span>
    </>
  );
}
