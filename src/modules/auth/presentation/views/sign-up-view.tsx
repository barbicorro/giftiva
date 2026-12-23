import { ButtonLink } from "@/shared/ui/actions/button-link";
import { WrappedCard } from "@/shared/ui/layout/wrapped-card";

import { HOME_PATH, invitedLoginPath } from "../../auth.routes";
import { SignUpForm } from "../components/sign-up-form";

type SignUpViewProps = { code: string; inviterName: string };

export function SignUpView({ code, inviterName }: SignUpViewProps) {
  return (
    <WrappedCard
      title="Giftiva"
      note={`${inviterName} te invitó. Creá tu cuenta y armá tu lista.`}
    >
      <SignUpForm invitation={code} />
      <ButtonLink
        href={invitedLoginPath(code)}
        variant="ghost"
        className="mt-2 w-full"
      >
        Ya tengo cuenta
      </ButtonLink>
    </WrappedCard>
  );
}

export function ExpiredInvitationView() {
  return (
    <WrappedCard
      title="Giftiva"
      note="Esta invitación ya no sirve: venció o alguien ya la usó. Pedí un link nuevo."
    >
      <ButtonLink href={HOME_PATH} variant="secondary" className="w-full">
        Ir a Giftiva
      </ButtonLink>
    </WrappedCard>
  );
}
