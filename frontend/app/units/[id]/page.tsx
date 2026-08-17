import { headers } from "next/headers";
import { notFound } from "next/navigation";

import UnitContent from "./UnitContent";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

type LessonProgress = {
  completed: boolean;
  percentage: number;
  lastOpenedAt: string | null;
};

type Lesson = {
  id: string;
  slug: string;
  order: number;
  titleEn: string;
  titleUr: string;
  descriptionEn: string | null;
  descriptionUr: string | null;
  estimatedMinutes: number;
  isPublished: boolean;
  xpReward: number;

  progress: LessonProgress;
  unlocked: boolean;
  current: boolean;
};

type UnitData = {
  id: string;
  slug: string;
  order: number;
  titleEn: string;
  titleUr: string;
  descriptionEn: string | null;
  descriptionUr: string | null;

  level: {
    id: string;
    slug: string;
    titleEn: string;
    titleUr: string;

    subject: {
      id: string;
      slug: string;
      nameEn: string;
      nameUr: string;
      icon: string | null;
      color: string | null;
    };
  };

  lessons: Lesson[];

  progress: {
    completedLessons: number;
    totalLessons: number;
    percentage: number;
  };

  currentLesson: {
    id: string;
    slug: string;
    titleEn: string;
    titleUr: string;
  } | null;

  authenticated: boolean;
};

async function getUnit(
  id: string
): Promise<UnitData | null> {
  try {
    const baseUrl =
      process.env.NEXT_PUBLIC_APP_URL ||
      "http://localhost:3000";

    const requestHeaders = await headers();

    const cookie =
      requestHeaders.get("cookie");

    const response = await fetch(
      `${baseUrl}/api/units/${id}`,
      {
        cache: "no-store",

        headers: cookie
          ? {
            cookie,
          }
          : undefined,
      }
    );

    if (!response.ok) {
      return null;
    }

    const result = await response.json();

    if (
      !result?.success ||
      !result?.data
    ) {
      return null;
    }

    return result.data as UnitData;
  } catch (error) {
    console.error(
      "Unit page fetch error:",
      error
    );

    return null;
  }
}

export default async function UnitPage({
  params,
}: Props) {
  const { id } = await params;

  const unit = await getUnit(id);

  if (!unit) {
    notFound();
  }

  return <UnitContent unit={unit} />;
}