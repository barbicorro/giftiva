import { PERSON_NAME_MAX_LENGTH } from "@/core/lib/forms/person-name";

import { PASSWORD_MIN_LENGTH } from "../../application/schemas/sign-up.schema";
import { signUpAction } from "../actions/auth.actions";
import { AuthForm, EmailField, KeptField, PasswordField } from "./auth-form";

export function SignUpForm({ invitation }: { invitation: string }) {
  return (
    <AuthForm
      action={signUpAction.bind(null, invitation)}
      submitLabel="Crear cuenta"
      pendingLabel="Creando…"
    >
      <KeptField
        label="Nombre"
        name="name"
        autoComplete="given-name"
        maxLength={PERSON_NAME_MAX_LENGTH}
      />
      <EmailField />
      <PasswordField
        autoComplete="new-password"
        minLength={PASSWORD_MIN_LENGTH}
      />
    </AuthForm>
  );
}
