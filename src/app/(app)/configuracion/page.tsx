import { SignOutButton } from "@/modules/auth";
import { SettingsView } from "@/modules/users";
import { buttonStyles } from "@/shared/ui/button";
import { PageTitle } from "@/shared/ui/page-title";
import { SettingsRow } from "@/shared/ui/settings-row";

import { requireViewer } from "../../_server/viewer";

export default async function SettingsPage() {
  const { viewerId } = await requireViewer();

  return (
    <div className="page-width py-7 lg:py-10">
      <div className="max-w-3xl">
        <div className="mb-6">
          <PageTitle>Ajustes</PageTitle>
        </div>
        <SettingsView viewerId={viewerId} />
        <SettingsRow
          id="cuenta"
          title="Cuenta"
          note="Cerrás la sesión solo en este dispositivo."
        >
          <SignOutButton className={buttonStyles({ variant: "secondary" })} />
        </SettingsRow>
      </div>
    </div>
  );
}
