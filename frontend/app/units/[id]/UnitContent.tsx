"use client";

import Link from "next/link";

import { useLanguage } from "@/app/LanguageProvider";
import LanguageSwitcher from "@/app/components/LanguageSwitcher";

type LessonProgress = {
  completed: boolean;
  percentage: number;
  lastOpenedAt: string | null;
};

type Lesson = {
  id: string;
  slug: string;
  order: number;
  titleEn: string;
  titleUr: string;
  descriptionEn: string | null;
  descriptionUr: string | null;
  estimatedMinutes: number;
  isPublished: boolean;
  xpReward: number;

  progress: LessonProgress;
  unlocked: boolean;
  current: boolean;
};

type UnitData = {
  id: string;
  slug: string;
  order: number;
  titleEn: string;
  titleUr: string;
  descriptionEn: string | null;
  descriptionUr: string | null;

  level: {
    id: string;
    slug: string;
    titleEn: string;
    titleUr: string;

    subject: {
      id: string;
      slug: string;
      nameEn: string;
      nameUr: string;
      icon: string | null;
      color: string | null;
    };
  };

  lessons: Lesson[];

  progress: {
    completedLessons: number;
    totalLessons: number;
    percentage: number;
  };

  currentLesson: {
    id: string;
    slug: string;
    titleEn: string;
    titleUr: string;
  } | null;

  authenticated: boolean;
};

type Props = {
  unit: UnitData;
};

export default function UnitContent({
  unit,
}: Props) {
  const { language } = useLanguage();

  const isUrdu = language === "ur";

  const completedLessons =
    unit.progress.completedLessons;

  const totalLessons =
    unit.progress.totalLessons;

  const percentage =
    unit.progress.percentage;

  return (
    <main
      dir={isUrdu ? "rtl" : "ltr"}
      className="mx-auto max-w-5xl px-6 py-10"
    >
      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="mb-8 flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <section>
          <p className="text-sm font-semibold text-blue-600">
            {isUrdu
              ? unit.level.subject.nameUr
              : unit.level.subject.nameEn}
          </p>

          <h1 className="mt-2 text-4xl font-bold text-slate-900">
            {isUrdu
              ? unit.titleUr
              : unit.titleEn}
          </h1>

          {(
            isUrdu
              ? unit.descriptionUr
              : unit.descriptionEn
          ) && (
              <p className="mt-3 max-w-2xl text-slate-500">
                {isUrdu
                  ? unit.descriptionUr
                  : unit.descriptionEn}
              </p>
            )}

          <p className="mt-3 text-sm text-slate-500">
            {totalLessons}{" "}
            {isUrdu
              ? "اسباق"
              : totalLessons === 1
                ? "Lesson"
                : "Lessons"}
          </p>
        </section>

        <LanguageSwitcher />
      </div>

      {/* =====================================================
          PROGRESS
      ===================================================== */}

      <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="font-bold text-slate-900">
              {isUrdu
                ? "یونٹ کی پیش رفت"
                : "Unit Progress"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {completedLessons} / {totalLessons}{" "}
              {isUrdu
                ? "اسباق مکمل"
                : "lessons completed"}
            </p>
          </div>

          <span className="text-2xl font-bold text-slate-900">
            {percentage}%
          </span>
        </div>

        <div
          className="mt-4 h-3 overflow-hidden rounded-full bg-slate-100"
          aria-label={
            isUrdu
              ? `پیش رفت ${percentage}%`
              : `Progress ${percentage}%`
          }
        >
          <div
            className="h-full rounded-full bg-blue-600 transition-all duration-500"
            style={{
              width: `${percentage}%`,
            }}
          />
        </div>
      </section>

      {/* =====================================================
          LESSONS
      ===================================================== */}

      {unit.lessons.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
          {isUrdu
            ? "اس یونٹ میں ابھی کوئی سبق موجود نہیں۔"
            : "No lessons are available in this unit yet."}
        </div>
      ) : (
        <div className="space-y-5">
          {unit.lessons.map(
            (lesson, index) => {
              const title = isUrdu
                ? lesson.titleUr
                : lesson.titleEn;

              const description =
                isUrdu &&
                  lesson.descriptionUr
                  ? lesson.descriptionUr
                  : lesson.descriptionEn;

              const completed =
                lesson.progress.completed;

              const unlocked =
                lesson.unlocked;

              const current =
                lesson.current;

              /*
               * =================================================
               * COMPLETED
               * =================================================
               */

              if (completed) {
                return (
                  <div
                    key={lesson.id}
                    className="rounded-2xl border border-green-200 bg-green-50 p-6 shadow-sm"
                  >
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-green-600 text-sm font-bold text-white">
                            ✓
                          </span>

                          <p className="text-sm font-semibold text-green-700">
                            {isUrdu
                              ? `سبق ${index + 1} مکمل`
                              : `Lesson ${index + 1} Completed`}
                          </p>
                        </div>

                        <h2 className="mt-2 text-xl font-bold text-slate-900">
                          {title}
                        </h2>

                        {description && (
                          <p className="mt-2 text-slate-600">
                            {description}
                          </p>
                        )}

                        <div className="mt-3 flex flex-wrap gap-3 text-sm text-slate-500">
                          <span>
                            ⏱{" "}
                            {
                              lesson.estimatedMinutes
                            }{" "}
                            {isUrdu
                              ? "منٹ"
                              : "min"}
                          </span>

                          <span>
                            +{lesson.xpReward} XP
                          </span>

                          <span className="font-medium text-green-700">
                            100%
                          </span>
                        </div>
                      </div>

                      <Link
                        href={`/lessons/${lesson.id}`}
                        className="inline-flex shrink-0 items-center justify-center rounded-lg border border-green-300 bg-white px-5 py-2.5 font-semibold text-green-700 transition hover:bg-green-100"
                      >
                        {isUrdu
                          ? "دوبارہ کھولیں"
                          : "Review Lesson"}
                      </Link>
                    </div>
                  </div>
                );
              }

              /*
               * =================================================
               * CURRENT / UNLOCKED
               * =================================================
               */

              if (unlocked) {
                return (
                  <div
                    key={lesson.id}
                    className={`rounded-2xl border p-6 shadow-sm transition ${current
                      ? "border-blue-300 bg-blue-50 shadow-md"
                      : "border-slate-200 bg-white"
                      }`}
                  >
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span
                            className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-sm font-bold ${current
                              ? "bg-blue-600 text-white"
                              : "bg-slate-200 text-slate-700"
                              }`}
                          >
                            {index + 1}
                          </span>

                          <p className="text-sm font-semibold text-blue-600">
                            {current
                              ? isUrdu
                                ? "موجودہ سبق"
                                : "Current Lesson"
                              : isUrdu
                                ? `سبق ${index + 1}`
                                : `Lesson ${index + 1}`}
                          </p>
                        </div>

                        <h2 className="mt-2 text-xl font-bold text-slate-900">
                          {title}
                        </h2>

                        {description && (
                          <p className="mt-2 text-slate-600">
                            {description}
                          </p>
                        )}

                        <div className="mt-3 flex flex-wrap gap-3 text-sm text-slate-500">
                          <span>
                            ⏱{" "}
                            {
                              lesson.estimatedMinutes
                            }{" "}
                            {isUrdu
                              ? "منٹ"
                              : "min"}
                          </span>

                          <span>
                            +{lesson.xpReward} XP
                          </span>

                          {lesson.progress
                            .percentage > 0 && (
                              <span>
                                {
                                  lesson.progress
                                    .percentage
                                }%
                              </span>
                            )}
                        </div>
                      </div>

                      <Link
                        href={`/lessons/${lesson.id}`}
                        className={`inline-flex shrink-0 items-center justify-center rounded-lg px-5 py-2.5 font-semibold text-white transition ${current
                          ? "bg-blue-600 hover:bg-blue-700"
                          : "bg-slate-700 hover:bg-slate-800"
                          }`}
                      >
                        {current
                          ? isUrdu
                            ? "جاری رکھیں"
                            : "Continue"
                          : isUrdu
                            ? "سبق کھولیں"
                            : "Open Lesson"}
                      </Link>
                    </div>
                  </div>
                );
              }

              /*
               * =================================================
               * LOCKED
               * =================================================
               */

              return (
                <div
                  key={lesson.id}
                  aria-disabled="true"
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-6 opacity-75"
                >
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-300 text-sm">
                          🔒
                        </span>

                        <p className="text-sm font-semibold text-slate-500">
                          {isUrdu
                            ? `سبق ${index + 1} مقفل`
                            : `Lesson ${index + 1} Locked`}
                        </p>
                      </div>

                      <h2 className="mt-2 text-xl font-bold text-slate-700">
                        {title}
                      </h2>

                      {description && (
                        <p className="mt-2 text-slate-500">
                          {description}
                        </p>
                      )}

                      <p className="mt-3 text-sm text-slate-500">
                        {isUrdu
                          ? "پچھلا سبق مکمل کریں تاکہ یہ سبق کھل جائے۔"
                          : "Complete the previous lesson to unlock this lesson."}
                      </p>
                    </div>

                    <span className="inline-flex shrink-0 items-center justify-center rounded-lg border border-slate-300 px-5 py-2.5 font-semibold text-slate-500">
                      {isUrdu
                        ? "مقفل"
                        : "Locked"}
                    </span>
                  </div>
                </div>
              );
            }
          )}
        </div>
      )}

      {/* =====================================================
          CURRENT LESSON CTA
      ===================================================== */}

      {unit.currentLesson && (
        <section className="mt-8 rounded-2xl border border-blue-200 bg-blue-50 p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-bold text-blue-900">
                {isUrdu
                  ? "سیکھنا جاری رکھیں"
                  : "Continue Learning"}
              </h2>

              <p className="mt-1 text-sm text-blue-700">
                {isUrdu
                  ? unit.currentLesson.titleUr
                  : unit.currentLesson.titleEn}
              </p>
            </div>

            <Link
              href={`/lessons/${unit.currentLesson.id}`}
              className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-2.5 font-semibold text-white transition hover:bg-blue-700"
            >
              {isUrdu
                ? "جاری رکھیں"
                : "Continue"}
            </Link>
          </div>
        </section>
      )}
    </main>
  );
}