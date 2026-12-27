import { expect, test } from "vitest";

import { isPublicAddress } from "./is-public-address";

test.each(["8.8.8.8", "172.32.0.1", "2606:4700::1111", "2800:3f0:4002::1"])(
  "%s es pública",
  (address) => {
    expect(isPublicAddress(address)).toBe(true);
  },
);

test.each([
  "0.0.0.0",
  "10.1.2.3",
  "100.64.0.1",
  "127.0.0.1",
  "169.254.169.254",
  "172.31.255.255",
  "192.168.0.1",
  "224.0.0.1",
  "255.255.255.255",
  "::",
  "::1",
  "::ffff:127.0.0.1",
  "64:ff9b::7f00:1",
  "fd00::1",
  "fe80::1",
  "2001:db8::1",
  "2002:7f00:1::",
  "tienda.com",
  "",
])("%j no es pública", (address) => {
  expect(isPublicAddress(address)).toBe(false);
});
