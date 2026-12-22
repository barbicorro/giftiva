"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { submitForm } from "@/shared/hooks/use-action-mutation";
import { themeOf, themeStyle } from "@/shared/theme/theme";
import { Button } from "@/shared/ui/actions/button";
import { FormError } from "@/shared/ui/forms/form-error";

import { personPath } from "../../users.routes";
import {
  ColorSection,
  ProfileSection,
  SizesSection,
} from "../components/settings-sections";
import { usePerson } from "../hooks/use-person";
import { useSaveSettings } from "../hooks/use-save-settings";

export function SettingsView({ viewerId }: { viewerId: string }) {
  const me = usePerson(viewerId);
  const router = useRouter();
  const save = useSaveSettings();
  const { error, isPending } = save;
  const [color, setColor] = useState(me.theme.id);
  const theme = themeOf(color, 0);

  return (
    <form
      onSubmit={submitForm(save, () => router.push(personPath(viewerId)))}
      style={themeStyle(theme)}
    >
      <ProfileSection person={{ ...me, theme }} />
      <ColorSection value={color} onChange={setColor} />
      <SizesSection sizes={me.sizes} />
      <div className="flex flex-col gap-3 border-t border-line/30 py-6 sm:items-end">
        <FormError message={error} />
        <Button
          type="submit"
          size="lg"
          className="w-full sm:w-auto"
          disabled={isPending}
        >
          {isPending ? "Guardando…" : "Guardar cambios"}
        </Button>
      </div>
    </form>
  );
}
