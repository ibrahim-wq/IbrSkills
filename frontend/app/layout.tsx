import type { Metadata } from "next";
import "./globals.css";
import Providers from "./providers";

export const metadata: Metadata = {
  title: {
    default: "IbrSkills",
    template: "%s | IbrSkills",
  },
  description:
    "Modern AI Powered Learning Platform for Mathematics, Physics, Chemistry, Biology, Programming, Blender and Unity.",
  applicationName: "IbrSkills",
  keywords: [
    "IbrSkills",
    "Education",
    "AI",
    "Mathematics",
    "Physics",
    "Chemistry",
    "Biology",
    "Programming",
    "Unity",
    "Blender",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}