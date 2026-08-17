import { redirect } from "next/navigation";
import type { ReactNode } from "react";

import { auth } from "@/auth";
import AdminLayout from "@/components/admin/AdminLayout";

interface AdminRootLayoutProps {
  children: ReactNode;
}

export default async function AdminRootLayout({
  children,
}: AdminRootLayoutProps) {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  if (session.user.role !== "ADMIN") {
    redirect("/dashboard");
  }

  return <AdminLayout>{children}</AdminLayout>;
}