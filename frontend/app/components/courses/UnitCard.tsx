import Link from "next/link";
import type { Unit } from "@/types/unit";
import { currentLanguage } from "@/lib/language";

interface UnitCardProps {
  unit: Unit;
  subjectId: string;
  levelId: string;
}

export default function UnitCard({
  unit,
  subjectId,
  levelId,
}: UnitCardProps) {
  return (
    <Link
      href={`/courses/${subjectId}/${levelId}/${unit.id}`}
      className="block rounded-2xl border border-slate-700 bg-slate-900 p-6 transition hover:-translate-y-1 hover:border-lime-400 hover:shadow-xl"
    >
      <h3 className="text-2xl font-bold text-lime-300">
        {unit.title[currentLanguage]}
      </h3>

      <p className="mt-3 text-gray-300">
        {unit.description[currentLanguage]}
      </p>

      <div className="mt-6 inline-flex rounded-xl bg-lime-400 px-5 py-2 font-semibold text-black">
        Open Unit →
      </div>
    </Link>
  );
}