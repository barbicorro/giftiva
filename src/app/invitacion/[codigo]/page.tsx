import { redirect } from "next/navigation";

import { getUserId } from "@/core/supabase/get-user-id";
import { createServerSupabase } from "@/core/supabase/server";
import { ExpiredInvitationView, SignUpView } from "@/modules/auth";
import { HOME_PATH } from "@/modules/auth/auth.routes";
import { createInvitationsModule } from "@/modules/invitations/invitations.module";

export default async function InvitationPage({
  params,
}: PageProps<"/invitacion/[codigo]">) {
  const { codigo } = await params;
  const db = await createServerSupabase();
  if (await getUserId(db)) redirect(HOME_PATH);

  const invitation = await createInvitationsModule(db).findInvitation(codigo);
  if (!invitation) return <ExpiredInvitationView />;
  return <SignUpView code={codigo} inviterName={invitation.inviterName} />;
}
