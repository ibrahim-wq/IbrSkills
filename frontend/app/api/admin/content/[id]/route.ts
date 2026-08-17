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
        { status: 403 }
      );
    }

    const { id } = await params;

    const block = await prisma.contentBlock.findUnique({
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
      },
    });

    if (!block) {
      return NextResponse.json(
        {
          success: false,
          error: "Content block not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: block,
    });
  } catch (error) {
    console.error("GET content block error:", error);

    return NextResponse.json(
      {
        success: false,
        error: String(error),
      },
      { status: 500 }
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
        { status: 403 }
      );
    }

    const { id } = await params;
    const body = await request.json();

    const existing = await prisma.contentBlock.findUnique({
      where: {
        id,
      },
    });

    if (!existing) {
      return NextResponse.json(
        {
          success: false,
          error: "Content block not found",
        },
        { status: 404 }
      );
    }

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

    const block = await prisma.contentBlock.update({
      where: {
        id,
      },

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
            : existing.isPublished,
      },
    });

    return NextResponse.json({
      success: true,
      data: block,
    });
  } catch (error) {
    console.error("PUT content block error:", error);

    return NextResponse.json(
      {
        success: false,
        error: String(error),
      },
      { status: 500 }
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
        { status: 403 }
      );
    }

    const { id } = await params;

    const existing = await prisma.contentBlock.findUnique({
      where: {
        id,
      },
    });

    if (!existing) {
      return NextResponse.json(
        {
          success: false,
          error: "Content block not found",
        },
        { status: 404 }
      );
    }

    await prisma.contentBlock.delete({
      where: {
        id,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Content block deleted successfully",
    });
  } catch (error) {
    console.error("DELETE content block error:", error);

    return NextResponse.json(
      {
        success: false,
        error: String(error),
      },
      { status: 500 }
    );
  }
}
