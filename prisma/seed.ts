import "dotenv/config"; // Wajib di paling atas untuk membaca .env
import { PrismaClient } from "@/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcrypt"; // Pastikan kamu sudah install: npm i bcrypt && npm i -D @types/bcrypt

// Cukup panggil PrismaClient standar tanpa adapter untuk kebutuhan seeding lokal
// Ganti baris const prisma = new PrismaClient({}); menjadi:

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

async function main() {
  // console.log("Memulai proses seeding...");

  // // 1. Enkripsi password 'admin123'
  // const hashedPassword = await bcrypt.hash("admin123", 10);

  // // 2. Masukkan ke database
  // const admin = await prisma.user.upsert({
  //   where: { username: "admin" },
  //   update: {},
  //   create: {
  //     username: "admin",
  //     password: hashedPassword,
  //   },
  // });

  // console.log("Seeding berhasil! Admin terdaftar:", admin);

  console.log("Memulai proses seeding kategori...");

  const categories = await prisma.category.createMany({
    data: [
      { name: "Penjualan" },
      { name: "Pembelian" },
      { name: "Persediaan" },
    ],
  });

  console.log("Seeding berhasil! Kategori terdaftar:", categories);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error("Terjadi error saat seeding:", e);
    await prisma.$disconnect();
    process.exit(1);
  });
