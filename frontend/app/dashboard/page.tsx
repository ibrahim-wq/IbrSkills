import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const role = (session.user as any).role;

  switch (role) {
    case "ADMIN":
      redirect("/dashboard/admin");

    case "TEACHER":
      redirect("/dashboard/teacher");

    case "STUDENT":
      redirect("/dashboard/student");

    default:
      redirect("/login");
  }
}