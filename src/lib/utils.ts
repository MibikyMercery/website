import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

import { ui, defaultLocale } from "./i18n";

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function getLangFromUrl(url: URL) {
    const [, lang] = url.pathname.split("/");
    if (lang in ui)
        return lang as keyof typeof ui;
    return defaultLocale;
}

export function getLangOplangFromUrl(url: URL) {
    const lang = getLangFromUrl(url);
    let oplang;
    if (lang == "en")
        oplang = "fr";
    else if (lang == "fr")
        oplang = "en";
    else
        oplang = defaultLocale;
    return [lang, oplang as keyof typeof ui];
}

export function getSubPathname(url: string) {
    return url.toString().split('/').slice(2).join('/');
}

export function getTranslations(lang: keyof typeof ui) {
    const localizedUI: Record<string, string> = ui[lang];
    return function t(key: keyof (typeof ui)[typeof defaultLocale]) {
        return key in localizedUI ? localizedUI[key] : ui[defaultLocale][key];
    };
}

function htmlEncode(input: string) {
    const textArea = document.createElement("textarea");
    textArea.innerText = input;
    return textArea.innerHTML.split("<br />").join("\n");
}