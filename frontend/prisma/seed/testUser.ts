import "dotenv/config";

import { PrismaClient } from "../../lib/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({
  adapter,
});

async function seedTestUser() {
  const user = await prisma.user.upsert({
    where: {
      email: "student@test.com",
    },

    update: {
      name: "Test Student",
      role: "STUDENT",
    },

    create: {
      email: "student@test.com",
      name: "Test Student",
      role: "STUDENT",
    },
  });

  console.log("✅ Test User Created Successfully");
  console.log("User ID:", user.id);
  console.log("Email:", user.email);
}

seedTestUser()
  .catch((error) => {
    console.error("❌ Seed Failed");
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });