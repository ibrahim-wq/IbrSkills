"use client";

import { signOut } from "next-auth/react";

type Props = {
  className?: string;
};

export default function LogoutButton({
  className = "",
}: Props) {
  async function handleLogout() {
    await signOut({
      callbackUrl: "/login",
    });
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      className={className}
    >
      Sign Out
    </button>
  );
}