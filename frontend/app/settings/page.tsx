import { redirect } from "next/navigation";

import { auth } from "@/auth";
import AppLayout from "@/components/layout/AppLayout";

type SessionUser = {
  id: string;
  role: string;
  name?: string | null;
  email?: string | null;
};

export default async function SettingsPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const user = session.user as SessionUser;

  if (user.role !== "STUDENT") {
    if (user.role === "ADMIN") {
      redirect("/admin/dashboard");
    }

    if (user.role === "TEACHER") {
      redirect("/dashboard/teacher");
    }

    redirect("/login");
  }

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Header */}
        <section>
          <h1 className="text-4xl font-bold">
            Settings
          </h1>

          <p className="mt-2 text-slate-500">
            Manage your account and learning preferences.
          </p>
        </section>

        {/* Account */}
        <section className="rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">
            Account
          </h2>

          <div className="mt-6 space-y-4">
            <div>
              <p className="text-sm text-slate-500">
                Name
              </p>

              <p className="mt-1 font-medium">
                {user.name ?? "Not set"}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">
                Email
              </p>

              <p className="mt-1 font-medium">
                {user.email ?? "Not set"}
              </p>
            </div>
          </div>
        </section>

        {/* Preferences */}
        <section className="rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">
            Learning Preferences
          </h2>

          <div className="mt-6 space-y-4">
            <div className="rounded-xl border p-4">
              <p className="font-medium">
                Language
              </p>

              <p className="mt-1 text-sm text-slate-500">
                English / Urdu
              </p>
            </div>

            <div className="rounded-xl border p-4">
              <p className="font-medium">
                Theme
              </p>

              <p className="mt-1 text-sm text-slate-500">
                Use the theme selector in the top navigation.
              </p>
            </div>
          </div>
        </section>

        {/* Security */}
        <section className="rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">
            Security
          </h2>

          <div className="mt-6">
            <button
              type="button"
              disabled
              className="rounded-xl border px-5 py-3 text-sm font-medium text-slate-400"
            >
              Change Password
            </button>

            <p className="mt-2 text-sm text-slate-500">
              Password management will be available here.
            </p>
          </div>
        </section>
      </div>
    </AppLayout>
  );
}