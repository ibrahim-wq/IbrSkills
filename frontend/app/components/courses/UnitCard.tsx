"use client";

import Link from "next/link";

import { useLanguage } from "@/app/LanguageProvider";

type UnitCardUnit = {
  id: string;
  slug: string;
  titleEn: string;
  titleUr: string;
  descriptionEn: string | null;
  descriptionUr: string | null;
};

interface UnitCardProps {
  unit: UnitCardUnit;
  subjectSlug: string;
  levelSlug: string;
}

export default function UnitCard({
  unit,
  subjectSlug,
  levelSlug,
}: UnitCardProps) {
  const { language } = useLanguage();

  const title =
    language === "ur"
      ? unit.titleUr
      : unit.titleEn;

  const description =
    language === "ur"
      ? unit.descriptionUr
      : unit.descriptionEn;

  return (
    <Link
      href={`/courses/${subjectSlug}/${levelSlug}/${unit.slug}`}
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
            ? "اس یونٹ میں سیکھنا شروع کریں۔"
            : "Start learning this unit.")}
      </p>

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
          ? "یونٹ کھولیں →"
          : "Open Unit →"}
      </div>
    </Link>
  );
}