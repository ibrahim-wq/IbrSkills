"use client";

import { SessionProvider } from "next-auth/react";

import { LanguageProvider } from "@/app/LanguageProvider";
import { ThemeProvider } from "@/app/ThemeProvider";

export default function Providers({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SessionProvider>
      <ThemeProvider>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </ThemeProvider>
    </SessionProvider>
  );
}
