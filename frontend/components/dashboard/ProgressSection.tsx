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
  return (
    <Card>
      <h2 className="text-2xl font-bold mb-4">
        Overall Learning Progress
      </h2>

      <ProgressBar value={percentage} />

      <p className="mt-4 text-slate-600">
        {completedLessons} of {totalLessons} lessons completed
      </p>

      <div className="mt-4 space-y-1 text-sm text-slate-500">
        <p>
          XP Points: <strong>{totalXP}</strong>
        </p>

        <p>
          Current Streak:{" "}
          <strong>
            {streak} Day{streak === 1 ? "" : "s"}
          </strong>
        </p>

        <p>
          Last Learning:{" "}
          <strong>
            {lastLearningDate
              ? new Date(lastLearningDate).toLocaleDateString()
              : "Never"}
          </strong>
        </p>
      </div>
    </Card>
  );
}