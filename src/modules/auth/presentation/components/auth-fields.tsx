"use client";

import { type ComponentProps, useState } from "react";

import { Field, Input } from "@/shared/ui/forms/field";

type AuthFieldProps = ComponentProps<typeof Input> & { label: string };

/** Controlado, para que lo escrito no se borre si algo está mal. */
export function KeptField({ label, ...input }: AuthFieldProps) {
  const [value, setValue] = useState("");

  return (
    <Field label={label}>
      <Input
        required
        value={value}
        onChange={(event) => setValue(event.target.value)}
        {...input}
      />
    </Field>
  );
}

export function EmailField() {
  return (
    <KeptField label="Email" name="email" type="email" autoComplete="email" />
  );
}

export function PasswordField(props: ComponentProps<typeof Input>) {
  return (
    <Field label="Contraseña">
      <Input name="password" type="password" required {...props} />
    </Field>
  );
}
