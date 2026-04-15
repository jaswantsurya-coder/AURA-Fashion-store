import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("jaswant@13", 10);

  // Clear existing data to avoid conflicts
  await prisma.cartItem.deleteMany({});
  await prisma.cart.deleteMany({});
  await prisma.orderItem.deleteMany({});
  await prisma.order.deleteMany({});
  await prisma.review.deleteMany({});
  await prisma.inventory.deleteMany({});
  await prisma.productImage.deleteMany({});
  await prisma.productModel3D.deleteMany({});
  await prisma.product.deleteMany({});
  await prisma.category.deleteMany({});

  const collections = await prisma.category.create({
    data: { name: "Collections", slug: "collections" }
  });

  const objects = await prisma.category.create({
    data: { name: "Objects", slug: "objects" }
  });

  const furniture = await prisma.category.create({
    data: { name: "Furniture", slug: "furniture" }
  });

  await prisma.user.upsert({
    where: { email: "demo@example.com" },
    update: {},
    create: {
      name: "Demo User",
      email: "demo@example.com",
      passwordHash
    }
  });

  const products = [
    {
      title: "The Obsidian Vessel",
      slug: "obsidian-vessel",
      description: "Hand-coiled basaltic clay vessel with a dark matte obsidian finish. A masterclass in organic form.",
      price: 1240.0,
      categoryId: collections.id,
      images: ["/images/obsidian-vessel.png"],
      quantity: 5
    },
    {
      title: "The Monolith Seat",
      slug: "monolith-seat",
      description: "Minimalist hand-carved basalt stone bench. Sculptural and enduring.",
      price: 4200.0,
      categoryId: furniture.id,
      images: ["/images/monolith-seat.png"],
      quantity: 2
    },
    {
      title: "Lumina Glass Lamp",
      slug: "lumina-lamp",
      description: "Hand-blown borosilicate glass pendant lamp with aged brass fittings.",
      price: 890.0,
      categoryId: objects.id,
      images: ["/images/lumina-lamp.png"],
      quantity: 12
    },
    {
      title: "Alabaster Catchall",
      slug: "alabaster-catchall",
      description: "Carved from a single block of translucent white alabaster.",
      price: 320.0,
      categoryId: objects.id,
      images: ["https://images.unsplash.com/photo-1590632296727-440af45914fa?q=80&w=1000&auto=format&fit=crop"],
      quantity: 15
    },
    {
      title: "Raw Linen Throw",
      slug: "raw-linen-throw",
      description: "Heavyweight undyed linen throw with hand-fringed edges.",
      price: 210.0,
      categoryId: objects.id,
      images: ["https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=1000&auto=format&fit=crop"],
      quantity: 25
    }
  ];

  for (const p of products) {
    await prisma.product.create({
      data: {
        title: p.title,
        slug: p.slug,
        description: p.description,
        price: p.price,
        categoryId: p.categoryId,
        images: {
          create: p.images.map(url => ({ url }))
        },
        inventory: {
          create: { quantity: p.quantity }
        }
      }
    });
  }

  console.log("Seeding completed successfully.");
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
