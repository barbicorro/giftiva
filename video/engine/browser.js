import { existsSync } from "node:fs";

import { chromium } from "playwright";

const PREINSTALLED = "/opt/pw-browsers/chromium";

export const launch = () =>
  chromium.launch(
    existsSync(PREINSTALLED) ? { executablePath: PREINSTALLED } : {},
  );
