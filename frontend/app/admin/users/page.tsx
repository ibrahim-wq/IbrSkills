"use client";

import { useEffect, useState } from "react";

type User = {
  id: string;
  name: string | null;
  email: string;
  image: string | null;
  role: "STUDENT" | "TEACHER" | "ADMIN";
  totalXP: number;
  currentLevel: number;
  createdAt: string;
  updatedAt: string;
};

type UsersResponse = {
  success: boolean;
  data?: User[];
  error?: string;
};

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadUsers() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "/api/admin/users",
          {
            method: "GET",
            cache: "no-store",
          }
        );

        const result =
          (await response.json()) as UsersResponse;

        if (!response.ok || !result.success) {
          throw new Error(
            result.error ||
            "Failed to load users."
          );
        }

        setUsers(result.data ?? []);
      } catch (error) {
        console.error(
          "Failed to load users:",
          error
        );

        setError(
          error instanceof Error
            ? error.message
            : "Failed to load users."
        );
      } finally {
        setLoading(false);
      }
    }

    loadUsers();
  }, []);

  return (
    <div className="space-y-6">
      {/* =====================================================
          HEADER
      ===================================================== */}

      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          Users
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Manage IbrSkills users and their roles.
        </p>
      </div>

      {/* =====================================================
          SUMMARY
      ===================================================== */}

      {!loading && !error && (
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">
              Total Users
            </p>

            <p className="mt-2 text-3xl font-bold text-slate-900">
              {users.length}
            </p>
          </div>

          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">
              Students
            </p>

            <p className="mt-2 text-3xl font-bold text-slate-900">
              {
                users.filter(
                  (user) =>
                    user.role === "STUDENT"
                ).length
              }
            </p>
          </div>

          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">
              Staff
            </p>

            <p className="mt-2 text-3xl font-bold text-slate-900">
              {
                users.filter(
                  (user) =>
                    user.role === "ADMIN" ||
                    user.role === "TEACHER"
                ).length
              }
            </p>
          </div>
        </div>
      )}

      {/* =====================================================
          LOADING
      ===================================================== */}

      {loading && (
        <div className="rounded-xl border bg-white p-8 text-center shadow-sm">
          <p className="text-slate-500">
            Loading users...
          </p>
        </div>
      )}

      {/* =====================================================
          ERROR
      ===================================================== */}

      {!loading && error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6">
          <p className="font-semibold text-red-700">
            Unable to load users
          </p>

          <p className="mt-1 text-sm text-red-600">
            {error}
          </p>
        </div>
      )}

      {/* =====================================================
          USERS TABLE
      ===================================================== */}

      {!loading &&
        !error &&
        users.length > 0 && (
          <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="border-b bg-slate-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                      User
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Role
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Level
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                      XP
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Joined
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y">
                  {users.map((user) => (
                    <tr
                      key={user.id}
                      className="transition hover:bg-slate-50"
                    >
                      <td className="px-6 py-4">
                        <div className="font-medium text-slate-900">
                          {user.name ||
                            "Unnamed User"}
                        </div>

                        <div className="text-sm text-slate-500">
                          {user.email}
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <RoleBadge
                          role={user.role}
                        />
                      </td>

                      <td className="px-6 py-4 text-sm font-medium text-slate-700">
                        {user.currentLevel}
                      </td>

                      <td className="px-6 py-4 text-sm font-medium text-slate-700">
                        {user.totalXP}
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-500">
                        {formatDate(
                          user.createdAt
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      {/* =====================================================
          EMPTY STATE
      ===================================================== */}

      {!loading &&
        !error &&
        users.length === 0 && (
          <div className="rounded-xl border bg-white p-10 text-center shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">
              No users found
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              There are currently no users in the database.
            </p>
          </div>
        )}
    </div>
  );
}

/* ===========================================================
   ROLE BADGE
   =========================================================== */

function RoleBadge({
  role,
}: {
  role: User["role"];
}) {
  const styles: Record<
    User["role"],
    string
  > = {
    ADMIN:
      "bg-purple-100 text-purple-700",
    TEACHER:
      "bg-blue-100 text-blue-700",
    STUDENT:
      "bg-emerald-100 text-emerald-700",
  };

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${styles[role]}`}
    >
      {role}
    </span>
  );
}

/* ===========================================================
   DATE FORMATTER
   =========================================================== */

function formatDate(
  value: string
) {
  return new Intl.DateTimeFormat(
    "en-GB",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }
  ).format(new Date(value));
}