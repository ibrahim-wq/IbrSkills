"use client";

import Link from "next/link";

import { useLanguage } from "@/app/LanguageProvider";

type Lesson = {
  id: string;
  slug: string;
  titleEn: string;
  titleUr: string;
  descriptionEn: string;
  estimatedMinutes: number;
};

type Unit = {
  id: string;
  titleEn: string;
  titleUr: string;
  lessons: Lesson[];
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

  return (
    <main
      dir={isUrdu ? "rtl" : "ltr"}
      className="mx-auto max-w-5xl px-6 py-10"
    >
      <section className="mb-10 rounded-2xl border bg-white p-8 shadow-sm">
        <h1 className="text-4xl font-bold">
          {unitTitle}
        </h1>
      </section>

      <div className="space-y-5">
        {unit.lessons.length > 0 ? (
          unit.lessons.map((lesson) => {
            const lessonTitle = isUrdu
              ? lesson.titleUr
              : lesson.titleEn;

            return (
              <div
                key={lesson.id}
                className="flex items-center justify-between rounded-xl border bg-white p-6"
              >
                <div>
                  <h2 className="text-xl font-semibold">
                    {lessonTitle}
                  </h2>

                  <p className="mt-2 text-sm text-slate-400">
                    {lesson.estimatedMinutes}{" "}
                    {isUrdu ? "منٹ" : "min"}
                  </p>
                </div>

                <Link
                  href={`/lessons/${lesson.id}`}
                  className="rounded-lg bg-blue-600 px-5 py-2 text-white transition hover:bg-blue-700"
                >
                  {isUrdu
                    ? "سبق کھولیں"
                    : "Open Lesson"}
                </Link>
              </div>
            );
          })
        ) : (
          <div className="rounded-xl border border-dashed p-8 text-center text-slate-500">
            {isUrdu
              ? "اس یونٹ میں ابھی کوئی سبق موجود نہیں۔"
              : "No lessons found."}
          </div>
        )}
      </div>
    </main>
  );
}