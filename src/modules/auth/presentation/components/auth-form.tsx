"use client";

import {
  type ComponentProps,
  type ReactNode,
  useActionState,
  useState,
} from "react";

import { Button } from "@/shared/ui/actions/button";
import { Field, Input } from "@/shared/ui/forms/field";
import { FormError } from "@/shared/ui/forms/form-error";

type AuthFormProps = {
  /** Devuelve el error, o entra y cambia de página. */
  action: (previous: string | null, form: FormData) => Promise<string | null>;
  submitLabel: string;
  pendingLabel: string;
  children: ReactNode;
};

export function AuthForm(props: AuthFormProps) {
  const { submitLabel, pendingLabel, children } = props;
  const [error, action, pending] = useActionState(props.action, null);

  return (
    <form action={action} className="flex flex-col gap-4">
      {children}
      <FormError message={error} />
      <Button type="submit" size="lg" className="mt-1.5" disabled={pending}>
        {pending ? pendingLabel : submitLabel}
      </Button>
    </form>
  );
}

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
