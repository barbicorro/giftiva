import type { ThemedUser } from "@/modules/users";

import type { Gift } from "../domain/gift.entity";

export type ListContext = {
  owner: ThemedUser;
  viewerId: string;
  people: ThemedUser[];
};

type Audience = Pick<
  Gift,
  "visibility" | "viewerIds" | "isSurprise" | "addedBy"
>;

const SHOWN_MAX = 4;

const list = new Intl.ListFormat("es", { type: "conjunction" });

function everyFriend(isSurprise: boolean, context: ListContext): string {
  const { owner, viewerId } = context;
  if (owner.id === viewerId) return "Lo ven todos tus gifters";
  return isSurprise
    ? `Lo ven los gifters de ${owner.name}, pero ${owner.name} no`
    : `Lo ven ${owner.name} y todos sus gifters`;
}

/** Quiénes lo ven además de quien mira. */
function otherViewers(audience: Audience, context: ListContext): Set<string> {
  const { visibility, viewerIds, isSurprise, addedBy } = audience;
  const { owner, viewerId, people } = context;
  const ids = new Set(visibility === "chosen" ? viewerIds : []);
  if (addedBy) ids.add(addedBy);
  if (!isSurprise) ids.add(owner.id);
  ids.delete(viewerId);
  if (owner.id !== viewerId) return ids;
  // El dueño conoce a todos sus amigos: quien falta dejó de serlo y no lo ve.
  return new Set(
    people.filter((person) => ids.has(person.id)).map(({ id }) => id),
  );
}

export type Viewers = {
  /** Quien mira va primero. */
  people: ThemedUser[];
  /** Los que no entran, y los que quien mira no conoce. */
  hidden: number;
};

/** Quiénes ven un regalo que no es para todos los amigos. */
export function viewersOf(audience: Audience, context: ListContext): Viewers {
  const others = otherViewers(audience, context);
  const { people, viewerId } = context;
  const shown = [
    ...people.filter(({ id }) => id === viewerId),
    ...people.filter(({ id }) => others.has(id)),
  ].slice(0, SHOWN_MAX);
  return { people: shown, hidden: others.size + 1 - shown.length };
}

/** Dice con nombres quién ve un regalo, desde el lado de quien mira. */
export function describeAudience(
  audience: Audience,
  context: ListContext,
): string {
  if (audience.visibility === "friends") {
    return everyFriend(audience.isSurprise, context);
  }
  const { people, hidden } = viewersOf(audience, context);
  if (people.length + hidden === 1) return "Lo ves solo vos";

  const names = people.map(({ id, name }) =>
    id === context.viewerId ? "vos" : name,
  );
  return `Lo ven ${list.format(hidden > 0 ? [...names, `${hidden} más`] : names)}`;
}
