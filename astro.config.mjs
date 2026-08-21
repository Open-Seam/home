// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://openseam.studio',
  server: {
    port: 4001,
    host: true,
  },
  devToolbar: { enabled: false },
});
