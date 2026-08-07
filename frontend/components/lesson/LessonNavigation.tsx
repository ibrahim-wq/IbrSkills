import Link from "next/link";

import Button from "@/components/ui/Button";

type Lesson = {
  id: string;
  titleEn: string;
};

type Props = {
  previousLesson: Lesson | null;
  nextLesson: Lesson | null;
};

export default function LessonNavigation({
  previousLesson,
  nextLesson,
}: Props) {
  return (
    <div className="mt-10 flex items-center justify-between">
      <div>
        {previousLesson ? (
          <Link href={`/lessons/${previousLesson.id}`}>
            <Button>
              ← Previous Lesson
            </Button>
          </Link>
        ) : (
          <Button disabled>
            ← Previous Lesson
          </Button>
        )}
      </div>

      <div>
        {nextLesson ? (
          <Link href={`/lessons/${nextLesson.id}`}>
            <Button>
              Next Lesson →
            </Button>
          </Link>
        ) : (
          <Button disabled>
            Course Finished 🎉
          </Button>
        )}
      </div>
    </div>
  );
}