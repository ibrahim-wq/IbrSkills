import AdminCard from "@/components/admin/AdminCard";
import AdminLayout from "@/components/admin/AdminLayout";
import AdminPageHeader from "@/components/admin/AdminPageHeader";

export default function AdminDashboardPage() {
  return (
    <AdminLayout>

      <AdminPageHeader
        title="Admin Dashboard"
        description="Manage your learning platform from one place."
      />

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        <AdminCard title="Subjects">
          <p className="text-4xl font-bold">
            0
          </p>
        </AdminCard>

        <AdminCard title="Lessons">
          <p className="text-4xl font-bold">
            0
          </p>
        </AdminCard>

        <AdminCard title="Students">
          <p className="text-4xl font-bold">
            0
          </p>
        </AdminCard>

        <AdminCard title="Quizzes">
          <p className="text-4xl font-bold">
            0
          </p>
        </AdminCard>

      </div>

      <div className="mt-8">

        <AdminCard title="Recent Activity">

          <p className="text-slate-600">
            No recent activity found.
          </p>

        </AdminCard>

      </div>

    </AdminLayout>
  );
}