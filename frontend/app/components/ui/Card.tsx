type CardProps = {
  children: React.ReactNode;
};

export default function Card({ children }: CardProps) {
  return (
    <div className="
      rounded-3xl
      border
      border-lime-400/20
      bg-[#173314]
      p-8
      transition-all
      duration-300
      hover:-translate-y-2
      hover:border-lime-400
      hover:shadow-2xl
      hover:shadow-lime-400/10
    ">
      {children}
    </div>
  );
}