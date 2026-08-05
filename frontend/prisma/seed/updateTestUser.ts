import "dotenv/config";

import bcrypt from "bcrypt";
import { PrismaClient } from "../../lib/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({
  adapter,
});

async function updateUser() {
  const hashedPassword = await bcrypt.hash("12345678", 12);

  const user = await prisma.user.update({
    where: {
      email: "student@test.com",
    },

    data: {
      password: hashedPassword,
    },
  });

  console.log("✅ Password Updated Successfully");
  console.log("Email:", user.email);
  console.log("Password: 12345678");
}

updateUser()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });