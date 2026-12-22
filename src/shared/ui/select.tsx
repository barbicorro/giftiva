"use client";

import { Plus } from "lucide-react";
import { type KeyboardEvent, type MouseEvent, useState } from "react";

import { Button } from "./button";
import { Dropdown } from "./dropdown";
import { type Option, OptionRow } from "./option-row";

type SelectProps = {
  label: string;
  name: string;
  options: Option[];
  defaultValue: string;
  /** Algo más al final de la lista, por ejemplo para crear una opción. */
  action?: { label: string; onClick: (event: MouseEvent) => void };
};

/** Elegir una opción dentro de un formulario. Muestra íconos, a diferencia del nativo. */
export function Select(props: SelectProps) {
  const { label, name, options, defaultValue, action } = props;
  const [value, setValue] = useState(defaultValue);
  const selected = options.find((option) => option.value === value);

  return (
    <fieldset className="min-w-0">
      <legend className="mb-1.5 font-bold">{label}</legend>
      <Dropdown label={label} value={<SelectedOption option={selected} />}>
        {(close) => (
          <>
            {options.map((option) => (
              <OptionRow
                key={option.value}
                type="radio"
                name={name}
                option={option}
                checked={option.value === value}
                onChange={() => setValue(option.value)}
                onKeyDown={(event) => closeOnEnter(event, close)}
                // Las flechas también disparan `click`, pero sin puntero.
                onClick={({ detail }) => detail > 0 && close()}
              />
            ))}
            {action && (
              <Button
                variant="ghost"
                className="w-full justify-start px-2.5 text-paper"
                onClick={(event) => {
                  action.onClick(event);
                  close();
                }}
              >
                <Plus aria-hidden="true" className="size-5" />
                {action.label}
              </Button>
            )}
          </>
        )}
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
