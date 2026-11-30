// @ts-check
import { defineConfig, fontProviders } from "astro/config";

import icon from "astro-icon";
import intl from "astro-intl";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  fonts: [{
    provider: fontProviders.local(),
    name: "CourierPrimeCode",
    cssVariable: "--font-courier-prime-code",
    options: {
      variants: [{
        src: ['./src/fonts/CourierPrimeCode.woff2'],
        weight: 'normal',
        style: 'normal'
      }]
    }
  }, {
    provider: fontProviders.local(),
    name: "FacultyGlyphic",
    cssVariable: "--font-faculty-glyphic",
    options: {
      variants: [{
        src: ['./src/fonts/FacultyGlyphic.woff2'],
        weight: 'normal',
        style: 'normal'
      }]
    }
  }, {
    provider: fontProviders.local(),
    name: "Galdeano",
    cssVariable: "--font-galdeano",
    options: {
      variants: [{
        src: ['./src/fonts/Galdeano.woff2'],
        weight: 'normal',
        style: 'normal'
      }]
    }
  }],
  i18n: {
    locales: ["en", "fr"],
    defaultLocale: "en",
    routing: {
      prefixDefaultLocale: true
    }
  },
  integrations: [icon(), intl()],
  vite: {
    plugins: [tailwindcss()],
  },
});