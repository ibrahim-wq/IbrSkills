import { NextResponse } from "next/server";

import { auth } from "@/auth";
import type { Session } from "next-auth";
import { prisma } from "@/lib/prisma";

type SessionUser = {
  role?: string;
};

function getRole(session: Session | null) {
  const user = session?.user as SessionUser | undefined;
  return user?.role;
}

type Params = {
  params: Promise<{
    id: string;
  }>;
};

export async function PUT(
  request: Request,
  { params }: Params
) {
  try {
    const session = await auth();

    if (!session?.user) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    if (getRole(session) !== "ADMIN") {
      return NextResponse.json(
        { message: "Forbidden" },
        { status: 403 }
      );
    }

    const { id } = await params;
    const body = await request.json();

    const existingLesson = await prisma.lesson.findUnique({
      where: {
        id,
      },
    });

    if (!existingLesson) {
      return NextResponse.json(
        {
          message: "Lesson not found.",
        },
        {
          status: 404,
        }
      );
    }

    const unitId =
      typeof body.unitId === "string"
        ? body.unitId.trim()
        : existingLesson.unitId;

    const slug =
      typeof body.slug === "string"
        ? body.slug.trim()
        : existingLesson.slug;

    const titleEn =
      typeof body.titleEn === "string"
        ? body.titleEn.trim()
        : existingLesson.titleEn;

    const titleUr =
      typeof body.titleUr === "string"
        ? body.titleUr.trim()
        : existingLesson.titleUr;

    if (!unitId || !slug || !titleEn || !titleUr) {
      return NextResponse.json(
        {
          message:
            "Unit, slug, English title and Urdu title are required.",
        },
        {
          status: 400,
        }
      );
    }

    const unit = await prisma.unit.findUnique({
      where: {
        id: unitId,
      },
    });

    if (!unit) {
      return NextResponse.json(
        {
          message: "Unit not found.",
        },
        {
          status: 404,
        }
      );
    }

    const duplicate = await prisma.lesson.findFirst({
      where: {
        unitId,
        slug,
        NOT: {
          id,
        },
      },
    });

    if (duplicate) {
      return NextResponse.json(
        {
          message:
            "A lesson with this slug already exists in this unit.",
        },
        {
          status: 409,
        }
      );
    }

    const lesson = await prisma.lesson.update({
      where: {
        id,
      },
      data: {
        unitId,
        slug,
        titleEn,
        titleUr,
        order:
          typeof body.order === "number"
            ? body.order
            : Number(body.order) || existingLesson.order,
        descriptionEn:
          typeof body.descriptionEn === "string"
            ? body.descriptionEn.trim() || null
            : existingLesson.descriptionEn,
        descriptionUr:
          typeof body.descriptionUr === "string"
            ? body.descriptionUr.trim() || null
            : existingLesson.descriptionUr,
        estimatedMinutes:
          typeof body.estimatedMinutes === "number"
            ? body.estimatedMinutes
            : Number(body.estimatedMinutes) ||
              existingLesson.estimatedMinutes,
        xpReward:
          typeof body.xpReward === "number"
            ? body.xpReward
            : Number(body.xpReward) || existingLesson.xpReward,
        isPublished:
          typeof body.isPublished === "boolean"
            ? body.isPublished
            : existingLesson.isPublished,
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
      },
    });

    return NextResponse.json(lesson);
  } catch (error) {
    console.error(error);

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

export async function DELETE(
  request: Request,
  { params }: Params
) {
  try {
    const session = await auth();

    if (!session?.user) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    if (getRole(session) !== "ADMIN") {
      return NextResponse.json(
        { message: "Forbidden" },
        { status: 403 }
      );
    }

    const { id } = await params;

    const lesson = await prisma.lesson.findUnique({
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
          message: "Lesson not found.",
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
      message: "Lesson deleted successfully.",
    });
  } catch (error) {
    console.error(error);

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
