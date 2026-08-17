"use client";

import { useLanguage } from "@/app/LanguageProvider";
import Card from "@/components/ui/Card";
import ProgressBar from "@/components/ui/ProgressBar";

type Props = {
  targetLessons: number;
  completedLessons: number;
  targetXP: number;
  earnedXP: number;
  completed: boolean;
};

export default function DailyGoalCard({
  targetLessons,
  completedLessons,
  targetXP,
  earnedXP,
  completed,
}: Props) {
  const { language } = useLanguage();

  const isUrdu = language === "ur";

  const lessonProgress =
    targetLessons === 0
      ? 0
      : Math.min(
          100,
          Math.max(
            0,
            (completedLessons /
              targetLessons) *
              100
          )
        );

  const xpProgress =
    targetXP === 0
      ? 0
      : Math.min(
          100,
          Math.max(
            0,
            (earnedXP / targetXP) * 100
          )
        );

  return (
    <Card>
      <section
        dir={isUrdu ? "rtl" : "ltr"}
      >
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl font-bold text-slate-900">
            {isUrdu
              ? "آج کا ہدف"
              : "Today's Goal"}
          </h2>

          <span
            className={`font-semibold ${
              completed
                ? "text-green-600"
                : "text-orange-500"
            }`}
          >
            {completed
              ? isUrdu
                ? "مکمل ✓"
                : "Completed ✓"
              : isUrdu
                ? "جاری ہے"
                : "In Progress"}
          </span>
        </div>

        <div className="mt-6 space-y-6">
          <div>
            <div className="mb-2 flex justify-between text-sm">
              <span>
                {isUrdu
                  ? "اسباق"
                  : "Lessons"}
              </span>

              <span>
                {completedLessons} /{" "}
                {targetLessons}
              </span>
            </div>

            <ProgressBar
              value={lessonProgress}
            />
          </div>

          <div>
            <div className="mb-2 flex justify-between text-sm">
              <span>XP</span>

              <span>
                {earnedXP} / {targetXP}
              </span>
            </div>

            <ProgressBar
              value={xpProgress}
            />
          </div>
        </div>
      </section>
    </Card>
  );
}
