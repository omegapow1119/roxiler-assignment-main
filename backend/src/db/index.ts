import { PrismaClient } from "@prisma/client";

class DB {
  private static prisma: PrismaClient;

  public static getInstance(): PrismaClient {
    if (!DB.prisma) {
      DB.prisma = new PrismaClient();
    }

    return DB.prisma;
  }
}

const prisma = DB.getInstance();

export { prisma };
