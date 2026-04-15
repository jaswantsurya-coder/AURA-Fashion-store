import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  findAll(filters?: {
    q?: string;
    category?: string;
    minPrice?: string;
    maxPrice?: string;
  }) {
    return this.prisma.product.findMany({
      where: {
        isActive: true,
        ...(filters?.q
          ? {
              OR: [
                { title: { contains: filters.q } },
                { description: { contains: filters.q } },
                { brand: { contains: filters.q } }
              ]
            }
          : {}),
        ...(filters?.category
          ? {
              category: {
                slug: filters.category
              }
            }
          : {}),
        ...(filters?.minPrice || filters?.maxPrice
          ? {
              price: {
                gte: filters?.minPrice ? Number(filters.minPrice) : undefined,
                lte: filters?.maxPrice ? Number(filters.maxPrice) : undefined
              }
            }
          : {})
      },
      include: {
        images: true,
        models3d: true,
        category: true,
        inventory: true
      }
    });
  }

  findBySlug(slug: string) {
    return this.prisma.product.findUnique({
      where: { slug },
      include: {
        images: true,
        models3d: true,
        category: true,
        inventory: true,
        reviews: true
      }
    });
  }

  async getRecommendations(productId: string) {
    const product = await this.prisma.product.findUnique({
      where: { id: productId }
    });

    if (!product) return [];

    return this.prisma.product.findMany({
      where: {
        id: { not: productId },
        categoryId: product.categoryId,
        isActive: true
      },
      include: {
        images: true,
        category: true
      },
      take: 4
    });
  }

  create(data: any) {
    return this.prisma.product.create({
      data: {
        title: data.title,
        slug: data.slug,
        description: data.description,
        price: Number(data.price),
        compareAtPrice: data.compareAtPrice ? Number(data.compareAtPrice) : null,
        brand: data.brand || null,
        categoryId: data.categoryId,
        isActive: data.isActive ?? true,
        images: data.imageUrl
          ? {
              create: [{ url: data.imageUrl, alt: data.title }]
            }
          : undefined,
        models3d: data.modelUrl
          ? {
              create: [{ modelUrl: data.modelUrl, format: data.modelFormat || "glb" }]
            }
          : undefined,
        inventory: {
          create: {
            quantity: Number(data.quantity || 0)
          }
        }
      },
      include: {
        images: true,
        models3d: true,
        inventory: true,
        category: true
      }
    });
  }

  update(id: string, data: any) {
    return this.prisma.product.update({
      where: { id },
      data: {
        title: data.title,
        slug: data.slug,
        description: data.description,
        price: Number(data.price),
        compareAtPrice: data.compareAtPrice ? Number(data.compareAtPrice) : null,
        brand: data.brand || null,
        categoryId: data.categoryId,
        isActive: data.isActive
      }
    });
  }

  delete(id: string) {
    return this.prisma.product.delete({
      where: { id }
    });
  }

  updateInventory(productId: string, quantity: number) {
    return this.prisma.inventory.upsert({
      where: { productId },
      update: { quantity },
      create: { productId, quantity }
    });
  }
}
