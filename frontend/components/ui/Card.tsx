type CardProps = {
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
};

export default function Card({
  children,
  className = "",
  interactive = false,
}: CardProps) {
  return (
    <div
      className={`
        rounded-2xl
        border
        border-[var(--border)]
        bg-[var(--surface)]
        p-6
        text-[var(--foreground)]
        shadow-[var(--shadow-soft)]
        transition-all
        duration-300
        ${interactive
          ? `
              cursor-pointer
              hover:-translate-y-1
              hover:border-[var(--border-strong)]
              hover:shadow-[var(--shadow-card)]
            `
          : ""
        }
        ${className}
      `}
    >
      {children}
    </div>
  );
}