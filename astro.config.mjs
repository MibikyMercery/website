// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import icon from 'astro-icon';
import intl from 'astro-intl';

// https://astro.build/config
export default defineConfig({
  fonts: [{
    provider: fontProviders.local(),
    name: "FacultyGlyphic",
    cssVariable: "--font-faculty-glyphic",
    options: {
      variants: [{
        src: ['./src/assets/fonts/FacultyGlyphic.woff2'],
        weight: 'normal',
        style: 'normal'
      }]
    }
  },{
    provider: fontProviders.local(),
    name: "Galdeano",
    cssVariable: "--font-galdeano",
    options: {
      variants: [{
        src: ['./src/assets/fonts/Galdeano.woff2'],
        weight: 'normal',
        style: 'normal'
      }]
    }
  }],
  integrations: [icon(), intl()]
});