import Link from "next/link";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import ContentBlockRenderer from "@/components/lesson/ContentBlockRenderer";
import CompleteLessonButton from "@/components/progress/CompleteLessonButton";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function LessonPage({
  params,
}: Props) {
  const { id } = await params;

  const session = await auth();

  const lesson = await prisma.lesson.findUnique({
    where: {
      id,
    },
    include: {
      contentBlocks: {
        where: {
          isPublished: true,
        },
        orderBy: {
          order: "asc",
        },
      },
      unit: {
        include: {
          lessons: {
            where: {
              isPublished: true,
            },
            orderBy: {
              order: "asc",
            },
          },
        },
      },
    },
  });

  if (!lesson) {
    return (
      <main className="max-w-5xl mx-auto p-8">
        <h1 className="text-3xl font-bold">
          Lesson not found
        </h1>
      </main>
    );
  }

  let isCompleted = false;

  if (session?.user?.email) {
    const user = await prisma.user.findUnique({
      where: {
        email: session.user.email,
      },
    });

    if (user) {
      const progress = await prisma.userProgress.findUnique({
        where: {
          userId_lessonId: {
            userId: user.id,
            lessonId: lesson.id,
          },
        },
      });

      isCompleted = progress?.completed ?? false;
    }
  }

  const currentIndex = lesson.unit.lessons.findIndex(
    (item) => item.id === lesson.id
  );

  const nextLesson = lesson.unit.lessons[currentIndex + 1];

  return (
    <main className="max-w-5xl mx-auto p-8 space-y-8">

      <Card>

        <h1 className="text-4xl font-bold">
          {lesson.titleEn}
        </h1>

        <p className="text-slate-500 mt-2">
          {lesson.descriptionEn}
        </p>

      </Card>

      {lesson.contentBlocks.map((block) => (
        <ContentBlockRenderer
          key={block.id}
          block={block}
        />
      ))}

      <Card>

        <div className="flex items-center justify-between">

          <CompleteLessonButton
            lessonId={lesson.id}
            initialCompleted={isCompleted}
          />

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

      </Card>

    </main>
  );
}