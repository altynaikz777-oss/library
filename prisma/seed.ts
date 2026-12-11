import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  await prisma.reserve.deleteMany();
  await prisma.book.deleteMany();
  await prisma.user.deleteMany();
  const password = await bcrypt.hash("123456", 10);
  const librarian = await prisma.user.create({
    data: {
      name: "Ainur",
      surname: "Mamasaripova",
      email: "jihc.library@gmail.com",
      password,
      groupName: "Staff",
      role: "LIBRARIAN",
    },
  });
  const student = await prisma.user.create({
    data: {
      name: "Altynai",
      surname: "Dosmakhanbet",
      email: "alto.kz@gmail.com",
      password,
      groupName: "3F-1",
      role: "STUDENT",
    },
  });
  const book1 = await prisma.book.create({
    data: { name: "Abay Zholy", author: "Mukhtar Auezov", copies: 3 },
  });
  const book2 = await prisma.book.create({
    data: { name: "How to be reach?", author: "Marthen Iden", copies: 2 },
  });
  await prisma.reserve.create({
    data: {
      userId: student.id,
      bookId: book2.id,
      dueDate: new Date("2026-12-11"),
    },
  });
}

main().finally(() => prisma.$disconnect());
