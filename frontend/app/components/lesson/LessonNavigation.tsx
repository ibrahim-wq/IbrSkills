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
    <div className="mt-16 flex items-center justify-between gap-4">
      {/* Previous Lesson */}

      <div>
        {previousHref ? (
          <Link
            href={previousHref}
            className="inline-flex items-center rounded-xl bg-slate-800 px-6 py-3 text-white transition hover:bg-slate-700"
          >
            <span className="mr-2">←</span>
            Previous Lesson
          </Link>
        ) : (
          <div />
        )}
      </div>

      {/* Next Lesson */}

      <div>
        {nextHref ? (
          <Link
            href={nextHref}
            className="inline-flex items-center rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
          >
            Next Lesson
            <span className="ml-2">→</span>
          </Link>
        ) : null}
      </div>
    </div>
  );
}