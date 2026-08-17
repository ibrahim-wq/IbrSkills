type Props = {
  percentage: number;
};

export default function ProgressBar({
  percentage,
}: Props) {
  return (
    <div className="w-full">
      <div className="h-3 w-full rounded-full bg-slate-200 overflow-hidden">
        <div
          className="h-full rounded-full bg-green-600 transition-all duration-500"
          style={{
            width: `${percentage}%`,
          }}
        />
      </div>

      <p className="mt-2 text-sm text-slate-600">
        {percentage}% Complete
      </p>
    </div>
  );
}