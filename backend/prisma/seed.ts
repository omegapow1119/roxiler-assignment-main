import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function seed() {
  await prisma.userRole.createMany({
    data: [
      { id: 1, role: "ADMIN" },
      { id: 2, role: "STORE_OWNER" },
      { id: 3, role: "USER" },
    ],
    skipDuplicates: true,
  });

  const hashedPassword = bcrypt.hashSync("1knusth8sdfea!@#", 10);

  await prisma.users.upsert({
    where: { email: "systemadmin@example.com" },
    create: {
      email: "systemadmin@example.com",
      name: "System Admin",
      password: hashedPassword,
      roleId: 1,
      address: "123 Admin St, City, Country",
    },
    update: {},
  });
  console.log("Seeding completed.");
}

seed();
