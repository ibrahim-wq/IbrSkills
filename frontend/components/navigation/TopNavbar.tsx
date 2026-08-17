"use client";

import {
  Bell,
  Search,
  UserCircle,
} from "lucide-react";

import { useLanguage } from "@/app/LanguageProvider";
import LogoutButton from "@/components/auth/LogoutButton";
import LanguageSwitcher from "@/components/language/LanguageSwitcher";
import ThemeToggle from "@/components/theme/ThemeToggle";
import { translations } from "@/lib/translations";

export default function Navbar() {
  const { language } = useLanguage();

  const t = translations[language];
  const isUrdu = language === "ur";

  return (
    <header
      className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4 dark:border-slate-800 dark:bg-slate-950"
    >
      {/* Search */}
      <div className="relative">
        <Search
          size={18}
          className={`absolute top-1/2 -translate-y-1/2 text-slate-400 ${isUrdu ? "right-3" : "left-3"
            }`}
        />

        <input
          type="text"
          placeholder={t.navbar.searchPlaceholder}
          dir={isUrdu ? "rtl" : "ltr"}
          className={`w-80 rounded-xl border border-slate-300 bg-white py-2 text-slate-900 outline-none transition focus:border-lime-400 dark:border-slate-700 dark:bg-slate-900 dark:text-white ${isUrdu
            ? "pr-10 pl-4 text-right"
            : "pl-10 pr-4"
            }`}
        />
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-4">
        <LanguageSwitcher />

        <ThemeToggle />

        {/* Notifications */}
        <button
          type="button"
          aria-label="Notifications"
          className="rounded-xl p-2 text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          <Bell size={20} />
        </button>

        {/* Profile */}
        <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 dark:border-slate-700">
          <UserCircle
            size={30}
            className="text-slate-600 dark:text-slate-300"
          />

          <div className="hidden text-left sm:block">
            <p className="text-sm font-semibold text-slate-800 dark:text-white">
              Profile
            </p>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              Student
            </p>
          </div>

          {/* Logout */}
          <LogoutButton
            className="ml-2 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-100"
          />
        </div>
      </div>
    </header>
  );
}