import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // --- Create categories ---
  const categories = await prisma.category.createMany({
    data: [{ name: "Capsules" }, { name: "Tablets" }],
    skipDuplicates: true,
  });

  console.log(`Seeded categories: Capsules, Tablets`);

  // --- Create users ---
  const passwordHash = await bcrypt.hash("password123", 10);

  const users = await Promise.all([
    prisma.user.upsert({
      where: { phone: "0100000000" },
      update: {},
      create: {
        name: "Ahmed Admin",
        phone: "0100000000",
        password: passwordHash,
        role: "admin",
        address: "Cairo, Egypt",
      },
    }),
    prisma.user.upsert({
      where: { phone: "0111111111" },
      update: {},
      create: {
        name: "Fatima Seller",
        phone: "0111111111",
        password: passwordHash,
        role: "seller",
        address: "Alexandria, Egypt",
      },
    }),
    prisma.user.upsert({
      where: { phone: "0122222222" },
      update: {},
      create: {
        name: "Omar Driver",
        phone: "0122222222",
        password: passwordHash,
        role: "driver",
        address: "Giza, Egypt",
      },
    }),
    prisma.user.upsert({
      where: { phone: "0133333333" },
      update: {},
      create: {
        name: "Aisha User",
        phone: "0133333333",
        password: passwordHash,
        role: "user",
        address: "Port Said, Egypt",
      },
    }),
    prisma.user.upsert({
      where: { phone: "0144444444" },
      update: {},
      create: {
        name: "Youssef User",
        phone: "0144444444",
        password: passwordHash,
        role: "user",
        address: "Suez, Egypt",
      },
    }),
  ]);

  console.log(`Seeded users: ${users.map((u) => u.name).join(", ")}`);

  // --- Get categories for reference ---
  const capsulesCategory = await prisma.category.findUnique({
    where: { name: "Capsules" },
  });

  const tabletsCategory = await prisma.category.findUnique({
    where: { name: "Tablets" },
  });

  // --- Create drugs ---
  const drugs = await Promise.all([
    // Capsules
    prisma.drug.upsert({
      where: { code: "6223001234567" },
      update: {},
      create: {
        name: "Omega 3 Fish Oil",
        code: "6223001234567",
        categoryId: capsulesCategory.id,
        image:
          "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400",
      },
    }),
    prisma.drug.upsert({
      where: { code: "6223001234568" },
      update: {},
      create: {
        name: "Vitamin D3",
        code: "6223001234568",
        categoryId: capsulesCategory.id,
        image:
          "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400",
      },
    }),
    prisma.drug.upsert({
      where: { code: "6223001234569" },
      update: {},
      create: {
        name: "Probiotics",
        code: "6223001234569",
        categoryId: capsulesCategory.id,
        image:
          "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400",
      },
    }),
    prisma.drug.upsert({
      where: { code: "6223001234570" },
      update: {},
      create: {
        name: "Evening Primrose Oil",
        code: "6223001234570",
        categoryId: capsulesCategory.id,
        image:
          "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400",
      },
    }),
    prisma.drug.upsert({
      where: { code: "6223001234571" },
      update: {},
      create: {
        name: "Ginkgo Biloba",
        code: "6223001234571",
        categoryId: capsulesCategory.id,
        image:
          "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400",
      },
    }),
    prisma.drug.upsert({
      where: { code: "6223001234572" },
      update: {},
      create: {
        name: "St. John's Wort",
        code: "6223001234572",
        categoryId: capsulesCategory.id,
        image:
          "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400",
      },
    }),
    prisma.drug.upsert({
      where: { code: "6223001234573" },
      update: {},
      create: {
        name: "Milk Thistle",
        code: "6223001234573",
        categoryId: capsulesCategory.id,
        image:
          "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400",
      },
    }),
    prisma.drug.upsert({
      where: { code: "6223001234574" },
      update: {},
      create: {
        name: "Saw Palmetto",
        code: "6223001234574",
        categoryId: capsulesCategory.id,
        image:
          "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400",
      },
    }),
    prisma.drug.upsert({
      where: { code: "6223001234575" },
      update: {},
      create: {
        name: "Glucosamine",
        code: "6223001234575",
        categoryId: capsulesCategory.id,
        image:
          "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400",
      },
    }),
    prisma.drug.upsert({
      where: { code: "6223001234576" },
      update: {},
      create: {
        name: "Chondroitin",
        code: "6223001234576",
        categoryId: capsulesCategory.id,
        image:
          "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400",
      },
    }),

    // Tablets
    prisma.drug.upsert({
      where: { code: "6223001234577" },
      update: {},
      create: {
        name: "Banadol",
        code: "6223001234577",
        categoryId: tabletsCategory.id,
        image:
          "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400",
      },
    }),
    prisma.drug.upsert({
      where: { code: "6223001234578" },
      update: {},
      create: {
        name: "Panadol",
        code: "6223001234578",
        categoryId: tabletsCategory.id,
        image:
          "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400",
      },
    }),
    prisma.drug.upsert({
      where: { code: "6223001234579" },
      update: {},
      create: {
        name: "Aspirin",
        code: "6223001234579",
        categoryId: tabletsCategory.id,
        image:
          "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400",
      },
    }),
    prisma.drug.upsert({
      where: { code: "6223001234580" },
      update: {},
      create: {
        name: "Ibuprofen",
        code: "6223001234580",
        categoryId: tabletsCategory.id,
        image:
          "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400",
      },
    }),
    prisma.drug.upsert({
      where: { code: "6223001234581" },
      update: {},
      create: {
        name: "Paracetamol",
        code: "6223001234581",
        categoryId: tabletsCategory.id,
        image:
          "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400",
      },
    }),
    prisma.drug.upsert({
      where: { code: "6223001234582" },
      update: {},
      create: {
        name: "Vitamin C",
        code: "6223001234582",
        categoryId: tabletsCategory.id,
        image:
          "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400",
      },
    }),
    prisma.drug.upsert({
      where: { code: "6223001234583" },
      update: {},
      create: {
        name: "Calcium",
        code: "6223001234583",
        categoryId: tabletsCategory.id,
        image:
          "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400",
      },
    }),
    prisma.drug.upsert({
      where: { code: "6223001234584" },
      update: {},
      create: {
        name: "Iron",
        code: "6223001234584",
        categoryId: tabletsCategory.id,
        image:
          "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400",
      },
    }),
    prisma.drug.upsert({
      where: { code: "6223001234585" },
      update: {},
      create: {
        name: "Folic Acid",
        code: "6223001234585",
        categoryId: tabletsCategory.id,
        image:
          "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400",
      },
    }),
    prisma.drug.upsert({
      where: { code: "6223001234586" },
      update: {},
      create: {
        name: "Zinc",
        code: "6223001234586",
        categoryId: tabletsCategory.id,
        image:
          "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400",
      },
    }),
  ]);

  console.log(`Seeded ${drugs.length} drugs`);

  // --- Create products ---
  const products = await Promise.all([
    // Capsule Products
    prisma.product.upsert({
      where: { id: 1 },
      update: {},
      create: {
        description: "High potency Omega 3 fish oil capsules for heart health",
        price: 150.0,
        discount: 10,
        drugId: drugs[0].id, // Omega 3
        categoryId: capsulesCategory.id,
        stock: 50,
        isAvailable: true,
      },
    }),
    prisma.product.upsert({
      where: { id: 2 },
      update: {},
      create: {
        description: "Vitamin D3 1000IU capsules for bone health",
        price: 80.0,
        discount: 0,
        drugId: drugs[1].id, // Vitamin D3
        categoryId: capsulesCategory.id,
        stock: 75,
        isAvailable: true,
      },
    }),
    prisma.product.upsert({
      where: { id: 3 },
      update: {},
      create: {
        description: "Probiotic capsules for digestive health",
        price: 120.0,
        discount: 15,
        drugId: drugs[2].id, // Probiotics
        categoryId: capsulesCategory.id,
        stock: 30,
        isAvailable: true,
      },
    }),
    prisma.product.upsert({
      where: { id: 4 },
      update: {},
      create: {
        description: "Evening primrose oil capsules for women's health",
        price: 95.0,
        discount: 5,
        drugId: drugs[3].id, // Evening Primrose Oil
        categoryId: capsulesCategory.id,
        stock: 40,
        isAvailable: true,
      },
    }),
    prisma.product.upsert({
      where: { id: 5 },
      update: {},
      create: {
        description: "Ginkgo biloba capsules for memory and circulation",
        price: 110.0,
        discount: 0,
        drugId: drugs[4].id, // Ginkgo Biloba
        categoryId: capsulesCategory.id,
        stock: 25,
        isAvailable: true,
      },
    }),

    // Tablet Products
    prisma.product.upsert({
      where: { id: 6 },
      update: {},
      create: {
        description: "Banadol 500mg tablets for pain relief",
        price: 25.0,
        discount: 0,
        drugId: drugs[10].id, // Banadol
        categoryId: tabletsCategory.id,
        stock: 200,
        isAvailable: true,
      },
    }),
    prisma.product.upsert({
      where: { id: 7 },
      update: {},
      create: {
        description: "Panadol 500mg tablets for fever and pain",
        price: 30.0,
        discount: 10,
        drugId: drugs[11].id, // Panadol
        categoryId: tabletsCategory.id,
        stock: 150,
        isAvailable: true,
      },
    }),
    prisma.product.upsert({
      where: { id: 8 },
      update: {},
      create: {
        description: "Aspirin 100mg tablets for heart health",
        price: 15.0,
        discount: 0,
        drugId: drugs[12].id, // Aspirin
        categoryId: tabletsCategory.id,
        stock: 100,
        isAvailable: true,
      },
    }),
    prisma.product.upsert({
      where: { id: 9 },
      update: {},
      create: {
        description: "Vitamin C 1000mg tablets for immunity",
        price: 45.0,
        discount: 20,
        drugId: drugs[15].id, // Vitamin C
        categoryId: tabletsCategory.id,
        stock: 80,
        isAvailable: true,
      },
    }),
    prisma.product.upsert({
      where: { id: 10 },
      update: {},
      create: {
        description: "Calcium 500mg tablets for bone strength",
        price: 60.0,
        discount: 0,
        drugId: drugs[16].id, // Calcium
        categoryId: tabletsCategory.id,
        stock: 60,
        isAvailable: true,
      },
    }),
  ]);

  console.log(`Seeded ${products.length} products`);
  console.log("✅ Database seeded successfully!");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
