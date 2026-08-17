import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const session = await auth();

    if (!session?.user?.email) {
      return NextResponse.json(
        {
          success: false,
          error: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    const user = await prisma.user.findUnique({
      where: {
        email: session.user.email,
      },
    });

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          error: "User not found",
        },
        {
          status: 404,
        }
      );
    }

    const subjects = await prisma.subject.findMany({
      where: {
        isPublished: true,
      },
      include: {
        levels: {
          include: {
            units: {
              include: {
                lessons: {
                  where: {
                    isPublished: true,
                  },
                },
              },
            },
          },
        },
      },
    });

    const progress = await prisma.userProgress.findMany({
      where: {
        userId: user.id,
        completed: true,
      },
    });

    const completedLessonIds = new Set(
      progress.map((item) => item.lessonId)
    );

    const data = subjects.map((subject) => {
      const lessons = subject.levels.flatMap((level) =>
        level.units.flatMap((unit) => unit.lessons)
      );

      const totalLessons = lessons.length;

      const completedLessons = lessons.filter((lesson) =>
        completedLessonIds.has(lesson.id)
      ).length;

      const percentage =
        totalLessons === 0
          ? 0
          : Math.round((completedLessons / totalLessons) * 100);

      const earnedXP = lessons.reduce((total, lesson) => {
        if (completedLessonIds.has(lesson.id)) {
          return total + (lesson.xpReward || 0);
        }
        return total;
      }, 0);

      return {
        id: subject.id,
        slug: subject.slug,
        nameEn: subject.nameEn,
        nameUr: subject.nameUr,
        icon: subject.icon,
        color: subject.color,
        totalLessons,
        completedLessons,
        percentage,
        earnedXP,
      };
    });

    return NextResponse.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error: String(error),
      },
      {
        status: 500,
      }
    );
  }
}