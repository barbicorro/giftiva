import { join } from "node:path";

export const ROOT = join(import.meta.dirname, "..");
export const TAKES = join(ROOT, "takes");
export const OUT = join(ROOT, "out");
