export const locales = ["en", "zh", "mn"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale = "zh" as const;

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function getDirection(_locale: Locale) {
  return "ltr";
}

export const localeNames = {
  en: "English",
  zh: "中文",
  mn: "Монгол",
} as const;
