import Link from "next/link";

interface LessonBreadcrumbProps {
  subjectId: string;
  levelId: string;
  unitId: string;
  lessonTitle: string;
}

export default function LessonBreadcrumb({
  subjectId,
  levelId,
  unitId,
  lessonTitle,
}: LessonBreadcrumbProps) {
  return (
    <nav className="mb-8 text-sm text-gray-400">
      <Link href="/" className="hover:text-lime-400">
        Home
      </Link>

      {" / "}

      <Link href="/courses" className="hover:text-lime-400">
        Courses
      </Link>

      {" / "}

      <Link
        href={`/courses/${subjectId}`}
        className="hover:text-lime-400"
      >
        {subjectId}
      </Link>

      {" / "}

      <Link
        href={`/courses/${subjectId}/${levelId}`}
        className="hover:text-lime-400"
      >
        {levelId}
      </Link>

      {" / "}

      <Link
        href={`/courses/${subjectId}/${levelId}/${unitId}`}
        className="hover:text-lime-400"
      >
        {unitId}
      </Link>

      {" / "}

      <span className="text-lime-300">
        {lessonTitle}
      </span>
    </nav>
  );
}