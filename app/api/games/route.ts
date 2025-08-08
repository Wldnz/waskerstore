import ConnectionPrisma from "@/utils/prismaInstance";

export async function GET(){
    const prisma = ConnectionPrisma();
    const games = await prisma.games.findMany();
    return Response.json(games);
}