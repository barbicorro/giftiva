import { expect, test } from "vitest";

import { navItems } from "./nav-items";

const currentAt = (pathname: string) =>
  navItems("ana", pathname)
    .filter(({ isCurrent }) => isCurrent)
    .map(({ label }) => label);

test.each([
  ["/", ["Inicio"]],
  ["/personas", ["Gifters"]],
  ["/personas/beto", ["Gifters"]],
  ["/personas/ana", ["Mi lista"]],
  ["/por-regalar", ["Por regalar"]],
  ["/configuracion", []],
])("en %s marca %j", (pathname, labels) => {
  expect(currentAt(pathname)).toEqual(labels);
});
