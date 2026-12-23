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

const NAMES_MAX = 4;

const list = new Intl.ListFormat("es", { type: "conjunction" });

function everyFriend(isSurprise: boolean, context: ListContext): string {
  const { owner, viewerId } = context;
  if (owner.id === viewerId) return "Lo ven todos tus amigos";
  return isSurprise
    ? `Lo ven los amigos de ${owner.name}, pero ${owner.name} no`
    : `Lo ven ${owner.name} y todos sus amigos`;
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

/** Dice con nombres quién ve un regalo, desde el lado de quien mira. */
export function describeAudience(
  audience: Audience,
  context: ListContext,
): string {
  if (audience.visibility === "friends") {
    return everyFriend(audience.isSurprise, context);
  }
  const others = otherViewers(audience, context);
  if (others.size === 0) return "Lo ves solo vos";

  const names = context.people.filter(({ id }) => others.has(id));
  const shown = ["vos", ...names.map(({ name }) => name)].slice(0, NAMES_MAX);
  // También cuenta a quien no es amigo de quien mira, que no tiene nombre acá.
  const hidden = others.size + 1 - shown.length;
  return `Lo ven ${list.format(hidden > 0 ? [...shown, `${hidden} más`] : shown)}`;
}
