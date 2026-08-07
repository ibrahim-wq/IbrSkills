import Link from "next/link";

import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

type Subject = {
  id: string;
  slug: string;
  nameEn: string;
  levels: {
    units: {
      lessons: {
        id: string;
      }[];
    }[];
  }[];
};

type Props = {
  subjects: Subject[];
};

export default function SubjectSection({
  subjects,
}: Props) {
  return (
    <Card>
      <h2 className="text-2xl font-bold mb-6">
        Available Subjects
      </h2>

      <div className="space-y-4">
        {subjects.map((subject) => {
          const lessonCount =
            subject.levels.reduce(
              (levelTotal, level) =>
                levelTotal +
                level.units.reduce(
                  (unitTotal, unit) =>
                    unitTotal + unit.lessons.length,
                  0
                ),
              0
            );

          return (
            <div
              key={subject.id}
              className="flex items-center justify-between border rounded-xl p-4"
            >
              <div>
                <h3 className="font-semibold">
                  {subject.nameEn}
                </h3>

                <p className="text-sm text-slate-500">
                  {lessonCount} Lessons
                </p>
              </div>

              <Link href={`/subjects/${subject.slug}`}>
                <Button>
                  Open
                </Button>
              </Link>
            </div>
          );
        })}
      </div>
    </Card>
  );
}