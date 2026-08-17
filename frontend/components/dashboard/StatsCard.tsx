import { ReactNode } from "react";

type Props = {
  title: string;
  value: string | number;
  icon: ReactNode;
};

export default function StatsCard({
  title,
  value,
  icon,
}: Props) {
  return (
    <div
      className="
        flex
        items-center
        justify-between
        rounded-2xl
        border
        border-[var(--border)]
        bg-[var(--surface)]
        p-6
        shadow-sm
        transition-all
        duration-300
        hover:-translate-y-0.5
        hover:shadow-md
      "
    >
      <div>
        <p className="text-sm text-[var(--muted)]">
          {title}
        </p>

        <h2 className="mt-2 text-3xl font-bold text-[var(--foreground)]">
          {value}
        </h2>
      </div>

      <div
        className="
          rounded-2xl
          bg-[var(--primary-soft)]
          p-3
          text-[var(--primary)]
        "
      >
        {icon}
      </div>
    </div>
  );
}