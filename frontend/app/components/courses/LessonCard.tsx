import Link from "next/link";
import type { Lesson } from "@/types/lesson";
import { currentLanguage } from "@/lib/language";

interface LessonCardProps {
  lesson: Lesson;
  subjectId: string;
  levelId: string;
  unitId: string;
}

export default function LessonCard({
  lesson,
  subjectId,
  levelId,
  unitId,
}: LessonCardProps) {
  return (
    <Link
      href={`/courses/${subjectId}/${levelId}/${unitId}/${lesson.id}`}
      className="block rounded-2xl border border-slate-700 bg-slate-900 p-6 transition duration-300 hover:-translate-y-1 hover:border-lime-400 hover:shadow-xl"
    >
      <h3 className="text-2xl font-bold text-lime-300">
        {lesson.title[currentLanguage]}
      </h3>

      <p className="mt-3 text-gray-300">
        {lesson.description[currentLanguage]}
      </p>

      <div className="mt-6 inline-flex rounded-xl bg-lime-400 px-5 py-2 font-semibold text-black transition hover:bg-lime-300">
        Open Lesson →
      </div>
    </Link>
  );
}