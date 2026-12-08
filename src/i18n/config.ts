export const locales = ["pt", "en", "es"] as const;
export type Locale = (typeof locales)[number];

export const hasLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

/** Brasil → português; qualquer outro país → inglês. Espanhol só por escolha do visitante. */
export const localeForCountry = (country: string | null | undefined): Locale => (country?.toUpperCase() === "BR" ? "pt" : "en");

export const LOCALE_COOKIE = "NEXT_LOCALE";

export const localeLabels: Record<Locale, { short: string; name: string; html: string; og: string }> = {
  pt: { short: "PT", name: "Português", html: "pt-BR", og: "pt_BR" },
  en: { short: "EN", name: "English", html: "en", og: "en_US" },
  es: { short: "ES", name: "Español", html: "es", og: "es_ES" },
};
