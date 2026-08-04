import Link from "next/link";

type ButtonProps = {
  children: React.ReactNode;
  href: string;
  variant?: "primary" | "secondary";
};

export default function Button({
  children,
  href,
  variant = "primary",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-xl px-6 py-3 font-semibold transition-all duration-300";

  const styles = {
    primary:
      "bg-lime-400 text-black hover:scale-105 hover:bg-lime-300",

    secondary:
      "border border-lime-400 text-lime-400 hover:bg-lime-400 hover:text-black",
  };

  return (
    <Link
      href={href}
      className={`${base} ${styles[variant]}`}
    >
      {children}
    </Link>
  );
}