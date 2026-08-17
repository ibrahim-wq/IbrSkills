"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

interface LessonCompleteButtonProps {
  lessonSlug: string;
  unitSlug: string;
}

export default function LessonCompleteButton({
  lessonSlug,
  unitSlug,
}: LessonCompleteButtonProps) {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [message, setMessage] = useState("");

  async function handleComplete() {
    if (loading || completed) {
      return;
    }

    setLoading(true);
    setMessage("");

    try {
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

      const result = await response.json();

      if (!response.ok || !result.success) {
        setMessage(
          result?.error ||
          "Unable to complete the lesson. Please try again."
        );
        return;
      }

      setCompleted(true);

      const xpAwarded =
        result?.data?.xpAwarded ?? 0;

      if (xpAwarded > 0) {
        setMessage(
          `Lesson completed! +${xpAwarded} XP earned.`
        );
      } else {
        setMessage(
          "Lesson already completed."
        );
      }

      router.refresh();
    } catch (error) {
      console.error(
        "Lesson completion error:",
        error
      );

      setMessage(
        "Unable to complete the lesson. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-12 flex flex-col items-center gap-4">
      <button
        type="button"
        onClick={handleComplete}
        disabled={loading || completed}
        className="rounded-xl bg-lime-400 px-8 py-4 font-semibold text-slate-950 shadow-lg transition hover:bg-lime-300 focus:outline-none focus:ring-2 focus:ring-lime-400 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading
          ? "Completing..."
          : completed
            ? "Lesson Completed ✓"
            : "Complete Lesson"}
      </button>

      {message && (
        <p
          role="status"
          aria-live="polite"
          className={
            message.includes("Unable")
              ? "text-sm text-red-400"
              : "text-sm font-medium text-lime-300"
          }
        >
          {message}
        </p>
      )}
    </div>
  );
}