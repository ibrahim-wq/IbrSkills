import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

async function getCurrentUserId() {
  const session = await auth();

  if (!session?.user?.email) {
    return null;
  }

  const user = await prisma.user.findUnique({
    where: {
      email: session.user.email,
    },
    select: {
      id: true,
    },
  });

  return user?.id ?? null;
}

/*
 * =========================================================
 * PATCH
 * Update annotation points
 * =========================================================
 */

export async function PATCH(
  request: Request,
  { params }: RouteContext
) {
  try {
    const userId = await getCurrentUserId();

    if (!userId) {
      return NextResponse.json(
        {
          success: false,
          error: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    const { id } = await params;

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          error: "Annotation ID is required",
        },
        {
          status: 400,
        }
      );
    }

    const existingAnnotation =
      await prisma.annotation.findFirst({
        where: {
          id,
          userId,
        },
        select: {
          id: true,
        },
      });

    if (!existingAnnotation) {
      return NextResponse.json(
        {
          success: false,
          error: "Annotation not found",
        },
        {
          status: 404,
        }
      );
    }

    const body = await request.json();

    const points = Array.isArray(body.points)
      ? body.points
      : null;

    if (!points) {
      return NextResponse.json(
        {
          success: false,
          error: "points must be an array",
        },
        {
          status: 400,
        }
      );
    }

    const annotation =
      await prisma.annotation.update({
        where: {
          id,
        },
        data: {
          points,
        },
      });

    return NextResponse.json({
      success: true,
      annotation,
    });
  } catch (error) {
    console.error(
      "PATCH annotation error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error: "Failed to update annotation",
      },
      {
        status: 500,
      }
    );
  }
}

/*
 * =========================================================
 * DELETE
 * Delete one annotation
 * =========================================================
 */

export async function DELETE(
  request: Request,
  { params }: RouteContext
) {
  try {
    const userId = await getCurrentUserId();

    if (!userId) {
      return NextResponse.json(
        {
          success: false,
          error: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    const { id } = await params;

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          error: "Annotation ID is required",
        },
        {
          status: 400,
        }
      );
    }

    const existingAnnotation =
      await prisma.annotation.findFirst({
        where: {
          id,
          userId,
        },
        select: {
          id: true,
        },
      });

    if (!existingAnnotation) {
      return NextResponse.json(
        {
          success: false,
          error: "Annotation not found",
        },
        {
          status: 404,
        }
      );
    }

    await prisma.annotation.delete({
      where: {
        id,
      },
    });

    return NextResponse.json({
      success: true,
      message:
        "Annotation deleted successfully",
    });
  } catch (error) {
    console.error(
      "DELETE annotation error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error: "Failed to delete annotation",
      },
      {
        status: 500,
      }
    );
  }
}