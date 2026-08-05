import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const username = "AdminRSUD060820026";
  const password = "SehatUntukKitaSemua";

  const existingAdmin = await prisma.admin.findUnique({
    where: {
      username,
    },
  });

  if (existingAdmin) {
    console.log("Admin sudah ada.");
    return;
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  await prisma.admin.create({
    data: {
      username,
      password: hashedPassword,
    },
  });

  console.log("Admin berhasil dibuat.");
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });