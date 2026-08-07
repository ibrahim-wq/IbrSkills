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
    const { id } = await params;

    const unit = await prisma.unit.findUnique({
      where: {
        id,
      },
      include: {
        lessons: {
          where: {
            isPublished: true,
          },
          orderBy: {
            order: "asc",
          },
          select: {
            id: true,
            slug: true,
            titleEn: true,
            titleUr: true,
            descriptionEn: true,
            estimatedMinutes: true,
          },
        },
      },
    });

    if (!unit) {
      return NextResponse.json(
        {
          success: false,
          error: "Unit not found",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      success: true,
      data: unit,
    });
  } catch (error) {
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