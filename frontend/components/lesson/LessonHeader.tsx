"use client";

import { useLanguage } from "@/app/LanguageProvider";
import ProgressBar from "@/components/ui/ProgressBar";

type Props = {
  subjectNameEn: string;
  subjectNameUr: string;

  levelNameEn: string;
  levelNameUr: string;

  unitNameEn: string;
  unitNameUr: string;

  lessonTitleEn: string;
  lessonTitleUr: string;

  lessonNumber: number;
  totalLessons: number;
  estimatedMinutes: number;
  progress: number;
  xpReward?: number;
};

export default function LessonHeader({
  subjectNameEn,
  subjectNameUr,
  levelNameEn,
  levelNameUr,
  unitNameEn,
  unitNameUr,
  lessonTitleEn,
  lessonTitleUr,
  lessonNumber,
  totalLessons,
  estimatedMinutes,
  progress,
  xpReward = 50,
}: Props) {
  const { language } = useLanguage();

  const isUrdu = language === "ur";

  const subjectName = isUrdu
    ? subjectNameUr
    : subjectNameEn;

  const levelName = isUrdu
    ? levelNameUr
    : levelNameEn;

  const unitName = isUrdu
    ? unitNameUr
    : unitNameEn;

  const lessonTitle = isUrdu
    ? lessonTitleUr
    : lessonTitleEn;

  return (
    <section
      dir={isUrdu ? "rtl" : "ltr"}
      className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div>
        <p className="text-sm font-semibold text-blue-600">
          {subjectName}
        </p>

        <p className="mt-1 text-sm text-slate-500">
          {levelName} • {unitName}
        </p>

        <h1 className="mt-4 text-4xl font-bold text-slate-900">
          {lessonTitle}
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          {isUrdu
            ? `سبق ${lessonNumber} از ${totalLessons}`
            : `Lesson ${lessonNumber} of ${totalLessons}`}
        </p>
      </div>

      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between text-sm font-medium">
          <span>
            {isUrdu
              ? "سبق کی پیش رفت"
              : "Lesson Progress"}
          </span>

          <span>{progress}%</span>
        </div>

        <ProgressBar value={progress} />
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <div className="rounded-xl bg-slate-100 px-4 py-3">
          <p className="text-xs text-slate-500">
            {isUrdu
              ? "متوقع وقت"
              : "Estimated Time"}
          </p>

          <p className="font-semibold text-slate-900">
            {estimatedMinutes}{" "}
            {isUrdu ? "منٹ" : "min"}
          </p>
        </div>

        <div className="rounded-xl bg-lime-50 px-4 py-3">
          <p className="text-xs text-slate-500">
            {isUrdu
              ? "XP انعام"
              : "XP Reward"}
          </p>

          <p className="font-semibold text-lime-700">
            +{xpReward} XP
          </p>
        </div>
      </div>
    </section>
  );
}
