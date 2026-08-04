import Link from "next/link";
import type { Level } from "@/types/level";
import { currentLanguage } from "@/lib/language";

interface LevelCardProps {
  level: Level;
  subjectId: string;
}

export default function LevelCard({
  level,
  subjectId,
}: LevelCardProps) {
  return (
    <Link
      href={`/courses/${subjectId}/${level.id}`}
      className="block rounded-2xl border border-slate-700 bg-slate-900 p-8 transition duration-300 hover:-translate-y-1 hover:border-lime-400 hover:shadow-xl"
    >
      <h2 className="text-3xl font-bold text-lime-300">
        {level.title[currentLanguage]}
      </h2>

      <p className="mt-3 text-gray-300">
        {level.description[currentLanguage]}
      </p>

      <div className="mt-8 inline-flex rounded-xl bg-lime-400 px-6 py-3 font-semibold text-black transition hover:bg-lime-300">
        Open Level →
      </div>
    </Link>
  );
}