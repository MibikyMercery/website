import * as metadata from "../data/metadata.json"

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
		"head.about": " - About",
		"head.contact": " - Contact",
		"head.home": "",
		"head.projects": " - Projects",
		"home.author": `By ${metadata.author}`,
		"home.introduction":
			"An exploration project of storytelling in all its forms.",
		"home.see-more": "See more &hellip;",
		"nav.about": "About",
		"nav.contact": "Contact",
		"nav.home": "Home",
		"nav.projects": "Projects",
	},
	fr: {
		"head.about": " - À propos",
		"head.contact": " - Contact",
		"head.home": "",
		"head.projects": " - Projets",
		"home.author": `Par ${metadata.author}`,
		"home.introduction":
			"Un projet d'exploration de la narration sous toutes ses formes.",
		"home.see-more": "En savoir plus &hellip;",
		"nav.about": "À propos",
		"nav.contact": "Contact",
		"nav.home": "Accueil",
		"nav.projects": "Projets",
	},
} as const;
