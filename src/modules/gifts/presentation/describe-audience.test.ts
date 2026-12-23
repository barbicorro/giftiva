import { expect, test } from "vitest";

import type { ThemedUser } from "@/modules/users";
import { THEMES } from "@/shared/theme/theme";

import type { Gift } from "../domain/gift.entity";
import { describeAudience, viewersOf } from "./describe-audience";

const person = (name: string): ThemedUser => ({
  id: name.toLowerCase(),
  name,
  color: null,
  pattern: null,
  about: null,
  avatarPath: null,
  sizes: { top: null, pants: null, shoes: null },
  birthday: null,
  theme: THEMES[0],
});

const people = ["Ana", "Beto", "Carla", "Dani", "Eva"].map(person);

const describeFor = (viewerId: string, values: Partial<Gift>) =>
  describeAudience(
    {
      visibility: "chosen",
      viewerIds: [],
      isSurprise: false,
      addedBy: "ana",
      ...values,
    },
    { owner: people[0], viewerId, people },
  );

test.each<[string, Partial<Gift>, string]>([
  ["ana", { visibility: "friends" }, "Lo ven todos tus gifters"],
  ["beto", { visibility: "friends" }, "Lo ven Ana y todos sus gifters"],
  [
    "beto",
    { visibility: "friends", isSurprise: true, addedBy: "beto" },
    "Lo ven los gifters de Ana, pero Ana no",
  ],
  ["ana", { visibility: "private" }, "Lo ves solo vos"],
  ["ana", { visibility: "private", addedBy: "beto" }, "Lo ven vos y Beto"],
  [
    "beto",
    { visibility: "private", isSurprise: true, addedBy: "beto" },
    "Lo ves solo vos",
  ],
  ["ana", { viewerIds: ["carla", "dani"] }, "Lo ven vos, Carla y Dani"],
  [
    "beto",
    { viewerIds: ["carla"], isSurprise: true, addedBy: "beto" },
    "Lo ven vos y Carla",
  ],
  [
    "carla",
    { viewerIds: ["carla"], isSurprise: true, addedBy: "beto" },
    "Lo ven vos y Beto",
  ],
])("para %s, %j dice quiénes", (viewerId, values, text) => {
  expect(describeFor(viewerId, values)).toBe(text);
});

test("con muchos nombra a algunos, y cuenta a los que no conoce", () => {
  expect(
    describeFor("beto", {
      viewerIds: ["beto", "carla", "dani", "eva", "desconocida"],
    }),
  ).toBe("Lo ven vos, Ana, Carla, Dani y 2 más");
});

test("al dueño no le cuenta a quien dejó de ser su amigo", () => {
  expect(describeFor("ana", { viewerIds: ["beto", "ex"] })).toBe(
    "Lo ven vos y Beto",
  );
});

test("los avatares van con quien mira primero, y el resto se cuenta", () => {
  const audience = {
    visibility: "chosen" as const,
    viewerIds: ["ana", "beto", "carla", "dani", "eva"],
    isSurprise: false,
    addedBy: "eva",
  };
  const context = { owner: people[0], viewerId: "eva", people };
  const { people: shown, hidden } = viewersOf(audience, context);
  expect(shown.map(({ id }) => id)).toEqual(["eva", "ana", "beto", "carla"]);
  expect(hidden).toBe(1);
});
