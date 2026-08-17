import { notFound } from "next/navigation";

import LevelCard from "@/app/components/courses/LevelCard";
import { prisma } from "@/lib/prisma";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function SubjectPage({
  params,
}: PageProps) {
  const { id } = await params;

  const subject = await prisma.subject.findFirst({
    where: {
      OR: [
        {
          slug: id,
        },
        {
          id,
        },
      ],
      isPublished: true,
    },
    select: {
      id: true,
      slug: true,
      nameEn: true,
      nameUr: true,
      levels: {
        orderBy: {
          order: "asc",
        },
        select: {
          id: true,
          slug: true,
          titleEn: true,
          titleUr: true,
          descriptionEn: true,
          descriptionUr: true,
        },
      },
    },
  });

  if (!subject) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#0d1f0a] py-20">
      <div className="mx-auto max-w-7xl px-6">
        <h1 className="text-5xl font-bold text-white">
          {subject.nameEn}
        </h1>

        <p className="mt-4 text-gray-400">
          Select a level to begin learning.
        </p>

        {subject.levels.length > 0 ? (
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {subject.levels.map((level) => (
              <LevelCard
                key={level.id}
                level={level}
                subjectSlug={subject.slug}
              />
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-2xl border border-slate-700 bg-slate-900 p-8 text-center">
            <p className="text-gray-400">
              No published levels are available yet.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}