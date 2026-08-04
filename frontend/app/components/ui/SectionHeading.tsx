type SectionHeadingProps = {
  title: string;
  subtitle: string;
  center?: boolean;
};

export default function SectionHeading({
  title,
  subtitle,
  center = true,
}: SectionHeadingProps) {
  return (
    <div className={center ? "text-center" : ""}>

      <h2 className="text-4xl font-extrabold text-white md:text-5xl">
        {title}
      </h2>

      <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-gray-300">
        {subtitle}
      </p>

    </div>
  );
}