import { Field, Input } from "@/shared/ui/forms/field";
import { PhotoPicker } from "@/shared/ui/forms/photo-picker";
import { SettingsRow } from "@/shared/ui/layout/settings-row";

import { PERSON_NAME_MAX_LENGTH } from "../../application/schemas/person-name.schema";
import { SIZE_MAX_LENGTH } from "../../application/schemas/settings.schema";
import { type Sizes, SIZES } from "../../domain/sizes";
import { SIZES_ANCHOR } from "../../users.routes";
import type { ThemedUser } from "../themed-user";
import { ColorPicker } from "./color-picker";

export function ProfileSection({ person }: { person: ThemedUser }) {
  return (
    <SettingsRow
      id="perfil"
      title="Perfil"
      note="Así te ven los demás en su inicio y en tu lista."
    >
      <div className="flex flex-col gap-6">
        <PhotoPicker
          name="avatar"
          label="Foto"
          currentPath={person.avatarPath}
          shape="circle"
        />
        <Field label="Nombre">
          <Input
            name="name"
            required
            maxLength={PERSON_NAME_MAX_LENGTH}
            autoComplete="given-name"
            defaultValue={person.name}
          />
        </Field>
      </div>
    </SettingsRow>
  );
}

type ColorSectionProps = { value: string; onChange: (id: string) => void };

export function ColorSection(props: ColorSectionProps) {
  return (
    <SettingsRow
      id="color"
      title="Color"
      note="El papel que envuelve tu lista."
    >
      <ColorPicker {...props} />
    </SettingsRow>
  );
}

export function SizesSection({ sizes }: { sizes: Sizes }) {
  return (
    <SettingsRow
      id={SIZES_ANCHOR}
      title="Talles"
      note="Completá los que quieras. Los que dejes vacíos no se muestran."
    >
      <div className="grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-3">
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
    </SettingsRow>
  );
}
