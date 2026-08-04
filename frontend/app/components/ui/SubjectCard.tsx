import Link from "next/link";
import type { Subject } from "@/types/subject";
import { currentLanguage } from "@/lib/language";

interface SubjectCardProps {
  subject: Subject;
}

export default function SubjectCard({
  subject,
}: SubjectCardProps) {
  return (
    <div className="rounded-3xl border border-lime-400/20 bg-[#173314] p-8 transition duration-300 hover:-translate-y-2 hover:border-lime-400 hover:shadow-2xl">

      <div className="text-6xl">
        {subject.icon}
      </div>

      <h2 className="mt-6 text-3xl font-bold text-lime-300">
        {currentLanguage === "ur"
          ? subject.nameUr
          : subject.nameEn}
      </h2>

      <p className="mt-4 text-gray-300">
        {currentLanguage === "ur"
          ? subject.descriptionUr
          : subject.descriptionEn}
      </p>

      <Link
        href={`/courses/${subject.id}`}
        className="mt-8 inline-flex rounded-xl bg-lime-400 px-6 py-3 font-semibold text-black transition hover:bg-lime-300"
      >
        Start Learning
      </Link>

    </div>
  );
}