import type { LucideIcon } from "lucide-react";

export type PresetIcon = {
  name: string;
  label: string;
  keywords: string;
  Icon: LucideIcon;
};

export const preset = (
  name: string,
  label: string,
  keywords: string,
  Icon: LucideIcon,
): PresetIcon => ({ name, label, keywords, Icon });
