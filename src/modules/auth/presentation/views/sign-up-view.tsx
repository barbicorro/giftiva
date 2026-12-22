import { ButtonLink } from "@/shared/ui/actions/button-link";

import { LOGIN_PATH } from "../../auth.routes";
import { AuthCard } from "../components/auth-card";
import { SignUpForm } from "../components/sign-up-form";

type SignUpViewProps = { code: string; inviterName: string };

export function SignUpView({ code, inviterName }: SignUpViewProps) {
  return (
    <AuthCard
      title="Giftiva"
      note={`${inviterName} te invitó. Creá tu cuenta y armá tu lista.`}
    >
      <SignUpForm invitation={code} />
    </AuthCard>
  );
}

export function ExpiredInvitationView() {
  return (
    <AuthCard
      title="Giftiva"
      note="Esta invitación ya no sirve: venció o alguien ya la usó. Pedí un link nuevo."
    >
      <ButtonLink href={LOGIN_PATH} variant="secondary" className="w-full">
        Ya tengo cuenta
      </ButtonLink>
    </AuthCard>
  );
}
