import { createInstance } from "i18next";
import { cache } from "react";
import englishTranslation from "@/assets/locales/en/translation.js";

declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: "translation";
    resources: {
      translation: typeof englishTranslation;
    };
  }
}

export const defaultLocale = "en";

// Share initialization within a server render, without a mutable global language.
export const getTranslations = cache(async () => {
  const i18n = createInstance();

  await i18n.init({
    lng: defaultLocale,
    fallbackLng: defaultLocale,
    supportedLngs: [defaultLocale],
    defaultNS: "translation",
    resources: {
      en: { translation: englishTranslation },
    },
    interpolation: { escapeValue: false },
  });

  return i18n.getFixedT(defaultLocale, "translation");
});
