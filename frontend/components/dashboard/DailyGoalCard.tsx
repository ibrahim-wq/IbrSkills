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
  const lessonProgress =
    targetLessons === 0
      ? 0
      : (completedLessons / targetLessons) * 100;

  const xpProgress =
    targetXP === 0
      ? 0
      : (earnedXP / targetXP) * 100;

  return (
    <Card>
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">
          Today&apos;s Goal
        </h2>

        <span
          className={`font-semibold ${completed
            ? "text-green-600"
            : "text-orange-500"
            }`}
        >
          {completed ? "Completed ✅" : "In Progress"}
        </span>
      </div>

      <div className="mt-6 space-y-6">
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span>Lessons</span>
            <span>
              {completedLessons} / {targetLessons}
            </span>
          </div>

          <ProgressBar value={lessonProgress} />
        </div>

        <div>
          <div className="flex justify-between text-sm mb-2">
            <span>XP</span>
            <span>
              {earnedXP} / {targetXP}
            </span>
          </div>

          <ProgressBar value={xpProgress} />
        </div>
      </div>
    </Card>
  );
}