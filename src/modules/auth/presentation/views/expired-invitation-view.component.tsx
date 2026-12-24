import { ButtonLink } from "@/shared/ui/actions/button-link.component";
import { WrappedCard } from "@/shared/ui/layout/wrapped-card.component";

import { HOME_PATH, LOGIN_PATH, SIGN_UP_PATH } from "../../auth.routes";
import { SwitchLink } from "../components/switch-link.component";

const TITLE = "¡Llegaste tarde!";
const EXPIRED = "Esta invitación venció o ya fue utilizada.";

export function ExpiredInvitationView({ signedIn }: { signedIn: boolean }) {
  return signedIn ? <ExpiredForMember /> : <ExpiredForGuest />;
}

function ExpiredForMember() {
  return (
    <WrappedCard title={TITLE} note={`${EXPIRED} Pedí un link nuevo.`}>
      <ButtonLink href={HOME_PATH} size="lg" className="w-full">
        Ir a Giftiva
      </ButtonLink>
    </WrappedCard>
  );
}

function ExpiredForGuest() {
  return (
    <WrappedCard
      title={TITLE}
      note={`${EXPIRED} Creá tu cuenta y armá tu propia lista.`}
    >
      <ButtonLink href={SIGN_UP_PATH} size="lg" className="w-full">
        Crear cuenta
      </ButtonLink>
      <SwitchLink
        question="¿Ya tenés cuenta?"
        label="Entrar"
        href={LOGIN_PATH}
      />
    </WrappedCard>
  );
}
