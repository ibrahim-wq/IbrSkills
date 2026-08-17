type Props = {
  value: number;
};

export default function ProgressBar({
  value,
}: Props) {
  const percentage = Math.max(
    0,
    Math.min(value, 100)
  );

  return (
    <div className="h-3 w-full overflow-hidden rounded-full bg-[var(--surface-soft)]">
      <div
        className="
          h-full
          rounded-full
          bg-[var(--accent)]
          transition-all
          duration-500
          ease-out
        "
        style={{
          width: `${percentage}%`,
        }}
      />
    </div>
  );
}