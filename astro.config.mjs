// @ts-check
import { defineConfig } from 'astro/config';

import intl from 'astro-intl';

// https://astro.build/config
export default defineConfig({
  integrations: [intl()]
});