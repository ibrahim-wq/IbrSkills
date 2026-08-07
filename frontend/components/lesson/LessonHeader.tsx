import ProgressBar from "@/components/ui/ProgressBar";

type Props = {
  subjectName: string;
  levelName: string;
  unitName: string;
  lessonTitle: string;
  lessonNumber: number;
  totalLessons: number;
  estimatedMinutes: number;
  progress: number;
  xpReward?: number;
};

export default function LessonHeader({
  subjectName,
  levelName,
  unitName,
  lessonTitle,
  lessonNumber,
  totalLessons,
  estimatedMinutes,
  progress,
  xpReward = 50,
}: Props) {
  return (
    <section className="rounded-2xl border bg-white p-6 shadow-sm">
      <div className="space-y-2">
        <p className="text-sm font-medium text-blue-600">
          {subjectName}
        </p>

        <p className="text-sm text-slate-500">
          {levelName} • {unitName}
        </p>

        <h1 className="text-4xl font-bold">
          {lessonTitle}
        </h1>

        <p className="text-sm text-slate-500">
          Lesson {lessonNumber} of {totalLessons}
        </p>
      </div>

      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span>Progress</span>
          <span>{progress}%</span>
        </div>

        <ProgressBar value={progress} />
      </div>

      <div className="mt-6 flex items-center gap-8 text-sm text-slate-600">
        <div>
          Time: <strong>{estimatedMinutes} min</strong>
        </div>

        <div>
          XP: <strong>{xpReward}</strong>
        </div>
      </div>
    </section>
  );
}