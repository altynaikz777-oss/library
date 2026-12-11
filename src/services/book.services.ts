import { prisma } from "../db";

export function getAll() {
  return prisma.book.findMany({ orderBy: { id: "asc" } });
}
