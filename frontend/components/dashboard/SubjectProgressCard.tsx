type SubjectProgress = {
  id: string;
  slug: string;
  nameEn: string;
  nameUr: string;
  icon: string | null;
  color: string | null;

  totalLessons: number;
  completedLessons: number;
  percentage: number;
  earnedXP: number;
};

type Props = {
  subjects: SubjectProgress[];
};

export default function SubjectProgressCard({
  subjects,
}: Props) {
  return (
    <section className="rounded-2xl border bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-bold mb-6">
        Subject Progress
      </h2>

      <div className="space-y-6">
        {subjects.map((subject) => (
          <div key={subject.id}>
            <div className="mb-2 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">
                  {subject.icon ?? "📚"}
                </span>

                <div>
                  <p className="font-semibold">
                    {subject.nameEn}
                  </p>

                  <p className="text-sm text-slate-500">
                    {subject.completedLessons} /{" "}
                    {subject.totalLessons} Lessons
                  </p>
                </div>
              </div>

              <div className="text-right">
                <p className="font-semibold">
                  {subject.percentage}%
                </p>

                <p className="text-xs text-slate-500">
                  {subject.earnedXP} XP
                </p>
              </div>
            </div>

            <div className="h-3 overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${subject.percentage}%`,
                  backgroundColor: subject.color ?? "#2563EB",
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}