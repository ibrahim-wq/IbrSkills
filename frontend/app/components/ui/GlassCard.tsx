type GlassCardProps = {
  children: React.ReactNode;
};

export default function GlassCard({
  children,
}: GlassCardProps) {
  return (
    <div
      className="
        rounded-3xl
        border
        border-white/10
        bg-white/5
        p-8
        backdrop-blur-xl
        transition-all
        duration-300
        hover:-translate-y-2
        hover:border-lime-400/40
        hover:shadow-2xl
        hover:shadow-lime-400/10
      "
    >
      {children}
    </div>
  );
}