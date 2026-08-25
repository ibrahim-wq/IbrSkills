"use client";

import Link from "next/link";

import { useLanguage } from "@/app/LanguageProvider";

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

type Unit = {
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
  unit: Unit;
};

export default function UnitContent({ unit }: Props) {
  const { language } = useLanguage();

  const isUrdu = language === "ur";

  const unitTitle = isUrdu
    ? unit.titleUr
    : unit.titleEn;

  const unitDescription = isUrdu
    ? unit.descriptionUr
    : unit.descriptionEn;

  const completedLessons =
    unit.progress.completedLessons;

  const totalLessons =
    unit.progress.totalLessons;

  const percentage =
    unit.progress.percentage;

  const subjectSlug = unit.level.subject.slug;
  const levelSlug = unit.level.slug;
  const unitSlug = unit.slug;

  return (
    <main
      dir={isUrdu ? "rtl" : "ltr"}
      className="min-h-screen bg-[#0d1f0a] py-16"
    >
      <div className="mx-auto max-w-5xl px-6">

        {/* =====================================================
            BREADCRUMB
        ===================================================== */}

        <nav className="mb-8 text-sm text-slate-400">
          <Link
            href="/courses"
            className="transition hover:text-white"
          >
            {isUrdu ? "کورسز" : "Courses"}
          </Link>

          <span className="mx-2">/</span>

          <Link
            href={`/courses/${subjectSlug}`}
            className="transition hover:text-white"
          >
            {isUrdu
              ? unit.level.subject.nameUr
              : unit.level.subject.nameEn}
          </Link>

          <span className="mx-2">/</span>

          <Link
            href={`/courses/${subjectSlug}/${levelSlug}`}
            className="transition hover:text-white"
          >
            {isUrdu
              ? unit.level.titleUr
              : unit.level.titleEn}
          </Link>

          <span className="mx-2">/</span>

          <span className="text-slate-300">
            {unitTitle}
          </span>
        </nav>

        {/* =====================================================
            HEADER
        ===================================================== */}

        <section className="mb-10 rounded-3xl border border-slate-700 bg-slate-900 p-8 shadow-xl">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">

            <div>
              <div className="mb-3 flex items-center gap-3">
                {unit.level.subject.icon && (
                  <span className="text-3xl">
                    {unit.level.subject.icon}
                  </span>
                )}

                <span className="text-sm font-semibold text-blue-400">
                  {isUrdu
                    ? unit.level.titleUr
                    : unit.level.titleEn}
                </span>
              </div>

              <h1 className="text-4xl font-bold text-white">
                {unitTitle}
              </h1>

              {unitDescription && (
                <p className="mt-4 max-w-3xl leading-7 text-slate-400">
                  {unitDescription}
                </p>
              )}
            </div>

            {/* Progress */}

            <div className="min-w-[180px] rounded-2xl border border-slate-700 bg-slate-800 p-5">
              <p className="text-sm text-slate-400">
                {isUrdu
                  ? "یونٹ کی پیش رفت"
                  : "Unit Progress"}
              </p>

              <p className="mt-2 text-3xl font-bold text-white">
                {percentage}%
              </p>

              <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-700">
                <div
                  className="h-full rounded-full bg-blue-600 transition-all"
                  style={{
                    width: `${Math.min(
                      Math.max(percentage, 0),
                      100
                    )}%`,
                  }}
                />
              </div>

              <p className="mt-2 text-xs text-slate-400">
                {completedLessons} / {totalLessons}{" "}
                {isUrdu
                  ? "اسباق مکمل"
                  : "lessons completed"}
              </p>
            </div>
          </div>
        </section>

        {/* =====================================================
            LESSONS
        ===================================================== */}

        <section>
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-white">
              {isUrdu
                ? "یونٹ کے اسباق"
                : "Unit Lessons"}
            </h2>

            <p className="mt-2 text-slate-400">
              {isUrdu
                ? "اسباق ترتیب وار مکمل کریں۔"
                : "Complete the lessons in sequence."}
            </p>
          </div>

          {unit.lessons.length > 0 ? (
            <div className="space-y-5">
              {unit.lessons.map(
                (lesson, index) => {
                  const lessonTitle = isUrdu
                    ? lesson.titleUr
                    : lesson.titleEn;

                  const lessonDescription =
                    isUrdu
                      ? lesson.descriptionUr
                      : lesson.descriptionEn;

                  const lessonHref =
                    `/courses/${subjectSlug}/${levelSlug}/${unitSlug}/${lesson.slug}`;

                  return (
                    <article
                      key={lesson.id}
                      className={`rounded-2xl border p-6 shadow-sm transition ${lesson.progress.completed
                        ? "border-green-700 bg-green-950/40"
                        : lesson.current
                          ? "border-blue-600 bg-blue-950/40 shadow-md"
                          : lesson.unlocked
                            ? "border-slate-700 bg-slate-900 hover:border-slate-500"
                            : "border-slate-800 bg-slate-950 opacity-70"
                        }`}
                    >
                      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                        {/* Lesson information */}

                        <div className="min-w-0">
                          <div className="flex items-center gap-3">
                            <span
                              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${lesson.progress.completed
                                ? "bg-green-600 text-white"
                                : lesson.current
                                  ? "bg-blue-600 text-white"
                                  : lesson.unlocked
                                    ? "bg-slate-700 text-slate-200"
                                    : "bg-slate-800 text-slate-500"
                                }`}
                            >
                              {index + 1}
                            </span>

                            <div className="min-w-0">
                              <h3 className="text-xl font-bold text-white">
                                {lessonTitle}
                              </h3>

                              {lesson.current &&
                                !lesson.progress.completed && (
                                  <p className="mt-1 text-sm font-semibold text-blue-400">
                                    {isUrdu
                                      ? "موجودہ سبق"
                                      : "Current Lesson"}
                                  </p>
                                )}

                              {lesson.progress.completed && (
                                <p className="mt-1 text-sm font-semibold text-green-400">
                                  {isUrdu
                                    ? "مکمل"
                                    : "Completed"}
                                </p>
                              )}
                            </div>
                          </div>

                          {lessonDescription && (
                            <p className="mt-4 text-slate-400">
                              {lessonDescription}
                            </p>
                          )}

                          <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-400">
                            <span>
                              {lesson.estimatedMinutes}{" "}
                              {isUrdu
                                ? "منٹ"
                                : "min"}
                            </span>

                            <span>
                              +{lesson.xpReward} XP
                            </span>

                            {lesson.progress.percentage > 0 && (
                              <span>
                                {lesson.progress.percentage}%
                              </span>
                            )}
                          </div>

                          {/* Lesson progress */}

                          {lesson.progress.percentage > 0 &&
                            !lesson.progress.completed && (
                              <div className="mt-4 max-w-md">
                                <div className="h-2 overflow-hidden rounded-full bg-slate-700">
                                  <div
                                    className="h-full rounded-full bg-blue-600"
                                    style={{
                                      width: `${Math.min(
                                        Math.max(
                                          lesson.progress.percentage,
                                          0
                                        ),
                                        100
                                      )}%`,
                                    }}
                                  />
                                </div>
                              </div>
                            )}
                        </div>

                        {/* Action */}

                        {lesson.progress.completed ? (
                          <Link
                            href={lessonHref}
                            className="inline-flex shrink-0 items-center justify-center rounded-lg border border-green-600 bg-green-950 px-5 py-2.5 font-semibold text-green-400 transition hover:bg-green-900"
                          >
                            {isUrdu
                              ? "دوبارہ کھولیں"
                              : "Review Lesson"}
                          </Link>
                        ) : lesson.unlocked ? (
                          <Link
                            href={lessonHref}
                            className={`inline-flex shrink-0 items-center justify-center rounded-lg px-5 py-2.5 font-semibold text-white transition ${lesson.current
                              ? "bg-blue-600 hover:bg-blue-700"
                              : "bg-slate-700 hover:bg-slate-600"
                              }`}
                          >
                            {lesson.current
                              ? isUrdu
                                ? "جاری رکھیں"
                                : "Continue"
                              : isUrdu
                                ? "سبق کھولیں"
                                : "Open Lesson"}
                          </Link>
                        ) : (
                          <span className="inline-flex shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 px-5 py-2.5 font-semibold text-slate-500">
                            {isUrdu
                              ? "مقفل"
                              : "Locked"}
                          </span>
                        )}
                      </div>
                    </article>
                  );
                }
              )}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900 p-10 text-center">
              <p className="text-slate-400">
                {isUrdu
                  ? "اس یونٹ میں ابھی کوئی سبق موجود نہیں۔"
                  : "No lessons found in this unit."}
              </p>
            </div>
          )}
        </section>

        {/* =====================================================
            CURRENT LESSON
        ===================================================== */}

        {unit.currentLesson && (
          <section className="mt-10 rounded-2xl border border-blue-800 bg-blue-950/40 p-6">
            <p className="text-sm font-semibold text-blue-400">
              {isUrdu
                ? "جاری رکھنے کے لیے تجویز کردہ"
                : "Recommended Next"}
            </p>

            <h2 className="mt-2 text-xl font-bold text-white">
              {isUrdu
                ? unit.currentLesson.titleUr
                : unit.currentLesson.titleEn}
            </h2>

            <Link
              href={`/courses/${subjectSlug}/${levelSlug}/${unitSlug}/${unit.currentLesson.slug}`}
              className="mt-4 inline-flex rounded-lg bg-blue-600 px-5 py-2.5 font-semibold text-white transition hover:bg-blue-700"
            >
              {isUrdu
                ? "جاری رکھیں"
                : "Continue Learning"}
            </Link>
          </section>
        )}
      </div>
    </main>
  );
}