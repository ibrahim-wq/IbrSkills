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

    const units = await prisma.unit.findMany({
      orderBy: [
        {
          levelId: "asc",
        },
        {
          order: "asc",
        },
      ],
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
                slug: true,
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

    return NextResponse.json(units);
  } catch (error) {
    console.error("GET /api/units error:", error);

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

    const levelId = String(body.levelId ?? "").trim();
    const slug = String(body.slug ?? "").trim();
    const titleEn = String(body.titleEn ?? "").trim();
    const titleUr = String(body.titleUr ?? "").trim();

    const order = Number(body.order);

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

    const level = await prisma.level.findUnique({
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

    const unit = await prisma.unit.create({
      data: {
        levelId,
        slug,
        order,
        titleEn,
        titleUr,
        descriptionEn: body.descriptionEn
          ? String(body.descriptionEn).trim()
          : null,
        descriptionUr: body.descriptionUr
          ? String(body.descriptionUr).trim()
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

    return NextResponse.json(unit, {
      status: 201,
    });
  } catch (error) {
    console.error("POST /api/units error:", error);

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


