import { NextResponse } from "next/server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const session = await auth();

    if (!session?.user?.email) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 }
      );
    }

    const user = await prisma.user.findUnique({
      where: {
        email: session.user.email,
      },
      select: {
        id: true,
        name: true,
        email: true,
      },
    });

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "User not found",
        },
        { status: 404 }
      );
    }

    const progressRecords = await prisma.userProgress.findMany({
      where: {
        userId: user.id,
      },
      select: {
        id: true,
        lessonId: true,
        completed: true,
        percentage: true,
        timeSpent: true,
        lastOpenedAt: true,
        completedAt: true,

        lesson: {
          select: {
            id: true,
            slug: true,
            titleEn: true,
            titleUr: true,
            estimatedMinutes: true,

            unit: {
              select: {
                id: true,
                slug: true,
                titleEn: true,
                titleUr: true,

                level: {
                  select: {
                    id: true,
                    slug: true,
                    titleEn: true,
                    titleUr: true,

                    subject: {
                      select: {
                        id: true,
                        slug: true,
                        nameEn: true,
                        nameUr: true,
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },

      orderBy: {
        lastOpenedAt: "desc",
      },
    });

    const totalLessonsStarted = progressRecords.length;

    const completedLessons = progressRecords.filter(
      (progress) => progress.completed
    ).length;

    const totalTimeSpent = progressRecords.reduce(
      (total, progress) => total + (progress.timeSpent ?? 0),
      0
    );

    const averageProgress =
      progressRecords.length > 0
        ? Math.round(
          progressRecords.reduce(
            (total, progress) => total + (progress.percentage ?? 0),
            0
          ) / progressRecords.length
        )
        : 0;

    const currentProgress = progressRecords[0] ?? null;

    return NextResponse.json({
      success: true,

      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },

      stats: {
        totalLessonsStarted,
        completedLessons,
        totalTimeSpent,
        averageProgress,
      },

      currentLesson: currentProgress
        ? {
          lessonId: currentProgress.lesson.id,
          slug: currentProgress.lesson.slug,
          titleEn: currentProgress.lesson.titleEn,
          titleUr: currentProgress.lesson.titleUr,
          percentage: currentProgress.percentage,
          completed: currentProgress.completed,
          timeSpent: currentProgress.timeSpent,
          lastOpenedAt: currentProgress.lastOpenedAt,

          unit: {
            id: currentProgress.lesson.unit.id,
            slug: currentProgress.lesson.unit.slug,
            titleEn: currentProgress.lesson.unit.titleEn,
            titleUr: currentProgress.lesson.unit.titleUr,
          },

          level: {
            id: currentProgress.lesson.unit.level.id,
            slug: currentProgress.lesson.unit.level.slug,
            titleEn: currentProgress.lesson.unit.level.titleEn,
            titleUr: currentProgress.lesson.unit.level.titleUr,
          },

          subject: {
            id: currentProgress.lesson.unit.level.subject.id,
            slug: currentProgress.lesson.unit.level.subject.slug,
            nameEn: currentProgress.lesson.unit.level.subject.nameEn,
            nameUr: currentProgress.lesson.unit.level.subject.nameUr,
          },
        }
        : null,

      recentProgress: progressRecords.slice(0, 10).map((progress) => ({
        lessonId: progress.lesson.id,
        slug: progress.lesson.slug,
        titleEn: progress.lesson.titleEn,
        titleUr: progress.lesson.titleUr,
        completed: progress.completed,
        percentage: progress.percentage,
        timeSpent: progress.timeSpent,
        lastOpenedAt: progress.lastOpenedAt,
        completedAt: progress.completedAt,

        unit: {
          id: progress.lesson.unit.id,
          slug: progress.lesson.unit.slug,
          titleEn: progress.lesson.unit.titleEn,
          titleUr: progress.lesson.unit.titleUr,
        },

        level: {
          id: progress.lesson.unit.level.id,
          slug: progress.lesson.unit.level.slug,
          titleEn: progress.lesson.unit.level.titleEn,
          titleUr: progress.lesson.unit.level.titleUr,
        },

        subject: {
          id: progress.lesson.unit.level.subject.id,
          slug: progress.lesson.unit.level.subject.slug,
          nameEn: progress.lesson.unit.level.subject.nameEn,
          nameUr: progress.lesson.unit.level.subject.nameUr,
        },
      })),
    });
  } catch (error) {
    console.error("DASHBOARD API ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to load dashboard",
      },
      { status: 500 }
    );
  }
}