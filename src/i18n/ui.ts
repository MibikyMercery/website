// Caution! When modifying both following variables, also modify them in
// `astro.config.mjs` file.
export const locales = ["en", "fr"];
export const defaultLocale = "en";

export const languages = {
  en: "English",
  fr: "Français",
};

export const ui = {
  en: {
    "404.message": "Oh no! <br> " +
      "You've made a little otter very sad...",
    "404.path": "Path",
    "nav.home": "Home",
    "nav.about": "About",
    "nav.contact": "Contact"
  },
  fr: {
    "404.message": "Oh non! <br> " +
      "Vous avez rendu une petite loutre toute triste...",
    "404.path": "Chemin",
    "nav.home": "Accueil",
    "nav.about": "À propos",
    "nav.contact": "Contact"
  },
} as const;
