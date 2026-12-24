import { PERSON_NAME_MAX_LENGTH } from "@/modules/users";
import { RedirectForm } from "@/shared/ui/forms/redirect-form.component";

import { PASSWORD_MIN_LENGTH } from "../../domain/password";
import { signUpAction } from "../actions/auth.actions";
import { EmailField, KeptField, PasswordField } from "./auth-fields.component";

export function SignUpForm({ invitation }: { invitation: string | null }) {
  return (
    <RedirectForm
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
    </RedirectForm>
  );
}
