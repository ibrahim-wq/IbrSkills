"use client";

import {
  Atom,
  BrainCircuit,
  Calculator,
  ChevronRight,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { useLanguage } from "@/app/LanguageProvider";
import LanguageSwitcher from "@/app/components/LanguageSwitcher";

type Subject = {
  id: string;
  slug: string;
  nameEn: string;
  nameUr: string;
  descriptionEn: string;
  descriptionUr: string;
  color: string;
  icon: string;
};

const subjectIcons: Record<string, LucideIcon> = {
  calculator: Calculator,
  atom: Atom,
  brain: BrainCircuit,
};

const subjectThemes: Record<
  string,
  {
    accent: string;
    soft: string;
    glow: string;
  }
> = {
  mathematics: {
    accent: "#3b82f6",
    soft: "rgba(59,130,246,0.10)",
    glow: "rgba(59,130,246,0.18)",
  },

  physics: {
    accent: "#a855f7",
    soft: "rgba(168,85,247,0.10)",
    glow: "rgba(168,85,247,0.18)",
  },

  "artificial-intelligence": {
    accent: "#10b981",
    soft: "rgba(16,185,129,0.10)",
    glow: "rgba(16,185,129,0.18)",
  },
};

export default function SubjectsPage() {
  const { language } = useLanguage();

  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState(true);

  const isUrdu = language === "ur";

  useEffect(() => {
    async function loadSubjects() {
      try {
        const response = await fetch("/api/subjects");

        if (!response.ok) {
          throw new Error("Failed to load subjects");
        }

        const result = await response.json();

        setSubjects(result.data ?? []);
      } catch (error) {
        console.error("Failed to load subjects:", error);
      } finally {
        setLoading(false);
      }
    }

    loadSubjects();
  }, []);

  if (loading) {
    return (
      <main
        dir={isUrdu ? "rtl" : "ltr"}
        className="min-h-screen px-6 py-16"
      >
        <div className="mx-auto max-w-7xl">
          <div className="ibr-dark-surface rounded-[28px] p-10 text-center">
            <div className="mx-auto mb-5 h-10 w-10 animate-pulse rounded-full bg-[var(--ibr-lime-500)]/20" />

            <p className="text-sm text-slate-400">
              {isUrdu
                ? "مضامین لوڈ ہو رہے ہیں..."
                : "Preparing your learning paths..."}
            </p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main
      dir={isUrdu ? "rtl" : "ltr"}
      className="min-h-screen px-6 py-12 md:py-16"
    >
      <div className="mx-auto max-w-7xl">

        {/* =====================================================
            Header
            ===================================================== */}

        <div className="mb-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">

          <section className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-lime-400/20 bg-lime-400/5 px-4 py-2 text-sm font-medium text-lime-300">
              <span className="h-2 w-2 rounded-full bg-lime-400 shadow-[0_0_12px_rgba(157,255,0,0.7)]" />

              {isUrdu
                ? "اپنا سیکھنے کا راستہ منتخب کریں"
                : "Choose your learning path"}
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-slate-950 dark:text-white md:text-6xl">
              {isUrdu ? "مضامین" : "Explore Subjects"}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-500 dark:text-slate-400 md:text-lg">
              {isUrdu
                ? "ریاضی، طبیعیات اور مصنوعی ذہانت کو interactive اور practical انداز میں سیکھیں۔"
                : "Learn Mathematics, Physics and Artificial Intelligence through interactive, practical and visual learning."}
            </p>
          </section>

          <div className="shrink-0">
            <LanguageSwitcher />
          </div>
        </div>

        {/* =====================================================
            Empty State
            ===================================================== */}

        {subjects.length === 0 ? (
          <div className="ibr-dark-surface rounded-[28px] p-10 text-center">
            <h2 className="text-xl font-semibold">
              {isUrdu
                ? "کوئی شائع شدہ مضمون نہیں ملا۔"
                : "No published subjects found."}
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              {isUrdu
                ? "نئے مضامین جلد یہاں ظاہر ہوں گے۔"
                : "Published learning paths will appear here."}
            </p>
          </div>
        ) : (

          /* ===================================================
             Subject Grid
             =================================================== */

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {subjects.map((subject) => {
              const name =
                isUrdu ? subject.nameUr : subject.nameEn;

              const description =
                isUrdu
                  ? subject.descriptionUr
                  : subject.descriptionEn;

              const Icon =
                subjectIcons[subject.icon] ?? Calculator;

              const theme =
                subjectThemes[subject.slug] ?? {
                  accent: "#9dff00",
                  soft: "rgba(157,255,0,0.10)",
                  glow: "rgba(157,255,0,0.18)",
                };

              return (
                <Link
                  key={subject.id}
                  href={`/subjects/${subject.slug}`}
                  className="ibr-interactive group relative overflow-hidden rounded-[28px] border border-slate-200 bg-white p-7 shadow-sm dark:border-lime-400/10 dark:bg-[#0b1f0d]"
                  style={{
                    ["--subject-accent" as string]:
                      theme.accent,

                    ["--subject-soft" as string]:
                      theme.soft,

                    ["--subject-glow" as string]:
                      theme.glow,
                  }}
                >

                  {/* Background glow */}

                  <div
                    className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full blur-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background:
                        "var(--subject-glow)",
                    }}
                  />

                  {/* Top accent */}

                  <div className="relative flex items-center justify-between">

                    <div
                      className="flex h-14 w-14 items-center justify-center rounded-2xl border"
                      style={{
                        color:
                          "var(--subject-accent)",

                        background:
                          "var(--subject-soft)",

                        borderColor:
                          "color-mix(in srgb, var(--subject-accent) 22%, transparent)",
                      }}
                    >
                      <Icon
                        size={27}
                        strokeWidth={1.8}
                      />
                    </div>

                    <div
                      className="h-2.5 w-2.5 rounded-full"
                      style={{
                        background:
                          "var(--subject-accent)",

                        boxShadow:
                          "0 0 16px var(--subject-accent)",
                      }}
                    />
                  </div>

                  {/* Content */}

                  <div className="relative mt-7">

                    <h2 className="text-2xl font-bold tracking-tight text-slate-950 transition-colors dark:text-white">
                      {name}
                    </h2>

                    <p className="mt-3 min-h-[72px] text-sm leading-6 text-slate-500 dark:text-slate-400">
                      {description}
                    </p>

                  </div>

                  {/* CTA */}

                  <div className="relative mt-7 flex items-center justify-between">

                    <span
                      className="text-sm font-semibold"
                      style={{
                        color:
                          "var(--subject-accent)",
                      }}
                    >
                      {isUrdu
                        ? "سیکھنا شروع کریں"
                        : "Start Learning"}
                    </span>

                    <span
                      className="flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 group-hover:translate-x-1"
                      style={{
                        color:
                          "var(--subject-accent)",

                        borderColor:
                          "color-mix(in srgb, var(--subject-accent) 25%, transparent)",

                        background:
                          "var(--subject-soft)",
                      }}
                    >
                      <ChevronRight size={17} />
                    </span>

                  </div>

                </Link>
              );
            })}

          </div>
        )}

        {/* =====================================================
            Bottom learning statement
            ===================================================== */}

        <section className="mt-16 overflow-hidden rounded-[32px] border border-lime-400/10 bg-[#08170a] p-8 text-center shadow-[0_20px_70px_rgba(0,0,0,0.18)] md:p-12">

          <div className="mx-auto max-w-3xl">

            <div className="mx-auto mb-5 h-1 w-16 rounded-full bg-[#9dff00] shadow-[0_0_18px_rgba(157,255,0,0.45)]" />

            <h2 className="text-2xl font-bold text-white md:text-3xl">
              {isUrdu
                ? "صرف یاد نہیں، سمجھیں۔"
                : "Don't just memorize. Understand."}
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-400 md:text-base">
              {isUrdu
                ? "IbrSkills کا مقصد concepts کو interactive، visual اور practical انداز میں سمجھانا ہے۔"
                : "IbrSkills is designed to help students understand concepts through interactive, visual and practical learning."}
            </p>

          </div>

        </section>

      </div>
    </main>
  );
}