import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default function ConnectionPrisma(){
    return prisma;
}