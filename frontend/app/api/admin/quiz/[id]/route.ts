import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

type Params = Promise<{
  id: string;
}>;

export async function GET(
  request: Request,
  { params }: { params: Params }
) {
  try {
    const session = await auth();

    if (session?.user?.role !== "ADMIN") {
      return NextResponse.json(
        {
          success: false,
          error: "Unauthorized",
        },
        {
          status: 403,
        }
      );
    }

    const { id } = await params;

    const quiz = await prisma.quiz.findUnique({
      where: {
        id,
      },
      include: {
        lesson: {
          select: {
            id: true,
            slug: true,
            titleEn: true,
            titleUr: true,
          },
        },
        questions: {
          orderBy: {
            order: "asc",
          },
          include: {
            options: {
              orderBy: {
                createdAt: "asc",
              },
            },
          },
        },
        _count: {
          select: {
            questions: true,
            attempts: true,
          },
        },
      },
    });

    if (!quiz) {
      return NextResponse.json(
        {
          success: false,
          error: "Quiz not found.",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      success: true,
      data: quiz,
    });
  } catch (error) {
    console.error("GET admin quiz error:", error);

    return NextResponse.json(
      {
        success: false,
        error: String(error),
      },
      {
        status: 500,
      }
    );
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Params }
) {
  try {
    const session = await auth();

    if (session?.user?.role !== "ADMIN") {
      return NextResponse.json(
        {
          success: false,
          error: "Unauthorized",
        },
        {
          status: 403,
        }
      );
    }

    const { id } = await params;
    const body = await request.json();

    const existing = await prisma.quiz.findUnique({
      where: {
        id,
      },
    });

    if (!existing) {
      return NextResponse.json(
        {
          success: false,
          error: "Quiz not found.",
        },
        {
          status: 404,
        }
      );
    }

    const titleEn =
      typeof body.titleEn === "string"
        ? body.titleEn.trim()
        : existing.titleEn;

    const titleUr =
      typeof body.titleUr === "string"
        ? body.titleUr.trim()
        : existing.titleUr;

    const passingMarks =
      typeof body.passingMarks === "number"
        ? body.passingMarks
        : Number(body.passingMarks) || existing.passingMarks;

    const quiz = await prisma.quiz.update({
      where: {
        id,
      },
      data: {
        titleEn,
        titleUr,
        passingMarks,
      },
      include: {
        lesson: {
          select: {
            id: true,
            slug: true,
            titleEn: true,
            titleUr: true,
          },
        },
      },
    });

    return NextResponse.json({
      success: true,
      data: quiz,
    });
  } catch (error) {
    console.error("PUT admin quiz error:", error);

    return NextResponse.json(
      {
        success: false,
        error: String(error),
      },
      {
        status: 500,
      }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Params }
) {
  try {
    const session = await auth();

    if (session?.user?.role !== "ADMIN") {
      return NextResponse.json(
        {
          success: false,
          error: "Unauthorized",
        },
        {
          status: 403,
        }
      );
    }

    const { id } = await params;

    const existing = await prisma.quiz.findUnique({
      where: {
        id,
      },
    });

    if (!existing) {
      return NextResponse.json(
        {
          success: false,
          error: "Quiz not found.",
        },
        {
          status: 404,
        }
      );
    }

    await prisma.quiz.delete({
      where: {
        id,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Quiz deleted successfully.",
    });
  } catch (error) {
    console.error("DELETE admin quiz error:", error);

    return NextResponse.json(
      {
        success: false,
        error: String(error),
      },
      {
        status: 500,
      }
    );
  }
}
