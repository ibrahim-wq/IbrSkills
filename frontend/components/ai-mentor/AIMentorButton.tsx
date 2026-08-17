"use client";

type Props = {
  onClick: () => void;
  open?: boolean;
};

export default function AIMentorButton({
  onClick,
  open = false,
}: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={
        open
          ? "Close AI Mentor"
          : "Open AI Mentor"
      }
      aria-expanded={open}
      className="
        fixed
        bottom-6
        right-6
        z-50
        flex
        h-14
        w-14
        items-center
        justify-center
        rounded-full
        bg-lime-400
        text-xl
        font-bold
        text-slate-950
        shadow-xl
        transition
        hover:scale-105
        hover:bg-lime-300
        focus:outline-none
        focus:ring-2
        focus:ring-lime-400
        focus:ring-offset-2
        focus:ring-offset-slate-950
      "
    >
      {open ? "Close" : "AI"}
    </button>
  );
}