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

    const subject = await prisma.subject.findUnique({
      where: {
        id,
        isPublished: true,
      },
      include: {
        levels: {
          orderBy: {
            order: "asc",
          },
          include: {
            units: {
              orderBy: {
                order: "asc",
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
                    estimatedMinutes: true,
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!subject) {
      return NextResponse.json(
        {
          success: false,
          error: "Subject not found",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      success: true,
      data: subject,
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