type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
  variant?: "primary" | "secondary" | "ghost" | "danger";
};

export default function Button({
  children,
  onClick,
  type = "button",
  disabled = false,
  className = "",
  variant = "primary",
}: ButtonProps) {
  const baseClasses = `
    inline-flex
    items-center
    justify-center
    gap-2
    rounded-xl
    px-5
    py-3
    text-sm
    font-semibold
    leading-none
    transition-all
    duration-200
    focus-visible:outline-none
    focus-visible:ring-2
    focus-visible:ring-[var(--ibr-lime-500)]
    focus-visible:ring-offset-2
    focus-visible:ring-offset-[var(--background)]
    disabled:cursor-not-allowed
    disabled:opacity-50
    active:scale-[0.98]
  `;

  const variantClasses = {
    primary: `
      bg-[var(--ibr-forest-800)]
      text-white
      shadow-[var(--shadow-soft)]
      hover:bg-[var(--ibr-forest-700)]
      hover:-translate-y-0.5
      dark:bg-[var(--ibr-lime-500)]
      dark:text-[var(--ibr-forest-950)]
      dark:hover:bg-[var(--ibr-lime-400)]
    `,

    secondary: `
      border
      border-[var(--border-strong)]
      bg-[var(--surface)]
      text-[var(--foreground)]
      hover:border-[var(--ibr-lime-500)]
      hover:bg-[var(--primary-soft)]
      hover:-translate-y-0.5
    `,

    ghost: `
      bg-transparent
      text-[var(--foreground)]
      hover:bg-[var(--primary-soft)]
      hover:text-[var(--primary)]
    `,

    danger: `
      bg-[var(--ibr-danger)]
      text-white
      hover:bg-red-600
      hover:-translate-y-0.5
    `,
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        ${baseClasses}
        ${variantClasses[variant]}
        ${className}
      `}
    >
      {children}
    </button>
  );
}