import { NextResponse } from "next/server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

type SessionUser = {
  role?: string;
};

export async function GET() {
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

    const user = session.user as SessionUser;

    if (user.role !== "ADMIN") {
      return NextResponse.json(
        {
          message: "Forbidden",
        },
        {
          status: 403,
        }
      );
    }

    const levels = await prisma.level.findMany({
      orderBy: [
        {
          subjectId: "asc",
        },
        {
          order: "asc",
        },
      ],
      include: {
        subject: {
          select: {
            id: true,
            slug: true,
            nameEn: true,
            nameUr: true,
          },
        },
        _count: {
          select: {
            units: true,
          },
        },
      },
    });

    return NextResponse.json(levels);
  } catch (error) {
    console.error(
      "GET /api/admin/levels error:",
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

export async function POST(request: Request) {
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

    const user = session.user as SessionUser;

    if (user.role !== "ADMIN") {
      return NextResponse.json(
        {
          message: "Forbidden",
        },
        {
          status: 403,
        }
      );
    }

    const body = await request.json();

    const subjectId =
      typeof body.subjectId === "string"
        ? body.subjectId.trim()
        : "";

    const slug =
      typeof body.slug === "string"
        ? body.slug.trim()
        : "";

    const titleEn =
      typeof body.titleEn === "string"
        ? body.titleEn.trim()
        : "";

    const titleUr =
      typeof body.titleUr === "string"
        ? body.titleUr.trim()
        : "";

    const order =
      typeof body.order === "number"
        ? body.order
        : Number(body.order);

    const descriptionEn =
      typeof body.descriptionEn === "string"
        ? body.descriptionEn.trim()
        : null;

    const descriptionUr =
      typeof body.descriptionUr === "string"
        ? body.descriptionUr.trim()
        : null;

    if (
      !subjectId ||
      !slug ||
      !titleEn ||
      !titleUr
    ) {
      return NextResponse.json(
        {
          message:
            "subjectId, slug, titleEn and titleUr are required.",
        },
        {
          status: 400,
        }
      );
    }

    if (
      !Number.isInteger(order) ||
      order < 0
    ) {
      return NextResponse.json(
        {
          message:
            "Order must be a non-negative integer.",
        },
        {
          status: 400,
        }
      );
    }

    const subject =
      await prisma.subject.findUnique({
        where: {
          id: subjectId,
        },
      });

    if (!subject) {
      return NextResponse.json(
        {
          message: "Subject not found.",
        },
        {
          status: 404,
        }
      );
    }

    const existingLevel =
      await prisma.level.findUnique({
        where: {
          subjectId_slug: {
            subjectId,
            slug,
          },
        },
      });

    if (existingLevel) {
      return NextResponse.json(
        {
          message:
            "A level with this slug already exists for this subject.",
        },
        {
          status: 409,
        }
      );
    }

    const level =
      await prisma.level.create({
        data: {
          subjectId,
          slug,
          order,
          titleEn,
          titleUr,
          descriptionEn,
          descriptionUr,
        },
        include: {
          subject: {
            select: {
              id: true,
              slug: true,
              nameEn: true,
              nameUr: true,
            },
          },
        },
      });

    return NextResponse.json(
      level,
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error(
      "POST /api/admin/levels error:",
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
