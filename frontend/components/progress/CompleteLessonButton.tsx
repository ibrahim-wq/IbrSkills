"use client";

import { useLanguage } from "@/app/LanguageProvider";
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

  const [loading, setLoading] = useState(false);
  const [completed, setCompleted] =
    useState(initialCompleted);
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
        "/api/progress/complete",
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

      const contentType =
        response.headers.get("content-type") || "";

      if (!contentType.includes("application/json")) {
        throw new Error(
          `Server returned an invalid response (${response.status}).`
        );
      }

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.error ||
          data.message ||
          "Failed to complete lesson."
        );
      }

      setCompleted(true);
    } catch (error) {
      console.error(
        "Complete lesson error:",
        error
      );

      setError(
        isUrdu
          ? "سبق مکمل نہیں ہو سکا۔"
          : error instanceof Error
            ? error.message
            : "Failed to complete lesson."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={completeLesson}
        disabled={completed || loading}
        className={`w-full rounded-full px-6 py-4 font-semibold text-white transition ${completed
          ? "cursor-default bg-green-600"
          : "bg-blue-600 hover:bg-blue-700"
          } disabled:opacity-70`}
      >
        {loading
          ? isUrdu
            ? "محفوظ ہو رہا ہے..."
            : "Saving..."
          : completed
            ? isUrdu
              ? "✓ سبق مکمل"
              : "✓ Lesson Completed"
            : isUrdu
              ? "سبق مکمل کریں"
              : "Complete Lesson"}
      </button>

      {error && (
        <p className="text-center text-sm text-red-600">
          {error}
        </p>
      )}

      {completed && !error && (
        <p className="text-center text-sm text-green-600">
          {isUrdu
            ? "آپ کی پیش رفت محفوظ ہو گئی ہے۔"
            : "Your progress has been saved."}
        </p>
      )}
    </div>
  );
}