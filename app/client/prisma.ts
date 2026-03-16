import { PrismaClient } from "@prisma/client";

const prismaClient = new PrismaClient();

export const prisma: PrismaClient = prismaClient;

