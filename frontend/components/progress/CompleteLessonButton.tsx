"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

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
    console.log("BUTTON CLICKED");

    const response = await fetch("/api/progress", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        lessonId,
      }),
    });

    console.log(await response.json());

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