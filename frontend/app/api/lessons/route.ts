import { NextResponse } from "next/server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import type { Session } from "next-auth";

type SessionUser = {
  role?: string;
};

function getRole(session: Session | null) {
  const user =
    session?.user as SessionUser | undefined;

  return user?.role;
}

/*
 * =========================================================
 * GET /api/lessons
 * =========================================================
 */

export async function GET() {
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

    const lessons =
      await prisma.lesson.findMany({
        orderBy: {
          order: "asc",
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
      data: lessons,
    });
  } catch (error) {
    console.error(
      "GET /api/lessons error:",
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
 * POST /api/lessons
 * =========================================================
 */

export async function POST(
  request: Request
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

    const body = await request.json();

    const unitId = String(
      body.unitId ?? ""
    ).trim();

    const slug = String(
      body.slug ?? ""
    ).trim();

    const titleEn = String(
      body.titleEn ?? ""
    ).trim();

    const titleUr = String(
      body.titleUr ?? ""
    ).trim();

    const descriptionEn =
      body.descriptionEn === undefined ||
        body.descriptionEn === null
        ? null
        : String(body.descriptionEn).trim() ||
        null;

    const descriptionUr =
      body.descriptionUr === undefined ||
        body.descriptionUr === null
        ? null
        : String(body.descriptionUr).trim() ||
        null;

    const order =
      body.order === undefined
        ? 1
        : Number(body.order);

    const estimatedMinutes =
      body.estimatedMinutes === undefined
        ? 15
        : Number(body.estimatedMinutes);

    const xpReward =
      body.xpReward === undefined
        ? 50
        : Number(body.xpReward);

    const isPublished =
      body.isPublished === undefined
        ? true
        : Boolean(body.isPublished);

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
     * CREATE LESSON
     * =========================================================
     */

    const lesson =
      await prisma.lesson.create({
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

    return NextResponse.json(
      {
        success: true,
        data: lesson,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error(
      "POST /api/lessons error:",
      error
    );

    /*
     * Prisma unique constraint
     *
     * Lesson schema:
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