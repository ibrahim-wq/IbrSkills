"use client";

import Link from "next/link";

import { useLanguage } from "@/app/LanguageProvider";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

type Props = {
  lesson:
  | {
    id: string;
    titleEn: string;
    titleUr: string;
  }
  | null;
  completedLessons: number;
  totalLessons: number;
};

export default function ResumeSection({
  lesson,
  completedLessons,
  totalLessons,
}: Props) {
  const { language } = useLanguage();

  const isUrdu = language === "ur";

  const hasStarted = completedLessons > 0;
  const isLearningComplete =
    totalLessons > 0 && completedLessons >= totalLessons;

  return (
    <Card>
      <section
        dir={isUrdu ? "rtl" : "ltr"}
        className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            {isUrdu ? "پڑھائی جاری رکھیں" : "Resume Learning"}
          </h2>

          <p className="mt-2 text-slate-500">
            {lesson
              ? isUrdu
                ? lesson.titleUr
                : lesson.titleEn
              : isLearningComplete
                ? isUrdu
                  ? "آپ نے دستیاب تمام اسباق مکمل کر لیے ہیں۔"
                  : "You have completed all available lessons."
                : hasStarted
                  ? isUrdu
                    ? "اس وقت جاری رکھنے کے لیے کوئی نیا سبق دستیاب نہیں۔"
                    : "There is no lesson available to resume right now."
                  : isUrdu
                    ? "آپ نے ابھی تک پڑھائی شروع نہیں کی۔"
                    : "You haven't started learning yet."}
          </p>
        </div>

        {lesson ? (
          <Link href={`/lessons/${lesson.id}`}>
            <Button>
              {isUrdu ? "جاری رکھیں" : "Resume"}
            </Button>
          </Link>
        ) : isLearningComplete ? (
          <Link href="/subjects">
            <Button>
              {isUrdu ? "مزید سیکھیں" : "Explore More"}
            </Button>
          </Link>
        ) : (
          <Link href="/subjects">
            <Button>
              {isUrdu ? "پڑھنا شروع کریں" : "Start Learning"}
            </Button>
          </Link>
        )}
      </section>
    </Card>
  );
}