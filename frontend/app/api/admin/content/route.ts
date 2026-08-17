import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  try {
    const session = await auth();

    if (session?.user?.role !== "ADMIN") {
      return NextResponse.json(
        {
          success: false,
          error: "Unauthorized",
        },
        { status: 403 }
      );
    }

    const { searchParams } = new URL(request.url);
    const lessonId = searchParams.get("lessonId");

    const contentBlocks = await prisma.contentBlock.findMany({
      where: lessonId ? { lessonId } : undefined,

      orderBy: [
        {
          lessonId: "asc",
        },
        {
          order: "asc",
        },
      ],

      include: {
        lesson: {
          select: {
            id: true,
            slug: true,
            titleEn: true,
            titleUr: true,

            unit: {
              select: {
                id: true,
                slug: true,
                titleEn: true,
                titleUr: true,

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
              },
            },
          },
        },
      },
    });

    return NextResponse.json({
      success: true,
      data: contentBlocks,
    });
  } catch (error) {
    console.error("GET /api/admin/content error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch content blocks",
      },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();

    if (session?.user?.role !== "ADMIN") {
      return NextResponse.json(
        {
          success: false,
          error: "Unauthorized",
        },
        { status: 403 }
      );
    }

    const body = await request.json();

    const {
      lessonId,
      type,
      order,
      titleEn,
      titleUr,
      contentEn,
      contentUr,
      imageUrl,
      videoUrl,
      code,
      formula,
      tableData,
      isPublished,
    } = body;

    if (
      !lessonId ||
      !type ||
      !titleEn ||
      !titleUr ||
      contentEn === undefined ||
      contentUr === undefined
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "lessonId, type, titleEn, titleUr, contentEn and contentUr are required",
        },
        { status: 400 }
      );
    }

    const lesson = await prisma.lesson.findUnique({
      where: {
        id: lessonId,
      },
      select: {
        id: true,
      },
    });

    if (!lesson) {
      return NextResponse.json(
        {
          success: false,
          error: "Lesson not found",
        },
        { status: 404 }
      );
    }

    const block = await prisma.contentBlock.create({
      data: {
        lessonId,
        type,
        order: Number(order) || 1,

        titleEn: String(titleEn),
        titleUr: String(titleUr),

        contentEn: String(contentEn),
        contentUr: String(contentUr),

        imageUrl: imageUrl || null,
        videoUrl: videoUrl || null,
        code: code || null,
        formula: formula || null,
        tableData: tableData ?? null,

        isPublished:
          typeof isPublished === "boolean"
            ? isPublished
            : true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        data: block,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/admin/content error:", error);

    return NextResponse.json(
      {
        success: false,
        error: String(error),
      },
      { status: 500 }
    );
  }
}
