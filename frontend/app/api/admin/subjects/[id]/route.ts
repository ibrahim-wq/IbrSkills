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

// =========================================================
// PATCH - UPDATE SUBJECT
// =========================================================

export async function PATCH(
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

    const existingSubject =
      await prisma.subject.findUnique({
        where: {
          id,
        },
      });

    if (!existingSubject) {
      return NextResponse.json(
        {
          message: "Subject not found",
        },
        {
          status: 404,
        }
      );
    }

    const body = await request.json();

    const slug =
      typeof body.slug === "string"
        ? body.slug.trim()
        : existingSubject.slug;

    const nameEn =
      typeof body.nameEn === "string"
        ? body.nameEn.trim()
        : existingSubject.nameEn;

    const nameUr =
      typeof body.nameUr === "string"
        ? body.nameUr.trim()
        : existingSubject.nameUr;

    const descriptionEn =
      typeof body.descriptionEn === "string"
        ? body.descriptionEn.trim()
        : existingSubject.descriptionEn;

    const descriptionUr =
      typeof body.descriptionUr === "string"
        ? body.descriptionUr.trim()
        : existingSubject.descriptionUr;

    const color =
      typeof body.color === "string"
        ? body.color.trim()
        : existingSubject.color;

    const icon =
      typeof body.icon === "string"
        ? body.icon.trim()
        : existingSubject.icon;

    const isPublished =
      typeof body.isPublished === "boolean"
        ? body.isPublished
        : existingSubject.isPublished;

    if (!nameEn) {
      return NextResponse.json(
        {
          message: "English Name is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!slug) {
      return NextResponse.json(
        {
          message: "Slug is required.",
        },
        {
          status: 400,
        }
      );
    }

    // Check whether another subject already uses this slug.
    const duplicateSubject =
      await prisma.subject.findFirst({
        where: {
          slug,
          NOT: {
            id,
          },
        },
      });

    if (duplicateSubject) {
      return NextResponse.json(
        {
          message:
            "Another subject already uses this slug.",
        },
        {
          status: 409,
        }
      );
    }

    const subject = await prisma.subject.update({
      where: {
        id,
      },
      data: {
        slug,
        nameEn,
        nameUr,
        descriptionEn,
        descriptionUr,
        color,
        icon,
        isPublished,
      },
    });

    return NextResponse.json(subject);
  } catch (error) {
    console.error(
      "UPDATE SUBJECT ERROR:",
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

// =========================================================
// DELETE - DELETE SUBJECT
// =========================================================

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

    const subject =
      await prisma.subject.findUnique({
        where: {
          id,
        },
      });

    if (!subject) {
      return NextResponse.json(
        {
          message: "Subject not found",
        },
        {
          status: 404,
        }
      );
    }

    await prisma.subject.delete({
      where: {
        id,
      },
    });

    return NextResponse.json({
      message: "Subject deleted successfully",
    });
  } catch (error) {
    console.error(
      "DELETE SUBJECT ERROR:",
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