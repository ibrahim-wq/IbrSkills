"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";

import Button from "@/components/ui/Button";

type Props = {
  lessonId: string;
  completed: boolean;
};

export default function CompleteLessonButton({
  lessonId,
  completed,
}: Props) {
  const router = useRouter();

  const [pending, startTransition] = useTransition();

  async function completeLesson() {
    const response = await fetch("/api/progress", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        lessonId,
      }),
    });

    if (response.ok) {
      startTransition(() => {
        router.refresh();
      });
    }
  }

  return (
    <Button
      onClick={completeLesson}
      disabled={completed || pending}
    >
      {completed
        ? "✅ Lesson Completed"
        : pending
        ? "Saving..."
        : "Complete Lesson"}
    </Button>
  );
}