"use client";

import Link from "next/link";

import { useLanguage } from "@/app/LanguageProvider";

type Lesson = {
  id: string;
  titleEn: string;
  titleUr?: string;
};

type Props = {
  previousLesson: Lesson | null;
  nextLesson: Lesson | null;
};

export default function LessonNavigation({
  previousLesson,
  nextLesson,
}: Props) {
  const { language } = useLanguage();

  const isUrdu = language === "ur";

  return (
    <div
      dir={isUrdu ? "rtl" : "ltr"}
      className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
    >
      {previousLesson ? (
        <Link
          href={`/lessons/${previousLesson.id}`}
          className="inline-flex flex-col rounded-xl border border-slate-300 px-5 py-3 transition hover:bg-slate-100"
        >
          <span className="text-sm font-medium text-slate-500">
            {isUrdu
              ? "پچھلا سبق"
              : "Previous Lesson"}
          </span>

          <span className="mt-1 font-semibold text-slate-800">
            {isUrdu && previousLesson.titleUr
              ? previousLesson.titleUr
              : previousLesson.titleEn}
          </span>
        </Link>
      ) : (
        <div />
      )}

      {nextLesson ? (
        <Link
          href={`/lessons/${nextLesson.id}`}
          className="inline-flex flex-col rounded-xl bg-blue-600 px-5 py-3 text-white transition hover:bg-blue-700"
        >
          <span className="text-sm font-medium text-blue-100">
            {isUrdu
              ? "اگلا سبق"
              : "Next Lesson"}
          </span>

          <span className="mt-1 font-semibold">
            {isUrdu && nextLesson.titleUr
              ? nextLesson.titleUr
              : nextLesson.titleEn}
          </span>
        </Link>
      ) : (
        <div className="rounded-xl bg-green-50 px-5 py-3">
          <span className="font-semibold text-green-700">
            {isUrdu
              ? "کورس مکمل"
              : "Course Complete"}
          </span>
        </div>
      )}
    </div>
  );
}
