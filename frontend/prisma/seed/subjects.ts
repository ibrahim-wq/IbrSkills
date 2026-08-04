import "dotenv/config";

import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../lib/generated/prisma/client";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({
  adapter,
});

async function main() {
  const subjects = [
    {
      slug: "mathematics",
      nameEn: "Mathematics",
      nameUr: "ریاضی",
      descriptionEn: "Learn Mathematics from basic to advanced.",
      descriptionUr: "ریاضی کو بنیادی سے اعلیٰ سطح تک سیکھیں۔",
      icon: "calculator",
      color: "#2563eb",
    },
    {
      slug: "physics",
      nameEn: "Physics",
      nameUr: "طبیعیات",
      descriptionEn: "Learn Physics with interactive simulations.",
      descriptionUr: "انٹرایکٹو سمولیشنز کے ساتھ طبیعیات سیکھیں۔",
      icon: "atom",
      color: "#7c3aed",
    },
    {
      slug: "artificial-intelligence",
      nameEn: "Artificial Intelligence",
      nameUr: "مصنوعی ذہانت",
      descriptionEn: "Complete AI learning roadmap.",
      descriptionUr: "مصنوعی ذہانت کا مکمل روڈ میپ۔",
      icon: "brain",
      color: "#059669",
    },
  ];

  for (const subject of subjects) {
    await prisma.subject.upsert({
      where: { slug: subject.slug },
      update: {},
      create: subject,
    });
  }

  console.log("✅ Subjects Seeded Successfully");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });