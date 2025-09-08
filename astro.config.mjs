// @ts-check
import { defineConfig } from "astro/config";

import sentry from "@sentry/astro";

import node from "@astrojs/node";

// https://astro.build/config
export default defineConfig({
  integrations: [
    sentry({
      org: "sentry-sdks",
      project: "javascript-astro",
      authToken: process.env.SENTRY_AUTH_TOKEN,
    }),
  ],
  output: "server",

  adapter: node({
    mode: "standalone",
  }),
  vite: {
    build: {
      rollupOptions: {
        external: ["fsevents"], //  Added fsevents because an error occurred when build.
      },
      sourcemap: true,
    },
  },
});
