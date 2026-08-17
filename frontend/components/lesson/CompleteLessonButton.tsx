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

      const response = await fetch(
        "/api/progress",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            lessonSlug,
            unitSlug,
          }),
        }
      );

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
        className={`
          w-full
          rounded-xl
          px-6
          py-4
          font-semibold
          text-white
          transition-all
          duration-200
          focus:outline-none
          focus:ring-2
          focus:ring-offset-2

          ${completed
            ? "cursor-default bg-green-600"
            : loading
              ? "cursor-wait bg-slate-400"
              : "bg-blue-600 hover:bg-blue-700 active:scale-[0.99]"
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
        <p
          className="
            text-center
            text-sm
            font-medium
            text-green-600
          "
        >
          {isUrdu
            ? "آپ کی پیش رفت محفوظ کر دی گئی ہے۔"
            : "Your progress has been saved."}
        </p>
      )}

      {error && (
        <p
          role="alert"
          className="
            text-center
            text-sm
            font-medium
            text-red-600
          "
        >
          {error}
        </p>
      )}
    </div>
  );
}