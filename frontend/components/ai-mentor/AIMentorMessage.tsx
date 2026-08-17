"use client";

import type {
  AIMentorMessage as AIMentorMessageType,
} from "./AIMentorContext";

type Props = {
  message: AIMentorMessageType;
};

export default function AIMentorMessage({
  message,
}: Props) {
  const isUser =
    message.role === "user";

  return (
    <div
      className={`flex ${
        isUser
          ? "justify-end"
          : "justify-start"
      }`}
    >
      <div
        className={`
          max-w-[85%]
          rounded-2xl
          px-4
          py-3
          text-sm
          leading-6
          shadow-sm
          ${
            isUser
              ? "rounded-br-md bg-lime-400 text-slate-950"
              : "rounded-bl-md bg-slate-800 text-slate-100"
          }
        `}
      >
        <div className="mb-1 text-xs font-semibold opacity-70">
          {isUser
            ? "You"
            : "AI Mentor"}
        </div>

        <p className="whitespace-pre-wrap break-words">
          {message.content}
        </p>
      </div>
    </div>
  );
}