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
    <div className="flex items-center justify-between mt-10">

      <div>

        {previousLesson ? (

          <Link
            href={`/lessons/${previousLesson.id}`}
          >
            <Button>
              ← {previousLesson.titleEn}
            </Button>
          </Link>

        ) : (

          <div />

        )}

      </div>

      <div>

        {nextLesson ? (

          <Link
            href={`/lessons/${nextLesson.id}`}
          >
            <Button>
              {nextLesson.titleEn} →
            </Button>
          </Link>

        ) : (

          <Button disabled>
            Course Completed 🎉
          </Button>

        )}

      </div>

    </div>
  );
}