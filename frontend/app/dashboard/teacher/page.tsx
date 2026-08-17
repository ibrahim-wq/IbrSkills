import { redirect } from "next/navigation";

import { auth } from "@/auth";

type SessionUser = {
  id: string;
  role: string;
  name?: string | null;
  email?: string | null;
};

export default async function TeacherDashboard() {
  /*
   * =========================================================
   * AUTHENTICATION
   * =========================================================
   */

  const session = await auth();

  /*
   * User is not logged in
   */
  if (!session?.user) {
    redirect("/login");
  }

  /*
   * =========================================================
   * ROLE AUTHORIZATION
   * =========================================================
   *
   * Only TEACHER users are allowed here.
   *
   * STUDENT → /dashboard/student
   * ADMIN   → /admin/dashboard
   * TEACHER → continue
   *
   * =========================================================
   */

  const sessionUser = session.user as SessionUser;

  if (sessionUser.role !== "TEACHER") {
    if (sessionUser.role === "ADMIN") {
      redirect("/admin/dashboard");
    }

    if (sessionUser.role === "STUDENT") {
      redirect("/dashboard/student");
    }

    /*
     * Unknown / invalid role
     */
    redirect("/login");
  }

  /*
   * =========================================================
   * TEACHER DASHBOARD
   * =========================================================
   */

  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-2xl bg-white p-8 shadow-sm">
          <p className="text-sm font-semibold text-blue-600">
            IbrSkills
          </p>

          <h1 className="mt-2 text-4xl font-bold text-slate-900">
            Teacher Dashboard
          </h1>

          <p className="mt-3 text-slate-600">
            Welcome, {sessionUser.name ?? "Teacher"}.
          </p>
        </div>
      </div>
    </main>
  );
}