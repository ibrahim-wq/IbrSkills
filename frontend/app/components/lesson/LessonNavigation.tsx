import Link from "next/link";

interface LessonNavigationProps {
  previousHref?: string;
  nextHref?: string;
}

export default function LessonNavigation({
  previousHref,
  nextHref,
}: LessonNavigationProps) {
  return (
    <div className="mt-16 flex justify-between">

      {previousHref ? (
        <Link
          href={previousHref}
          className="rounded-xl bg-slate-800 px-6 py-3 text-white hover:bg-slate-700"
        >
          ← Previous Lesson
        </Link>
      ) : (
        <div />
      )}

      {nextHref ? (
        <Link
          href={nextHref}
          className="rounded-xl bg-lime-400 px-6 py-3 font-semibold text-black hover:bg-lime-300"
        >
          Next Lesson →
        </Link>
      ) : (
        <div />
      )}

    </div>
  );
}