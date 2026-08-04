import { lessons } from "@/data/lessons";
import LessonCard from "@/app/components/courses/LessonCard";

interface PageProps {
  params: Promise<{
    id: string;
    levelId: string;
    unitId: string;
  }>;
}

export default async function UnitPage({
  params,
}: PageProps) {
  const { id, levelId, unitId } = await params;

  const filteredLessons = lessons.filter(
    (lesson) =>
      lesson.subjectId === id &&
      lesson.levelId === levelId &&
      lesson.unitId === unitId
  );

  return (
    <main className="min-h-screen bg-[#0d1f0a] py-20">
      <div className="mx-auto max-w-7xl px-6">

        <h1 className="text-5xl font-bold text-white">
          {unitId}
        </h1>

        <p className="mt-4 text-gray-400">
          Select a lesson to continue learning.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {filteredLessons.map((lesson) => (
            <LessonCard
              key={lesson.id}
              lesson={lesson}
              subjectId={id}
              levelId={levelId}
              unitId={unitId}
            />
          ))}

        </div>

      </div>
    </main>
  );
}