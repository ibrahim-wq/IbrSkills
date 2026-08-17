import { notFound } from "next/navigation";

import { prisma } from "@/lib/prisma";
import SubjectContent from "./SubjectContent";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

async function getSubject(slug: string) {
  const subject = await prisma.subject.findFirst({
    where: {
      slug,
      isPublished: true,
    },

    include: {
      levels: {
        orderBy: {
          order: "asc",
        },

        include: {
          units: {
            orderBy: {
              order: "asc",
            },

            include: {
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
                  estimatedMinutes: true,
                },
              },
            },
          },
        },
      },
    },
  });

  return subject;
}

export default async function SubjectPage({
  params,
}: Props) {
  const { slug } = await params;

  const subject = await getSubject(slug);

  if (!subject) {
    notFound();
  }

  return (
    <SubjectContent
      subject={{
        id: subject.id,
        slug: subject.slug,
        nameEn: subject.nameEn,
        nameUr: subject.nameUr,
        descriptionEn: subject.descriptionEn ?? "",
        descriptionUr: subject.descriptionUr ?? "",
        levels: subject.levels.map((level) => ({
          id: level.id,
          titleEn: level.titleEn,
          titleUr: level.titleUr,
          units: level.units.map((unit) => ({
            id: unit.id,
            titleEn: unit.titleEn,
            titleUr: unit.titleUr,
            lessons: unit.lessons.map((lesson) => ({
              id: lesson.id,
            })),
          })),
        })),
      }}
    />
  );
}