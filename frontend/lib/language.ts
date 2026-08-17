export type Language = "en" | "ur";

export const DEFAULT_LANGUAGE: Language = "en";

export const LANGUAGES = {
  en: {
    code: "en",
    name: "English",
    nativeName: "English",
    dir: "ltr",
  },

  ur: {
    code: "ur",
    name: "Urdu",
    nativeName: "اردو",
    dir: "rtl",
  },
} as const;