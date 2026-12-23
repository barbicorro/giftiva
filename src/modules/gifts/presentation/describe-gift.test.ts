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
  price: null,
  photoPath: null,
  categoryId: null,
  addedBy,
  visibility: "friends",
  viewerIds: [],
  isSurprise: false,
  isFeatured: false,
});

const describeAs = (viewerId: string, addedBy: string | null) =>
  describeGift(gift(addedBy), { owner: people[0], viewerId, people });

describe("describeGift", () => {
  test("en mi lista edito todo y lo mío no lleva nota", () => {
    expect(describeAs("ana", "ana")).toMatchObject({
      canEdit: true,
      note: null,
    });
  });

  test("en mi lista veo quién anotó", () => {
    expect(describeAs("ana", "beto")).toMatchObject({
      canEdit: true,
      note: { text: "Lo anotó Beto", author: { id: "beto" } },
    });
  });

  test("en otra lista edito lo que anoté yo", () => {
    expect(describeAs("beto", "beto")).toMatchObject({
      canEdit: true,
      note: { text: "Lo anotaste vos" },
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
