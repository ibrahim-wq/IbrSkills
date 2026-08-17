import { NextResponse } from "next/server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import type { Session } from "next-auth";

type SessionUser = {
  role?: string;
};

type Params = {
  params: Promise<{
    id: string;
  }>;
};

function getRole(session: Session | null) {
  const user = session?.user as SessionUser | undefined;

  return user?.role;
}

/*
 * =========================================================
 * GET /api/units/[id]
 * =========================================================
 *
 * Returns a unit with its published lessons.
 *
 * For an authenticated student, lesson progress and
 * sequential unlock state are also returned.
 *
 * Lesson unlock rule:
 *
 * Lesson 1 → unlocked
 * Lesson 2 → requires Lesson 1 completed
 * Lesson 3 → requires Lesson 2 completed
 * etc.
 * =========================================================
 */

export async function GET(
  _request: Request,
  { params }: Params
) {
  try {
    const { id } = await params;

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          error: "Unit ID is required",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * =======================================================
     * AUTHENTICATED USER
     * =======================================================
     */

    const session = await auth();

    let userId: string | null = null;

    if (session?.user?.email) {
      const user = await prisma.user.findUnique({
        where: {
          email: session.user.email,
        },
        select: {
          id: true,
          role: true,
        },
      });

      if (user) {
        userId = user.id;
      }
    }

    /*
     * =======================================================
     * UNIT
     * =======================================================
     */

    const unit = await prisma.unit.findUnique({
      where: {
        id,
      },

      select: {
        id: true,
        slug: true,
        order: true,
        titleEn: true,
        titleUr: true,
        descriptionEn: true,
        descriptionUr: true,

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
                icon: true,
                color: true,
              },
            },
          },
        },

        lessons: {
          where: {
            isPublished: true,
          },

          orderBy: {
            order: "asc",
          },

          select: {
            id: true,
            slug: true,
            order: true,
            titleEn: true,
            titleUr: true,
            descriptionEn: true,
            descriptionUr: true,
            estimatedMinutes: true,
            isPublished: true,
            xpReward: true,
          },
        },
      },
    });

    if (!unit) {
      return NextResponse.json(
        {
          success: false,
          error: "Unit not found",
        },
        {
          status: 404,
        }
      );
    }

    /*
     * =======================================================
     * STUDENT PROGRESS
     * =======================================================
     */

    let progressMap = new Map<
      string,
      {
        completed: boolean;
        percentage: number;
        lastOpenedAt: Date | null;
      }
    >();

    if (userId && unit.lessons.length > 0) {
      const progress =
        await prisma.userProgress.findMany({
          where: {
            userId,
            lessonId: {
              in: unit.lessons.map(
                (lesson) => lesson.id
              ),
            },
          },

          select: {
            lessonId: true,
            completed: true,
            percentage: true,
            lastOpenedAt: true,
          },
        });

      progressMap = new Map(
        progress.map((item) => [
          item.lessonId,
          {
            completed: item.completed,
            percentage: item.percentage,
            lastOpenedAt:
              item.lastOpenedAt,
          },
        ])
      );
    }

    /*
     * =======================================================
     * BUILD LESSON PROGRESSION
     * =======================================================
     */

    let previousCompleted = true;

    const lessons = unit.lessons.map(
      (lesson, index) => {
        const progress =
          progressMap.get(lesson.id);

        const completed =
          progress?.completed === true;

        /*
         * First published lesson is unlocked.
         *
         * Every following lesson requires the
         * immediately previous published lesson
         * to be completed.
         */

        const unlocked =
          index === 0
            ? true
            : previousCompleted;

        /*
         * The first incomplete unlocked lesson
         * is the current lesson.
         */

        previousCompleted = completed;

        return {
          ...lesson,

          progress: {
            completed,
            percentage:
              progress?.percentage ?? 0,
            lastOpenedAt:
              progress?.lastOpenedAt ?? null,
          },

          unlocked,

          current:
            unlocked && !completed,
        };
      }
    );

    /*
     * =======================================================
     * UNIT PROGRESS SUMMARY
     * =======================================================
     */

    const completedLessons =
      lessons.filter(
        (lesson) =>
          lesson.progress.completed
      ).length;

    const totalLessons = lessons.length;

    const percentage =
      totalLessons > 0
        ? Math.round(
          (completedLessons /
            totalLessons) *
          100
        )
        : 0;

    const currentLesson =
      lessons.find(
        (lesson) =>
          lesson.unlocked &&
          !lesson.progress.completed
      ) ?? null;

    /*
     * =======================================================
     * RESPONSE
     * =======================================================
     */

    return NextResponse.json({
      success: true,

      data: {
        id: unit.id,
        slug: unit.slug,
        order: unit.order,

        titleEn: unit.titleEn,
        titleUr: unit.titleUr,

        descriptionEn:
          unit.descriptionEn,

        descriptionUr:
          unit.descriptionUr,

        level: unit.level,

        lessons,

        progress: {
          completedLessons,
          totalLessons,
          percentage,
        },

        currentLesson: currentLesson
          ? {
            id: currentLesson.id,
            slug: currentLesson.slug,
            titleEn:
              currentLesson.titleEn,
            titleUr:
              currentLesson.titleUr,
          }
          : null,

        authenticated: Boolean(userId),
      },
    });
  } catch (error) {
    console.error(
      "GET /api/units/[id] error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error: "Internal Server Error",
      },
      {
        status: 500,
      }
    );
  }
}

/*
 * =========================================================
 * PATCH /api/units/[id]
 * ADMIN ONLY
 * =========================================================
 */

export async function PATCH(
  request: Request,
  { params }: Params
) {
  try {
    const session = await auth();

    if (!session?.user) {
      return NextResponse.json(
        {
          message: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    if (getRole(session) !== "ADMIN") {
      return NextResponse.json(
        {
          message: "Forbidden",
        },
        {
          status: 403,
        }
      );
    }

    const { id } = await params;

    const body = await request.json();

    const existingUnit =
      await prisma.unit.findUnique({
        where: {
          id,
        },
      });

    if (!existingUnit) {
      return NextResponse.json(
        {
          message: "Unit not found",
        },
        {
          status: 404,
        }
      );
    }

    const levelId = String(
      body.levelId ??
      existingUnit.levelId
    ).trim();

    const slug = String(
      body.slug ?? existingUnit.slug
    ).trim();

    const titleEn = String(
      body.titleEn ??
      existingUnit.titleEn
    ).trim();

    const titleUr = String(
      body.titleUr ??
      existingUnit.titleUr
    ).trim();

    const order =
      body.order === undefined
        ? existingUnit.order
        : Number(body.order);

    if (
      !levelId ||
      !slug ||
      !titleEn ||
      !titleUr ||
      !Number.isInteger(order) ||
      order < 1
    ) {
      return NextResponse.json(
        {
          message:
            "Level, slug, English title, Urdu title and a valid order are required.",
        },
        {
          status: 400,
        }
      );
    }

    const level =
      await prisma.level.findUnique({
        where: {
          id: levelId,
        },
      });

    if (!level) {
      return NextResponse.json(
        {
          message: "Level not found",
        },
        {
          status: 404,
        }
      );
    }

    const unit =
      await prisma.unit.update({
        where: {
          id,
        },

        data: {
          levelId,
          slug,
          order,
          titleEn,
          titleUr,

          descriptionEn:
            body.descriptionEn ===
              undefined
              ? existingUnit.descriptionEn
              : body.descriptionEn
                ? String(
                  body.descriptionEn
                ).trim()
                : null,

          descriptionUr:
            body.descriptionUr ===
              undefined
              ? existingUnit.descriptionUr
              : body.descriptionUr
                ? String(
                  body.descriptionUr
                ).trim()
                : null,
        },

        include: {
          level: {
            select: {
              id: true,
              slug: true,
              titleEn: true,
              titleUr: true,

              subject: {
                select: {
                  id: true,
                  nameEn: true,
                  nameUr: true,
                },
              },
            },
          },

          _count: {
            select: {
              lessons: true,
            },
          },
        },
      });

    return NextResponse.json({
      success: true,
      data: unit,
    });
  } catch (error) {
    console.error(
      "PATCH /api/units/[id] error:",
      error
    );

    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2002"
    ) {
      return NextResponse.json(
        {
          message:
            "A unit with this slug already exists in this level.",
        },
        {
          status: 409,
        }
      );
    }

    return NextResponse.json(
      {
        message: "Internal Server Error",
      },
      {
        status: 500,
      }
    );
  }
}

/*
 * =========================================================
 * DELETE /api/units/[id]
 * ADMIN ONLY
 * =========================================================
 */

export async function DELETE(
  _request: Request,
  { params }: Params
) {
  try {
    const session = await auth();

    if (!session?.user) {
      return NextResponse.json(
        {
          message: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    if (getRole(session) !== "ADMIN") {
      return NextResponse.json(
        {
          message: "Forbidden",
        },
        {
          status: 403,
        }
      );
    }

    const { id } = await params;

    const unit =
      await prisma.unit.findUnique({
        where: {
          id,
        },

        include: {
          _count: {
            select: {
              lessons: true,
            },
          },
        },
      });

    if (!unit) {
      return NextResponse.json(
        {
          message: "Unit not found",
        },
        {
          status: 404,
        }
      );
    }

    if (unit._count.lessons > 0) {
      return NextResponse.json(
        {
          message:
            "Cannot delete a unit that contains lessons. Delete or move its lessons first.",
        },
        {
          status: 409,
        }
      );
    }

    await prisma.unit.delete({
      where: {
        id,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Unit deleted successfully",
    });
  } catch (error) {
    console.error(
      "DELETE /api/units/[id] error:",
      error
    );

    return NextResponse.json(
      {
        message: "Internal Server Error",
      },
      {
        status: 500,
      }
    );
  }
}