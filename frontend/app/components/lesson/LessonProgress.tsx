interface LessonProgressProps {
  current: number;
  total: number;
}

export default function LessonProgress({
  current,
  total,
}: LessonProgressProps) {
  const percentage = (current / total) * 100;

  return (
    <div className="mb-10">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-sm font-semibold text-lime-300">
          Lesson Progress
        </span>

        <span className="text-sm text-gray-400">
          {current} / {total}
        </span>
      </div>

      <div className="h-3 overflow-hidden rounded-full bg-slate-800">
        <div
          className="h-full rounded-full bg-lime-400 transition-all duration-500"
          style={{
            width: `${percentage}%`,
          }}
        />
      </div>
    </div>
  );
}