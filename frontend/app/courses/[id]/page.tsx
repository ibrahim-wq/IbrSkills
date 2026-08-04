import { levels } from "@/data/levels";
import LevelCard from "@/app/components/courses/LevelCard";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function SubjectPage({
  params,
}: PageProps) {
  const { id } = await params;

  const filteredLevels = levels.filter(
    (level) => level.subjectId === id
  );

  return (
    <main className="min-h-screen bg-[#0d1f0a] py-20">
      <div className="mx-auto max-w-7xl px-6">

        <h1 className="text-5xl font-bold text-white capitalize">
          {id}
        </h1>

        <p className="mt-4 text-gray-400">
          Select a level to begin learning.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {filteredLevels.map((level) => (
            <LevelCard
              key={`${level.subjectId}-${level.id}`}
              level={level}
              subjectId={id}
            />
          ))}

        </div>

      </div>
    </main>
  );
}