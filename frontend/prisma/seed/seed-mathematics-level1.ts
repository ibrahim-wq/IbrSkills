import "dotenv/config";

import fs from "node:fs";
import path from "node:path";

import { prisma } from "../../lib/prisma";

type ParsedLesson = {
  order: number;
  titleEn: string;
  slug: string;
};

type ParsedUnit = {
  order: number;
  titleEn: string;
  slug: string;
  lessons: ParsedLesson[];
};

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function parseCurriculum(markdown: string): ParsedUnit[] {
  const lines = markdown.split(/\r?\n/);

  const units: ParsedUnit[] = [];
  let currentUnit: ParsedUnit | null = null;

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (line === "# IbrSkills Lesson Model") {
      break;
    }

    const unitMatch = line.match(
      /^# UNIT\s+(\d+)\s*[-—]\s*(.+)$/i
    );

    if (unitMatch) {
      const order = Number(unitMatch[1]);
      const titleEn = unitMatch[2].trim();

      currentUnit = {
        order,
        titleEn,
        slug: slugify(titleEn),
        lessons: [],
      };

      units.push(currentUnit);
      continue;
    }

    const lessonMatch = line.match(/^(\d{2})\.\s+(.+)$/);

    if (lessonMatch && currentUnit) {
      const order = Number(lessonMatch[1]);
      const titleEn = lessonMatch[2].trim();

      currentUnit.lessons.push({
        order,
        titleEn,
        slug: slugify(titleEn),
      });
    }
  }

  return units;
}

async function main() {
  const curriculumPath = path.resolve(
    process.cwd(),
    "docs/curriculum/Mathematics-Level-1.md"
  );

  if (!fs.existsSync(curriculumPath)) {
    throw new Error(
      `Curriculum file not found: ${curriculumPath}`
    );
  }

  const markdown = fs.readFileSync(curriculumPath, "utf8");

  const units = parseCurriculum(markdown);

  const totalLessons = units.reduce(
    (sum, unit) => sum + unit.lessons.length,
    0
  );

  console.log("");
  console.log("==========================================");
  console.log(" IbrSkills Mathematics Level 1");
  console.log(" Curriculum Database Seed");
  console.log("==========================================");
  console.log(`Units   : ${units.length}`);
  console.log(`Lessons : ${totalLessons}`);
  console.log("");

  if (units.length !== 12) {
    throw new Error(
      `Expected 12 units, found ${units.length}. STOP.`
    );
  }

  if (totalLessons !== 224) {
    throw new Error(
      `Expected 224 lessons, found ${totalLessons}. STOP.`
    );
  }

  const subject = await prisma.subject.findFirst({
    where: {
      nameEn: "Mathematics",
    },
  });

  if (!subject) {
    throw new Error(
      "Mathematics subject not found. STOP."
    );
  }

  const level = await prisma.level.findUnique({
    where: {
      subjectId_slug: {
        subjectId: subject.id,
        slug: "beginner",
      },
    },
  });

  if (!level) {
    throw new Error(
      "Mathematics Beginner level not found. STOP."
    );
  }

  console.log(`Subject : ${subject.nameEn}`);
  console.log(`Level   : ${level.titleEn}`);
  console.log("");

  let createdUnits = 0;
  let updatedUnits = 0;
  let createdLessons = 0;
  let updatedLessons = 0;

  for (const unitData of units) {
    const existingUnit = await prisma.unit.findUnique({
      where: {
        levelId_slug: {
          levelId: level.id,
          slug: unitData.slug,
        },
      },
    });

    const unit = await prisma.unit.upsert({
      where: {
        levelId_slug: {
          levelId: level.id,
          slug: unitData.slug,
        },
      },
      update: {
        order: unitData.order,
        titleEn: unitData.titleEn,
        titleUr: unitData.titleEn,
      },
      create: {
        levelId: level.id,
        slug: unitData.slug,
        order: unitData.order,
        titleEn: unitData.titleEn,
        titleUr: unitData.titleEn,
      },
    });

    if (existingUnit) {
      updatedUnits++;
    } else {
      createdUnits++;
    }

    console.log(
      `UNIT ${String(unitData.order).padStart(2, "0")} - ${unitData.titleEn} (${unitData.lessons.length} lessons)`
    );

    for (const lessonData of unitData.lessons) {
      const existingLesson = await prisma.lesson.findUnique({
        where: {
          unitId_slug: {
            unitId: unit.id,
            slug: lessonData.slug,
          },
        },
      });

      await prisma.lesson.upsert({
        where: {
          unitId_slug: {
            unitId: unit.id,
            slug: lessonData.slug,
          },
        },
        update: {
          order: lessonData.order,
          titleEn: lessonData.titleEn,
          titleUr: lessonData.titleEn,
          estimatedMinutes: 15,
          isPublished: true,
        },
        create: {
          unitId: unit.id,
          slug: lessonData.slug,
          order: lessonData.order,
          titleEn: lessonData.titleEn,
          titleUr: lessonData.titleEn,
          estimatedMinutes: 15,
          isPublished: true,
          xpReward: 50,
        },
      });

      if (existingLesson) {
        updatedLessons++;
      } else {
        createdLessons++;
      }
    }
  }

  console.log("");
  console.log("==========================================");
  console.log(" SEED COMPLETE");
  console.log("==========================================");
  console.log(`Units created : ${createdUnits}`);
  console.log(`Units updated : ${updatedUnits}`);
  console.log(`Lessons created : ${createdLessons}`);
  console.log(`Lessons updated : ${updatedLessons}`);
  console.log(`Total lessons : ${totalLessons}`);
  console.log("");
  console.log(
    "NOTE: Urdu titles currently use English titles as temporary placeholders."
  );
  console.log(
    "Original lesson content and quizzes have NOT been generated."
  );
  console.log("");

  await prisma.$disconnect();
}

main().catch(async (error) => {
  console.error("");
  console.error("❌ CURRICULUM SEED FAILED");
  console.error(error);

  await prisma.$disconnect();
  process.exit(1);
});

