import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

import ContentBlockRenderer from "@/components/lesson/ContentBlockRenderer";
import LessonHeader from "@/components/lesson/LessonHeader";
import LessonNavigation from "@/components/lesson/LessonNavigation";
import CompleteLessonButton from "@/components/progress/CompleteLessonButton";
import QuizRenderer from "@/components/quiz/QuizRenderer";
import Card from "@/components/ui/Card";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function LessonPage({ params }: Props) {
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
      quiz: {
        include: {
          questions: {
            orderBy: {
              order: "asc",
            },
            include: {
              options: {
                select: {
                  id: true,
                  optionEn: true,
                  optionUr: true,
                },
              },
            },
          },
        },
      },
      unit: {
        include: {
          level: {
            include: {
              subject: true,
            },
          },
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
      <main className="mx-auto max-w-5xl p-8">
        <h1 className="text-3xl font-bold">Lesson not found</h1>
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
      const now = new Date();

      const progressRecord = await prisma.userProgress.upsert({
        where: {
          userId_lessonId: {
            userId: user.id,
            lessonId: lesson.id,
          },
        },
        update: {
          lastOpenedAt: now,
        },
        create: {
          userId: user.id,
          lessonId: lesson.id,
          lastOpenedAt: now,
        },
      });

      isCompleted = progressRecord.completed;
    }
  }

  const currentIndex = lesson.unit.lessons.findIndex(
    (item) => item.id === lesson.id
  );

  const previousLesson =
    currentIndex > 0 ? lesson.unit.lessons[currentIndex - 1] : null;

  const nextLesson = lesson.unit.lessons[currentIndex + 1] ?? null;

  const lessonNumber = currentIndex + 1;

  const totalLessons = lesson.unit.lessons.length;

  const progress =
    totalLessons === 0
      ? 0
      : Math.round((lessonNumber / totalLessons) * 100);

  return (
    <main className="mx-auto max-w-5xl space-y-8 p-8">
      <LessonHeader
        subjectName={lesson.unit.level.subject.nameEn}
        levelName={lesson.unit.level.titleEn}
        unitName={lesson.unit.titleEn}
        lessonTitle={lesson.titleEn}
        lessonNumber={lessonNumber}
        totalLessons={totalLessons}
        estimatedMinutes={lesson.estimatedMinutes}
        progress={progress}
        xpReward={lesson.xpReward}
      />

      {lesson.contentBlocks.map((block) => (
        <ContentBlockRenderer key={block.id} block={block} />
      ))}

      {lesson.quiz && <QuizRenderer quiz={lesson.quiz} />}

      <Card>
        <div className="space-y-6">
          <CompleteLessonButton
            lessonId={lesson.id}
            completed={isCompleted}
          />

          <LessonNavigation
            previousLesson={previousLesson}
            nextLesson={nextLesson}
          />
        </div>
      </Card>
    </main>
  );
}