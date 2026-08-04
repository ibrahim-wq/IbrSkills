import { units } from "@/data/units";
import UnitCard from "@/app/components/courses/UnitCard";

interface PageProps {
  params: Promise<{
    id: string;
    levelId: string;
  }>;
}

export default async function LevelPage({
  params,
}: PageProps) {
  const { id, levelId } = await params;

  const filteredUnits = units.filter(
    (unit) =>
      unit.subjectId === id &&
      unit.levelId === levelId
  );

  return (
    <main className="min-h-screen bg-[#0d1f0a] py-20">
      <div className="mx-auto max-w-7xl px-6">

        <h1 className="text-5xl font-bold text-white capitalize">
          {id}
        </h1>

        <h2 className="mt-3 text-2xl text-lime-400">
          {levelId}
        </h2>

        <p className="mt-4 text-gray-400">
          Select a unit to continue learning.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {filteredUnits.map((unit) => (
            <UnitCard
              key={unit.id}
              unit={unit}
              subjectId={id}
              levelId={levelId}
            />
          ))}

        </div>

      </div>
    </main>
  );
}