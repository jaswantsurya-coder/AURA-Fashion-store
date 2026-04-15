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

  const readyToWear = await prisma.category.create({
    data: { name: "Ready-to-Wear", slug: "ready-to-wear" }
  });

  const electronics = await prisma.category.create({
    data: { name: "Electronics", slug: "electronics" }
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
      title: "Structured Wool Blazer",
      slug: "wool-blazer",
      description: "A masterclass in modern tailoring. High-sculptural silhouette crafted from 100% sustainable Italian wool.",
      price: 1250.0,
      categoryId: readyToWear.id,
      images: ["https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop"],
      quantity: 8
    },
    {
      title: "Geometric Leather Mules",
      slug: "leather-mules",
      description: "Architectural footwear design with a raw concrete-inspired leather finish.",
      price: 840.0,
      categoryId: readyToWear.id,
      images: ["/images/leather-mules.png"],
      quantity: 12
    },
    {
      title: "Raw Silk Drapery Scarf",
      slug: "silk-scarf",
      description: "Hand-woven raw silk with natural pigment dyeing. Effortless architectural draping.",
      price: 215.0,
      categoryId: readyToWear.id,
      images: ["https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?q=80&w=1000&auto=format&fit=crop"],
      quantity: 20
    },
    {
      title: "Monolith Audio System",
      slug: "monolith-audio",
      description: "Wireless audio system carved from basalt stone. Where structural integrity meets crystalline sound.",
      price: 2850.0,
      categoryId: electronics.id,
      images: ["https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=1000&auto=format&fit=crop"],
      quantity: 4
    },
    {
      title: "Precision Brass Earbuds",
      slug: "brass-earbuds",
      description: "Minimalist in-ear monitors with hand-polished brass casings and neutral sound profile.",
      price: 450.0,
      categoryId: electronics.id,
      images: ["https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=1000&auto=format&fit=crop"],
      quantity: 15
    },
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
    }
  ];

  for (const p of products) {
    const product = await prisma.product.create({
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

    // Add 3D Models for Showroom
    if (p.slug === "monolith-seat") {
      await prisma.productModel3D.create({
        data: {
          productId: product.id,
          modelUrl: "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/SheenChair/glTF-Binary/SheenChair.glb",
          format: "glb"
        }
      });
    } else if (p.slug === "obsidian-vessel") {
       await prisma.productModel3D.create({
        data: {
          productId: product.id,
          modelUrl: "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/WaterBottle/glTF-Binary/WaterBottle.glb",
          format: "glb"
        }
      });
    } else if (p.slug === "lumina-lamp") {
        await prisma.productModel3D.create({
        data: {
          productId: product.id,
          modelUrl: "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/Lantern/glTF-Binary/Lantern.glb",
          format: "glb"
        }
      });
    } else if (p.slug === "leather-mules") {
        await prisma.productModel3D.create({
        data: {
          productId: product.id,
          modelUrl: "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/MaterialsVariantsShoe/glTF-Binary/MaterialsVariantsShoe.glb",
          format: "glb"
        }
      });
    } else if (p.slug === "monolith-audio") {
        await prisma.productModel3D.create({
        data: {
          productId: product.id,
          modelUrl: "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/AntiqueCamera/glTF-Binary/AntiqueCamera.glb",
          format: "glb"
        }
      });
    } else if (p.slug === "wool-blazer") {
        await prisma.productModel3D.create({
        data: {
          productId: product.id,
          modelUrl: "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/Corset/glTF-Binary/Corset.glb",
          format: "glb"
        }
      });
    }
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
