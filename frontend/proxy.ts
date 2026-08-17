import NextAuth from "next-auth";
import { NextResponse } from "next/server";

import authConfig from "./auth.config";

const { auth } = NextAuth(authConfig);

type UserRole =
  | "STUDENT"
  | "TEACHER"
  | "ADMIN";

export default auth((request) => {
  const pathname =
    request.nextUrl.pathname;

  const user = request.auth?.user as
    | {
      id?: string;
      role?: UserRole;
    }
    | undefined;

  /*
   * =========================================================
   * NEXTAUTH PUBLIC ENDPOINTS
   * =========================================================
   */

  if (pathname.startsWith("/api/auth")) {
    return NextResponse.next();
  }

  /*
   * =========================================================
   * PUBLIC LEARNING APIs
   * =========================================================
   *
   * These APIs provide public course/learning content.
   *
   * They must be accessible even when the student is
   * not logged in.
   *
   * Examples:
   *
   * /api/subjects
   * /api/subjects/[id]
   * /api/units
   * /api/units/[id]
   * /api/lessons
   * /api/lessons/[id]
   */

  const publicApiPaths = [
    "/api/subjects",
    "/api/units",
    "/api/lessons",
  ];

  if (
    publicApiPaths.some(
      (path) =>
        pathname === path ||
        pathname.startsWith(`${path}/`)
    )
  ) {
    return NextResponse.next();
  }

  /*
   * =========================================================
   * API AUTHENTICATION
   * =========================================================
   *
   * All remaining APIs require authentication.
   *
   * APIs return JSON 401 instead of redirecting to /login.
   */

  if (pathname.startsWith("/api/")) {
    if (!user) {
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

    /*
     * =======================================================
     * PROGRESS API
     * =======================================================
     *
     * The route itself handles:
     *
     * - authenticated user
     * - user lookup
     * - lesson lookup
     * - progress upsert
     * - XP
     * - level
     * - daily goal
     * - achievements
     */

    if (
      pathname.startsWith(
        "/api/progress"
      )
    ) {
      return NextResponse.next();
    }

    /*
     * Other authenticated APIs continue to their
     * individual route-level authorization checks.
     */

    return NextResponse.next();
  }

  /*
   * =========================================================
   * PAGE AUTHENTICATION
   * =========================================================
   */

  if (!user) {
    const loginUrl = new URL(
      "/login",
      request.url
    );

    loginUrl.searchParams.set(
      "callbackUrl",
      pathname
    );

    return NextResponse.redirect(
      loginUrl
    );
  }

  /*
   * =========================================================
   * ADMIN ROUTES
   * =========================================================
   */

  if (
    pathname.startsWith("/admin")
  ) {
    if (
      user.role !== "ADMIN"
    ) {
      return NextResponse.redirect(
        new URL(
          "/dashboard/student",
          request.url
        )
      );
    }

    return NextResponse.next();
  }

  /*
   * =========================================================
   * TEACHER ROUTES
   * =========================================================
   */

  if (
    pathname.startsWith(
      "/dashboard/teacher"
    )
  ) {
    if (
      user.role !== "TEACHER" &&
      user.role !== "ADMIN"
    ) {
      return NextResponse.redirect(
        new URL(
          "/dashboard/student",
          request.url
        )
      );
    }

    return NextResponse.next();
  }

  /*
   * =========================================================
   * STUDENT ROUTES
   * =========================================================
   */

  if (
    pathname.startsWith(
      "/dashboard/student"
    )
  ) {
    if (
      user.role !== "STUDENT"
    ) {
      if (
        user.role === "ADMIN"
      ) {
        return NextResponse.redirect(
          new URL(
            "/admin/dashboard",
            request.url
          )
        );
      }

      if (
        user.role === "TEACHER"
      ) {
        return NextResponse.redirect(
          new URL(
            "/dashboard/teacher",
            request.url
          )
        );
      }
    }

    return NextResponse.next();
  }

  /*
   * =========================================================
   * DEFAULT
   * =========================================================
   */

  return NextResponse.next();
});

/*
 * ===========================================================
 * MATCHER
 * ===========================================================
 *
 * Only these routes are processed by the proxy.
 */

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/admin/:path*",
    "/teacher/:path*",
    "/api/:path*",
  ],
};