"use client";

import { useLanguage } from "@/app/LanguageProvider";
import Link from "next/link";

type Props = {
  previousHref?: string;
  nextHref?: string;
  previousTitleEn?: string;
  previousTitleUr?: string;
  nextTitleEn?: string;
  nextTitleUr?: string;
};

export default function LessonNavigation({
  previousHref,
  nextHref,
  previousTitleEn,
  previousTitleUr,
  nextTitleEn,
  nextTitleUr,
}: Props) {
  const { language } = useLanguage();

  const isUrdu = language === "ur";

  return (
    <div
      dir={isUrdu ? "rtl" : "ltr"}
      className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
    >
      {/* Previous Lesson */}
      {previousHref ? (
        <Link
          href={previousHref}
          className="inline-flex min-w-[180px] flex-col rounded-xl border border-slate-300 bg-white px-5 py-3 text-slate-800 transition hover:bg-slate-100"
        >
          <span className="text-sm font-medium text-slate-500">
            {isUrdu ? "پچھلا سبق" : "Previous Lesson"}
          </span>

          {(previousTitleEn || previousTitleUr) && (
            <span className="mt-1 font-semibold">
              {isUrdu
                ? previousTitleUr || previousTitleEn
                : previousTitleEn || previousTitleUr}
            </span>
          )}
        </Link>
      ) : (
        <div />
      )}

      {/* Next Lesson */}
      {nextHref ? (
        <Link
          href={nextHref}
          className="inline-flex min-w-[180px] flex-col rounded-xl bg-slate-900 px-5 py-3 text-white transition hover:bg-slate-800"
        >
          <span className="text-sm font-medium text-slate-300">
            {isUrdu ? "اگلا سبق" : "Next Lesson"}
          </span>

          {(nextTitleEn || nextTitleUr) && (
            <span className="mt-1 font-semibold">
              {isUrdu
                ? nextTitleUr || nextTitleEn
                : nextTitleEn || nextTitleUr}
            </span>
          )}
        </Link>
      ) : (
        <div className="rounded-xl bg-green-50 px-5 py-3">
          <span className="font-semibold text-green-700">
            {isUrdu ? "یونٹ مکمل" : "Unit Complete"}
          </span>
        </div>
      )}
    </div>
  );
}