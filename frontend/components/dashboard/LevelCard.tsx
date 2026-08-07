type LevelCardProps = {
  level: number;
  totalXP: number;
  xpIntoCurrentLevel: number;
  xpNeededForNextLevel: number;
  progressToNextLevel: number;
};

export default function LevelCard({
  level,
  totalXP,
  xpIntoCurrentLevel,
  xpNeededForNextLevel,
  progressToNextLevel,
}: LevelCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">
            Current Level
          </p>

          <h2 className="mt-2 text-4xl font-bold text-slate-900">
            {level}
          </h2>
        </div>

        <div className="text-5xl">
          🏆
        </div>
      </div>

      <div className="mt-6">
        <div className="mb-2 flex justify-between text-sm text-slate-600">
          <span>
            XP Progress
          </span>

          <span>
            {progressToNextLevel}%
          </span>
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-blue-600 transition-all duration-500"
            style={{
              width: `${progressToNextLevel}%`,
            }}
          />
        </div>
      </div>

      <div className="mt-5 space-y-2 text-sm text-slate-600">
        <p>
          Total XP: <strong>{totalXP}</strong>
        </p>

        <p>
          Current Level XP:{" "}
          <strong>
            {xpIntoCurrentLevel} / {xpNeededForNextLevel}
          </strong>
        </p>
      </div>
    </div>
  );
}