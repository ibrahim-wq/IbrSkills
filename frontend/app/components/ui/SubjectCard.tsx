"use client";

import Link from "next/link";

import { useLanguage } from "@/app/LanguageProvider";

type SubjectCardSubject = {
  id: string;
  slug: string;
  nameEn: string;
  nameUr: string;
  descriptionEn: string | null;
  descriptionUr: string | null;
  icon: string | null;
  color: string | null;
};

interface SubjectCardProps {
  subject: SubjectCardSubject;
}

export default function SubjectCard({
  subject,
}: SubjectCardProps) {
  const { language } = useLanguage();

  const name =
    language === "ur"
      ? subject.nameUr
      : subject.nameEn;

  const description =
    language === "ur"
      ? subject.descriptionUr
      : subject.descriptionEn;

  return (
    <div className="rounded-3xl border border-slate-700 bg-slate-900 p-8 transition duration-300 hover:-translate-y-1 hover:border-lime-400 hover:shadow-xl">
      <div className="text-6xl">
        {subject.icon ?? "📚"}
      </div>

      <h2 className="mt-6 text-3xl font-bold text-lime-300">
        {name}
      </h2>

      <p className="mt-4 text-gray-300">
        {description ??
          (language === "ur"
            ? "اس مضمون میں سیکھنے کا آغاز کریں۔"
            : "Start learning this subject.")}
      </p>

      <Link
        href={`/courses/${subject.slug}`}
        className="mt-8 inline-flex rounded-xl bg-lime-400 px-6 py-3 font-semibold text-black transition hover:bg-lime-300"
      >
        {language === "ur"
          ? "سیکھنا شروع کریں"
          : "Start Learning"}
      </Link>
    </div>
  );
}