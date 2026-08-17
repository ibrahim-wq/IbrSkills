"use client";

import Link from "next/link";

import { useLanguage } from "@/app/LanguageProvider";

type LevelCardLevel = {
  id: string;
  slug: string;
  titleEn: string;
  titleUr: string;
  descriptionEn: string | null;
  descriptionUr: string | null;
};

interface LevelCardProps {
  level: LevelCardLevel;
  subjectSlug: string;
}

export default function LevelCard({
  level,
  subjectSlug,
}: LevelCardProps) {
  const { language } = useLanguage();

  const title =
    language === "ur"
      ? level.titleUr
      : level.titleEn;

  const description =
    language === "ur"
      ? level.descriptionUr
      : level.descriptionEn;

  return (
    <Link
      href={`/courses/${subjectSlug}/${level.slug}`}
      className="
        block
        rounded-2xl
        border
        border-slate-700
        bg-slate-900
        p-8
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
            ? "اس لیول میں سیکھنا شروع کریں۔"
            : "Start learning this level.")}
      </p>

      <div
        className="
          mt-8
          inline-flex
          rounded-xl
          bg-lime-400
          px-6
          py-3
          font-semibold
          text-black
          transition
          hover:bg-lime-300
        "
      >
        {language === "ur"
          ? "لیول کھولیں →"
          : "Open Level →"}
      </div>
    </Link>
  );
}