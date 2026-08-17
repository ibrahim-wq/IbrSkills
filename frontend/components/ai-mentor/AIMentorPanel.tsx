"use client";

import { useMemo, useState } from "react";

import type {
  AIMentorContext,
  AIMentorMessage,
} from "./AIMentorContext";

import AIMentorInput from "./AIMentorInput";
import AIMentorMessageView from "./AIMentorMessage";

type Props = {
  context: AIMentorContext;
  initialMessages?: AIMentorMessage[];
  onClose?: () => void;
};

export default function AIMentorPanel({
  context,
  initialMessages = [],
  onClose,
}: Props) {
  const [messages, setMessages] =
    useState<AIMentorMessage[]>(
      initialMessages
    );

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  const isUrdu =
    context.language === "ur";

  const welcomeMessage = useMemo<AIMentorMessage>(
    () => ({
      id: "ai-mentor-welcome",
      role: "assistant",
      content: isUrdu
        ? "السلام علیکم! میں آپ کا AI Mentor ہوں۔ آپ اس سبق یا موضوع کے بارے میں کوئی بھی سوال پوچھ سکتے ہیں۔"
        : "Hello! I am your AI Mentor. Ask me anything about this lesson or topic.",
      createdAt: new Date().toISOString(),
    }),
    [isUrdu]
  );

  const visibleMessages =
    messages.length > 0
      ? messages
      : [welcomeMessage];

  async function handleSend(
    content: string
  ) {
    if (loading) {
      return;
    }

    setError(null);

    const userMessage: AIMentorMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content,
      createdAt: new Date().toISOString(),
    };

    setMessages((current) => [
      ...current,
      userMessage,
    ]);

    setLoading(true);

    try {
      const response = await fetch(
        "/api/ai/mentor",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            message: content,
            context,
          }),
        }
      );

      const data = await response.json();

      if (
        !response.ok ||
        !data?.success
      ) {
        throw new Error(
          data?.error ||
            "Unable to get a response from AI Mentor."
        );
      }

      const assistantMessage: AIMentorMessage =
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content:
            data.data.message,
          createdAt:
            new Date().toISOString(),
        };

      setMessages((current) => [
        ...current,
        assistantMessage,
      ]);
    } catch (requestError) {
      console.error(
        "AI Mentor request error:",
        requestError
      );

      setError(
        isUrdu
          ? "AI Mentor سے جواب حاصل نہیں ہو سکا۔ دوبارہ کوشش کریں۔"
          : "Unable to get a response from AI Mentor. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      dir={isUrdu ? "rtl" : "ltr"}
      className="
        flex
        h-full
        min-h-0
        flex-col
        overflow-hidden
        rounded-2xl
        border
        border-slate-700
        bg-slate-950
        shadow-2xl
      "
    >
      {/* Header */}
      <header
        className="
          flex
          items-center
          justify-between
          border-b
          border-slate-700
          bg-slate-900
          px-5
          py-4
        "
      >
        <div>
          <h2 className="font-bold text-white">
            {isUrdu
              ? "AI Mentor"
              : "AI Mentor"}
          </h2>

          <p className="mt-1 text-xs text-slate-400">
            {context.lesson
              ? isUrdu
                ? context.lesson.titleUr
                : context.lesson.titleEn
              : isUrdu
                ? "آپ کا ذاتی تعلیمی معاون"
                : "Your learning assistant"}
          </p>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="
              rounded-lg
              px-3
              py-2
              text-slate-400
              transition
              hover:bg-slate-800
              hover:text-white
            "
            aria-label="Close AI Mentor"
          >
            ×
          </button>
        )}
      </header>

      {/* Messages */}
      <div
        className="
          min-h-0
          flex-1
          space-y-4
          overflow-y-auto
          p-4
        "
      >
        {visibleMessages.map(
          (message) => (
            <AIMentorMessageView
              key={message.id}
              message={message}
            />
          )
        )}

        {loading && (
          <div className="flex justify-start">
            <div
              className="
                rounded-2xl
                rounded-bl-md
                bg-slate-800
                px-4
                py-3
                text-sm
                text-slate-400
              "
            >
              {isUrdu
                ? "AI Mentor سوچ رہا ہے..."
                : "AI Mentor is thinking..."}
            </div>
          </div>
        )}

        {error && (
          <div
            className="
              rounded-xl
              border
              border-red-900
              bg-red-950/40
              px-4
              py-3
              text-sm
              text-red-300
            "
          >
            {error}
          </div>
        )}
      </div>

      {/* Input */}
      <AIMentorInput
        onSend={handleSend}
        loading={loading}
      />
    </section>
  );
}