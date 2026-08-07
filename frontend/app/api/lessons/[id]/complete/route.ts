import { NextResponse } from "next/server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

type SessionUser = {
  id: string;
};

type Params = Promise<{
  id: string;
}>;

export async function POST(
  request: Request,
  { params }: { params: Params }
) {
  const session = await auth();

  if (!session?.user) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  const { id } = await params;

  const userId = (session.user as SessionUser).id;

  // 🔍 TEMPORARY LOGS FOR DEBUGGING
  console.log("--- COMPLETE API DEBUG ---");
  console.log("SESSION USER:", session.user);
  console.log("USER ID:", userId);
  console.log("LESSON ID:", id);
  console.log("--------------------------");

  await prisma.userProgress.upsert({
    where: {
      userId_lessonId: {
        userId,
        lessonId: id,
      },
    },

    update: {
      completed: true,
      percentage: 100,
      completedAt: new Date(),
      lastOpenedAt: new Date(),
    },

    create: {
      userId,
      lessonId: id,
      completed: true,
      percentage: 100,
      completedAt: new Date(),
      lastOpenedAt: new Date(),
    },
  });

  return NextResponse.json({
    success: true,
    message: "Lesson completed successfully.",
  });
}