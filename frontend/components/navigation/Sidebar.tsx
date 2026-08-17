"use client";

import {
  BookOpen,
  Brain,
  Calculator,
  LayoutDashboard,
  Settings,
  Trophy,
} from "lucide-react";

import Link from "next/link";

import { useLanguage } from "@/app/LanguageProvider";
import { translations } from "@/lib/translations";

const links = [
  {
    key: "dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    key: "subjects",
    href: "/subjects",
    icon: BookOpen,
  },
  {
    key: "aiMentor",
    href: "/ai",
    icon: Brain,
  },
  {
    key: "calculator",
    href: "/calculator",
    icon: Calculator,
  },
  {
    key: "achievements",
    href: "/achievements",
    icon: Trophy,
  },
  {
    key: "settings",
    href: "/settings",
    icon: Settings,
  },
] as const;

export default function Sidebar() {
  const { language } = useLanguage();

  const t = translations[language];

  return (
    <aside
      className="w-64 shrink-0 border-r border-slate-200 bg-white p-5 text-slate-900 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
    >
      <div className="mb-8">
        <h1 className="text-2xl font-bold">
          IbrSkills
        </h1>

        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Learn. Build. Master.
        </p>
      </div>

      <nav className="space-y-2">
        {links.map((link) => {
          const Icon = link.icon;

          return (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-3 rounded-xl p-3 text-slate-700 transition hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <Icon size={20} />

              <span>
                {t.navigation[link.key]}
              </span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
