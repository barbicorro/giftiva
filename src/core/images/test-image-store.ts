import { vi } from "vitest";

import { ok, type Result } from "@/core/result";

import type { ImageStore } from "./image-store.interface";

/** Un guardado de imágenes falso que registra lo que le piden. */
export const createTestImageStore = (
  uploaded: Result<string> = ok("nueva"),
) => ({
  upload: vi.fn<ImageStore["upload"]>(async () => uploaded),
  copy: vi.fn<ImageStore["copy"]>(async () => uploaded),
  remove: vi.fn<ImageStore["remove"]>(async () => {}),
  download: vi.fn<ImageStore["download"]>(async () => null),
});
