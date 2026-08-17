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

export async function GET() {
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

    const lessons = await prisma.lesson.findMany({
      orderBy: [
        {
          unit: {
            level: {
              order: "asc",
            },
          },
        },
        {
          unit: {
            order: "asc",
          },
        },
        {
          order: "asc",
        },
      ],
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
          },
        },
      },
    });

    return NextResponse.json({
      success: true,
      data: lessons,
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

export async function POST(request: Request) {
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

    const body = await request.json();

    const unitId =
      typeof body.unitId === "string" ? body.unitId.trim() : "";

    const slug =
      typeof body.slug === "string" ? body.slug.trim() : "";

    const titleEn =
      typeof body.titleEn === "string" ? body.titleEn.trim() : "";

    const titleUr =
      typeof body.titleUr === "string" ? body.titleUr.trim() : "";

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

    const existingUnit = await prisma.unit.findUnique({
      where: {
        id: unitId,
      },
    });

    if (!existingUnit) {
      return NextResponse.json(
        {
          message: "Unit not found.",
        },
        {
          status: 404,
        }
      );
    }

    const existingLesson = await prisma.lesson.findUnique({
      where: {
        unitId_slug: {
          unitId,
          slug,
        },
      },
    });

    if (existingLesson) {
      return NextResponse.json(
        {
          message: "A lesson with this slug already exists in this unit.",
        },
        {
          status: 409,
        }
      );
    }

    const lesson = await prisma.lesson.create({
      data: {
        unitId,
        slug,
        order:
          typeof body.order === "number"
            ? body.order
            : Number(body.order) || 1,
        titleEn,
        titleUr,
        descriptionEn:
          typeof body.descriptionEn === "string"
            ? body.descriptionEn.trim() || null
            : null,
        descriptionUr:
          typeof body.descriptionUr === "string"
            ? body.descriptionUr.trim() || null
            : null,
        estimatedMinutes:
          typeof body.estimatedMinutes === "number"
            ? body.estimatedMinutes
            : Number(body.estimatedMinutes) || 15,
        xpReward:
          typeof body.xpReward === "number"
            ? body.xpReward
            : Number(body.xpReward) || 50,
        isPublished:
          typeof body.isPublished === "boolean"
            ? body.isPublished
            : false,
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

    return NextResponse.json(lesson, {
      status: 201,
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

