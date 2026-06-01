// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, cloudflare (build-only),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... } }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
// @cloudflare/vite-plugin builds from this — wrangler.jsonc main alone is insufficient.
const nitroPreset = process.env.NITRO_PRESET;

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
  // AWS Amplify SSR: routes like /services must hit the Node compute bundle, not static 404s.
  ...(nitroPreset === "aws-amplify"
    ? {
        nitro: {
          preset: "aws-amplify",
          output: {
            dir: ".amplify-hosting",
            serverDir: ".amplify-hosting/compute/default",
            publicDir: ".amplify-hosting/static",
          },
        },
      }
    : nitroPreset
      ? { nitro: { preset: nitroPreset } }
      : {}),
});
