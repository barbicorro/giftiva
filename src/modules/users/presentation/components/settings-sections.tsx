import type { PatternId } from "@/shared/theme/patterns";
import type { Theme } from "@/shared/theme/theme";
import { PaperBanner } from "@/shared/ui/artwork/paper-banner";
import { Field, Input } from "@/shared/ui/forms/field";
import { PhotoPicker } from "@/shared/ui/forms/photo-picker";
import { PageTitle } from "@/shared/ui/layout/page-title";

import { PERSON_NAME_MAX_LENGTH } from "../../application/schemas/person-name.schema";
import { SIZE_MAX_LENGTH } from "../../application/schemas/settings.schema";
import { type Sizes, SIZES } from "../../domain/sizes";
import { SIZES_ANCHOR } from "../../users.routes";
import type { ThemedUser } from "../themed-user";
import { ColorPicker } from "./color-picker";
import { PatternPicker } from "./pattern-picker";
import { SettingsGroup } from "./settings-group";

/** Igual que el encabezado de la lista, así se ve cómo va a quedar. */
export function SettingsHeader({ person }: { person: ThemedUser }) {
  return (
    <header>
      <PaperBanner theme={person.theme} />
      <div className="page-width">
        <div className="relative -mt-12">
          <PhotoPicker
            name="avatar"
            label="Foto"
            currentPath={person.avatarPath}
            shape="circle"
          />
        </div>
        <div className="mt-4">
          <PageTitle>Editar perfil</PageTitle>
        </div>
      </div>
    </header>
  );
}

export function NameField({ name }: { name: string }) {
  return (
    <Field label="Nombre">
      <Input
        name="name"
        required
        maxLength={PERSON_NAME_MAX_LENGTH}
        autoComplete="given-name"
        defaultValue={name}
      />
    </Field>
  );
}

type PaperSectionProps = {
  theme: Theme;
  onColor: (id: string) => void;
  onPattern: (id: PatternId) => void;
};

export function PaperSection(props: PaperSectionProps) {
  const { theme, onColor, onPattern } = props;

  return (
    <SettingsGroup title="Tu papel" className="lg:row-span-3">
      <div className="flex flex-col gap-7">
        <ColorPicker value={theme.id} onChange={onColor} />
        <PatternPicker theme={theme} onChange={onPattern} />
      </div>
    </SettingsGroup>
  );
}

export function SizesSection({ sizes }: { sizes: Sizes }) {
  return (
    <SettingsGroup id={SIZES_ANCHOR} title="Talles">
      <div className="grid grid-cols-3 gap-3">
        {SIZES.map(({ key, label }) => (
          <Field key={key} label={label}>
            <Input
              name={`size_${key}`}
              maxLength={SIZE_MAX_LENGTH}
              autoComplete="off"
              defaultValue={sizes[key] ?? ""}
            />
          </Field>
        ))}
      </div>
    </SettingsGroup>
  );
}
