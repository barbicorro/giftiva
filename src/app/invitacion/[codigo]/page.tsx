import { redirect } from "next/navigation";

import { ROUTES } from "@/core/lib/routes";
import { getUserId } from "@/core/lib/supabase/query";
import { createServerSupabase } from "@/core/lib/supabase/server";
import { ExpiredInvitationView, SignUpView } from "@/modules/auth";
import { createInvitationsModule } from "@/modules/invitations/invitations.module";

export default async function InvitationPage({
  params,
}: PageProps<"/invitacion/[codigo]">) {
  const { codigo } = await params;
  const db = await createServerSupabase();
  if (await getUserId(db)) redirect(ROUTES.home);

  const invitation = await createInvitationsModule(db).findInvitation(codigo);
  if (!invitation) return <ExpiredInvitationView />;
  return <SignUpView code={codigo} inviterName={invitation.inviterName} />;
}
