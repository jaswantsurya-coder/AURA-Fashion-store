import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class ShowroomService {
  constructor(private prisma: PrismaService) {}

  async getShowroomProducts() {
    const products = await this.prisma.product.findMany({
      where: {
        isActive: true,
        models3d: {
          some: {}
        }
      },
      include: {
        images: true,
        models3d: true,
        category: true
      },
      take: 12
    });

    return products.map((product, index) => ({
      ...product,
      showroomPosition: [
        (index % 4) * 3 - 4.5,
        0.75,
        Math.floor(index / 4) * -3
      ]
    }));
  }
}
