"use client";

import { type ComponentProps, type ReactNode, useState } from "react";

import { cx } from "@/shared/styles/cx";

// 16px o más: con menos, el iPhone hace zoom al tocar el campo.
const CONTROL =
  "w-full min-h-13 rounded-control border-2 border-line bg-white px-4 py-3 text-base font-normal text-ink hover:border-ink-soft focus:border-ink focus:outline-2 focus:outline-offset-0 focus:outline-ink disabled:opacity-60";

type FieldProps = {
  label: string;
  optional?: boolean;
  children: ReactNode;
};

export function Field({ label, optional, children }: FieldProps) {
  return (
    <label className="flex min-w-0 flex-col gap-1.5 font-bold">
      <span>
        {label}
        {optional && <span className="font-normal"> (opcional)</span>}
      </span>
      {children}
    </label>
  );
}

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cx(CONTROL, className)} {...props} />;
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea className={cx(CONTROL, "resize-none", className)} {...props} />
  );
}

type CountedTextareaProps = ComponentProps<"textarea"> & { maxLength: number };

export function CountedTextarea({ onChange, ...props }: CountedTextareaProps) {
  const [typed, setTyped] = useState(String(props.defaultValue ?? "").length);
  const length = typeof props.value === "string" ? props.value.length : typed;

  return (
    <span className="flex flex-col gap-1.5">
      <Textarea
        {...props}
        onChange={(event) => {
          setTyped(event.target.value.length);
          onChange?.(event);
        }}
      />
      <span
        aria-hidden="true"
        className="self-end text-sm font-normal text-ink-soft"
      >
        {length} de {props.maxLength}
      </span>
    </span>
  );
}
