"use client";

import {
  createContext,
  useContext,
  useSyncExternalStore,
} from "react";

import {
  DEFAULT_LANGUAGE,
  type Language,
} from "@/lib/language";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
};

const LanguageContext =
  createContext<LanguageContextValue | undefined>(undefined);

/*
 * Read the current language from localStorage.
 *
 * This function only runs in the browser.
 */
function getLanguageSnapshot(): Language {
  if (typeof window === "undefined") {
    return DEFAULT_LANGUAGE;
  }

  const savedLanguage =
    window.localStorage.getItem("ibrskills-language");

  return savedLanguage === "ur" ? "ur" : "en";
}

/*
 * Server must always return the same initial value
 * that the server rendered.
 */
function getServerLanguageSnapshot(): Language {
  return DEFAULT_LANGUAGE;
}

/*
 * Subscribe to language changes.
 *
 * We use a custom browser event because the normal
 * "storage" event does not fire in the same browser tab
 * that changed localStorage.
 */
function subscribeToLanguage(
  callback: () => void
) {
  if (typeof window === "undefined") {
    return () => { };
  }

  const handleStorage = () => {
    callback();
  };

  const handleLanguageChange = () => {
    callback();
  };

  window.addEventListener(
    "storage",
    handleStorage
  );

  window.addEventListener(
    "ibrskills-language-change",
    handleLanguageChange
  );

  return () => {
    window.removeEventListener(
      "storage",
      handleStorage
    );

    window.removeEventListener(
      "ibrskills-language-change",
      handleLanguageChange
    );
  };
}

export function LanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const language = useSyncExternalStore(
    subscribeToLanguage,
    getLanguageSnapshot,
    getServerLanguageSnapshot
  );

  function setLanguage(language: Language) {
    window.localStorage.setItem(
      "ibrskills-language",
      language
    );

    window.dispatchEvent(
      new Event("ibrskills-language-change")
    );

    document.documentElement.lang = language;

    document.documentElement.dir =
      language === "ur" ? "rtl" : "ltr";
  }

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error(
      "useLanguage must be used inside LanguageProvider"
    );
  }

  return context;
}