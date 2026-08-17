"use client";

import { useLanguage } from "@/app/LanguageProvider";
import { useRouter } from "next/navigation";
import { useState } from "react";

type Props = {
  lessonSlug: string;
  unitSlug: string;
  completed?: boolean;
};

export default function CompleteLessonButton({
  lessonSlug,
  unitSlug,
  completed: initialCompleted = false,
}: Props) {
  const { language } = useLanguage();
  const router = useRouter();

  const [completed, setCompleted] =
    useState(initialCompleted);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  const isUrdu = language === "ur";

  async function completeLesson() {
    if (completed || loading) {
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const response = await fetch("/api/progress", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          lessonSlug,
          unitSlug,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data?.error ||
          data?.message ||
          "Failed to complete lesson"
        );
      }

      setCompleted(true);

      router.refresh();
    } catch (error) {
      console.error(
        "Complete lesson error:",
        error
      );

      setError(
        isUrdu
          ? "سبق مکمل نہیں ہو سکا۔ براہ کرم دوبارہ کوشش کریں۔"
          : "Unable to complete the lesson. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      dir={isUrdu ? "rtl" : "ltr"}
      className="space-y-3"
    >
      <button
        type="button"
        onClick={completeLesson}
        disabled={completed || loading}
        aria-busy={loading}
        className={`
          inline-flex
          min-h-14
          w-full
          items-center
          justify-center
          gap-2
          rounded-xl
          px-6
          py-4
          text-sm
          font-semibold
          transition-all
          duration-200
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-[var(--ibr-lime-500)]
          focus-visible:ring-offset-2
          focus-visible:ring-offset-[var(--background)]
          disabled:cursor-not-allowed
          disabled:opacity-60

          ${completed
            ? `
                cursor-default
                bg-[var(--ibr-success)]
                text-white
              `
            : loading
              ? `
                  cursor-wait
                  bg-[var(--border-strong)]
                  text-[var(--muted)]
                `
              : `
                  bg-[var(--ibr-forest-800)]
                  text-white
                  shadow-[var(--shadow-soft)]
                  hover:-translate-y-0.5
                  hover:bg-[var(--ibr-forest-700)]
                  dark:bg-[var(--ibr-lime-500)]
                  dark:text-[var(--ibr-forest-950)]
                  dark:hover:bg-[var(--ibr-lime-400)]
                `
          }
        `}
      >
        {loading
          ? isUrdu
            ? "مکمل کیا جا رہا ہے..."
            : "Completing..."
          : completed
            ? isUrdu
              ? "✓ سبق مکمل ہو گیا"
              : "✓ Lesson Completed"
            : isUrdu
              ? "سبق مکمل کریں"
              : "Complete Lesson"}
      </button>

      {completed && (
        <p className="text-center text-sm font-medium text-[var(--ibr-success)]">
          {isUrdu
            ? "آپ کی پیش رفت محفوظ کر دی گئی ہے۔"
            : "Your progress has been saved."}
        </p>
      )}

      {error && (
        <p
          role="alert"
          className="text-center text-sm font-medium text-[var(--ibr-danger)]"
        >
          {error}
        </p>
      )}
    </div>
  );
}