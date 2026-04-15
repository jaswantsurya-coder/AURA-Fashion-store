import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class ReviewsService {
  constructor(private prisma: PrismaService) {}

  getProductReviews(productId: string) {
    return this.prisma.review.findMany({
      where: { productId },
      include: {
        user: {
          select: {
            id: true,
            name: true
          }
        }
      },
      orderBy: { createdAt: "desc" }
    });
  }

  async createReview(userId: string, data: { productId: string; rating: number; comment: string }) {
    const review = await this.prisma.review.create({
      data: {
        userId,
        productId: data.productId,
        rating: data.rating,
        comment: data.comment
      }
    });

    const reviews = await this.prisma.review.findMany({
      where: { productId: data.productId }
    });

    const avg = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

    await this.prisma.product.update({
      where: { id: data.productId },
      data: { ratingAvg: avg }
    });

    return review;
  }
}
