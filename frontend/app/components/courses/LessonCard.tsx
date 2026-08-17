"use client";

import Link from "next/link";

import { useLanguage } from "@/app/LanguageProvider";

type LessonCardLesson = {
  id: string;
  slug: string;
  titleEn: string;
  titleUr: string;
  descriptionEn: string | null;
  descriptionUr: string | null;
  estimatedMinutes?: number | null;
  xpReward?: number | null;
};

interface LessonCardProps {
  lesson: LessonCardLesson;
  subjectSlug: string;
  levelSlug: string;
  unitSlug: string;
}

export default function LessonCard({
  lesson,
  subjectSlug,
  levelSlug,
  unitSlug,
}: LessonCardProps) {
  const { language } = useLanguage();

  const title =
    language === "ur"
      ? lesson.titleUr
      : lesson.titleEn;

  const description =
    language === "ur"
      ? lesson.descriptionUr
      : lesson.descriptionEn;

  return (
    <Link
      href={`/courses/${subjectSlug}/${levelSlug}/${unitSlug}/${lesson.slug}`}
      className="
        block
        rounded-2xl
        border
        border-slate-700
        bg-slate-900
        p-6
        transition
        duration-300
        hover:-translate-y-1
        hover:border-lime-400
        hover:shadow-xl
      "
    >
      <h3 className="text-2xl font-bold text-white">
        {title}
      </h3>

      <p className="mt-3 text-gray-300">
        {description ??
          (language === "ur"
            ? "اس سبق کو شروع کریں۔"
            : "Start this lesson.")}
      </p>

      <div className="mt-5 flex flex-wrap gap-2 text-xs text-gray-400">
        {lesson.estimatedMinutes != null && (
          <span className="rounded-lg bg-white/5 px-3 py-1">
            {lesson.estimatedMinutes} min
          </span>
        )}

        {lesson.xpReward != null && (
          <span className="rounded-lg bg-lime-400/10 px-3 py-1 text-lime-300">
            {lesson.xpReward} XP
          </span>
        )}
      </div>

      <div
        className="
          mt-6
          inline-flex
          rounded-xl
          bg-lime-400
          px-5
          py-2
          font-semibold
          text-black
          transition
          hover:bg-lime-300
        "
      >
        {language === "ur"
          ? "سبق کھولیں →"
          : "Open Lesson →"}
      </div>
    </Link>
  );
}