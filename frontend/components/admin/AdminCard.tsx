import { ReactNode } from "react";

type Props = {
  title?: string;
  children: ReactNode;
  className?: string;
};

export default function AdminCard({
  title,
  children,
  className = "",
}: Props) {
  return (
    <div
      className={`rounded-2xl border border-slate-200 bg-white p-6 shadow-sm ${className}`}
    >
      {title && (
        <h2 className="mb-5 text-xl font-semibold text-slate-900">
          {title}
        </h2>
      )}

      {children}
    </div>
  );
}