import { notFound } from "next/navigation";

import LessonCard from "@/app/components/courses/LessonCard";
import { prisma } from "@/lib/prisma";

interface PageProps {
  params: Promise<{
    id: string;
    levelId: string;
    unitId: string;
  }>;
}

export default async function UnitPage({
  params,
}: PageProps) {
  const {
    id,
    levelId,
    unitId,
  } = await params;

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
    },
  });

  if (!subject) {
    notFound();
  }

  const level = await prisma.level.findFirst({
    where: {
      OR: [
        {
          slug: levelId,
        },
        {
          id: levelId,
        },
      ],
      subjectId: subject.id,
    },
    select: {
      id: true,
      slug: true,
      titleEn: true,
      titleUr: true,
    },
  });

  if (!level) {
    notFound();
  }

  const unit = await prisma.unit.findFirst({
    where: {
      OR: [
        {
          slug: unitId,
        },
        {
          id: unitId,
        },
      ],
      levelId: level.id,
    },
    select: {
      id: true,
      slug: true,
      titleEn: true,
      titleUr: true,
      descriptionEn: true,
      descriptionUr: true,
      lessons: {
        where: {
          isPublished: true,
        },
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
          estimatedMinutes: true,
          xpReward: true,
        },
      },
    },
  });

  if (!unit) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#0d1f0a] py-20">
      <div className="mx-auto max-w-7xl px-6">

        {/* UNIT HEADER */}

        <section>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-lime-400">
            {level.titleEn}
          </p>

          <h1 className="mt-2 text-5xl font-bold text-white">
            {unit.titleEn}
          </h1>

          {unit.descriptionEn && (
            <p className="mt-4 max-w-3xl text-gray-400">
              {unit.descriptionEn}
            </p>
          )}
        </section>

        {/* LESSONS */}

        {unit.lessons.length > 0 ? (
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {unit.lessons.map((lesson) => (
              <LessonCard
                key={lesson.id}
                lesson={lesson}
                subjectSlug={subject.slug}
                levelSlug={level.slug}
                unitSlug={unit.slug}
              />
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-2xl border border-slate-700 bg-slate-900 p-8 text-center">
            <p className="text-gray-400">
              No published lessons are available yet.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}