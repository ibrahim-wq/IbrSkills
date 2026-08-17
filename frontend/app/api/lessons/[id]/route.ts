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
  const user =
    session?.user as SessionUser | undefined;

  return user?.role;
}

/*
 * =========================================================
 * GET /api/lessons/[id]
 * =========================================================
 */

export async function GET(
  request: Request,
  { params }: Params
) {
  try {
    const { id } = await params;

    const lesson =
      await prisma.lesson.findUnique({
        where: {
          id,
        },

        include: {
          unit: {
            include: {
              level: {
                include: {
                  subject: true,
                },
              },
            },
          },

          contentBlocks: {
            orderBy: {
              order: "asc",
            },
          },

          quiz: true,

          _count: {
            select: {
              contentBlocks: true,
              progress: true,
              notes: true,
              annotations: true,
            },
          },
        },
      });

    if (!lesson) {
      return NextResponse.json(
        {
          success: false,
          message: "Lesson not found",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      success: true,
      data: lesson,
    });
  } catch (error) {
    console.error(
      "GET /api/lessons/[id] error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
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
 * PATCH /api/lessons/[id]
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
          success: false,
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
          success: false,
          message: "Forbidden",
        },
        {
          status: 403,
        }
      );
    }

    const { id } = await params;

    const body = await request.json();

    const existingLesson =
      await prisma.lesson.findUnique({
        where: {
          id,
        },
      });

    if (!existingLesson) {
      return NextResponse.json(
        {
          success: false,
          message: "Lesson not found",
        },
        {
          status: 404,
        }
      );
    }

    /*
     * =========================================================
     * NORMALIZE VALUES
     * =========================================================
     */

    const unitId = String(
      body.unitId ??
      existingLesson.unitId
    ).trim();

    const slug = String(
      body.slug ??
      existingLesson.slug
    ).trim();

    const titleEn = String(
      body.titleEn ??
      existingLesson.titleEn
    ).trim();

    const titleUr = String(
      body.titleUr ??
      existingLesson.titleUr
    ).trim();

    const order =
      body.order === undefined
        ? existingLesson.order
        : Number(body.order);

    const estimatedMinutes =
      body.estimatedMinutes ===
        undefined
        ? existingLesson.estimatedMinutes
        : Number(
          body.estimatedMinutes
        );

    const xpReward =
      body.xpReward === undefined
        ? existingLesson.xpReward
        : Number(body.xpReward);

    const isPublished =
      body.isPublished === undefined
        ? existingLesson.isPublished
        : Boolean(
          body.isPublished
        );

    const descriptionEn =
      body.descriptionEn ===
        undefined
        ? existingLesson.descriptionEn
        : body.descriptionEn ===
          null ||
          String(
            body.descriptionEn
          ).trim() === ""
          ? null
          : String(
            body.descriptionEn
          ).trim();

    const descriptionUr =
      body.descriptionUr ===
        undefined
        ? existingLesson.descriptionUr
        : body.descriptionUr ===
          null ||
          String(
            body.descriptionUr
          ).trim() === ""
          ? null
          : String(
            body.descriptionUr
          ).trim();

    /*
     * =========================================================
     * VALIDATION
     * =========================================================
     */

    if (
      !unitId ||
      !slug ||
      !titleEn ||
      !titleUr
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Unit, slug, English title and Urdu title are required.",
        },
        {
          status: 400,
        }
      );
    }

    if (
      !Number.isInteger(order) ||
      order < 1
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Order must be a positive integer.",
        },
        {
          status: 400,
        }
      );
    }

    if (
      !Number.isInteger(
        estimatedMinutes
      ) ||
      estimatedMinutes < 1
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Estimated minutes must be a positive integer.",
        },
        {
          status: 400,
        }
      );
    }

    if (
      !Number.isInteger(xpReward) ||
      xpReward < 0
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "XP reward must be a non-negative integer.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * =========================================================
     * CHECK UNIT
     * =========================================================
     */

    const unit =
      await prisma.unit.findUnique({
        where: {
          id: unitId,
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

    /*
     * =========================================================
     * UPDATE LESSON
     * =========================================================
     */

    const lesson =
      await prisma.lesson.update({
        where: {
          id,
        },

        data: {
          unitId,
          slug,
          order,
          titleEn,
          titleUr,
          descriptionEn,
          descriptionUr,
          estimatedMinutes,
          xpReward,
          isPublished,
        },

        include: {
          unit: {
            include: {
              level: {
                include: {
                  subject: true,
                },
              },
            },
          },

          contentBlocks: {
            orderBy: {
              order: "asc",
            },
          },

          quiz: true,

          _count: {
            select: {
              contentBlocks: true,
              progress: true,
              notes: true,
              annotations: true,
            },
          },
        },
      });

    return NextResponse.json({
      success: true,
      data: lesson,
    });
  } catch (error) {
    console.error(
      "PATCH /api/lessons/[id] error:",
      error
    );

    /*
     * Prisma unique constraint
     *
     * @@unique([unitId, slug])
     */

    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2002"
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "A lesson with this slug already exists in this unit.",
        },
        {
          status: 409,
        }
      );
    }

    return NextResponse.json(
      {
        success: false,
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
 * DELETE /api/lessons/[id]
 * =========================================================
 */

export async function DELETE(
  request: Request,
  { params }: Params
) {
  try {
    const session = await auth();

    if (!session?.user) {
      return NextResponse.json(
        {
          success: false,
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
          success: false,
          message: "Forbidden",
        },
        {
          status: 403,
        }
      );
    }

    const { id } = await params;

    const lesson =
      await prisma.lesson.findUnique({
        where: {
          id,
        },

        include: {
          _count: {
            select: {
              contentBlocks: true,
              progress: true,
              notes: true,
              annotations: true,
            },
          },
        },
      });

    if (!lesson) {
      return NextResponse.json(
        {
          success: false,
          message: "Lesson not found",
        },
        {
          status: 404,
        }
      );
    }

    await prisma.lesson.delete({
      where: {
        id,
      },
    });

    return NextResponse.json({
      success: true,
      message:
        "Lesson deleted successfully",
    });
  } catch (error) {
    console.error(
      "DELETE /api/lessons/[id] error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message: "Internal Server Error",
      },
      {
        status: 500,
      }
    );
  }
}