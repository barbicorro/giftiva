"use client";

import { PeopleField, useCommonFriends } from "@/modules/users";
import { Checkbox } from "@/shared/ui/forms/checkbox.component";

import type { Gift } from "../../domain/gift.entity";
import type { ListContext } from "../describe-audience";
import { useAudience } from "../hooks/use-audience";
import { VisibilityField } from "./visibility-field.component";

type AudienceFieldsProps = ListContext & { gift: Gift | undefined };

/** Quién ve el regalo. La sorpresa existe solo en la lista de otra persona. */
export function AudienceFields({ gift, ...context }: AudienceFieldsProps) {
  const { owner, viewerId } = context;
  const friends = useCommonFriends(owner.id);
  const audience = useAudience(gift, context);
  const isMine = owner.id === viewerId;

  return (
    <div className="flex flex-col gap-3">
      {!isMine && (
        <Checkbox
          name="is_surprise"
          label="Es una sorpresa"
          hint={`${owner.name} no lo va a ver.`}
          checked={audience.isSurprise}
          onChange={(event) => audience.setIsSurprise(event.target.checked)}
        />
      )}
      <VisibilityField
        ownerName={isMine ? null : owner.name}
        value={audience.visibility}
        onChange={audience.setVisibility}
      />
      {audience.visibility === "chosen" && (
        <PeopleField
          name="viewer_ids"
          legend="Quiénes"
          friends={friends}
          ids={audience.viewerIds}
          onChange={audience.setViewerIds}
        />
      )}
      <p aria-live="polite" className="text-ink-soft">
        {audience.summary}
      </p>
    </div>
  );
}
