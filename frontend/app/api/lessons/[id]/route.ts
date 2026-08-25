import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

/* =========================================================
   GET — Get a single published lesson
   ========================================================= */

export async function GET(
  _request: Request,
  { params }: RouteContext
) {
  try {
    const { id } = await params;

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          message: "Lesson ID is required",
        },
        {
          status: 400,
        }
      );
    }

    const lesson = await prisma.lesson.findFirst({
      where: {
        id,
        isPublished: true,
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

    return NextResponse.json(
      {
        success: true,
        lesson,
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error("GET /api/lessons/[id] error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch lesson",
      },
      {
        status: 500,
      }
    );
  }
}

/* =========================================================
   PATCH — Update lesson
   ========================================================= */

export async function PATCH(
  request: Request,
  { params }: RouteContext
) {
  try {
    const { id } = await params;

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          message: "Lesson ID is required",
        },
        {
          status: 400,
        }
      );
    }

    const body = await request.json();

    const {
      unitId,
      order,
      titleEn,
      titleUr,
      slug,
      descriptionEn,
      descriptionUr,
      estimatedMinutes,
      xpReward,
      isPublished,
    } = body;

    /* -------------------------------------------------------
       Check existing lesson
       ------------------------------------------------------- */

    const existingLesson = await prisma.lesson.findUnique({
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

    /* -------------------------------------------------------
       Validation
       ------------------------------------------------------- */

    if (!unitId) {
      return NextResponse.json(
        {
          success: false,
          message: "Unit is required",
        },
        {
          status: 400,
        }
      );
    }

    if (
      typeof titleEn !== "string" ||
      !titleEn.trim()
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "English title is required",
        },
        {
          status: 400,
        }
      );
    }

    if (
      typeof titleUr !== "string" ||
      !titleUr.trim()
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Urdu title is required",
        },
        {
          status: 400,
        }
      );
    }

    if (
      typeof slug !== "string" ||
      !slug.trim()
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Slug is required",
        },
        {
          status: 400,
        }
      );
    }

    /* -------------------------------------------------------
       Validate unit
       ------------------------------------------------------- */

    const unit = await prisma.unit.findUnique({
      where: {
        id: unitId,
      },
    });

    if (!unit) {
      return NextResponse.json(
        {
          success: false,
          message: "Selected unit not found",
        },
        {
          status: 400,
        }
      );
    }

    /* -------------------------------------------------------
       Check slug uniqueness
       ------------------------------------------------------- */

    const slugOwner = await prisma.lesson.findFirst({
      where: {
        slug: slug.trim(),
        NOT: {
          id,
        },
      },
      select: {
        id: true,
      },
    });

    if (slugOwner) {
      return NextResponse.json(
        {
          success: false,
          message: "Another lesson already uses this slug",
        },
        {
          status: 409,
        }
      );
    }

    /* -------------------------------------------------------
       Prepare update data
       ------------------------------------------------------- */

    const updateData = {
      unitId,

      order:
        order !== undefined && order !== null
          ? Number(order)
          : existingLesson.order,

      titleEn: titleEn.trim(),

      titleUr: titleUr.trim(),

      slug: slug.trim(),

      descriptionEn:
        descriptionEn !== undefined
          ? descriptionEn
          : existingLesson.descriptionEn,

      descriptionUr:
        descriptionUr !== undefined
          ? descriptionUr
          : existingLesson.descriptionUr,

      estimatedMinutes:
        estimatedMinutes !== undefined &&
          estimatedMinutes !== null
          ? Number(estimatedMinutes)
          : existingLesson.estimatedMinutes,

      xpReward:
        xpReward !== undefined &&
          xpReward !== null
          ? Number(xpReward)
          : existingLesson.xpReward,

      isPublished:
        isPublished !== undefined
          ? Boolean(isPublished)
          : existingLesson.isPublished,
    };

    /* -------------------------------------------------------
       Update lesson
       ------------------------------------------------------- */

    const updatedLesson = await prisma.lesson.update({
      where: {
        id,
      },

      data: updateData,

      include: {
        unit: true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Lesson updated successfully",
        lesson: updatedLesson,
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error(
      "PATCH /api/lessons/[id] error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message: "Failed to update lesson",
        error:
          process.env.NODE_ENV === "development"
            ? error instanceof Error
              ? error.message
              : String(error)
            : undefined,
      },
      {
        status: 500,
      }
    );
  }
}