import { invitationPath } from "@/modules/invitations";
import { WrappedCard } from "@/shared/ui/layout/wrapped-card.component";

import { SIGN_UP_PATH } from "../../auth.routes";
import { LoginForm } from "../components/login-form.component";
import { SwitchLink } from "../components/switch-link.component";

const WELCOME = {
  title: "Regalá mejor. Recibí lo que querés.",
  note: "Armá tu lista y compartila con tus gifters.",
};

const INVITED = {
  title: "Tenés una invitación.",
  note: "Entrá para aceptarla.",
};

/** Con una invitación, vuelve a ella después de entrar. */
export function LoginView({ invitation }: { invitation: string | null }) {
  return (
    <WrappedCard {...(invitation ? INVITED : WELCOME)}>
      <LoginForm invitation={invitation} />
      <SwitchLink
        question="¿Primera vez en Giftiva?"
        label="Crear cuenta"
        href={invitation ? invitationPath(invitation) : SIGN_UP_PATH}
      />
    </WrappedCard>
  );
}
