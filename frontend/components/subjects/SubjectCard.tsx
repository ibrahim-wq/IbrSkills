import Link from "next/link";
import { BookOpen, Layers, GraduationCap } from "lucide-react";

type Props = {
  id: string;
  title: string;
  description?: string | null;
  color?: string | null;
  icon?: string | null;
  levels: number;
  units: number;
  lessons: number;
};

export default function SubjectCard({
  id,
  title,
  description,
  color,
  levels,
  units,
  lessons,
}: Props) {
  return (
    <Link href={`/subjects/${id}`}>

      <div
        className="rounded-2xl bg-white shadow hover:shadow-xl transition p-6 border-t-4"
        style={{
          borderTopColor: color ?? "#2563eb",
        }}
      >

        <div className="flex items-center justify-between">

          <h2 className="text-2xl font-bold">
            {title}
          </h2>

          <BookOpen
            size={34}
            style={{
              color: color ?? "#2563eb",
            }}
          />

        </div>

        <p className="mt-3 text-slate-500 line-clamp-2">
          {description ?? "No description available."}
        </p>

        <div className="grid grid-cols-3 gap-4 mt-6">

          <div className="text-center">

            <Layers
              size={24}
              className="mx-auto text-blue-600"
            />

            <p className="font-bold mt-2">
              {levels}
            </p>

            <small>Levels</small>

          </div>

          <div className="text-center">

            <BookOpen
              size={24}
              className="mx-auto text-green-600"
            />

            <p className="font-bold mt-2">
              {units}
            </p>

            <small>Units</small>

          </div>

          <div className="text-center">

            <GraduationCap
              size={24}
              className="mx-auto text-purple-600"
            />

            <p className="font-bold mt-2">
              {lessons}
            </p>

            <small>Lessons</small>

          </div>

        </div>

      </div>

    </Link>
  );
}