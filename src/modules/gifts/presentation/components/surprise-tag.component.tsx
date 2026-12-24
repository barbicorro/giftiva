import { PartyPopper } from "lucide-react";

import { Tag } from "@/shared/ui/display/tag.component";

export function SurpriseTag() {
  return (
    <Tag
      icon={<PartyPopper aria-hidden="true" className="size-3.5 flex-none" />}
    >
      Sorpresa
    </Tag>
  );
}
