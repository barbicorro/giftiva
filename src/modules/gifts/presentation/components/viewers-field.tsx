"use client";

import { PersonAvatar, type ThemedUser } from "@/modules/users";

type ViewersFieldProps = {
  friends: ThemedUser[];
  ids: string[];
  onChange: (ids: string[]) => void;
};

/** A la vista y no en un desplegable: así se ve de una a quiénes se elige. */
export function ViewersField({ friends, ids, onChange }: ViewersFieldProps) {
  const toggle = (id: string, checked: boolean) =>
    onChange(checked ? [...ids, id] : ids.filter((other) => other !== id));

  return (
    <fieldset>
      <legend className="sr-only">Quiénes</legend>
      <UnknownViewers friends={friends} ids={ids} />
      {friends.length === 0 && (
        <p className="text-ink-soft">Todavía no hay nadie para elegir.</p>
      )}
      <div className="flex max-h-60 flex-wrap gap-2 overflow-y-auto">
        {friends.map((friend) => (
          <ViewerOption
            key={friend.id}
            friend={friend}
            checked={ids.includes(friend.id)}
            onToggle={(checked) => toggle(friend.id, checked)}
          />
        ))}
      </div>
    </fieldset>
  );
}

/** Los eligió otra persona y acá no se ven: sin esto, guardar los sacaría. */
function UnknownViewers({
  friends,
  ids,
}: Pick<ViewersFieldProps, "friends" | "ids">) {
  return ids
    .filter((id) => friends.every((friend) => friend.id !== id))
    .map((id) => <input key={id} type="hidden" name="viewer_ids" value={id} />);
}

type ViewerOptionProps = {
  friend: ThemedUser;
  checked: boolean;
  onToggle: (checked: boolean) => void;
};

function ViewerOption({ friend, checked, onToggle }: ViewerOptionProps) {
  return (
    <label className="relative flex min-h-11 max-w-full cursor-pointer items-center gap-2 rounded-full border-2 border-line py-1 pr-4 pl-1.5 font-semibold has-checked:border-paper has-checked:bg-paper-soft has-checked:text-paper has-focus-visible:outline-3 has-focus-visible:outline-ink">
      <input
        type="checkbox"
        name="viewer_ids"
        value={friend.id}
        checked={checked}
        onChange={(event) => onToggle(event.target.checked)}
        className="sr-only"
      />
      <PersonAvatar person={friend} />
      <span className="truncate">{friend.name}</span>
    </label>
  );
}
