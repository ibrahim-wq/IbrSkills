"use client";

import Link from "next/link";

import {
  LayoutDashboard,
  BookOpen,
  Layers,
  FolderTree,
  FileText,
  SquareStack,
  ClipboardCheck,
  Image,
  Users,
  Bot,
  Settings,
} from "lucide-react";

const menu = [
  {
    title: "Dashboard",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Subjects",
    href: "/admin/subjects",
    icon: BookOpen,
  },
  {
    title: "Levels",
    href: "/admin/levels",
    icon: Layers,
  },
  {
    title: "Units",
    href: "/admin/units",
    icon: FolderTree,
  },
  {
    title: "Lessons",
    href: "/admin/lessons",
    icon: FileText,
  },
  {
    title: "Content",
    href: "/admin/content",
    icon: SquareStack,
  },
  {
    title: "Quiz",
    href: "/admin/quiz",
    icon: ClipboardCheck,
  },
  {
    title: "Media",
    href: "/admin/media",
    icon: Image,
  },
  {
    title: "Users",
    href: "/admin/users",
    icon: Users,
  },
  {
    title: "AI",
    href: "/admin/ai",
    icon: Bot,
  },
  {
    title: "Settings",
    href: "/admin/settings",
    icon: Settings,
  },
];

export default function AdminSidebar() {
  return (
    <aside className="w-72 border-r border-slate-200 bg-slate-900 text-white">

      <div className="border-b border-slate-800 p-6">

        <h1 className="text-3xl font-bold">
          IbrSkills
        </h1>

        <p className="mt-2 text-sm text-slate-400">
          Admin CMS
        </p>

      </div>

      <nav className="space-y-2 p-4">

        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-300 transition hover:bg-slate-800 hover:text-white"
            >
              <Icon size={20} />

              <span>
                {item.title}
              </span>

            </Link>
          );
        })}

      </nav>

    </aside>
  );
}