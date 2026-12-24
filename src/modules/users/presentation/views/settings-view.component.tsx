"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { submitForm } from "@/shared/hooks/use-action-mutation";
import { themeOf, themeStyle } from "@/shared/theme/theme";
import { ButtonLink } from "@/shared/ui/actions/button-link.component";
import { FormActions } from "@/shared/ui/forms/form-actions.component";
import { Page } from "@/shared/ui/layout/page.component";

import { personPath } from "../../users.routes";
import { BirthdaySection } from "../components/birthday-section.component";
import {
  NameField,
  PaperSection,
  SettingsHeader,
  SizesSection,
} from "../components/settings-sections.component";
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
      onSubmit={submitForm(save, () => router.replace(personPath(viewerId)))}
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
          <div className="lg:col-span-2">
            <FormActions
              size="lg"
              error={save.error}
              isPending={save.isPending}
              cancel={
                <ButtonLink
                  replace
                  href={personPath(viewerId)}
                  variant="secondary"
                  size="lg"
                >
                  Cancelar
                </ButtonLink>
              }
            />
          </div>
        </div>
      </Page>
    </form>
  );
}
