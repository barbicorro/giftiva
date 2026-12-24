import { describe, expect, test } from "vitest";

import type { ThemedUser } from "@/modules/users";
import { THEMES } from "@/shared/theme/theme";

import type { Gift } from "../domain/gift.entity";
import { describeGift } from "./describe-gift";

const person = (id: string, name: string): ThemedUser => ({
  id,
  name,
  color: null,
  pattern: null,
  about: null,
  avatarPath: null,
  sizes: { top: null, pants: null, shoes: null },
  birthday: null,
  theme: THEMES[0],
});

const people = [person("ana", "Ana"), person("beto", "Beto")];

const gift = (addedBy: string | null): Gift => ({
  id: "g1",
  createdAt: "2026-12-22T21:00:00Z",
  name: "Libro",
  url: null,
  reason: null,
  price: 5000,
  photoPath: null,
  categoryId: null,
  addedBy,
  visibility: "friends",
  viewerIds: [],
  isSurprise: false,
  isFeatured: false,
  isClaimed: false,
  claimedBy: null,
  receivedAs: null,
  receivedAt: null,
});

const describeAs = (viewerId: string, addedBy: string | null) =>
  describeGift(gift(addedBy), { owner: people[0], viewerId, people });

const claimAs = (viewerId: string, claimedBy: string | null) =>
  describeGift(
    { ...gift("ana"), isClaimed: claimedBy !== null, claimedBy },
    { owner: people[0], viewerId, people },
  );

describe("quién lo regala", () => {
  test.each([
    ["libre", null, { claim: { kind: "free" }, price: 5000 }],
    ["mío", "beto", { claim: { kind: "mine" }, price: 5000 }],
    [
      "de alguien que no conozco",
      "caro",
      {
        claim: { kind: "taken", by: undefined },
        price: null,
      },
    ],
  ])("%s", (_name, claimedBy, expected) => {
    expect(claimAs("beto", claimedBy)).toMatchObject(expected);
  });

  test("en mi lista no se dice nada si nadie lo regala", () => {
    expect(claimAs("ana", null)).toMatchObject({ claim: null, price: 5000 });
  });

  test("en mi lista se avisa, sin decir quién y con el precio", () => {
    const described = describeGift(
      { ...gift("ana"), isClaimed: true },
      { owner: people[0], viewerId: "ana", people },
    );
    expect(described).toMatchObject({
      claim: { kind: "promised" },
      price: 5000,
    });
  });
});

const boughtAs = (viewerId: string, claimedBy: string | null) =>
  describeGift(
    {
      ...gift("ana"),
      receivedAs: "purchase",
      isClaimed: claimedBy !== null,
      claimedBy,
    },
    { owner: people[0], viewerId, people },
  );

describe("lo que ya tiene", () => {
  test("lo ve distinto el dueño", () => {
    expect(boughtAs("ana", null).claim).toMatchObject({ isOwner: true });
    expect(boughtAs("beto", null)).toMatchObject({
      claim: { kind: "received", as: "purchase", isOwner: false },
      price: 5000,
    });
  });

  test("solo quien lo iba a regalar se puede arrepentir", () => {
    expect(boughtAs("beto", "beto").claim).toMatchObject({
      canRelease: true,
    });
    expect(boughtAs("beto", "caro")).toMatchObject({
      claim: { canRelease: false },
      price: null,
    });
  });
});

test.each([
  ["lo ven todos", { visibility: "friends" }, null],
  ["lo ven algunos", { visibility: "chosen" }, "Lo ven vos y Beto"],
  [
    "lo ven algunos y ya lo regalan",
    { visibility: "chosen", isClaimed: true },
    "Lo ven vos y Beto",
  ],
] as const)("quién lo ve, si %s", (_name, changes, text) => {
  const described = describeGift(
    { ...gift("ana"), viewerIds: ["beto"], ...changes },
    { owner: people[0], viewerId: "ana", people },
  );
  expect(described.audience?.text ?? null).toBe(text);
});

test("lo que copio no trae el motivo, ni el precio si ya lo regalan", () => {
  const template = {
    name: "Libro",
    url: null,
    price: 5000,
    photoPath: null,
    categoryId: null,
  };
  expect(claimAs("beto", null).copy).toEqual(template);
  expect(claimAs("beto", "caro").copy?.price).toBeNull();
  expect(claimAs("ana", null).copy).toBeNull();
});

describe("describeGift", () => {
  test("en mi lista edito todo y lo mío no lleva nota", () => {
    expect(describeAs("ana", "ana")).toMatchObject({
      canEdit: true,
      note: null,
    });
  });

  test("en mi lista veo quién lo agregó", () => {
    expect(describeAs("ana", "beto")).toMatchObject({
      canEdit: true,
      note: { text: "Lo agregó Beto", author: { id: "beto" } },
    });
  });

  test("en otra lista edito lo que agregué yo", () => {
    expect(describeAs("beto", "beto")).toMatchObject({
      canEdit: true,
      note: { text: "Lo agregaste vos" },
    });
  });

  test("en otra lista no edito lo ajeno", () => {
    expect(describeAs("beto", "ana")).toMatchObject({
      canEdit: false,
      note: null,
    });
  });

  test("sin autor no hay nota ni permiso", () => {
    expect(describeAs("beto", null)).toMatchObject({
      canEdit: false,
      note: null,
    });
  });
});
