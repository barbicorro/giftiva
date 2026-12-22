import { normalizeText } from "@/shared/search/normalize-text";

import { LEISURE_ICONS } from "./groups/leisure";
import { LIVING_ICONS } from "./groups/living";
import { WORLD_ICONS } from "./groups/world";
import type { PresetIcon } from "./preset-icon";

export type { PresetIcon };

/** Los `name` se guardan en la base: no se pueden renombrar. */
export const PRESET_ICONS: readonly PresetIcon[] = [
  ...LEISURE_ICONS,
  ...LIVING_ICONS,
  ...WORLD_ICONS,
];

const BY_NAME = new Map(PRESET_ICONS.map((icon) => [icon.name, icon]));

export const findPresetIcon = (name: string): PresetIcon | undefined =>
  BY_NAME.get(name);

const SEARCHABLE = PRESET_ICONS.map((icon) => ({
  icon,
  text: normalizeText(`${icon.label} ${icon.keywords} ${icon.name}`),
}));

export function searchIcons(query: string): PresetIcon[] {
  const terms = normalizeText(query).split(/\s+/).filter(Boolean);
  return SEARCHABLE.filter(({ text }) =>
    terms.every((term) => text.includes(term)),
  ).map(({ icon }) => icon);
}
