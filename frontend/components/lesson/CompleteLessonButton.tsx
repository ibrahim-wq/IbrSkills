"use client";

import { useState } from "react";

type Props = {
  lessonId: string;
  initialCompleted: boolean;
};

export default function CompleteLessonButton({
  lessonId,
  initialCompleted,
}: Props) {
  const [completed, setCompleted] = useState(initialCompleted);
  const [loading, setLoading] = useState(false);

  async function completeLesson() {
    if (completed || loading) {
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `/api/lessons/${lessonId}/complete`,
        {
          method: "POST",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to complete lesson");
      }

      setCompleted(true);
    } catch (error) {
      console.error(error);
      alert("Failed to complete lesson.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={completeLesson}
      disabled={completed || loading}
      className={`rounded-lg px-6 py-3 font-semibold text-white transition ${completed
          ? "bg-green-600 cursor-not-allowed"
          : "bg-blue-600 hover:bg-blue-700"
        }`}
    >
      {loading
        ? "Saving..."
        : completed
          ? "Completed ✅"
          : "Mark as Complete"}
    </button>
  );
}