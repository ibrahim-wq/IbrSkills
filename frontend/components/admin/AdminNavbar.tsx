"use client";

import {
  Bell,
  Search,
  UserCircle,
} from "lucide-react";

export default function AdminNavbar() {
  return (
    <header className="flex h-[72px] items-center justify-between border-b border-slate-200 bg-white px-8">

      <div className="relative">

        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          type="text"
          placeholder="Search subjects, lessons, users..."
          className="w-96 rounded-xl border border-slate-300 py-2 pl-10 pr-4 outline-none transition focus:border-blue-500"
        />

      </div>

      <div className="flex items-center gap-6">

        <button className="text-slate-600 transition hover:text-blue-600">
          <Bell size={22} />
        </button>

        <button className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 transition hover:bg-slate-100">

          <UserCircle
            size={30}
            className="text-slate-700"
          />

          <div className="text-left">

            <p className="text-sm font-semibold text-slate-800">
              Administrator
            </p>

            <p className="text-xs text-slate-500">
              IbrSkills CMS
            </p>

          </div>

        </button>

      </div>

    </header>
  );
}