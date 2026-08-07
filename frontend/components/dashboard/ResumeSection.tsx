import Link from "next/link";

import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

type Props = {
  lesson:
  | {
    id: string;
    titleEn: string;
  }
  | null;
};

export default function ResumeSection({
  lesson,
}: Props) {
  return (
    <Card>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">
            Resume Learning
          </h2>

          <p className="text-slate-500 mt-2">
            {lesson
              ? lesson.titleEn
              : "You haven't started learning yet."}
          </p>
        </div>

        {lesson ? (
          <Link href={`/lessons/${lesson.id}`}>
            <Button>
              Resume
            </Button>
          </Link>
        ) : (
          <Link href="/subjects">
            <Button>
              Start Learning
            </Button>
          </Link>
        )}
      </div>
    </Card>
  );
}