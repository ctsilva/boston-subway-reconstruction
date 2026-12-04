import { defineConfig } from 'vite';

export default defineConfig({
  // The data built by scripts/build.py is served as-is: /plan_1897.geojson, /scenarios/...
  publicDir: '../data',
  server: { port: 5199 },
});
