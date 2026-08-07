import { auth } from "@/auth";
import { getStudentDashboard } from "@/lib/dashboard";
import { NextResponse } from "next/server";

type SessionUser = {
  id: string;
};

export async function GET() {
  try {
    const session = await auth();

    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const userId = (session.user as SessionUser).id;

    const dashboard = await getStudentDashboard(userId);

    return NextResponse.json({
      success: true,
      data: dashboard,
    });
  } catch (error) {
    console.error("Dashboard API Error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Internal Server Error",
      },
      {
        status: 500,
      }
    );
  }
}