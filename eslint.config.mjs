import { defineConfig, globalIgnores } from "eslint/config";
import next from "eslint-config-next/core-web-vitals";

export default defineConfig([
  ...next,
  // Images are plain <img> on purpose: the files are already sized for the layout.
  { rules: { "@next/next/no-img-element": "off" } },
  globalIgnores([".next/**", "out/**"]),
]);
