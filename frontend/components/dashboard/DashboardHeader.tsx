"use client";

import { Sparkles } from "lucide-react";

import { useLanguage } from "@/app/LanguageProvider";

type Props = {
  name: string | null | undefined;
};

export default function DashboardHeader({ name }: Props) {
  const { language } = useLanguage();

  const isUrdu = language === "ur";

  const displayName = name?.trim() || (isUrdu ? "طالب علم" : "Learner");

  return (
    <section
      dir={isUrdu ? "rtl" : "ltr"}
      className="group relative mb-6 overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 sm:p-8"
    >
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-lime-400/10 blur-3xl transition-all duration-500 group-hover:bg-lime-400/15" />

      <div className="pointer-events-none absolute -bottom-24 -left-16 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-lime-200 bg-lime-50 px-3 py-1.5 text-sm font-medium text-lime-700 dark:border-lime-900/50 dark:bg-lime-400/10 dark:text-lime-300">
          <Sparkles size={15} />

          <span>
            {isUrdu
              ? "آپ کا سیکھنے کا سفر"
              : "Your learning journey"}
          </span>
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          {isUrdu ? "خوش آمدید" : "Welcome back"},{" "}
          <span className="text-lime-600 dark:text-lime-400">
            {displayName}
          </span>
        </h1>

        <p className="mt-3 max-w-2xl text-base leading-7 text-slate-500 dark:text-slate-400">
          {isUrdu
            ? "آج کچھ نیا سیکھیں، اپنی مہارت بڑھائیں اور اپنے اگلے سنگِ میل کی طرف بڑھیں۔"
            : "Keep learning, build your skills, and move one step closer to your next milestone."}
        </p>
      </div>
    </section>
  );
}