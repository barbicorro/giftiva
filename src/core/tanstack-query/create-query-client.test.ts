import { expect, test, vi } from "vitest";

import { ApiError } from "@/core/tanstack-query/api-error";

import { createQueryClient } from "./create-query-client";

async function attemptsWith(error: Error): Promise<number> {
  const client = createQueryClient();
  const queryFn = vi.fn<() => Promise<never>>().mockRejectedValue(error);
  const retry = client.getDefaultOptions().queries?.retry;
  const query = { queryKey: [error.message], queryFn, retry, retryDelay: 0 };
  await expect(client.fetchQuery(query)).rejects.toThrow(error.message);
  return queryFn.mock.calls.length;
}

test("no insiste cuando la sesión venció", async () => {
  expect(await attemptsWith(new ApiError("/api/gifts", 401))).toBe(1);
});

test("insiste cuando falla el servidor o la conexión", async () => {
  expect(await attemptsWith(new ApiError("/api/gifts", 500))).toBe(3);
  expect(await attemptsWith(new TypeError("Failed to fetch"))).toBe(3);
});
