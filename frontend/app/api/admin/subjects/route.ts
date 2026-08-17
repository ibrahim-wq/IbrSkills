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
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const user = session.user as SessionUser;

    if (user.role !== "ADMIN") {
      return NextResponse.json(
        { message: "Forbidden" },
        { status: 403 }
      );
    }

    const subjects = await prisma.subject.findMany({
      orderBy: {
        createdAt: "asc",
      },
    });

    return NextResponse.json(subjects);
  } catch (error) {
    console.error(
      "GET /api/admin/subjects error:",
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
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const user = session.user as SessionUser;

    if (user.role !== "ADMIN") {
      return NextResponse.json(
        { message: "Forbidden" },
        { status: 403 }
      );
    }

    const body = await request.json();

    const subject = await prisma.subject.create({
      data: {
        slug: body.slug,
        nameEn: body.nameEn,
        nameUr: body.nameUr,
        descriptionEn: body.descriptionEn,
        descriptionUr: body.descriptionUr,
        color: body.color,
        icon: body.icon,

        isPublished:
          typeof body.isPublished === "boolean"
            ? body.isPublished
            : false,
      },
    });

    return NextResponse.json(subject, {
      status: 201,
    });
  } catch (error) {
    console.error(
      "POST /api/admin/subjects error:",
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