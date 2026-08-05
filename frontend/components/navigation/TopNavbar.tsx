"use client";

import { Bell, Search, UserCircle } from "lucide-react";

export default function Navbar() {
  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8">

      <div className="relative">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 -translate-x-0 text-slate-400"
        />

        <input
          type="text"
          placeholder="Search anything..."
          className="w-80 rounded-xl border border-slate-300 py-2 pl-10 pr-4 outline-none"
        />
      </div>

      <div className="flex items-center gap-5">
        <Bell className="cursor-pointer" />
        <UserCircle className="cursor-pointer" size={32} />
      </div>

    </header>
  );
}