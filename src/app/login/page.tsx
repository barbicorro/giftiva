import { LoginView } from "@/modules/auth";
import { INVITATION_PARAM } from "@/modules/auth/auth.routes";
import { parseInvitationCode } from "@/modules/invitations/invitations.module";

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const params = await searchParams;
  const invitation = parseInvitationCode(params[INVITATION_PARAM]);
  return <LoginView invitation={invitation.ok ? invitation.data : null} />;
}
