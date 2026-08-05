import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: Request,
  {
    params,
  }: {
    params: Promise<{ id: string }>;
  }
) {
  try {
    const { id } = await params;

    const session = await auth();

    const unit = await prisma.unit.findUnique({
      where: {
        id,
      },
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
    });

    if (!unit) {
      return NextResponse.json(
        {
          success: false,
          message: "Unit not found",
        },
        {
          status: 404,
        }
      );
    }

    let completedLessonIds: string[] = [];

    if (session?.user?.email) {
      const user = await prisma.user.findUnique({
        where: {
          email: session.user.email,
        },
      });

      if (user) {
        const progress = await prisma.userProgress.findMany({
          where: {
            userId: user.id,
            completed: true,
          },
          select: {
            lessonId: true,
          },
        });

        completedLessonIds = progress.map(
          (item) => item.lessonId
        );
      }
    }

    const lessons = unit.lessons.map((lesson) => ({
      ...lesson,
      completed: completedLessonIds.includes(
        lesson.id
      ),
    }));

    const completedLessons =
      lessons.filter(
        (lesson) => lesson.completed
      ).length;

    const progress =
      lessons.length === 0
        ? 0
        : Math.round(
            (completedLessons / lessons.length) * 100
          );

    return NextResponse.json({
      success: true,
      data: {
        ...unit,
        lessons,
        progress,
        completedLessons,
        totalLessons: lessons.length,
      },
    });

  } catch (error) {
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