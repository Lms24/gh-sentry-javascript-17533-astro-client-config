import * as Sentry from "@sentry/astro";

import { loadEnv } from "vite";

// This doesn't work in client code:
const { SENTRY_DSN } = loadEnv(process.env.NODE_ENV || "", process.cwd(), "");

Sentry.init({
  dsn: SENTRY_DSN,
  // This fixes the bug
  // dsn: import.meta.env.PUBLIC_SENTRY_DSN,
  debug: true,
  integrations: [],
});
