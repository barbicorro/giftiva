import { APP_NAME } from "@/shared/brand";
import { ButtonLink } from "@/shared/ui/actions/button-link.component";
import { WrappedCard } from "@/shared/ui/layout/wrapped-card.component";

import { HOME_PATH, LOGIN_PATH, SIGN_UP_PATH } from "../../auth.routes";
import { SwitchLink } from "../components/switch-link.component";

const EXPIRED = "Esta invitación ya no es válida";

export function ExpiredInvitationView({ signedIn }: { signedIn: boolean }) {
  return signedIn ? <ExpiredForMember /> : <ExpiredForGuest />;
}

function ExpiredForMember() {
  return (
    <WrappedCard intro={EXPIRED}>
      <ButtonLink href={HOME_PATH} size="lg" className="w-full">
        Ir a {APP_NAME}
      </ButtonLink>
    </WrappedCard>
  );
}

function ExpiredForGuest() {
  return (
    <WrappedCard intro={EXPIRED}>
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
