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
  const [loading, setLoading] = useState(false);
  const [completed, setCompleted] = useState(initialCompleted);

  async function completeLesson() {
    if (completed) return;

    try {
      setLoading(true);

      const res = await fetch("/api/progress", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          lessonId,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to save progress");
      }

      setCompleted(true);
    } catch (error) {
      console.error(error);
      alert("Unable to save progress.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={completeLesson}
      disabled={loading || completed}
      className={`px-6 py-3 rounded-lg text-white font-semibold transition ${
        completed
          ? "bg-green-600"
          : "bg-blue-600 hover:bg-blue-700"
      }`}
    >
      {loading
        ? "Saving..."
        : completed
        ? "Completed ✅"
        : "Complete Lesson"}
    </button>
  );
}