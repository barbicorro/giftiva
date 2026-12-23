"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import {
  type ActionMutation,
  submitForm,
} from "@/shared/hooks/use-action-mutation";
import { themeOf, themeStyle } from "@/shared/theme/theme";
import { Button } from "@/shared/ui/actions/button";
import { ButtonLink } from "@/shared/ui/actions/button-link";
import { FormError } from "@/shared/ui/forms/form-error";
import { Page } from "@/shared/ui/layout/page";

import { personPath } from "../../users.routes";
import { BirthdaySection } from "../components/birthday-section";
import {
  NameField,
  PaperSection,
  SettingsHeader,
  SizesSection,
} from "../components/settings-sections";
import { usePerson } from "../hooks/use-person";
import { useSaveSettings } from "../hooks/use-save-settings";

export function SettingsView({ viewerId }: { viewerId: string }) {
  const me = usePerson(viewerId);
  const router = useRouter();
  const save = useSaveSettings();
  const [color, setColor] = useState(me.theme.id);
  const [pattern, setPattern] = useState(me.pattern);
  const theme = themeOf({ color, pattern }, 0);

  return (
    <form
      onSubmit={submitForm(save, () => router.push(personPath(viewerId)))}
      style={themeStyle(theme)}
    >
      <input type="hidden" name="pattern" value={pattern ?? ""} />
      <SettingsHeader person={{ ...me, theme }} />
      <Page>
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-2 lg:grid-rows-[auto_auto_1fr]">
          <NameField name={me.name} />
          <PaperSection
            theme={theme}
            onColor={setColor}
            onPattern={setPattern}
          />
          <BirthdaySection birthday={me.birthday} />
          <SizesSection sizes={me.sizes} />
          <SettingsActions save={save} cancelPath={personPath(viewerId)} />
        </div>
      </Page>
    </form>
  );
}

type SettingsActionsProps = {
  save: ActionMutation<FormData>;
  cancelPath: string;
};

function SettingsActions({ save, cancelPath }: SettingsActionsProps) {
  const { error, isPending } = save;

  return (
    <div className="flex flex-col gap-3 lg:col-span-2">
      <FormError message={error} />
      <div className="grid grid-cols-2 gap-3 sm:flex">
        <ButtonLink href={cancelPath} variant="secondary" size="lg">
          Cancelar
        </ButtonLink>
        <Button type="submit" size="lg" disabled={isPending}>
          {isPending ? "Guardando…" : "Guardar"}
        </Button>
      </div>
    </div>
  );
}
