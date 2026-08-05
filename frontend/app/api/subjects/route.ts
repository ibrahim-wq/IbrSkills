import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const subjects = await prisma.subject.findMany({
      where: {
        isPublished: true,
      },
      orderBy: {
        createdAt: "asc",
      },
      select: {
        id: true,
        slug: true,
        nameEn: true,
        nameUr: true,
        descriptionEn: true,
        descriptionUr: true,
        icon: true,
        color: true,
      },
    });

    return NextResponse.json({
      success: true,
      count: subjects.length,
      data: subjects,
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