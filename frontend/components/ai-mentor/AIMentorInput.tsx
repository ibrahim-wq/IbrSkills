"use client";

import { FormEvent, useState } from "react";

type Props = {
  onSend: (message: string) => void;
  loading?: boolean;
  disabled?: boolean;
};

export default function AIMentorInput({
  onSend,
  loading = false,
  disabled = false,
}: Props) {
  const [message, setMessage] = useState("");

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const trimmedMessage =
      message.trim();

    if (
      !trimmedMessage ||
      loading ||
      disabled
    ) {
      return;
    }

    onSend(trimmedMessage);
    setMessage("");
  }

  function handleKeyDown(
    event: React.KeyboardEvent<HTMLTextAreaElement>
  ) {
    if (
      event.key === "Enter" &&
      !event.shiftKey
    ) {
      event.preventDefault();

      event.currentTarget.form?.requestSubmit();
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border-t border-slate-700 bg-slate-900 p-4"
    >
      <div className="flex items-end gap-3">
        <textarea
          value={message}
          onChange={(event) =>
            setMessage(event.target.value)
          }
          onKeyDown={handleKeyDown}
          disabled={disabled || loading}
          rows={2}
          placeholder="Ask your AI Mentor..."
          className="
            min-h-12
            flex-1
            resize-none
            rounded-xl
            border
            border-slate-700
            bg-slate-800
            px-4
            py-3
            text-sm
            text-white
            outline-none
            placeholder:text-slate-500
            focus:border-lime-400
            disabled:cursor-not-allowed
            disabled:opacity-60
          "
          aria-label="Message AI Mentor"
        />

        <button
          type="submit"
          disabled={
            disabled ||
            loading ||
            !message.trim()
          }
          className="
            rounded-xl
            bg-lime-400
            px-5
            py-3
            font-semibold
            text-slate-950
            transition
            hover:bg-lime-300
            disabled:cursor-not-allowed
            disabled:opacity-50
          "
        >
          {loading
            ? "..."
            : "Send"}
        </button>
      </div>

      <p className="mt-2 text-xs text-slate-500">
        Press Enter to send. Use Shift + Enter for a new line.
      </p>
    </form>
  );
}