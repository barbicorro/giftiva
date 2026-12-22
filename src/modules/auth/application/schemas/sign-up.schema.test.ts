import { expect, test } from "vitest";

import { parseSignUp } from "./sign-up.schema";

const VALID = {
  name: " Carla ",
  email: " carla@example.com ",
  password: "12345678",
};

function parse(values: Partial<typeof VALID>) {
  const form = new FormData();
  for (const [key, value] of Object.entries({ ...VALID, ...values })) {
    form.set(key, value);
  }
  return parseSignUp("code", form);
}

test("recorta el nombre y el email, y no toca la contraseña", () => {
  expect(parse({ password: " 1234567 " })).toEqual({
    ok: true,
    data: {
      name: "Carla",
      email: "carla@example.com",
      password: " 1234567 ",
      invitation: "code",
    },
  });
});

test.each([{ name: " " }, { email: "carla" }, { password: "1234567" }])(
  "rechaza %j",
  (values) => {
    expect(parse(values).ok).toBe(false);
  },
);
