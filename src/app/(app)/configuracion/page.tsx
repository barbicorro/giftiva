import { dehydrate, HydrationBoundary } from "@tanstack/react-query";

import { SignOutButton } from "@/modules/auth";
import { OwnCategoriesView } from "@/modules/categories";
import { SettingsView } from "@/modules/users";
import { getQueryClient } from "@/shared/providers/query-client";
import { buttonStyles } from "@/shared/ui/button";
import { PageTitle } from "@/shared/ui/page-title";
import { SettingsRow } from "@/shared/ui/settings-row";

import { prefetchCategories } from "../../_lib/prefetch";
import { requireViewer } from "../../_lib/viewer";

export default async function SettingsPage() {
  const { db, viewerId } = await requireViewer();
  const client = getQueryClient();
  await prefetchCategories(client, db);

  return (
    <div className="page-width py-7 lg:py-10">
      <div className="max-w-3xl">
        <div className="mb-6">
          <PageTitle>Ajustes</PageTitle>
        </div>
        <SettingsView viewerId={viewerId} />
        <SettingsRow
          id="categorias"
          title="Tus categorías"
          note="Las usan todos, pero solo vos podés cambiar las que creaste."
        >
          <HydrationBoundary state={dehydrate(client)}>
            <OwnCategoriesView viewerId={viewerId} />
          </HydrationBoundary>
        </SettingsRow>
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
