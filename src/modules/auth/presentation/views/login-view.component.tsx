import { invitationPath } from "@/modules/invitations";
import { APP_INTRO } from "@/shared/brand";
import { WrappedCard } from "@/shared/ui/layout/wrapped-card.component";

import { SIGN_UP_PATH } from "../../auth.routes";
import { LoginForm } from "../components/login-form.component";
import { SwitchLink } from "../components/switch-link.component";

const INVITED = "Entrá para aceptar la invitación";

/** Con una invitación, vuelve a ella después de entrar. */
export function LoginView({ invitation }: { invitation: string | null }) {
  return (
    <WrappedCard intro={invitation ? INVITED : APP_INTRO}>
      <LoginForm invitation={invitation} />
      <SwitchLink
        question="¿Primera vez acá?"
        label="Crear cuenta"
        href={invitation ? invitationPath(invitation) : SIGN_UP_PATH}
      />
    </WrappedCard>
  );
}
