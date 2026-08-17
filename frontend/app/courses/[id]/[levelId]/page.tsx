import { notFound } from "next/navigation";

import UnitCard from "@/app/components/courses/UnitCard";
import { prisma } from "@/lib/prisma";

interface PageProps {
  params: Promise<{
    id: string;
    levelId: string;
  }>;
}

export default async function LevelPage({
  params,
}: PageProps) {
  const { id, levelId } = await params;

  /* =========================================================
     LOAD SUBJECT
     ========================================================= */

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
    },
  });

  if (!subject) {
    notFound();
  }

  /* =========================================================
     LOAD LEVEL
     ========================================================= */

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
      descriptionEn: true,
      descriptionUr: true,

      units: {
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

  if (!level) {
    notFound();
  }

  /* =========================================================
     PAGE
     ========================================================= */

  return (
    <main className="min-h-screen bg-[#0d1f0a] py-20">
      <div className="mx-auto max-w-7xl px-6">

        {/* HEADER */}

        <section>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-lime-400">
            {subject.nameEn}
          </p>

          <h1 className="mt-2 text-5xl font-bold text-white">
            {level.titleEn}
          </h1>

          {level.descriptionEn && (
            <p className="mt-4 max-w-3xl text-gray-400">
              {level.descriptionEn}
            </p>
          )}
        </section>

        {/* UNITS */}

        {level.units.length > 0 ? (
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {level.units.map((unit) => (
              <UnitCard
                key={unit.id}
                unit={unit}
                subjectSlug={subject.slug}
                levelSlug={level.slug}
              />
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-2xl border border-slate-700 bg-slate-900 p-8 text-center">
            <p className="text-gray-400">
              No published units are available yet.
            </p>
          </div>
        )}

      </div>
    </main>
  );
}