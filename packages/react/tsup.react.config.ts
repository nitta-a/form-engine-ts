import { defineConfig } from "tsup";

export default defineConfig({
  entry: [
    "src/index.ts",
    "src/attempt.ts",
    "src/builder.tsx",
    "src/contentRenderer.tsx",
    "src/context.tsx",
    "src/hooks.ts",
    "src/i18n.ts",
    "src/receipt.ts",
    "src/renderer.tsx",
    "src/submission.ts",
    "src/submissionIdentity.ts",
    "src/types.ts"
  ],
  format: ["esm", "cjs"],
  // Each format needs one shared module graph, including for Node's CommonJS exports.
  splitting: true,
  clean: true,
  external: ["react", "react/jsx-runtime", "@form-engine-ts/core", "@form-engine-ts/privacy"]
});
