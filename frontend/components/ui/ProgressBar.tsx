type Props = {
  value: number;
};

export default function ProgressBar({
  value,
}: Props) {
  return (
    <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">

      <div
        className="h-full bg-blue-600 transition-all duration-500"
        style={{
          width: `${Math.max(0, Math.min(value, 100))}%`,
        }}
      />

    </div>
  );
}