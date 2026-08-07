import Card from "@/components/ui/Card";

type AchievementCardProps = {
  title: string;
  description: string;
  progress: number;
  completed: boolean;
};

export default function AchievementCard({
  title,
  description,
  progress,
  completed,
}: AchievementCardProps) {
  return (
    <Card>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">
            🏆 {title}
          </h2>

          {completed ? (
            <span className="text-green-600 font-semibold">
              Completed
            </span>
          ) : (
            <span className="text-slate-500">
              In Progress
            </span>
          )}
        </div>

        <p className="text-slate-500">
          {description}
        </p>

        <div className="w-full h-3 rounded-full bg-slate-200 overflow-hidden">
          <div
            className="h-full rounded-full bg-yellow-500 transition-all duration-500"
            style={{
              width: `${progress}%`,
            }}
          />
        </div>

        <p className="text-sm font-semibold">
          {progress}% Complete
        </p>
      </div>
    </Card>
  );
}