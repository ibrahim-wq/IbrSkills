"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  BookOpen,
  Brain,
  Calculator,
  Trophy,
  Settings,
} from "lucide-react";

const links = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Subjects",
    href: "/subjects",
    icon: BookOpen,
  },
  {
    name: "AI Mentor",
    href: "/ai",
    icon: Brain,
  },
  {
    name: "Calculator",
    href: "/calculator",
    icon: Calculator,
  },
  {
    name: "Achievements",
    href: "/achievements",
    icon: Trophy,
  },
  {
    name: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-slate-900 text-white p-6">

      <h1 className="text-3xl font-bold mb-10">
        IbrSkills
      </h1>

      <nav className="space-y-2">

        {links.map((link) => {
          const Icon = link.icon;

          return (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-3 rounded-xl p-3 hover:bg-slate-800 transition"
            >
              <Icon size={20} />

              {link.name}
            </Link>
          );
        })}

      </nav>
    </aside>
  );
}