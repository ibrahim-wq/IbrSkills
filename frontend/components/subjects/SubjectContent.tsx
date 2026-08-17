"use client";

import {
  ArrowRight,
  Atom,
  BrainCircuit,
  Calculator,
  ChevronRight,
  Layers3,
  PlayCircle,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

import { useLanguage } from "@/app/LanguageProvider";
import LanguageSwitcher from "@/app/components/LanguageSwitcher";

type Lesson = {
  id: string;
};

type Unit = {
  id: string;
  titleEn: string;
  titleUr: string;
  lessons: Lesson[];
};

type Level = {
  id: string;
  titleEn: string;
  titleUr: string;
  units: Unit[];
};

type SubjectData = {
  id: string;
  slug: string;
  nameEn: string;
  nameUr: string;
  descriptionEn: string;
  descriptionUr: string;
  levels: Level[];
};

type Props = {
  subject: SubjectData;
};

function getSubjectTheme(slug: string) {
  switch (slug.toLowerCase()) {
    case "mathematics":
      return {
        icon: Calculator,
        label: "Mathematics",
        eyebrow: "Mathematical Thinking",
        accent: "blue",
        iconClass:
          "border-blue-200 bg-blue-50 text-blue-600 dark:border-blue-900/60 dark:bg-blue-950/40 dark:text-blue-400",
        glowClass:
          "from-blue-500/15 via-transparent to-cyan-400/10",
        badgeClass:
          "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900/60 dark:bg-blue-950/40 dark:text-blue-300",
        numberClass: "text-blue-600 dark:text-blue-400",
        lineClass: "bg-blue-500",
        buttonClass:
          "bg-blue-600 text-white shadow-blue-500/20 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400",
        hoverClass:
          "group-hover:border-blue-300 dark:group-hover:border-blue-800",
      };

    case "physics":
      return {
        icon: Atom,
        label: "Physics",
        eyebrow: "Understanding the Universe",
        accent: "violet",
        iconClass:
          "border-violet-200 bg-violet-50 text-violet-600 dark:border-violet-900/60 dark:bg-violet-950/40 dark:text-violet-400",
        glowClass:
          "from-violet-500/15 via-transparent to-fuchsia-400/10",
        badgeClass:
          "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-900/60 dark:bg-violet-950/40 dark:text-violet-300",
        numberClass: "text-violet-600 dark:text-violet-400",
        lineClass: "bg-violet-500",
        buttonClass:
          "bg-violet-600 text-white shadow-violet-500/20 hover:bg-violet-700 dark:bg-violet-500 dark:hover:bg-violet-400",
        hoverClass:
          "group-hover:border-violet-300 dark:group-hover:border-violet-800",
      };

    case "artificial-intelligence":
    case "ai":
      return {
        icon: BrainCircuit,
        label: "Artificial Intelligence",
        eyebrow: "Build Intelligent Systems",
        accent: "emerald",
        iconClass:
          "border-emerald-200 bg-emerald-50 text-emerald-600 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-400",
        glowClass:
          "from-emerald-500/15 via-transparent to-lime-400/10",
        badgeClass:
          "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300",
        numberClass: "text-emerald-600 dark:text-emerald-400",
        lineClass: "bg-emerald-500",
        buttonClass:
          "bg-emerald-600 text-white shadow-emerald-500/20 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-400",
        hoverClass:
          "group-hover:border-emerald-300 dark:group-hover:border-emerald-800",
      };

    default:
      return {
        icon: Layers3,
        label: "Learning",
        eyebrow: "Your Learning Path",
        accent: "lime",
        iconClass:
          "border-lime-200 bg-lime-50 text-lime-600 dark:border-lime-900/60 dark:bg-lime-950/40 dark:text-lime-400",
        glowClass:
          "from-lime-500/15 via-transparent to-emerald-400/10",
        badgeClass:
          "border-lime-200 bg-lime-50 text-lime-700 dark:border-lime-900/60 dark:bg-lime-950/40 dark:text-lime-300",
        numberClass: "text-lime-600 dark:text-lime-400",
        lineClass: "bg-lime-500",
        buttonClass:
          "bg-lime-600 text-white shadow-lime-500/20 hover:bg-lime-700 dark:bg-lime-500 dark:hover:bg-lime-400",
        hoverClass:
          "group-hover:border-lime-300 dark:group-hover:border-lime-800",
      };
  }
}

export default function SubjectContent({
  subject,
}: Props) {
  const { language } = useLanguage();

  const isUrdu = language === "ur";
  const theme = getSubjectTheme(subject.slug);
  const SubjectIcon = theme.icon;

  const totalUnits = subject.levels.reduce(
    (total, level) => total + level.units.length,
    0
  );

  const totalLessons = subject.levels.reduce(
    (total, level) =>
      total +
      level.units.reduce(
        (unitTotal, unit) => unitTotal + unit.lessons.length,
        0
      ),
    0
  );

  return (
    <main
      dir={isUrdu ? "rtl" : "ltr"}
      className="min-h-screen bg-[var(--background)] text-[var(--foreground)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between gap-4">
          <Link
            href="/subjects"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
          >
            <ArrowRight
              className={`h-4 w-4 transition-transform ${isUrdu
                ? "rotate-180 group-hover:-translate-x-1"
                : "rotate-180 group-hover:translate-x-1"
                }`}
            />

            {isUrdu ? "تمام مضامین" : "All Subjects"}
          </Link>

          <LanguageSwitcher />
        </div>

        {/* Subject Hero */}
        <section className="relative mb-10 overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] shadow-[0_20px_70px_-30px_rgba(15,23,42,0.25)] dark:shadow-black/30">
          <div
            className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${theme.glowClass}`}
          />

          <div className="relative grid gap-8 p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center lg:p-12">
            <div>
              <div
                className={`mb-5 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-bold tracking-wide ${theme.badgeClass}`}
              >
                <Sparkles className="h-3.5 w-3.5" />

                {isUrdu ? "آپ کا سیکھنے کا راستہ" : theme.eyebrow}
              </div>

              <div className="flex items-start gap-5">
                <div
                  className={`hidden h-16 w-16 shrink-0 items-center justify-center rounded-2xl border sm:flex ${theme.iconClass}`}
                >
                  <SubjectIcon className="h-8 w-8" strokeWidth={1.8} />
                </div>

                <div>
                  <h1 className="text-4xl font-black tracking-tight sm:text-5xl">
                    {isUrdu ? subject.nameUr : subject.nameEn}
                  </h1>

                  <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-lg">
                    {isUrdu
                      ? subject.descriptionUr
                      : subject.descriptionEn}
                  </p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:min-w-[330px]">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-4">
                <div
                  className={`text-2xl font-black ${theme.numberClass}`}
                >
                  {subject.levels.length}
                </div>

                <div className="mt-1 text-xs font-medium text-[var(--muted)]">
                  {isUrdu ? "لیولز" : "Levels"}
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-4">
                <div
                  className={`text-2xl font-black ${theme.numberClass}`}
                >
                  {totalUnits}
                </div>

                <div className="mt-1 text-xs font-medium text-[var(--muted)]">
                  {isUrdu ? "یونٹس" : "Units"}
                </div>
              </div>

              <div className="col-span-2 rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-4 sm:col-span-1">
                <div
                  className={`text-2xl font-black ${theme.numberClass}`}
                >
                  {totalLessons}
                </div>

                <div className="mt-1 text-xs font-medium text-[var(--muted)]">
                  {isUrdu ? "اسباق" : "Lessons"}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Empty State */}
        {subject.levels.length === 0 ? (
          <section className="rounded-[2rem] border border-dashed border-[var(--border)] bg-[var(--surface)] p-12 text-center">
            <div
              className={`mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border ${theme.iconClass}`}
            >
              <Layers3 className="h-8 w-8" />
            </div>

            <h2 className="text-xl font-bold">
              {isUrdu
                ? "ابھی کوئی لیول موجود نہیں"
                : "No levels available yet"}
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[var(--muted)]">
              {isUrdu
                ? "اس مضمون کے لیے سیکھنے کا مواد جلد دستیاب ہوگا۔"
                : "Learning content for this subject will appear here when it is published."}
            </p>
          </section>
        ) : (
          <div className="space-y-8">
            {/* Section heading */}
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--muted)]">
                  {isUrdu ? "سیکھنے کا راستہ" : "Learning Path"}
                </p>

                <h2 className="mt-2 text-2xl font-black sm:text-3xl">
                  {isUrdu ? "اپنا سفر شروع کریں" : "Choose your level"}
                </h2>
              </div>

              <div
                className={`hidden h-1 w-14 rounded-full sm:block ${theme.lineClass}`}
              />
            </div>

            {/* Levels */}
            {subject.levels.map((level, levelIndex) => (
              <section
                key={level.id}
                className="overflow-hidden rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface)] shadow-sm transition-shadow duration-300 hover:shadow-lg dark:hover:shadow-black/20"
              >
                {/* Level header */}
                <div className="relative overflow-hidden border-b border-[var(--border)] bg-[var(--surface-soft)] px-6 py-6 sm:px-8">
                  <div
                    className={`pointer-events-none absolute inset-y-0 ${isUrdu ? "left-0" : "right-0"
                      } w-48 bg-gradient-to-${isUrdu ? "r" : "l"} ${theme.glowClass
                      } opacity-70`}
                  />

                  <div className="relative flex items-center gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border text-sm font-black ${theme.iconClass}`}
                    >
                      {String(levelIndex + 1).padStart(2, "0")}
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                        {isUrdu ? "لیول" : "Level"}{" "}
                        {levelIndex + 1}
                      </p>

                      <h3 className="mt-1 text-xl font-black sm:text-2xl">
                        {isUrdu
                          ? level.titleUr
                          : level.titleEn}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Units */}
                <div className="p-4 sm:p-6">
                  {level.units.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-[var(--border)] p-6 text-center text-sm text-[var(--muted)]">
                      {isUrdu
                        ? "اس لیول میں ابھی کوئی یونٹ موجود نہیں۔"
                        : "No units are available in this level yet."}
                    </div>
                  ) : (
                    <div className="grid gap-4 lg:grid-cols-2">
                      {level.units.map((unit, unitIndex) => (
                        <div
                          key={unit.id}
                          className={`group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg ${theme.hoverClass}`}
                        >
                          <div
                            className={`absolute ${isUrdu ? "right-0" : "left-0"
                              } top-0 h-full w-1 opacity-70 transition-opacity group-hover:opacity-100 ${theme.lineClass}`}
                          />

                          <div className="flex items-start justify-between gap-4">
                            <div className="flex min-w-0 gap-4">
                              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-soft)] text-sm font-bold text-[var(--muted)]">
                                {String(unitIndex + 1).padStart(2, "0")}
                              </div>

                              <div className="min-w-0">
                                <h4 className="text-lg font-bold leading-6">
                                  {isUrdu
                                    ? unit.titleUr
                                    : unit.titleEn}
                                </h4>

                                <div className="mt-2 flex items-center gap-2 text-sm text-[var(--muted)]">
                                  <PlayCircle className="h-4 w-4" />

                                  <span>
                                    {unit.lessons.length}{" "}
                                    {isUrdu
                                      ? "اسباق"
                                      : unit.lessons.length === 1
                                        ? "Lesson"
                                        : "Lessons"}
                                  </span>
                                </div>
                              </div>
                            </div>

                            <Link
                              href={`/units/${unit.id}`}
                              aria-label={
                                isUrdu
                                  ? `${unit.titleUr} کھولیں`
                                  : `Open ${unit.titleEn}`
                              }
                              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg ${theme.buttonClass}`}
                            >
                              <ChevronRight
                                className={`h-5 w-5 ${isUrdu ? "rotate-180" : ""
                                  }`}
                              />
                            </Link>
                          </div>

                          <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-4">
                            <span className="text-xs font-semibold text-[var(--muted)]">
                              {isUrdu
                                ? "یونٹ کھولیں"
                                : "Continue learning"}
                            </span>

                            <span
                              className={`text-xs font-bold ${theme.numberClass}`}
                            >
                              {unit.lessons.length}{" "}
                              {isUrdu ? "اسباق" : "lessons"}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </section>
            ))}
          </div>
        )}

        {/* Closing brand message */}
        <section className="relative mt-12 overflow-hidden rounded-[1.75rem] border border-[var(--border)] bg-slate-950 p-8 text-white shadow-xl dark:bg-slate-950 sm:p-10">
          <div
            className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${theme.glowClass} opacity-80`}
          />

          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-lime-400">
                <Sparkles className="h-4 w-4" />

                {isUrdu
                  ? "سمجھیں، صرف یاد نہ کریں"
                  : "Understand. Don't just memorize."}
              </div>

              <h2 className="text-2xl font-black sm:text-3xl">
                {isUrdu
                  ? "اگلا قدم آپ کا منتظر ہے۔"
                  : "Your next step is waiting."}
              </h2>
            </div>

            <Link
              href="/subjects"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/10 px-5 py-3 text-sm font-bold backdrop-blur-sm transition hover:bg-white/15"
            >
              {isUrdu
                ? "تمام مضامین دیکھیں"
                : "Explore all subjects"}

              <ArrowRight
                className={`h-4 w-4 ${isUrdu ? "rotate-180" : ""
                  }`}
              />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}