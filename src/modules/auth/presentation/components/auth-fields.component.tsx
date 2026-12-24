"use client";

import { Eye, EyeOff } from "lucide-react";
import { type ComponentProps, useState } from "react";

import { IconButton } from "@/shared/ui/actions/icon-button.component";
import { Field, Input } from "@/shared/ui/forms/field.component";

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
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="relative">
      <Field label="Contraseña">
        <Input
          name="password"
          type={isVisible ? "text" : "password"}
          required
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          className="pr-13"
          {...props}
        />
      </Field>
      {/* Afuera del `label`, para que no se lea como parte de su nombre. */}
      <IconButton
        label={isVisible ? "Ocultar la contraseña" : "Ver la contraseña"}
        icon={isVisible ? EyeOff : Eye}
        onClick={() => setIsVisible(!isVisible)}
        className="absolute right-1 bottom-1 text-ink-soft"
      />
    </div>
  );
}
