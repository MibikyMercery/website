// Caution! When modifying languages, also modify in `astro.config.mjs` file and
// utils functions.
export const locales = ["en", "fr"];
export const defaultLocale = "en";

export const languages = {
    en: "English",
    fr: "Français",
};

export const ui = {
	en: {
		"nav.home": "Home",
		"nav.about": "About",
		"nav.contact": "Contact"
	},
	fr: {
		"nav.home": "Accueil",
		"nav.about": "À propos",
		"nav.contact": "Contact"
	},
} as const;
