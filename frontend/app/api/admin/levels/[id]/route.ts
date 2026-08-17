import { NextResponse } from "next/server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

type SessionUser = {
  role?: string;
};

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(
  request: Request,
  { params }: RouteContext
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

    const { id } = await params;

    const level = await prisma.level.findUnique({
      where: {
        id,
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
        units: {
          orderBy: {
            order: "asc",
          },
        },
        _count: {
          select: {
            units: true,
          },
        },
      },
    });

    if (!level) {
      return NextResponse.json(
        {
          message: "Level not found.",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json(level);
  } catch (error) {
    console.error("GET /api/admin/levels/[id] error:", error);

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

export async function PUT(
  request: Request,
  { params }: RouteContext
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

    const { id } = await params;

    const body = await request.json();

    const existingLevel = await prisma.level.findUnique({
      where: {
        id,
      },
    });

    if (!existingLevel) {
      return NextResponse.json(
        {
          message: "Level not found.",
        },
        {
          status: 404,
        }
      );
    }

    const subjectId =
      typeof body.subjectId === "string"
        ? body.subjectId.trim()
        : existingLevel.subjectId;

    const slug =
      typeof body.slug === "string"
        ? body.slug.trim()
        : existingLevel.slug;

    const titleEn =
      typeof body.titleEn === "string"
        ? body.titleEn.trim()
        : existingLevel.titleEn;

    const titleUr =
      typeof body.titleUr === "string"
        ? body.titleUr.trim()
        : existingLevel.titleUr;

    const order =
      body.order !== undefined
        ? Number(body.order)
        : existingLevel.order;

    const descriptionEn =
      body.descriptionEn !== undefined
        ? body.descriptionEn === null
          ? null
          : String(body.descriptionEn).trim()
        : existingLevel.descriptionEn;

    const descriptionUr =
      body.descriptionUr !== undefined
        ? body.descriptionUr === null
          ? null
          : String(body.descriptionUr).trim()
        : existingLevel.descriptionUr;

    if (!subjectId || !slug || !titleEn || !titleUr) {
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

    if (!Number.isInteger(order) || order < 0) {
      return NextResponse.json(
        {
          message: "Order must be a non-negative integer.",
        },
        {
          status: 400,
        }
      );
    }

    const subject = await prisma.subject.findUnique({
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

    const duplicateLevel = await prisma.level.findFirst({
      where: {
        subjectId,
        slug,
        NOT: {
          id,
        },
      },
    });

    if (duplicateLevel) {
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

    const level = await prisma.level.update({
      where: {
        id,
      },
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

    return NextResponse.json(level);
  } catch (error) {
    console.error("PUT /api/admin/levels/[id] error:", error);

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
  { params }: RouteContext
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

    const { id } = await params;

    const level = await prisma.level.findUnique({
      where: {
        id,
      },
    });

    if (!level) {
      return NextResponse.json(
        {
          message: "Level not found.",
        },
        {
          status: 404,
        }
      );
    }

    await prisma.level.delete({
      where: {
        id,
      },
    });

    return NextResponse.json({
      message: "Level deleted successfully.",
    });
  } catch (error) {
    console.error("DELETE /api/admin/levels/[id] error:", error);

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
