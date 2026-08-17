"use client";

import {
  ArrowLeft,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronRight,
  Circle,
  Layers3,
  Sigma,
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

type SubjectTheme = {
  primary: string;
  secondary: string;
  soft: string;
  border: string;
  icon: typeof Calculator;
  labelEn: string;
  labelUr: string;
};

function getSubjectTheme(slug: string): SubjectTheme {
  switch (slug.toLowerCase()) {
    case "mathematics":
      return {
        primary: "#3B82F6",
        secondary: "#06B6D4",
        soft: "#EFF6FF",
        border: "#BFDBFE",
        icon: Calculator,
        labelEn: "Mathematical Thinking",
        labelUr: "ریاضیاتی سوچ",
      };

    case "physics":
      return {
        primary: "#8B5CF6",
        secondary: "#6366F1",
        soft: "#F5F3FF",
        border: "#DDD6FE",
        icon: Sigma,
        labelEn: "Understand the Universe",
        labelUr: "کائنات کو سمجھیں",
      };

    case "artificial-intelligence":
    case "artificial_intelligence":
    case "ai":
      return {
        primary: "#10B981",
        secondary: "#14B8A6",
        soft: "#ECFDF5",
        border: "#A7F3D0",
        icon: Sparkles,
        labelEn: "Build Intelligent Systems",
        labelUr: "ذہین نظام بنائیں",
      };

    default:
      return {
        primary: "#84CC16",
        secondary: "#22C55E",
        soft: "#F7FEE7",
        border: "#D9F99D",
        icon: BookOpen,
        labelEn: "Your Learning Journey",
        labelUr: "آپ کا سیکھنے کا سفر",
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
    (total, level) =>
      total + level.units.length,
    0,
  );

  const totalLessons = subject.levels.reduce(
    (total, level) =>
      total +
      level.units.reduce(
        (unitTotal, unit) =>
          unitTotal + unit.lessons.length,
        0,
      ),
    0,
  );

  return (
    <main
      dir={isUrdu ? "rtl" : "ltr"}
      className="min-h-screen bg-[#f6f8f5] text-slate-950"
    >
      {/* =====================================================
          BACKGROUND ATMOSPHERE
      ====================================================== */}

      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div
          className="absolute -top-48 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full blur-3xl opacity-20"
          style={{
            background: `radial-gradient(circle, ${theme.primary}, transparent 70%)`,
          }}
        />

        <div
          className="absolute right-0 top-1/3 h-80 w-80 rounded-full blur-3xl opacity-10"
          style={{
            background: `radial-gradient(circle, ${theme.secondary}, transparent 70%)`,
          }}
        />
      </div>

      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-6 lg:px-8">

        {/* ===================================================
            TOP BAR
        ==================================================== */}

        <div className="mb-8 flex items-center justify-between gap-4">
          <Link
            href="/subjects"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-slate-950"
          >
            <ArrowLeft
              className={`h-4 w-4 transition-transform ${isUrdu
                ? "rotate-180 group-hover:translate-x-1"
                : "group-hover:-translate-x-1"
                }`}
            />

            {isUrdu
              ? "تمام مضامین"
              : "All Subjects"}
          </Link>

          <LanguageSwitcher />
        </div>

        {/* ===================================================
            SUBJECT HERO
        ==================================================== */}

        <section
          className="relative overflow-hidden rounded-[2rem] border bg-white shadow-[0_20px_60px_rgba(15,23,42,0.07)]"
          style={{
            borderColor: theme.border,
          }}
        >
          {/* Decorative glow */}

          <div
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full blur-3xl opacity-20"
            style={{
              background: theme.primary,
            }}
          />

          <div
            className="pointer-events-none absolute -bottom-24 left-1/3 h-52 w-52 rounded-full blur-3xl opacity-10"
            style={{
              background: theme.secondary,
            }}
          />

          <div className="relative grid gap-8 p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center lg:p-12">

            {/* Hero content */}

            <div>
              <div
                className="mb-6 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-bold tracking-wide"
                style={{
                  color: theme.primary,
                  backgroundColor: theme.soft,
                  borderColor: theme.border,
                }}
              >
                <Sparkles className="h-3.5 w-3.5" />

                {isUrdu
                  ? theme.labelUr
                  : theme.labelEn}
              </div>

              <h1 className="max-w-3xl text-4xl font-black tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                {isUrdu
                  ? subject.nameUr
                  : subject.nameEn}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                {isUrdu
                  ? subject.descriptionUr
                  : subject.descriptionEn}
              </p>

              {/* Statistics */}

              <div className="mt-8 flex flex-wrap gap-3">
                <div className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white">
                  <Layers3 className="h-4 w-4" />

                  {totalUnits}{" "}

                  {isUrdu
                    ? "یونٹس"
                    : totalUnits === 1
                      ? "Unit"
                      : "Units"}
                </div>

                <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700">
                  <BookOpen className="h-4 w-4" />

                  {totalLessons}{" "}

                  {isUrdu
                    ? "اسباق"
                    : totalLessons === 1
                      ? "Lesson"
                      : "Lessons"}
                </div>
              </div>
            </div>

            {/* Subject visual */}

            <div
              className="relative mx-auto flex h-36 w-36 items-center justify-center rounded-[2rem] border sm:h-44 sm:w-44"
              style={{
                background: `linear-gradient(145deg, ${theme.soft}, white)`,
                borderColor: theme.border,
                boxShadow: `0 20px 50px ${theme.primary}18`,
              }}
            >
              <div
                className="absolute inset-5 rounded-[1.5rem] opacity-10"
                style={{
                  background: theme.primary,
                }}
              />

              <SubjectIcon
                className="relative h-16 w-16"
                strokeWidth={1.6}
                style={{
                  color: theme.primary,
                }}
              />

              <div
                className="absolute bottom-4 right-4 h-3 w-3 rounded-full"
                style={{
                  backgroundColor: theme.primary,
                  boxShadow: `0 0 18px ${theme.primary}`,
                }}
              />
            </div>
          </div>
        </section>

        {/* ===================================================
            LEARNING PATH
        ==================================================== */}

        <section className="mt-12">

          <div className="mb-7">
            <p
              className="mb-2 text-xs font-black uppercase tracking-[0.2em]"
              style={{
                color: theme.primary,
              }}
            >
              {isUrdu
                ? "سیکھنے کا راستہ"
                : "Learning Path"}
            </p>

            <h2 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
              {isUrdu
                ? "اپنے سیکھنے کا راستہ منتخب کریں"
                : "Build your understanding step by step."}
            </h2>
          </div>

          {/* No levels */}

          {subject.levels.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center shadow-sm">
              <BookOpen className="mx-auto h-10 w-10 text-slate-300" />

              <p className="mt-4 font-semibold text-slate-600">
                {isUrdu
                  ? "اس مضمون میں ابھی کوئی لیول موجود نہیں۔"
                  : "No levels are available for this subject yet."}
              </p>
            </div>
          ) : (
            <div className="space-y-10">

              {subject.levels.map(
                (level, levelIndex) => (
                  <section
                    key={level.id}
                  >

                    {/* Level heading */}

                    <div className="mb-5 flex items-center gap-4">
                      <div
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-black text-white shadow-lg"
                        style={{
                          background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
                          boxShadow: `0 10px 25px ${theme.primary}25`,
                        }}
                      >
                        {String(
                          levelIndex + 1,
                        ).padStart(2, "0")}
                      </div>

                      <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                          {isUrdu
                            ? "لیول"
                            : "Level"}
                        </p>

                        <h3 className="text-2xl font-black tracking-tight text-slate-950">
                          {isUrdu
                            ? level.titleUr
                            : level.titleEn}
                        </h3>
                      </div>
                    </div>

                    {/* No units */}

                    {level.units.length === 0 ? (
                      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
                        {isUrdu
                          ? "اس لیول میں ابھی کوئی یونٹ موجود نہیں۔"
                          : "No units are available in this level yet."}
                      </div>
                    ) : (
                      <div className="grid gap-4">

                        {level.units.map(
                          (
                            unit,
                            unitIndex,
                          ) => {
                            const lessonCount =
                              unit.lessons.length;

                            const hasLessons =
                              lessonCount > 0;

                            return (
                              <Link
                                key={unit.id}
                                href={`/units/${unit.id}`}
                                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-xl sm:p-6"
                              >

                                {/* Hover accent */}

                                <div
                                  className="absolute inset-y-0 left-0 w-1 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                                  style={{
                                    background: `linear-gradient(to bottom, ${theme.primary}, ${theme.secondary})`,
                                  }}
                                />

                                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                                  {/* Unit information */}

                                  <div className="flex min-w-0 items-center gap-4">

                                    <div
                                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border text-sm font-black"
                                      style={{
                                        color: theme.primary,
                                        backgroundColor: theme.soft,
                                        borderColor: theme.border,
                                      }}
                                    >
                                      {String(
                                        unitIndex + 1,
                                      ).padStart(2, "0")}
                                    </div>

                                    <div className="min-w-0">

                                      <h4 className="truncate text-xl font-bold tracking-tight text-slate-900">
                                        {isUrdu
                                          ? unit.titleUr
                                          : unit.titleEn}
                                      </h4>

                                      <div className="mt-1.5 flex items-center gap-2 text-sm text-slate-500">

                                        {hasLessons ? (
                                          <CheckCircle2
                                            className="h-4 w-4"
                                            style={{
                                              color: theme.primary,
                                            }}
                                          />
                                        ) : (
                                          <Circle className="h-4 w-4 text-slate-300" />
                                        )}

                                        <span>
                                          {lessonCount}{" "}

                                          {isUrdu
                                            ? "اسباق"
                                            : lessonCount ===
                                              1
                                              ? "Lesson"
                                              : "Lessons"}
                                        </span>

                                        {!hasLessons && (
                                          <>
                                            <span className="text-slate-300">
                                              •
                                            </span>

                                            <span className="text-slate-400">
                                              {isUrdu
                                                ? "جلد آ رہا ہے"
                                                : "Coming next"}
                                            </span>
                                          </>
                                        )}
                                      </div>
                                    </div>
                                  </div>

                                  {/* Explore button */}

                                  <div
                                    className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-xl px-4 py-2.5 text-sm font-bold transition sm:self-auto"
                                    style={{
                                      color: hasLessons
                                        ? "white"
                                        : theme.primary,
                                      backgroundColor:
                                        hasLessons
                                          ? theme.primary
                                          : theme.soft,
                                      border: `1px solid ${hasLessons
                                        ? theme.primary
                                        : theme.border
                                        }`,
                                    }}
                                  >
                                    {isUrdu
                                      ? "یونٹ دیکھیں"
                                      : "Explore Unit"}

                                    <ChevronRight
                                      className={`h-4 w-4 transition-transform group-hover:translate-x-1 ${isUrdu
                                        ? "rotate-180"
                                        : ""
                                        }`}
                                    />
                                  </div>
                                </div>
                              </Link>
                            );
                          },
                        )}
                      </div>
                    )}
                  </section>
                ),
              )}
            </div>
          )}
        </section>

        {/* ===================================================
            CLOSING STATEMENT
        ==================================================== */}

        <section
          className="relative mt-14 overflow-hidden rounded-[2rem] p-8 text-center text-white shadow-2xl sm:p-12"
          style={{
            background:
              "linear-gradient(135deg, #071A0B 0%, #0B2410 55%, #102F16 100%)",
          }}
        >
          <div
            className="pointer-events-none absolute left-1/2 top-0 h-40 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl opacity-20"
            style={{
              background: theme.primary,
            }}
          />

          <div className="relative">
            <div
              className="mx-auto mb-5 h-1 w-12 rounded-full"
              style={{
                background: theme.primary,
                boxShadow: `0 0 20px ${theme.primary}`,
              }}
            />

            <h2 className="text-2xl font-black sm:text-3xl">
              {isUrdu
                ? "صرف یاد نہ کریں۔ سمجھیں۔"
                : "Don't just memorize. Understand."}
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
              {isUrdu
                ? "IbrSkills آپ کو تصورات کو دیکھنے، آزمانے اور سمجھنے کے ذریعے سیکھنے میں مدد دیتا ہے۔"
                : "IbrSkills is designed to help you understand concepts through interactive, visual and practical learning."}
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}