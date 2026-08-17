"use client";

import { useLanguage } from "@/app/LanguageProvider";
import Card from "@/components/ui/Card";
import ProgressBar from "@/components/ui/ProgressBar";

type Props = {
  percentage: number;
  completedLessons: number;
  totalLessons: number;
  totalXP: number;
  streak: number;
  lastLearningDate: Date | null;
};

export default function ProgressSection({
  percentage,
  completedLessons,
  totalLessons,
  totalXP,
  streak,
  lastLearningDate,
}: Props) {
  const { language } = useLanguage();

  const isUrdu = language === "ur";

  const formattedDate = lastLearningDate
    ? new Date(lastLearningDate).toLocaleDateString(
      isUrdu ? "ur-PK" : "en-US"
    )
    : null;

  return (
    <Card>
      <section dir={isUrdu ? "rtl" : "ltr"}>
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-bold text-(--foreground)">
            {isUrdu
              ? "مجموعی تعلیمی پیش رفت"
              : "Overall Learning Progress"}
          </h2>

          <span className="rounded-full bg-(--surface-soft) px-3 py-1 text-sm font-semibold text-(--primary)">
            {percentage}%
          </span>
        </div>

        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between text-sm font-medium text-(--foreground)">
            <span>
              {isUrdu ? "پیش رفت" : "Progress"}
            </span>

            <span>{percentage}%</span>
          </div>

          <ProgressBar value={percentage} />
        </div>

        <p className="mt-4 text-(--foreground)">
          <span className="font-semibold">
            {completedLessons}
          </span>{" "}
          {isUrdu ? "میں سے" : "of"}{" "}
          <span className="font-semibold">
            {totalLessons}
          </span>{" "}
          {isUrdu
            ? "اسباق مکمل کیے گئے"
            : "lessons completed"}
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl bg-(--surface-soft) p-4">
            <p className="text-sm text-slate-500">
              {isUrdu ? "XP پوائنٹس" : "XP Points"}
            </p>

            <p className="mt-1 text-lg font-bold text-(--foreground)">
              {totalXP}
            </p>
          </div>

          <div className="rounded-xl bg-(--surface-soft) p-4">
            <p className="text-sm text-slate-500">
              {isUrdu ? "موجودہ سلسلہ" : "Current Streak"}
            </p>

            <p className="mt-1 text-lg font-bold text-(--foreground)">
              {streak}{" "}
              {isUrdu
                ? "دن"
                : streak === 1
                  ? "Day"
                  : "Days"}
            </p>
          </div>

          <div className="rounded-xl bg-(--surface-soft) p-4">
            <p className="text-sm text-slate-500">
              {isUrdu ? "آخری بار پڑھائی" : "Last Learning"}
            </p>

            <p className="mt-1 text-lg font-bold text-(--foreground)">
              {formattedDate ??
                (isUrdu ? "ابھی تک نہیں" : "Never")}
            </p>
          </div>
        </div>
      </section>
    </Card>
  );
}